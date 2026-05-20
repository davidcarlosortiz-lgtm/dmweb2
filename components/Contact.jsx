"use client";
import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Error al enviar.");
      setStatus("success");
      form.reset();
      setTimeout(() => setStatus("idle"), 4000);
    } catch (err) {
      setError(err.message || "Error al enviar.");
      setStatus("error");
    }
  }

  const isLoading = status === "loading";
  const isSuccess = status === "success";

  return (
    <section id="contacto">
      <div className="container contact-grid">
        <div className="contact-info">
          <span className="eyebrow">Contacto</span>
          <h2>Conversemos sobre tu próximo proyecto.</h2>
          <p className="lead">
            Cuéntanos qué necesitas — materia prima, maquinaria o repuestos — y un asesor especializado te responderá con una propuesta concreta.
          </p>

          <div className="contact-list">
            <a href="mailto:info@dminttrading.com" className="contact-item">
              <div className="ic">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div>
                <div className="lbl">Correo electrónico</div>
                <div className="val">info@dminttrading.com</div>
              </div>
            </a>

            <div className="contact-item">
              <div className="ic">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div>
                <div className="lbl">Ubicación</div>
                <div className="val">República Dominicana</div>
              </div>
            </div>

            <div className="contact-item">
              <div className="ic">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <div>
                <div className="lbl">Horario</div>
                <div className="val">Lun – Vie, 8:30 – 17:30</div>
              </div>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="field-row">
            <div className="field">
              <label htmlFor="nombre">Nombre completo</label>
              <input type="text" id="nombre" name="nombre" required />
            </div>
            <div className="field">
              <label htmlFor="empresa">Empresa</label>
              <input type="text" id="empresa" name="empresa" required />
            </div>
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="email">Correo</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className="field">
              <label htmlFor="telefono">Teléfono</label>
              <input type="tel" id="telefono" name="telefono" />
            </div>
          </div>
          <div className="field">
            <label htmlFor="interes">Me interesa</label>
            <select id="interes" name="interes" defaultValue="">
              <option value="">Selecciona…</option>
              <option>Materia prima farmacéutica (API)</option>
              <option>Maquinaria farmacéutica</option>
              <option>Repuestos &amp; insumos</option>
              <option>Productos Natoli (punzones, troqueles, prensas)</option>
              <option>Asesoría técnica</option>
              <option>Otro</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="mensaje">Mensaje</label>
            <textarea
              id="mensaje"
              name="mensaje"
              placeholder="Cuéntanos qué producto o servicio necesitas, volumen estimado y plazos."
              required
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isLoading || isSuccess}
            style={isSuccess ? { background: "var(--c-orange)" } : undefined}
          >
            {isLoading && "Enviando…"}
            {isSuccess && "✓ Solicitud enviada"}
            {status === "idle" && <>Enviar solicitud <span className="arrow">→</span></>}
            {status === "error" && <>Reintentar <span className="arrow">→</span></>}
          </button>
          {error && (
            <p className="form-note" style={{ color: "#c64038" }}>{error}</p>
          )}
          {!error && (
            <p className="form-note">Te responderemos en un plazo máximo de 24 horas hábiles.</p>
          )}
        </form>
      </div>
    </section>
  );
}
