# Keif Organics — Manual Técnico de Aditivos Lácteos

**Sistema integral de documentación técnica + base de datos + calculadoras + asistente IA para la industria láctea ecuatoriana.**

PWA 100% funcional sin servidor (HTML5 + CSS3 + JavaScript ES6 vanilla), instalable, funciona offline.

## 📊 Contenido

- **37 capítulos** del Manual Técnico (852.138 palabras · 5,4 MB)
- **55 aditivos** catalogados con 49 campos cada uno (Matriz Excel)
- **168 interacciones** sinergia/antagonismo documentadas
- **15 productos lácteos** con composición típica
- **30 regulaciones** (Ecuador ARCSA/INEN + LATAM + internacional)
- **20 proveedores** con precios nacionalizados Ecuador
- **20 métodos analíticos** con referencias AOAC/ISO/INEN
- **43 casos prácticos** navegables (10 Excel + 18 CALC + 12 planta + 3 VUE)
- **25 calculadoras** operativas (10 básicas + 7 avanzadas + 8 operativas)
- **8 herramientas** de análisis de decisiones (FODA, Ishikawa, Pareto, KPIs...)
- **8 reportes operativos** con Chart.js + exportación CSV/JSON/HTML/PDF
- **Asistente IA** (Z.AI GLM-4.6 + OpenAI-compatible)
- **Formulador IA** (nueva formulación + optimización de recetas)
- **Glosario** con 350 términos ES/EN
- **Bibliografía** con 443 DOIs

## 🚀 Cómo usar

### 1. Iniciar servidor local

```bash
cd proalim
python3 -m http.server 8090
```

Abrir en navegador: **http://localhost:8090**

### 2. Instalar como app (PWA)

Al servir por HTTPS (o localhost), el navegador ofrecerá "Instalar aplicación". Funciona offline tras la primera carga.

### 3. Configurar Asistente IA

1. Ir a **Asistente IA** (sidebar)
2. Seleccionar proveedor: **Z.AI** (recomendado, gratuita)
3. Obtener API key en https://open.bigmodel.cn (200M tokens iniciales gratis)
4. Pegar key en el campo y guardar
5. Listo para consultar

## 🏗️ Estructura

```
proalim/
├── index.html              # App shell
├── manifest.json           # PWA metadata
├── service-worker.js       # Cache offline (v1.2-f4)
├── README.md               # Este archivo
│
├── css/                    # 6 hojas de estilo
│   ├── tokens.css          # Variables CSS (paleta azul Keif Organics)
│   ├── layout.css          # Topbar + sidebar + main
│   ├── components.css      # Cards, badges, tabs, callouts
│   ├── academic-doc.css    # Documento tipo paper científico
│   ├── print.css           # Modo impresión
│   └── responsive.css      # Mobile-first
│
├── js/                     # Lógica modular
│   ├── app.js              # Orquestador + routing
│   ├── data.js             # Carga JSONs + DB API
│   ├── search.js           # Buscador fuzzy (177 entradas)
│   ├── storage.js          # LocalStorage CRUD
│   ├── markdown.js         # Renderer markdown + KaTeX + cross-refs
│   ├── ia.js               # Integración Z.AI + OpenAI
│   ├── utils.js            # Helpers compartidos
│   ├── calcs/
│   │   ├── basics.js       # 10 calculadoras básicas
│   │   ├── advanced.js     # 7 calculadoras avanzadas
│   │   ├── operativas.js   # 8 herramientas operativas
│   │   └── analisis.js     # 8 herramientas análisis
│   └── pages/
│       ├── dashboard.js    # Dashboard con KPIs + Chart.js
│       ├── aditivos.js     # BD 55 aditivos × 49 campos
│       ├── productos.js    # 15 productos lácteos
│       ├── sinergias.js    # 168 interacciones + gráfico top
│       ├── cap.js          # Lector 37 caps + markdown + KaTeX
│       ├── busqueda.js     # Búsqueda global
│       ├── calc.js         # Índice calculadoras
│       ├── casos.js        # 43 casos prácticos
│       ├── reportes.js     # 8 reportes con Chart.js
│       ├── ia.js           # Asistente IA chat
│       ├── formulador.js   # Formulador IA
│       └── placeholders.js # Páginas regulatorio/glosario
│
├── data/                   # 12 JSONs (672 KB)
│   ├── aditivos.json       # 55 × 49 campos (103 KB)
│   ├── productos.json      # 15 productos (87 KB)
│   ├── proveedores.json    # 20 proveedores (47 KB)
│   ├── regulaciones.json   # 30 regulaciones (186 KB)
│   ├── interacciones.json  # 168 interacciones (151 KB)
│   ├── metodos_analiticos.json
│   ├── procesos.json
│   ├── calculos_tipo.json
│   ├── precios_mercado.json
│   ├── casos_practicos.json # 43 casos (34 KB)
│   ├── dosificacion.json
│   └── caps_meta.json      # Metadata 37 caps
│
├── content/
│   └── caps/               # 37 capítulos markdown (5,4 MB)
│       ├── cap-01.md       # Bioquímica Conservantes
│       ├── cap-02.md       # Bioquímica Estabilizantes
│       ├── ...
│       └── cap-37.md       # Bibliografía Consolidada
│
└── assets/
    └── icons/              # PWA icons
        ├── icon.svg
        ├── icon-192.png
        ├── icon-512.png
        ├── icon-180.png    # apple-touch
        └── icon-32.png     # favicon
```

