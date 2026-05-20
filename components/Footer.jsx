import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">
              <img src="/assets/logo-dm.png" alt="DM International Trading" />
            </div>
            <p className="footer-tag">
              Broker farmacéutico dominicano. Materias primas homologadas, maquinaria, repuestos y distribución autorizada de Natoli Engineering.
            </p>
          </div>
          <div className="footer-col">
            <h5>Navegación</h5>
            <ul>
              <li><Link href="/#ofrecemos">Qué ofrecemos</Link></li>
              <li><Link href="/#natoli">Natoli</Link></li>
              <li><Link href="/catalogo">Catálogo</Link></li>
              <li><Link href="/#nosotros">Quiénes somos</Link></li>
              <li><Link href="/#contacto">Contacto</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h5>Líneas de negocio</h5>
            <ul>
              <li>Materia prima (API)</li>
              <li>Maquinaria farmacéutica</li>
              <li>Repuestos &amp; insumos</li>
              <li>Tooling Natoli</li>
            </ul>
          </div>
          <div className="footer-col">
            <h5>Contacto</h5>
            <ul>
              <li><a href="mailto:info@dminttrading.com">info@dminttrading.com</a></li>
              <li>República Dominicana</li>
              <li>Lun – Vie · 8:30 – 17:30</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© {year} DM International Trading, SRL. Todos los derechos reservados.</div>
          <div>Distribuidor autorizado de Natoli Engineering en RD.</div>
        </div>
      </div>
    </footer>
  );
}
