# Native Garden Planner (MVP)

Versión mínima funcional inspirada en las capturas de referencia.

## Qué funciona

- **Login / Registro de usuarios** (persistencia con `localStorage`)
- **Menú de navegación** entre las secciones principales
- **Catálogo de plantas** con filtros básicos (búsqueda, tipo, zona, sol)
- **Registro de espacio / Sun Analysis** (simulación de horas de sol según obstáculos)
- Páginas de **Diseño** y **Recomendaciones** (estructura visual lista para extender)

## Cómo abrir

1. Descomprime el ZIP.
2. Abre `index.html` con un servidor local (recomendado) o directamente en el navegador.

### Con Live Server / Cursor / VS Code
- Click derecho en `index.html` → Open with Live Server  
  o usa la extensión "Live Server".

### Con Python (rápido)
```bash
cd native-garden-planner
python -m http.server 5500
```
Luego ve a `http://localhost:5500`

## Flujo de prueba

1. Ve a **Sign up** (`register.html`) y crea una cuenta.
2. Se guarda el usuario y te redirige al catálogo.
3. Navega por el menú: Catalog → Plan a Garden → Design → Recommendations.
4. Cierra sesión y vuelve a entrar con las mismas credenciales.

## Estructura

```
native-garden-planner/
├── index.html          ← Login
├── register.html       ← Registro
├── css/styles.css      ← Estilos (tema verde)
├── js/auth.js          ← Lógica de usuarios + sesión
└── pages/
    ├── catalog.html
    ├── garden-bed.html
    ├── design.html
    └── recommendations.html
```

## Notas para continuar en Cursor

- El editor de diseño (canvas) está como placeholder. Puedes integrar **Konva.js** o **Fabric.js**.
- Las contraseñas se guardan en texto plano (solo demo). En producción usa bcrypt + backend.
- Los datos de plantas están hardcodeados. Fácil de mover a un JSON o API.
- El diseño visual sigue la paleta verde y el layout de las imágenes de referencia.

## Stack

HTML + CSS + JavaScript vanilla (sin frameworks). Fácil de migrar a React/Vite si lo necesitas.