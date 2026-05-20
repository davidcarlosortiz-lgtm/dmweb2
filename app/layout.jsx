import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://dminttrading.com"),
  title: {
    default: "DM International Trading — Broker farmacéutico en República Dominicana",
    template: "%s · DM International Trading",
  },
  description:
    "Broker farmacéutico dominicano con más de 20 años de experiencia. Materias primas homologadas (API), maquinaria, repuestos y distribuidor autorizado de Natoli Engineering en República Dominicana.",
  openGraph: {
    title: "DM International Trading",
    description:
      "Materias primas farmacéuticas, maquinaria y repuestos. Distribuidor oficial de Natoli en RD.",
    type: "website",
    locale: "es_DO",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
