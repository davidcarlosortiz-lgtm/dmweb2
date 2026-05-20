import Link from "next/link";

export default function Hero() {
  return (
    <>
      <section className="hero" id="top">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Broker farmacéutico · República Dominicana</span>
            <h1>
              Conectamos a la <span className="blue">industria farmacéutica</span> con los{" "}
              <span className="accent">mejores</span> productores del mundo.
            </h1>
            <p className="lead">
              Suministramos materias primas homologadas, maquinaria y repuestos para laboratorios y fabricantes,
              con respaldo técnico y trazabilidad de productor autorizado.
            </p>
            <div className="hero-actions">
              <Link href="#ofrecemos" className="btn btn-primary">
                Ver qué ofrecemos
                <span className="arrow">→</span>
              </Link>
              <Link href="#contacto" className="btn btn-secondary">Hablar con un asesor</Link>
            </div>
          </div>

          <div className="hero-mosaic" aria-hidden="true">
            <div className="tile tile-1"><span className="tile-label">Materias primas — API</span></div>
            <div className="tile tile-2"><span className="tile-label">Maquinaria farmacéutica</span></div>
            <div className="tile tile-3"><span className="tile-label">Punzones &amp; troqueles</span></div>
          </div>
        </div>
      </section>

      <section className="stats" style={{ padding: "36px 0" }}>
        <div className="container stats-grid">
          <div className="stat"><div className="num">20+</div><div className="lbl">Años en el mercado</div></div>
          <div className="stat"><div className="num">100%</div><div className="lbl">Materia prima homologada</div></div>
          <div className="stat"><div className="num">GMP</div><div className="lbl">Catálogo API con regulaciones</div></div>
          <div className="stat"><div className="num">RD</div><div className="lbl">Distribuidor oficial Natoli</div></div>
        </div>
      </section>
    </>
  );
}
