"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FAMILIES } from "@/lib/catalog-families";
import { FAMILY_TO_SECTION, BRANDS } from "@/lib/catalog-meta";
import { UPI_HUMAN, UPI_VET } from "@/lib/upi-data";
import TweaksPanel from "./TweaksPanel";

const SECTIONS = [
  { key: "api", label: "Principios activos" },
  { key: "upi", label: "Catálogo UPI" },
  { key: "commodities", label: "Commodities" },
  { key: "terminados", label: "Terminados" },
  { key: "veterinario", label: "Veterinario" },
  { key: "empaque", label: "Empaque" },
  { key: "all", label: "Todo" },
];

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function ApiItem({ name, spec, reg, vet }) {
  // Per-cert stamps for `reg-stamps` mode (rendered always; hidden by CSS otherwise)
  const certs = reg ? reg.split(/[,\s]+/).filter(Boolean) : [];
  return (
    <div className="api-item" data-letter={name[0]}>
      <span className="dot"></span>
      <span className="name">{name}</span>
      {spec && <span className="spec">{spec}</span>}
      {reg && <span className={`reg${vet ? " vet" : ""}`}>{reg}</span>}
      {certs.length > 0 && (
        <span className="stamps">
          {certs.map((c) => (
            <span key={c} className={`stamp stamp-${c}`}>{c}</span>
          ))}
        </span>
      )}
    </div>
  );
}

