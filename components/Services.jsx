import Link from "next/link";

export default function Services() {
  return (
    <section id="servicios" style={{ paddingTop: 110, paddingBottom: 110 }}>
      <div className="container">
        <div className="section-head left">
          <span className="eyebrow">Más allá del producto</span>
          <h2 style={{ maxWidth: 720 }}>Servicios técnicos que acompañan toda la operación.</h2>
        </div>

        <div className="services-grid">
          <div className="service">
            <div className="num">01 ·</div>
            <h4>Asesoría de maquinaria</h4>
            <p>Te ayudamos a seleccionar el equipo correcto según volumen, formulación y proceso.</p>
          </div>
          <div className="service">
            <div className="num">02 ·</div>
            <h4>Soporte técnico</h4>
            <p>Diagnóstico, mantenimiento preventivo y resolución de fallas en sitio.</p>
          </div>
          <div className="service">
            <div className="num">03 ·</div>
            <h4>Instalación de equipos</h4>
            <p>Montaje, puesta en marcha y entrenamiento del personal operativo.</p>
          </div>
          <div className="service">
            <div className="num">04 ·</div>
            <h4>
              <Link href="/catalogo" style={{ color: "inherit" }}>
                Catálogo API con GMP →
              </Link>
            </h4>
            <p>Listados regulatorios y documentación completa para cada principio activo.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
