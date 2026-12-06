# Imposter v2.1.0 — Sitio Web Oficial

Landing page comercial y punto oficial de descarga de **Imposter**, un *party game* cyber-arcade de deducción social para grupos de **3 a 15 jugadores** (modos **Pass & Play** presencial y **Salas Online** con código de 4 letras y QR).

---

## Características principales del sitio

- **Inicio (`/`)**
  - **Hero principal:** propuesta de valor, acceso directo a la **Edición Fundador ($9.80 USD)** y descarga gratuita de la app para Android, junto con el contador dinámico de cupos de la Etapa 1 (`47 de 100`).
  - **Modos, catálogo y roles:** presentación en formato *Bento* de *Pass & Play*, *Salas Online*, *Escáner Biométrico Despejado*, las **12 categorías (+610 palabras)** (3 base gratuitas y 9 exclusivas PRO incluyendo *Criollo VE* y *Fiesta +18* con PIN) y roles especiales (*Pista Camaleón*, *El Bufón*, *Modo Cómplice / Caos*, *Última Oportunidad* y *Eventos Relámpago*).
  - **Experiencia limpia y patrocinio interno:** explicación del modelo libre de anuncios invasivos de terceros y acceso directo al portal de marcas aliadas.
  - **Reglas en 4 pasos y ocasiones de uso:** guía visual rápida para empezar una partida en menos de un minuto.
  - **Descarga oficial Android (`v2.1.0`):** enlace directo al APK (`Imposter-v2.1.0.apk`), aviso de futura Web App (PWA), guía de instalación en 3 pasos y sección de preguntas frecuentes (incluyendo el seguimiento directo de licencia por cambio de dispositivo).
  - **Edición Fundador Vitalicio vs. Acceso Gratuito:** comparativa de planes, barra de progreso de cupos (`#001 al #100`), formulario de reserva con generación de código provisional (`IMP-F048`), selector de método de pago (**Pago Móvil** y **Binance**), copia de ficha y envío directo por WhatsApp.
- **Publicidad y Alianzas (`#/publicidad`)**
  - Página independiente accesible desde la barra superior (al lado de **Fundador**), desde la tarjeta de marcas aliadas en el inicio y desde el pie de página.
  - Detalla las ventajas de pautar dentro del juego, 4 formatos de patrocinio disponibles y un generador de *brief* rápido conectado al WhatsApp de la especialista en marketing.
- **Términos y Condiciones (`#/terminos`)**
  - Página dedicada con las 5 cláusulas oficiales de la licencia Fundador.

---

## Efectos visuales y sistema de sonido

- **Cursor eléctrico interactivo (`LightningCursor`):** rayos ramificados, estela luminosa, chispas y ondas expansivas al hacer clic que se intensifican sobre botones y tarjetas destacadas (respeta `prefers-reduced-motion`).
- **Animaciones y micro-interacciones (`motion/react`):** efecto *parallax* en la grilla del Hero, decodificación tipográfica (`CipherText`), botones magnéticos (`MagneticWrap`), contadores animados al hacer scroll (`AnimatedCounter`), tarjetas con iluminación reactiva al puntero y barra superior de progreso de lectura.
- **Motor de sonido ciber-arcade (`src/utils/sfx.ts`):**
  - Sintetizado 100% con **Web Audio API** (sin archivos de audio externos ni dependencias de red).
  - Desbloqueo automático desde el primer clic o toque del usuario.
  - Descargas eléctricas sincronizadas con los clics del rayo, microtonos suaves al pasar sobre elementos interactivos, efectos de confirmación y fondo ambiental tenue.
  - Interruptor de activación/silencio sincronizado en el menú superior, Hero y pie de página (preferencia guardada en `localStorage`).

---

## Canales oficiales y configuración de datos

Toda la información comercial, enlaces y textos clave están centralizados en `src/data/gameData.ts`:

- **Descarga Android APK (`v2.1.0`):** configurado en `ANDROID_DOWNLOAD`.
- **WhatsApp Fundador (Edición Fundador — Pago Móvil y Binance):** `+58 424 112 0138` (`OFFICIAL_CONTACTS.founderWhatsappUrl`).
- **WhatsApp Especialista en Marketing (Publicidad y Alianzas):** `+58 424 313 0249` (`OFFICIAL_CONTACTS.marketingWhatsappUrl`).
- **Cupos de Etapa 1:** `FOUNDER_STATS` (`claimedSlots` / `totalSlots`).

> Para actualizar el número de cupos reservados, la versión del APK o los enlaces de contacto, basta con editar `src/data/gameData.ts`.

---

## Stack tecnológico

- **Framework:** React 19 + TypeScript
- **Bundler:** Vite
- **Estilos:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animaciones:** Motion (`motion/react`)
- **Iconografía:** Lucide React (`lucide-react`)
- **Audio:** Web Audio API nativo

---

## Estructura del proyecto

```text
├── index.html                   # Metadatos SEO, fuentes y entrada HTML
├── metadata.json                # Nombre y descripción de la aplicación
├── package.json                 # Dependencias y scripts de Vite/TypeScript
├── vite.config.ts               # Configuración de Vite y Tailwind
└── src/
    ├── App.tsx                  # Enrutamiento por hash (#/publicidad, #/terminos) y vistas
    ├── index.css                # Tema cyber-arcade, tipografía y utilidades visuales
    ├── main.tsx                 # Punto de montaje de React
    ├── data/
    │   └── gameData.ts          # Textos, catálogo, FAQ, cupos, términos y contactos
    ├── utils/
    │   └── sfx.ts               # Motor de sonido Web Audio API y SoundProvider
    └── components/
        ├── Navbar.tsx           # Barra superior fija + menú móvil + control de sonido
        ├── HeroSection.tsx      # Portada principal con parallax y CTA Fundador
        ├── FeaturesAndRules.tsx # Modos, catálogo, roles, patrocinio y reglas
        ├── DownloadSection.tsx  # Descarga Android APK, guía de instalación y FAQ
        ├── FounderSection.tsx   # Planes, reserva Fundador y tarjetas de contacto
        ├── AdvertisingPage.tsx  # Página completa de Publicidad y brief por WhatsApp
        ├── TermsPage.tsx        # Página de Términos y Condiciones
        ├── Footer.tsx           # Pie de página con enlaces y control de sonido
        ├── LightningCursor.tsx  # Canvas de rayos y chispas en cursor y clics
        ├── CipherText.tsx       # Efecto de decodificación tipográfica
        ├── MagneticWrap.tsx     # Envoltorio magnético suave para CTAs
        └── AnimatedCounter.tsx  # Contadores numéricos animados con scroll
```

---

## Instalación y uso local

Requisitos: **Node.js 18+** y `npm` (o `bun`).

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo (puerto 3000)
npm run dev

# 3. Verificar tipos de TypeScript
npm run lint

# 4. Generar build de producción (carpeta dist/)
npm run build

# 5. Previsualizar el build de producción
npm run preview
```

---

## Cómo subir cambios a GitHub

```bash
git add .
git commit -m "Actualiza sitio web Imposter v2.1.0 con página de Publicidad y motor de sonido"
git push origin main
```
