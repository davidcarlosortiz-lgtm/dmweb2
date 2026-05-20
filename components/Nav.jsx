"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Nav({ active }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    window.addEventListener("scroll", close);
    return () => window.removeEventListener("scroll", close);
  }, [open]);

  const linkStyle = (k) =>
    active === k ? { color: "var(--c-blue)", fontWeight: 600 } : {};

  return (
    <header className={`nav${open ? " is-open" : ""}`} id="nav">
      <div className="nav-inner">
        <Link href="/" className="nav-logo" aria-label="DM International Trading">
          <img src="/assets/logo-dm.png" alt="DM International Trading SRL" style={{ width: 84 }} />
        </Link>
        <nav>
          <ul className="nav-links">
            <li><Link href="/#ofrecemos" onClick={() => setOpen(false)}>Qué ofrecemos</Link></li>
            <li><Link href="/#natoli" onClick={() => setOpen(false)}>Natoli</Link></li>
            <li><Link href="/catalogo" style={linkStyle("catalogo")} onClick={() => setOpen(false)}>Catálogo</Link></li>
            <li><Link href="/#nosotros" onClick={() => setOpen(false)}>Quiénes somos</Link></li>
            <li><Link href="/#contacto" onClick={() => setOpen(false)}>Contacto</Link></li>
          </ul>
        </nav>
        <Link href="/#contacto" className="nav-cta">Solicitar cotización</Link>
        <button className="nav-burger" aria-label="Menú" onClick={() => setOpen((v) => !v)}>
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}
