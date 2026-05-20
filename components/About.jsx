export default function About() {
  return (
    <section className="about" id="nosotros">
      <div className="container about-grid">
        <div className="about-visual">
          <div className="years-tag">
            <div className="y">+20</div>
            <div className="l">Años de experiencia</div>
          </div>
          <div className="main-img" role="img" aria-label="Laboratorio farmacéutico"></div>
          <div className="sub-img" role="img" aria-label="Especialista revisando producto"></div>
        </div>

        <div className="about-copy">
          <span className="eyebrow">Quiénes somos</span>
          <h2>Una empresa familiar dominicana al servicio de la industria farmacéutica.</h2>
          <p>
            <strong>DM International Trading</strong> es una empresa familiar dominicana con más de 20 años de experiencia en el suministro de materias primas farmacéuticas, insumos, maquinarias y piezas para la industria farmacéutica. Nos hemos consolidado como aliado estratégico de laboratorios y fabricantes locales, ofreciendo soluciones confiables enfocadas en calidad, servicio y respaldo técnico.
          </p>
          <p>
            A lo largo de los años hemos trabajado de la mano con suplidores internacionales y marcas reconocidas del sector, destacándonos como <strong>representantes y distribuidores autorizados de Natoli Engineering</strong> en República Dominicana. Combinamos experiencia en comercio internacional, conocimiento técnico de la industria farmacéutica y un compromiso constante con la innovación y el desarrollo del mercado local.
          </p>

          <div className="about-values">
            <Value title="Calidad documentada" desc="CoA, GMP y trazabilidad en cada producto." icon={<>
              <path d="M12 2l9 4-9 4-9-4 9-4z"/><path d="M3 10l9 4 9-4"/><path d="M3 14l9 4 9-4"/>
            </>} />
            <Value title="Alcance internacional" desc="Productores autorizados en distintos continentes." icon={<>
              <circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20"/><path d="M12 2a15 15 0 0 0 0 20"/>
            </>} />
            <Value title="Respaldo técnico local" desc="Soporte e instalación en República Dominicana." icon={<>
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
            </>} />
            <Value title="Cercanía familiar" desc="Trato directo, decisiones rápidas y compromiso real." icon={<>
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </>} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Value({ title, desc, icon }) {
  return (
    <div className="val">
      <div className="val-ic">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          {icon}
        </svg>
      </div>
      <div>
        <div className="val-t">{title}</div>
        <div className="val-d">{desc}</div>
      </div>
    </div>
  );
}
