import Link from "next/link";

export default function Natoli() {
  return (
    <section className="natoli" id="natoli">
      <div className="container natoli-grid">
        <div>
          <div className="natoli-badge">
            <span className="dot"></span>
            Distribuidor autorizado en República Dominicana
          </div>
          <span className="eyebrow">Alianza estratégica</span>
          <h2>
            Representantes oficiales de <em style={{ fontStyle: "italic" }}>Natoli Engineering</em>.
          </h2>
          <p className="lead">
            Como distribuidores autorizados de Natoli en RD, te damos acceso directo al fabricante líder mundial
            en tooling para compresión farmacéutica, con respaldo técnico local y entrega ágil.
          </p>

          <div className="natoli-products">
            <div className="natoli-product"><h4>Punzones</h4><p>Diseño y fabricación a medida según especificaciones de tableta.</p></div>
            <div className="natoli-product"><h4>Troqueles</h4><p>Aceros premium y recubrimientos de larga duración.</p></div>
            <div className="natoli-product"><h4>Prensas</h4><p>Tableteadoras Natoli, mantenimiento y soporte técnico oficial.</p></div>
            <div className="natoli-product"><h4>Limpieza &amp; pulimento</h4><p>Insumos originales para el cuidado y vida útil del tooling.</p></div>
          </div>

          <div style={{ marginTop: 36 }}>
            <Link href="#contacto" className="btn btn-orange">
              Solicitar productos Natoli
              <span className="arrow">→</span>
            </Link>
          </div>
        </div>

        <div className="natoli-visual">
          <img src="/assets/natoli-punzones.jpg" alt="Punzones Natoli para compresión farmacéutica" />
          <div className="natoli-stamp">
            <div className="natoli-logo-mark" aria-label="Natoli Engineering">
              <span className="nat-icon"></span>
              <span className="nat-text">NATOLI</span>
            </div>
            <div>
              <div className="t1">Distribuidor autorizado</div>
              <div className="t2">República Dominicana</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
