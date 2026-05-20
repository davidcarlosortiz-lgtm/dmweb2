import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  try {
    const body = await request.json();
    const { nombre, empresa, email, telefono, interes, mensaje } = body || {};

    // ───── Validation ─────
    if (!nombre || !empresa || !email || !mensaje) {
      return NextResponse.json(
        { ok: false, error: "Faltan campos obligatorios." },
        { status: 400 }
      );
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Correo electrónico inválido." },
        { status: 400 }
      );
    }
    if (mensaje.length > 5000 || nombre.length > 200) {
      return NextResponse.json(
        { ok: false, error: "Contenido demasiado largo." },
        { status: 400 }
      );
    }

    // ───── Metadata ─────
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      null;
    const userAgent = request.headers.get("user-agent") || null;

    // ───── Insert into Supabase ─────
    // Uses the anon/publishable key — RLS INSERT policy allows this.
    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase
      .from("contact_submissions")
      .insert({
        nombre:   nombre.trim(),
        empresa:  empresa.trim(),
        email:    email.trim().toLowerCase(),
        telefono: telefono?.trim() || null,
        interes:  interes?.trim()  || null,
        mensaje:  mensaje.trim(),
        ip,
        user_agent: userAgent,
      })
      .select("id")
      .single();

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json(
        { ok: false, error: "No se pudo guardar la solicitud." },
        { status: 500 }
      );
    }

    // ───── Email notification (optional, best-effort) ─────
    sendNotificationEmail({ id: data.id, nombre, empresa, email, telefono, interes, mensaje })
      .catch((err) => console.error("Email notification failed:", err));

    return NextResponse.json({ ok: true, id: data.id });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { ok: false, error: "Error interno del servidor." },
      { status: 500 }
    );
  }
}

// ─── Email helper (Resend) ──────────────────────────────────────────────────
async function sendNotificationEmail({ id, nombre, empresa, email, telefono, interes, mensaje }) {
  const apiKey = process.env.RESEND_API_KEY;
  const to     = process.env.NOTIFICATION_EMAIL;
  const from   = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";

  if (!apiKey || !to) {
    // Email not configured — skip silently in dev
    return;
  }

  const { Resend } = await import("resend");
  const resend = new Resend(apiKey);

  await resend.emails.send({
    from,
    to,
    replyTo: email,
    subject: `Nueva solicitud #${id} — ${empresa}`,
    html: `
      <div style="font-family:-apple-system,system-ui,sans-serif;max-width:600px;margin:0 auto;padding:24px;">
        <h2 style="color:#1F4A63;margin:0 0 8px;">Nueva solicitud de contacto</h2>
        <p style="color:#6B7882;margin:0 0 24px;">DM International Trading · Solicitud #${id}</p>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr><td style="padding:8px 0;color:#6B7882;width:110px;">Nombre</td>  <td style="padding:8px 0;color:#2D3A44;font-weight:600;">${esc(nombre)}</td></tr>
          <tr><td style="padding:8px 0;color:#6B7882;">Empresa</td> <td style="padding:8px 0;color:#2D3A44;font-weight:600;">${esc(empresa)}</td></tr>
          <tr><td style="padding:8px 0;color:#6B7882;">Email</td>   <td style="padding:8px 0;"><a href="mailto:${esc(email)}" style="color:#3D7A95;">${esc(email)}</a></td></tr>
          ${telefono ? `<tr><td style="padding:8px 0;color:#6B7882;">Teléfono</td><td style="padding:8px 0;">${esc(telefono)}</td></tr>` : ""}
          ${interes  ? `<tr><td style="padding:8px 0;color:#6B7882;">Interés</td> <td style="padding:8px 0;">${esc(interes)}</td></tr>`  : ""}
        </table>
        <div style="margin-top:20px;padding:16px;background:#F5F8FA;border-left:3px solid #E88A3C;border-radius:4px;">
          <div style="color:#6B7882;font-size:12px;text-transform:uppercase;letter-spacing:.08em;margin-bottom:8px;">Mensaje</div>
          <div style="color:#2D3A44;white-space:pre-wrap;">${esc(mensaje)}</div>
        </div>
        <p style="margin-top:24px;font-size:12px;color:#6B7882;">
          Ver en Supabase: <a href="https://supabase.com/dashboard/project/icmrdacdosnlsiprdizb/editor" style="color:#3D7A95;">Table Editor</a>
        </p>
      </div>
    `,
  });
}

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