export default function CatalogClient() {
  const [section, setSection] = useState("api");
  const [query, setQuery] = useState("");

  // Group UPI human alphabetically
  const upiGrouped = useMemo(() => {
    const groups = {};
    UPI_HUMAN.forEach(([name, spec, reg]) => {
      const L = name[0].toUpperCase();
      (groups[L] = groups[L] || []).push({ name, spec, reg });
    });
    return groups;
  }, []);

  const q = query.trim().toLowerCase();
  const matches = (item) =>
    !q || item.name.toLowerCase().includes(q) || (item.spec || "").toLowerCase().includes(q);

  // Compute visible counts
  const counts = useMemo(() => {
    let visibleItems = 0;
    let visibleFamilies = 0;
    // Families
    FAMILIES.forEach((f) => {
      const inSec = section === "all" || FAMILY_TO_SECTION[f.key] === section;
      if (!inSec) return;
      const c = f.items.filter(matches).length;
      if (c > 0) {
        visibleItems += c;
        visibleFamilies++;
      }
    });
    // UPI
    if (section === "all" || section === "upi") {
      ALPHABET.forEach((L) => {
        const items = upiGrouped[L] || [];
        const c = items.filter(matches).length;
        if (c > 0) {
          visibleItems += c;
          visibleFamilies++;
        }
      });
      const vetC = UPI_VET.filter(([n, s, r]) => matches({ name: n, spec: s })).length;
      if (vetC > 0) {
        visibleItems += vetC;
        visibleFamilies++;
      }
    }
    return { visibleItems, visibleFamilies };
  }, [section, q, upiGrouped]);

  return (
    <>
      {/* Tools bar */}
      <div className="cat-tools">
        <div className="container cat-tools-inner">
          <div className="cat-search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <path d="M21 21l-4.35-4.35"/>
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar API o producto… ej: Amoxicilina, Loratadina, Metformina, Apixaban"
            />
          </div>
          <div className="cat-tabs">
            {SECTIONS.map((s) => (
              <button
                key={s.key}
                className={`cat-tab${section === s.key ? " active" : ""}`}
                onClick={() => setSection(s.key)}
              >
                {s.label}
              </button>
            ))}
          </div>
          <div className="cat-count">
            {counts.visibleItems > 0 &&
              `${counts.visibleItems} producto${counts.visibleItems === 1 ? "" : "s"} · ${counts.visibleFamilies} ${counts.visibleFamilies === 1 ? "familia" : "familias"}`}
          </div>
        </div>
      </div>

      <section className="families">
        <div className="container">
          {/* === Therapy families === */}
          {(section === "all" || ["api", "commodities", "terminados", "veterinario", "empaque"].includes(section)) &&
            FAMILIES.map((fam) => {
              const inSec = section === "all" || FAMILY_TO_SECTION[fam.key] === section;
              if (!inSec) return null;
              const filtered = fam.items.filter(matches);
              if (filtered.length === 0) return null;
              return (
                <div key={fam.key} className="family" data-family={fam.key}>
                  <div className="family-head">
                    <h2 className="family-title">
                      <span className="cat-tag">{fam.tag}</span>
                      {fam.title}
                    </h2>
                    <span className="family-meta">{filtered.length} productos</span>
                  </div>
                  <div className="family-grid">
                    {filtered.map((it, i) => (
                      <ApiItem key={i} {...it} vet={fam.key === "veterinario"} />
                    ))}
                  </div>
                </div>
              );
            })}

          {/* === UPI catalog === */}
          {(section === "all" || section === "upi") && (
            <>
              <div className="upi-banner">
                <div className="mark">UPI</div>
                <div>
                  <h3>Catálogo UPI · Productor autorizado</h3>
                  <p>
                    Más de 240 principios activos con farmacopeas internacionales (USP / BP / EP / CP / JP) y
                    certificación regulatoria completa: CEP, GMP, DMF, VMF.
                  </p>
                </div>
                <div className="badges">
                  <span className="badge">CEP</span>
                  <span className="badge">GMP</span>
                  <span className="badge">DMF</span>
                </div>
              </div>

              <div className="alpha-jump">
                <span className="lbl">Ir a:</span>
                {ALPHABET.map((L) => {
                  const has = (upiGrouped[L] || []).some(matches);
                  return (
                    <a key={L} href={`#upi-${L}`} className={has ? "" : "disabled"}>
                      {L}
                    </a>
                  );
                })}
              </div>

              {ALPHABET.map((L) => {
                const items = (upiGrouped[L] || []).filter(matches);
                if (items.length === 0) return null;
                return (
                  <div key={L} className="alpha-group family" id={`upi-${L}`} data-letter={L}>
                    <div className="family-head" style={{ borderBottom: 0, marginBottom: 10, paddingBottom: 0 }}>
                      <h3 className="alpha-letter">{L}</h3>
                    </div>
                    <div className="family-grid">
                      {items.map((it, i) => <ApiItem key={i} {...it} />)}
                    </div>
                  </div>
                );
              })}

              {/* UPI Veterinary */}
              {(() => {
                const vetItems = UPI_VET
                  .map(([name, spec, reg]) => ({ name, spec, reg }))
                  .filter(matches);
                if (vetItems.length === 0) return null;
                return (
                  <div className="family" data-family="upi-vet" style={{ marginTop: 60 }}>
                    <div className="family-head">
                      <h2 className="family-title">
                        <span className="cat-tag">UPI · Uso veterinario</span>
                        Línea Veterinaria UPI
                      </h2>
                      <span className="family-meta">{vetItems.length} productos</span>
                    </div>
                    <div className="family-grid">
                      {vetItems.map((it, i) => <ApiItem key={i} {...it} vet />)}
                    </div>
                  </div>
                );
              })()}
            </>
          )}

          {counts.visibleItems === 0 && (
            <div className="empty show">
              <div className="emp-ic">🔍</div>
              <h3 style={{ fontFamily: "var(--f-sans)", fontWeight: 600, color: "var(--c-blue-deep)" }}>Sin resultados</h3>
              <p>Intenta con otro término o revisa el catálogo completo en PDF.</p>
            </div>
          )}
        </div>
      </section>

      {/* Brands */}
      <section className="brands">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Productores autorizados</span>
            <h2>Trabajamos con marcas líderes del sector farmacéutico mundial.</h2>
            <p className="lead">
              Representamos directamente a fabricantes con certificaciones internacionales y trazabilidad documentada para cada lote.
            </p>
          </div>
          <div className="brands-grid">
            {BRANDS.map((b) => (
              <div
                key={b.name}
                className="brand-chip"
                style={
                  b.featured === "orange"
                    ? { borderColor: "var(--c-orange)", color: "var(--c-orange)" }
                    : b.featured === "blue"
                    ? { borderColor: "var(--c-blue)", color: "var(--c-blue)" }
                    : undefined
                }
              >
                {b.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="cat-cta">
        <div className="container cat-cta-inner">
          <div>
            <span className="eyebrow">¿No encontraste lo que buscas?</span>
            <h2>Solicita el catálogo completo con documentación regulatoria.</h2>
            <p>
              Te enviamos fichas técnicas, CoA, GMP y DMF de cualquier API. Nuestro equipo te asesora en la selección del productor adecuado para tu formulación.
            </p>
            <div className="cat-cta-actions">
              <Link href="/#contacto" className="btn btn-orange">
                Solicitar cotización
                <span className="arrow">→</span>
              </Link>
              <a href="/assets/catalogo-dm.pdf" target="_blank" rel="noopener" className="btn btn-secondary">
                Descargar PDF
              </a>
            </div>
          </div>
          <div className="cat-cta-card">
            <h4>Te entregamos con cada pedido</h4>
            <ul className="lst">
              <li><span className="ok">✓</span> Certificado de Análisis (CoA)</li>
              <li><span className="ok">✓</span> Certificado GMP del productor</li>
              <li><span className="ok">✓</span> Drug Master File (DMF)</li>
              <li><span className="ok">✓</span> Trazabilidad completa del lote</li>
              <li><span className="ok">✓</span> Soporte regulatorio local</li>
            </ul>
          </div>
        </div>
      </section>

      <TweaksPanel />
    </>
  );
}