## 🎨 Diseño

### Paleta

| Color | Hex | Uso |
|---|---|---|
| **Keif Organics azul** | `#467375` | Color primario |
| Keif Organics claro | `#355759` | Hover |
| Keif Organics pale | `#EEFBFC` | Fondos activos |
| **Verde lácteo** | `#5B9C7A` | Callouts OK / sinergias |
| Ámbar | `#B07820` | Callouts PCC / advertencias |
| Danger | `#dc3545` | Errores / antagonismos |
| Surface | `#F8F6F1` | Fondo papel crema |
| Ink | `#1A1A18` | Texto principal |

### Tipografía

- **Lora** (serif) — títulos display
- **Inter** (sans-serif) — cuerpo
- **JetBrains Mono** — código y datos técnicos

### Layout

- **Topbar** fija 56px (azul Keif Organics)
- **Sidebar** 260px (crema) con árbol Volúmenes→Capítulos
- **Main** con page-header (eyebrow + title + desc) + cards
- **Responsive** mobile-first (breakpoint 768px)
- **Modo print** completo para protocolos y fichas

## 🧮 Calculadoras disponibles

### Básicas (10)
1. Dosificación
2. Conversión de unidades (mg/kg ↔ % ↔ ppm)
3. Diluciones (C₁V₁=C₂V₂)
4. IDA con alertas SEGURO/ALERTA/PELIGRO
5. Vida útil (Arrhenius)
6. Rendimiento
7. Punto de equilibrio
8. Escalamiento de fórmulas
9. Compatibilidad de aditivos
10. Concentración (ppm/molaridad/normalidad)

### Avanzadas (7)
11. IDA con escenarios P/M/Crítico
12. Formulador inverso (12 reglas producto+textura)
13. Sustitución inteligente (10 pares con factor)
14. Escalamiento con factores por equipo (6 combinaciones)
15. Arrhenius + Q10 dual
16. Optimización por costo (3 escenarios)
17. Matriz compatibilidad 10×10

### Operativas (8)
18. Calculadora de batch
19. Mermas en planta
20. Rendimiento de proceso (14 KPIs)
21. Planificador semanal
22. Bitácora de turno
23. Punto equilibrio avanzado
24. Generador de reportes
25. Configuración central

## 📊 Herramientas de análisis (8)

