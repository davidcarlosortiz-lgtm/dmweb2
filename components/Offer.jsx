import Link from "next/link";

export default function Offer() {
  return (
    <section className="offer" id="ofrecemos">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Qué ofrecemos</span>
          <h2>Una sola contraparte para toda la cadena farmacéutica.</h2>
          <p className="lead">
            Tres líneas de negocio integradas con la misma garantía: calidad documentada, productor autorizado
            y soporte técnico local.
          </p>
        </div>

        <div className="offer-grid">
          <article className="offer-card">
            <div className="offer-icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 3v6L5 14a4 4 0 0 0 4 6h6a4 4 0 0 0 4-6l-4-5V3" />
                <path d="M9 3h6" />
                <path d="M7 14h10" />
              </svg>
            </div>
            <h3>Materias primas (API)</h3>
            <p>Principios activos e ingredientes farmacéuticos de alta calidad, importados directo del productor autorizado, con su documentación regulatoria completa.</p>
            <ul>
              <li>Ingredientes activos (API)</li>
              <li>Excipientes y reactivos</li>
              <li>Certificados GMP, CoA y DMF</li>
              <li>Trazabilidad del lote</li>
            </ul>
            <Link className="offer-link" href="/catalogo">Ver catálogo completo →</Link>
          </article>

          <article className="offer-card">
            <div className="offer-icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h0a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v0a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
              </svg>
            </div>
            <h3>Maquinaria farmacéutica</h3>
            <p>Equipos para todos los procesos de producción: compresión, granulación, mezcla, encapsulado, recubrimiento y empaque. Marcas reconocidas con instalación incluida.</p>
            <ul>
              <li>Prensas tableteadoras</li>
              <li>Equipos de granulación y mezcla</li>
              <li>Líneas de empaque primario</li>
              <li>Instalación &amp; puesta en marcha</li>
            </ul>
            <Link className="offer-link" href="#contacto">Solicitar catálogo →</Link>
          </article>

          <article className="offer-card">
            <div className="offer-icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.7 6.3a3 3 0 0 0-4.24 4.24l-7.07 7.07a1 1 0 0 0 0 1.42l1.41 1.41a1 1 0 0 0 1.42 0l7.07-7.07a3 3 0 0 0 4.24-4.24l-2.12 2.12-2.12-2.12 2.12-2.12z" />
                <path d="M19 14l3 3-3 3" />
                <path d="M16 17h6" />
              </svg>
            </div>
            <h3>Repuestos &amp; insumos técnicos</h3>
            <p>Piezas de reemplazo originales y consumibles para mantener tu producción al día: punzones, troqueles, sellos, filtros, productos de limpieza y pulimento.</p>
            <ul>
              <li>Punzones y troqueles (Natoli)</li>
              <li>Insumos de limpieza y pulimento</li>
              <li>Repuestos OEM y compatibles</li>
              <li>Reposición rápida</li>
            </ul>
            <Link className="offer-link" href="#contacto">Pedir cotización →</Link>
          </article>
        </div>
      </div>
    </section>
  );
}
