"use client";
import { useEffect, useRef, useState } from "react";

const DEFAULTS = { mood: "clinico", density: "comodo", regStyle: "etiquetas" };

const HINTS = {
  clinico: "Azul farmacéutico clásico, sobre blanco.",
  editorial: "Cremas y serifas: catálogo de boutique.",
  lab: "Modo oscuro con acentos neón cian/ámbar.",
  compacto: "Filas densas — máximo inventario visible.",
  comodo: "Tarjetas balanceadas — el default.",
  gallery: "Tipografía serif, una letra fantasma por API.",
  subtle: "Las certificaciones susurran, no gritan.",
  etiquetas: "Chips agrupados — equilibrado.",
  stamps: "Un sello por certificación: CEP, GMP, DMF…",
};

export default function TweaksPanel() {
  const [tweaks, setTweaks] = useState(DEFAULTS);
  const [visible, setVisible] = useState(false);
  const panelRef = useRef(null);
  const [drag, setDrag] = useState(null); // {sx, sy, ox, oy}

  // Apply body classes
  useEffect(() => {
    const b = document.body;
    [...b.classList].forEach((c) => {
      if (c.startsWith("mood-") || c.startsWith("density-") || c.startsWith("reg-")) {
        b.classList.remove(c);
      }
    });
    if (tweaks.mood !== "clinico") b.classList.add("mood-" + tweaks.mood);
    if (tweaks.density !== "comodo") b.classList.add("density-" + tweaks.density);
    if (tweaks.regStyle !== "etiquetas") b.classList.add("reg-" + tweaks.regStyle);
  }, [tweaks]);

  // Host protocol
  useEffect(() => {
    const handler = (e) => {
      if (e.data?.type === "__activate_edit_mode") setVisible(true);
      if (e.data?.type === "__deactivate_edit_mode") setVisible(false);
    };
    window.addEventListener("message", handler);
    if (window.parent !== window) {
      window.parent.postMessage({ type: "__edit_mode_available" }, "*");
    }
    return () => window.removeEventListener("message", handler);
  }, []);

  const set = (key, value) => {
    setTweaks((t) => ({ ...t, [key]: value }));
  };

  const close = () => {
    setVisible(false);
    if (window.parent !== window) {
      window.parent.postMessage({ type: "__edit_mode_dismissed" }, "*");
    }
  };

  // Drag
  useEffect(() => {
    if (!drag) return;
    const move = (e) => {
      if (!panelRef.current) return;
      panelRef.current.style.right = "auto";
      panelRef.current.style.bottom = "auto";
      panelRef.current.style.left = drag.ox + (e.clientX - drag.sx) + "px";
      panelRef.current.style.top = drag.oy + (e.clientY - drag.sy) + "px";
    };
    const up = () => setDrag(null);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
  }, [drag]);

  const startDrag = (e) => {
    if (e.target.closest("button")) return;
    const r = panelRef.current.getBoundingClientRect();
    setDrag({ sx: e.clientX, sy: e.clientY, ox: r.left, oy: r.top });
  };

  if (!visible) return null;

  return (
    <div className="twk-panel" ref={panelRef}>
      <div className="twk-hd" onMouseDown={startDrag}>
        <b>Tweaks</b>
        <button className="twk-x" aria-label="Cerrar" onClick={close}>✕</button>
      </div>
      <div className="twk-body">
        <Section
          label="Mood"
          options={[["clinico","Clínico"],["editorial","Editorial"],["lab","Laboratorio"]]}
          value={tweaks.mood}
          onChange={(v) => set("mood", v)}
          hint={HINTS[tweaks.mood]}
        />
        <Section
          label="Densidad"
          options={[["compacto","Compacto"],["comodo","Cómodo"],["gallery","Galería"]]}
          value={tweaks.density}
          onChange={(v) => set("density", v)}
          hint={HINTS[tweaks.density]}
        />
        <Section
          label="Sello regulatorio"
          options={[["subtle","Sutil"],["etiquetas","Etiquetas"],["stamps","Sellos"]]}
          value={tweaks.regStyle}
          onChange={(v) => set("regStyle", v)}
          hint={HINTS[tweaks.regStyle]}
        />
      </div>
    </div>
  );
}

function Section({ label, options, value, onChange, hint }) {
  return (
    <>
      <div className="twk-sect">{label}</div>
      <div className="twk-row">
        <div className="twk-seg">
          {options.map(([val, lbl]) => (
            <button key={val} className={value === val ? "active" : ""} onClick={() => onChange(val)}>
              {lbl}
            </button>
          ))}
        </div>
        <div className="twk-hint">{hint}</div>
      </div>
    </>
  );
}