1. Matriz multicriterio (6 criterios × 5 alternativas)
2. Análisis FODA (con estrategias FO/DO/FA/DA)
3. Análisis de riesgos (P×I con clasificación Alto/Medio/Bajo)
4. Diagrama Ishikawa (6M)
5. 5 Por Qué (causa raíz encadenada)
6. Pareto 80/20 (con % acumulado)
7. Benchmarking (8 indicadores vs estándar/mejor)
8. Panel de KPIs (12 indicadores en 6 categorías)

## 📋 Reportes operativos (8)

Cada reporte incluye: formulario + KPIs + gráfico Chart.js + exportación.

| Reporte | Grupo | Gráfico |
|---|---|---|
| Producción | Operación | Bar por producto |
| Calidad | Operación | Doughnut cumple/NC |
| Económico | Operación | Horizontal bar por categoría |
| Regulatorio | Cumplimiento | Bar por norma |
| Inventario | Operación | Bar comparativo stock vs mínimo |
| Capacitación | Personal | Bar por tema |
| Seguridad | Personal | Doughnut por tipo incidente |
| Ambiental | Cumplimiento | Line dual agua/energía |

## 🤖 Asistente IA

### Proveedores soportados

- **Z.AI (GLM-4.6)** — recomendado, gratuita (200M tokens iniciales)
  - Modelos: GLM-4.6, GLM-4.5-Air, GLM-4-Plus, GLM-4-Flash
  - Endpoint: `https://open.bigmodel.cn/api/paas/v4/chat/completions`
  - Obtener key: https://open.bigmodel.cn
- **OpenAI-compatible** — configurable
  - Compatible con: Groq (Llama 3.3 70B), Together, OpenAI, local (Ollama, vLLM)
  - Endpoint configurable por el usuario

### Formulador IA

Genera documentos de formulación comprehensivos para productos lácteos ecuatorianos:
- **Modo nueva formulación**: input producto + características → receta completa 100 kg
- **Modo optimización**: input receta actual + objetivo → reformulación con justificación

Output (10 secciones):
1. Resumen ejecutivo
2. Formulación cuali-cuantitativa 100 kg
3. Justificación técnica de cada aditivo
4. Proceso de fabricación con PCC
5. Análisis regulatorio ARCSA/INEN/Codex
6. Especificaciones producto terminado
7. Etiqueta propuesta (semáforo RTE INEN 022)
8. Análisis de costos USD/kg
9. Validación analítica recomendada
10. Bibliografía

## 📱 PWA Features

- ✅ Instalable como app (manifest.json)
- ✅ Offline (service worker cachea 38 archivos)
- ✅ Responsive mobile-first
- ✅ Accesibilidad WCAG 2.1 AA básica
- ✅ Modo print para protocolos y fichas
- ✅ Respeta `prefers-reduced-motion`

## 🔒 Privacidad

- **100% local**: todos los datos se guardan en LocalStorage del navegador
- **Sin tracking**: no se envían datos a terceros
- **Solo la IA envía datos**: cuando configuras tu API key, las preguntas se envían directamente al proveedor (Z.AI u OpenAI-compatible) sin pasar por servidores intermedios

## 📦 Stack técnico

- **HTML5** semántico
- **CSS3** con variables CSS y grid/flexbox
- **JavaScript ES6** vanilla (sin frameworks, sin build)
- **Chart.js 4.4.0** (CDN) para gráficos
- **KaTeX 0.16.9** (CDN) para fórmulas matemáticas
- **Google Fonts**: Lora + Inter + JetBrains Mono
- **Service Worker** para PWA offline

## 📝 Licencia

Uso interno Keif Organics S.A. — Procesadora de Alimentos, Ecuador.

## 🔄 Versiones

- **v1.0** (Jul 2026): MVP — Dashboard + BD + 5 caps demo
- **v1.1** (Jul 2026): F3 — 25 calculadoras + 37 caps + 8 herramientas análisis
- **v1.2** (Jul 2026): F4 — 8 reportes operativos + 43 casos prácticos + dashboard enriquecido + gráficos

---

**Keif Organics** · Procesadora de Alimentos · Ecuador · 2026
