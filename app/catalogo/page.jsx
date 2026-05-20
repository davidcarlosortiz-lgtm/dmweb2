import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CatalogClient from "./CatalogClient";
import "./catalog.css";

export const metadata = {
  title: "Catálogo de APIs y productos farmacéuticos",
  description:
    "Catálogo de principios activos (API), productos terminados, materiales de empaque y piezas para la industria farmacéutica. Productores autorizados con documentación GMP, CEP y DMF.",
};

export default function CatalogPage() {
  return (
    <>
      <Nav active="catalogo" />

      <section className="cat-hero">
        <div className="container">
          <div className="crumbs">
            <Link href="/">Inicio</Link>
            <span className="sep">/</span>
            <span>Catálogo</span>
          </div>
          <div className="cat-hero-grid">
            <div>
              <span className="eyebrow">Soluciones para la industria farmacéutica</span>
              <h1>
                Catálogo de{" "}
                <span style={{ color: "var(--c-orange)", fontStyle: "italic", fontFamily: "var(--f-serif)" }}>
                  principios activos
                </span>{" "}
                y productos farmacéuticos.
              </h1>
              <p className="lead">
                Más de <strong>360 APIs</strong> organizados por familia terapéutica y por productor, con sus respectivas farmacopeas (BP / EP / USP / CP / JP) y documentación regulatoria. Productores autorizados, certificaciones GMP, CEP y DMF.
              </p>
            </div>
            <div className="quickstats">
              <div><div className="qs-num">360+</div><div className="qs-lbl">APIs activos</div></div>
              <div><div className="qs-num">16</div><div className="qs-lbl">Familias terapéuticas</div></div>
              <div><div className="qs-num">20+</div><div className="qs-lbl">Marcas representadas</div></div>
            </div>
          </div>
        </div>
      </section>

      <CatalogClient />

      <Footer />
    </>
  );
}
