# DM International Trading — Sitio web (Next.js + Supabase)

Sitio corporativo + catálogo de APIs con formulario de contacto que guarda en base de datos PostgreSQL.

## 🧱 Stack

- **Next.js 14** (App Router, JavaScript)
- **Supabase** — PostgreSQL gestionado + dashboard SQL
- **Resend** — notificaciones por email
- **Vercel** — hosting (gratis para tu volumen)

## 📁 Estructura

```
nextjs/
├── app/
│   ├── layout.jsx              # Layout raíz (fuentes, metadata)
│   ├── page.jsx                # Home
│   ├── globals.css             # Estilos base
│   ├── api/contact/route.js    # Endpoint del formulario → Supabase + email
│   └── catalogo/
│       ├── page.jsx            # Página de catálogo
│       ├── catalog.css         # Estilos del catálogo
│       ├── CatalogClient.jsx   # Buscador + filtros + render UPI
│       └── TweaksPanel.jsx     # Panel de tweaks (mood/densidad/sellos)
├── components/
│   ├── Nav.jsx, Footer.jsx
│   ├── Hero.jsx, Offer.jsx, Natoli.jsx
│   ├── Services.jsx, About.jsx, Contact.jsx
├── lib/
│   ├── supabase.js             # Cliente Supabase (server-side)
│   ├── upi-data.js             # Catálogo UPI completo
│   ├── catalog-families.js     # Familias terapéuticas
│   └── catalog-meta.js         # Mapeo y marcas
├── public/assets/              # Logo, imágenes, PDF
├── supabase-schema.sql         # Esquema de la base de datos
├── .env.example                # Variables de entorno
└── package.json
```

---

## 🚀 Despliegue paso a paso

### 1. Crear base de datos en Supabase (5 min)

1. Ir a [supabase.com](https://supabase.com) → **Sign up** (gratis)
2. **New Project** → nombre `dm-trading`, contraseña fuerte (guárdala)
3. Esperar 1–2 min a que se aprovisione
4. **SQL Editor** (en sidebar) → **New query** → pegar el contenido de `supabase-schema.sql` → **Run**
5. Verificar: **Table Editor** → debe aparecer `contact_submissions`
6. **Settings → API**, copiar y guardar:
   - `Project URL` (algo como `https://xxx.supabase.co`)
   - `service_role` key (la **secret**, NO la `anon`)

### 2. Crear cuenta en Resend para envío de emails (5 min)

1. Ir a [resend.com](https://resend.com) → Sign up gratis
2. **API Keys → Create API Key** → guardar la key (`re_xxx...`)
3. **Domains → Add Domain** → ingresar `dminttrading.com`
4. Agregar los registros DNS que Resend te muestre (SPF, DKIM) en tu panel de DNS del dominio
   - **Importante:** Mientras no verifiques el dominio, puedes usar el remitente de prueba `onboarding@resend.dev`
5. Una vez verificado, ya puedes enviar desde `noreply@dminttrading.com`

### 3. Configurar el proyecto localmente (10 min)

```bash
# Clonar el proyecto (o descargar el zip y descomprimir)
cd nextjs/

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env.local
# → editar .env.local con tus credenciales reales de Supabase y Resend

# Probar en local
npm run dev
# → abre http://localhost:3000
```

Prueba el formulario localmente. Si todo funciona, deberías ver:
- Una fila nueva en Supabase (`Table Editor → contact_submissions`)
- Un correo en `cbrito@dminttrading.com`

### 4. Desplegar en Vercel (10 min)

**Opción A — GitHub + Vercel (recomendado):**

1. Crear repo en GitHub, subir el código de `nextjs/`
2. Ir a [vercel.com](https://vercel.com) → **Add new project** → importar repo
3. En la pantalla de configuración, **Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL` → tu URL de Supabase
   - `SUPABASE_SERVICE_ROLE_KEY` → tu service role key
   - `RESEND_API_KEY` → tu API key de Resend
   - `RESEND_FROM_EMAIL` → `DM International <noreply@dminttrading.com>`
   - `NOTIFICATION_EMAIL` → `cbrito@dminttrading.com`
4. **Deploy** — en ~2 minutos tendrás `tu-proyecto.vercel.app` funcionando

**Opción B — Vercel CLI:**

```bash
npm i -g vercel
vercel login
vercel
# Sigue las indicaciones — copia las env vars en la dashboard
```

### 5. Conectar tu dominio dminttrading.com (10 min)

1. En Vercel → **Project → Settings → Domains** → Add `dminttrading.com`
2. Vercel te dirá qué registros DNS configurar (un A o CNAME)
3. En tu cPanel actual (zona DNS):
   - **Opción 1: dominio completo a Vercel**
     - Apuntar nameservers de `dminttrading.com` a los de Vercel
   - **Opción 2: solo dejar correo en cPanel + web en Vercel** (recomendado)
     - Agregar registro A: `@ → 76.76.21.21` (Vercel)
     - Agregar CNAME: `www → cname.vercel-dns.com`
     - Mantener registros MX de tu cPanel intactos (para que `info@` y `cbrito@` sigan funcionando)
4. Esperar propagación DNS (15 min – 24 h)
5. Vercel emitirá SSL automáticamente

### 6. Ver solicitudes en Supabase

- **Supabase Dashboard → Table Editor → contact_submissions**
- Filtrar por `status` (nuevo / contactado / cotizado / cerrado)
- Click derecho en cualquier fila para editar el status o agregar notas
- **Export → CSV** para descargar todo a Excel cuando quieras

---

## 🔧 Tareas comunes después del despliegue

**Cambiar el correo que recibe notificaciones:**
Vercel → Settings → Environment Variables → edita `NOTIFICATION_EMAIL` → Redeploy

**Agregar un nuevo campo al formulario:**
1. Edita `components/Contact.jsx` (UI)
2. Edita `app/api/contact/route.js` (validación + insert)
3. Edita el esquema en Supabase: `alter table contact_submissions add column nombre_campo text;`
4. Commit + push → Vercel re-despliega solo

**Bloquear spam:**
Si recibes spam, agrega un honeypot o reCAPTCHA. Para tu volumen (<20/mes) un honeypot simple basta.

---

## 🆘 Soporte

Si algo no funciona:
1. Revisar logs en Vercel → Project → Logs
2. Verificar que las env vars estén configuradas
3. Confirmar en Supabase que la tabla `contact_submissions` existe
4. En Resend → Logs → verificar que los emails se están enviando
