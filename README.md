# 🐾 VetControl — Dashboard Financiero Veterinario

Dashboard financiero para clínicas veterinarias con múltiples sedes. Desarrollado con React + Vite.

## ✨ Funcionalidades

- 📊 **Dashboard** — Balance en tiempo real: hoy, semana, mes
- 📋 **Movimientos** — Tabla completa con filtros por período
- ➕ **Registrar** — Formulario para ingresos/egresos manuales
- 🏥 **Sedes** — Comparativo Sede A vs Sede B
- 🔔 **Alertas** — Alertas automáticas por umbrales financieros
- 🔗 **Google Sheet** — Conexión directa para datos reales
- 💬 **WhatsApp** — Configuración de alerta nocturna
- 📱 **Responsive** — Navegación inferior en móvil

---

## 🚀 Despliegue en GitHub + Vercel

### Paso 1 — Subir a GitHub

1. Ve a [github.com](https://github.com) e inicia sesión (o crea cuenta)
2. Clic en **"New repository"** (botón verde +)
3. Nombre: `vetcontrol`
4. Visibilidad: **Public** (necesario para Vercel gratuito)
5. Clic en **"Create repository"**

Luego en tu computador (Terminal / CMD):

```bash
# Instala las dependencias primero
npm install

# Inicializa Git en la carpeta del proyecto
git init
git add .
git commit -m "🐾 VetControl — versión inicial"

# Conecta con GitHub (reemplaza TU-USUARIO con tu usuario de GitHub)
git remote add origin https://github.com/TU-USUARIO/vetcontrol.git
git branch -M main
git push -u origin main
```

---

### Paso 2 — Desplegar en Vercel

1. Ve a [vercel.com](https://vercel.com) e inicia sesión con tu cuenta de **GitHub**
2. Clic en **"Add New... → Project"**
3. Busca y selecciona el repositorio `vetcontrol`
4. Vercel detecta automáticamente que es un proyecto **Vite**
5. Configuración (ya viene correcta):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Clic en **"Deploy"**
7. En ~1 minuto tendrás tu URL: `vetcontrol.vercel.app`

---

### Paso 3 — Actualizar el proyecto en el futuro

Cuando hagas cambios al código:

```bash
git add .
git commit -m "descripción del cambio"
git push
```

Vercel detecta el push automáticamente y re-despliega en ~30 segundos. 🎉

---

## 💻 Desarrollo local

```bash
npm install
npm run dev
```

Abre http://localhost:5173

---

## 🗂 Estructura del proyecto

```
vetcontrol/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── src/
    ├── main.jsx
    ├── App.jsx
    └── VetDashboard.jsx   ← componente principal
```

---

## 🔗 Conectar Google Sheet

1. Abre tu Google Sheet
2. Archivo → Compartir → **"Cualquier persona con el link puede ver"**
3. Copia el ID de la URL (entre `/d/` y `/edit`)
4. En la app, ve a **Conexión** → pega el ID → Conectar

Estructura del Sheet:

| A fecha | B tipo | C categoria | D descripcion | E sede | F valor | G responsable |
|---------|--------|-------------|---------------|--------|---------|---------------|
| 2026-05-22 | ingreso | Consulta médica | Consulta Rocky | A | 85000 | Dr. Juan |

---

## 📱 Vista móvil

La app tiene navegación inferior automática en pantallas pequeñas. Puedes añadirla a la pantalla de inicio del celular desde el navegador (Chrome/Safari → "Añadir a pantalla de inicio").
