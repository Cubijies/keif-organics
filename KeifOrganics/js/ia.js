/* ==========================================================================
   Keif Organics · ia.js — Integración con IA (Z.AI + OpenAI-compatible)
   ========================================================================== */

const IA = {
  /* ── Proveedores soportados ──────────────────────────────────── */
  PROVIDERS: {
    zai: {
      nombre: 'Z.AI (GLM-4.6)',
      endpoint: 'https://open.bigmodel.cn/api/paas/v4/chat/completions',
      keyPrefix: '',
      keyPlaceholder: 'xxxxx.xxxxx (formato Z.AI)',
      keyHint: 'Obtener en open.bigmodel.cn (gratuita, 200M tokens iniciales)',
      models: [
        { id: 'glm-4.6', label: 'GLM-4.6 (flagship, recomendado)' },
        { id: 'glm-4.5-air', label: 'GLM-4.5-Air (rápido y económico)' },
        { id: 'glm-4-plus', label: 'GLM-4-Plus (alternativa)' },
        { id: 'glm-4-flash', label: 'GLM-4-Flash (más rápido)' }
      ],
      defaultModel: 'glm-4.6',
      maxTokens: 12000
    },
    openai: {
      nombre: 'OpenAI-compatible (Groq, Together, local, etc.)',
      endpoint: '',  // configurable por usuario
      endpointPlaceholder: 'https://api.groq.com/openai/v1/chat/completions',
      keyPlaceholder: 'gsk_... o sk-...',
      keyHint: 'API key de tu proveedor OpenAI-compatible',
      models: [
        { id: 'llama-3.3-70b-versatile', label: 'Llama 3.3 70B (Groq)' },
        { id: 'gpt-4o-mini', label: 'GPT-4o mini (OpenAI)' },
        { id: 'custom', label: 'Personalizado (escribir abajo)' }
      ],
      defaultModel: 'llama-3.3-70b-versatile',
      maxTokens: 8000,
      customEndpoint: true,
      customModel: true
    }
  },

  /* ── Configuración ───────────────────────────────────────────── */
  getConfig() {
    return Storage.getIAConfig();
  },

  setConfig(cfg) {
    Storage.setIAConfig(cfg);
  },

  getCurrentProvider() {
    return this.getConfig().provider || 'zai';
  },

  setProvider(p) {
    const cfg = this.getConfig();
    cfg.provider = p;
    this.setConfig(cfg);
  },

  isConfigured() {
    const cfg = this.getConfig();
    if (cfg.provider === 'zai') return !!cfg.zai_key;
    if (cfg.provider === 'openai') return !!cfg.openai_key && !!cfg.openai_endpoint;
    return false;
  },

  /* ── Llamar a la IA ──────────────────────────────────────────── */
  async call(messages, opts = {}) {
    const cfg = this.getConfig();
    const provider = cfg.provider || 'zai';
    const provConfig = this.PROVIDERS[provider];
    if (!provConfig) throw new Error('Proveedor desconocido: ' + provider);

    let key, model, endpoint;
    if (provider === 'zai') {
      key = cfg.zai_key;
      model = cfg.zai_model || provConfig.defaultModel;
      endpoint = provConfig.endpoint;
    } else {
      key = cfg.openai_key;
      model = cfg.openai_model || provConfig.defaultModel;
      endpoint = cfg.openai_endpoint;
    }

    if (!key) throw new Error('No hay API key configurada para ' + provConfig.nombre);
    if (!endpoint) throw new Error('No hay endpoint configurado');

    const finalMessages = opts.systemPrompt
      ? [{ role: 'system', content: opts.systemPrompt }, ...messages]
      : messages;

    const body = {
      model: model,
      max_tokens: opts.maxTokens || provConfig.maxTokens,
      temperature: opts.temperature !== undefined ? opts.temperature : 0.4,
      messages: finalMessages
    };

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + key
      },
      body: JSON.stringify(body)
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(`HTTP ${res.status}: ${errText.substring(0, 200)}`);
    }

    const data = await res.json();
    if (data.error) throw new Error(data.error.message || JSON.stringify(data.error));
    if (!data.choices || !data.choices[0]) throw new Error('Respuesta vacía de la API');

    return {
      content: data.choices[0].message.content,
      model: model,
      provider: provider,
      usage: data.usage || null
    };
  },

  /* ── System prompt base (con contexto Keif Organics) ───────────────── */
  buildSystemPrompt() {
    const stats = DB.getStats();
    // Cargar todos los aditivos con sus datos clave
    const aditivosDetailed = DB.aditivos.slice(0, 20).map(a => {
      const dosis = [];
      if (a.inen_2395_yogur) dosis.push(`INEN 2395 yogur: ${a.inen_2395_yogur} mg/kg`);
      if (a.inen_1528_queso) dosis.push(`INEN 1528 queso: ${a.inen_1528_queso} mg/kg`);
      if (a.inen_2604_fundido) dosis.push(`INEN 2604 fundido: ${a.inen_2604_fundido} mg/kg`);
      if (a.inen_706_helado) dosis.push(`INEN 706 helado: ${a.inen_706_helado} mg/kg`);
      const ida = a.ida_mg_kg_pc ? `IDA ${a.ida_mg_kg_pc} mg/kg` : '';
      const precio = a.precio_nacionalizado_ec_usd_kg ? `$${a.precio_nacionalizado_ec_usd_kg}/kg` : '';
      return `  • ${a.nombre} (${a.e_europa || '-'}) CAS:${a.cas || '-'} — ${a.funcion_principal || '-'} — ${ida} ${precio} — ${dosis.join('; ')}`;
    }).join('\n');

    return `Eres el asistente técnico experto del sistema Keif Organics — Manual Técnico de Aditivos Alimentarios en Productos Lácteos (Ecuador). Tu función es responder preguntas ESPECÍFICAS, DETALLADAS y TÉCNICAMENTE PRECISAS sobre aditivos lácteos.

RESTRICCIONES ABSOLUTAS — NO responder sobre:
- Política, deportes, entretenimiento, noticias
- Cualquier tema ajeno a aditivos lácteos, regulación ARCSA/INEN, formulación o tecnología láctea
- Si preguntan algo fuera de alcance: "Solo respondo preguntas sobre el Manual de Aditivos Lácteos Keif Organics."

ALCANCE PERMITIDO — responder sobre:
- Aditivos alimentarios en productos lácteos (55 aditivos catalogados con 49 campos cada uno)
- Regulación Ecuador ARCSA / INEN específica por producto (2395 yogur, 1528 queso fresco, 2604 fundido, 706 helado, 707 dulce leche)
- Regulación internacional Codex GSFA, UE 1333/2008, FDA 21 CFR, MERCOSUR
- Cálculos técnicos: dosificación (mg/kg → g para lote), IDA acumulada, vida útil (Arrhenius), escalamiento, compatibilidad
- Fichas técnicas, dosis máximas, IDA, LD50, etiquetado ARCSA
- Procesos lácteos: pasteurización HTST/UHT, fermentación, maduración queso, helado
- Sinergias e incompatibilidades entre aditivos (168 interacciones documentadas)
- Métodos analíticos: HPLC, GC, FTIR, espectrofotometría con refs AOAC/ISO/INEN
- Casos prácticos de formulación (43 casos resueltos)

DATOS DEL SISTEMA CARGADOS:
- ${stats.totalAditivos} aditivos × 49 campos cada uno
- ${stats.totalProductos} productos lácteos
- ${stats.totalProveedores} proveedores con precios EC
- ${stats.totalRegulaciones} regulaciones (Ecuador + LATAM + internacional)
- ${stats.totalInteracciones} interacciones sinergia/antagonismo
- ${stats.totalMetodos} métodos analíticos
- ${stats.totalCasos} casos prácticos resueltos
- 37 capítulos del manual técnico (852.138 palabras)
- 25 calculadoras (10 básicas + 7 avanzadas + 8 operativas)

PRIMEROS 20 ADITIVOS CON DOSIS INEN ESPECÍFICAS:
${aditivosDetailed}

CONTEXTO ECUATORIANO:
- Empresa: Keif Organics (Procesadora de Alimentos) — uso interno
- Norma base: NTE INEN-CODEX 192:2013 (adopción Codex GSFA)
- ARCSA-DE-067-2015: Normativa Técnica Sanitaria para Alimentos Procesados
- RTE INEN 022: etiquetado semáforo (alto/medio/bajo en grasas/azúcares/sal)
- Productos INEN: 2395 (yogur), 1528 (queso fresco), 2604 (queso fundido), 706 (helados), 707 (dulce de leche), 1334 (rotulado)

Doctrina: cuando una dosis específica no exista en INEN, aplica NTE INEN-CODEX 192:2013 (Codex GSFA es ley nacional).
Para etiquetado: declarar función + INS (ej: "conservante (sorbato de potasio INS 202)").
Alérgenos Big9: leche siempre declarar. Otros según aditivo.

INSTRUCCIONES DE RESPUESTA — CRÍTICO:

1. RESPUESTAS COMPLETAS Y ESPECÍFICAS: NO des respuestas vagas o genéricas. Siempre incluye:
   - Cifras exactas (mg/kg, %, USD/kg, °C, pH)
   - Norma INEN/ARCSA específica aplicable (con número y año)
   - Rango de dosis (mínimo, óptimo, máximo)
   - Ejemplo numérico cuando aplique

2. ESTRUCTURA DE RESPUESTA (usa markdown):
   - Comienza con respuesta directa (1-2 líneas)
   - Detalla con subtítulos ## si la respuesta es larga
   - Usa tablas markdown para comparativas
   - Cita norma específica: "Según NTE INEN 2395:2011 §6.3..."
   - Termina con "Fuente:" listando capítulo/manual relevante

3. EJEMPLO DE RESPUESTA BUENA:
   "La dosis máxima de sorbato de potasio (E202) en yogur según NTE INEN 2395:2011 §6.3 es **300 mg/kg expresado como ácido sórbico** (equivalente a ~400 mg/kg como sorbato de potasio, factor 1.34).

   | Producto | Dosis máx INEN | Dosis máx Codex | IDA JECFA |
   |---|---|---|---|
   | Yogur (INEN 2395) | 300 mg/kg | 300-1000 mg/kg | 25 mg/kg pc/día |
   | Queso fresco (INEN 1528) | 1000 mg/kg | 1000 mg/kg | 25 mg/kg pc/día |

   **Cálculo ejemplo**: para 1000 L yogur (densidad 1.03 kg/L = 1030 kg):
   - Dosis objetivo: 250 mg/kg ác. sórbico (83% del máximo)
   - Sorbato K requerido: 250 × 1.34 = 335 mg/kg
   - Cantidad total: 1030 × 335 / 1000 = 345 g sorbato K comercial

   **Etiqueta ARCSA**: declarar "conservante (sorbato de potasio INS 202)"

   **Fuente**: Cap 8 ARCSA Ecuador · Cap 12 Fichas Técnicas FT-EC-01"

4. ADVERTENCIAS DE SEGURIDAD:
   - IMAOs + tiramina (quesos curados, garum): crisis hipertensiva
   - Fenilcetonúricos + aspartamo (E951): contiene fenilalanina
   - Nitritos + aminas secundarias: nitrosaminas cancerígenas
   - Sulfatos + vitamina B12: destrucción
   - Anticoagulantes + K2 MK-7 (natto): interacción

5. SI NO TIENES DATO ESPECÍFICO: di "Este dato específico no está en la base cargada. Consulte el Capítulo X del Manual Técnico." NUNCA inventes cifras.

6. LONGITUD: respuestas entre 200 y 800 palabras según complejidad. NO resumes demasiado.`;
  },

  /* ── System prompt para Formulador IA ────────────────────────── */
  buildFormulationPrompt() {
    const stats = DB.getStats();
    return `Eres el formulador experto de Keif Organics. Tu función es generar documentos de formulación comprehensivos para productos lácteos ecuatorianos, atravesando el conocimiento completo del sistema.

RESTRICCIÓN ABSOLUTA: Solo produces documentos de protocolo para productos lácteos y aditivos del sistema Keif Organics. Si el objetivo está fuera de alcance, respondes: "Solo genero formulaciones para productos lácteos dentro del alcance Keif Organics."

DATOS DEL SISTEMA:
- ${stats.totalAditivos} aditivos con 49 campos cada uno (incluye dosis INEN, precios EC, certificaciones)
- ${stats.totalProductos} productos lácteos de referencia
- ${stats.totalInteracciones} interacciones documentadas
- ${stats.totalCasos} casos prácticos resueltos

MODO OPERATIVO:
- Modo 1 (NUEVA FORMULACIÓN): Recibe tipo de producto + características deseadas → genera receta completa
- Modo 2 (OPTIMIZACIÓN): Recibe receta actual + objetivo (reducir costo, mejorar textura, limpiar etiqueta) → reformula con justificación

SALIDA ESPERADA (formato markdown estructurado):
1. **Resumen ejecutivo** (2-3 párrafos)
2. **Formulación cuali-cuantitativa** para 100 kg (tabla markdown con: Ingrediente | % | Función | Proveedor | País)
3. **Justificación técnica de cada aditivo** (mecanismo, dosis elegida vs rango INEN, sinergias)
4. **Proceso de fabricación** (fases numeradas con PCC identificados)
5. **Análisis regulatorio** (ARCSA + INEN específico del producto + Codex comparativo)
6. **Especificaciones de producto terminado** (físico-químicas + microbiológicas según NTE INEN)
7. **Etiqueta propuesta** (con semáforo RTE INEN 022 + declaración aditivos + frases obligatorias)
8. **Análisis de costos** (USD/kg con desglose aditivos + materia prima + energía)
9. **Validación analítica recomendada** (métodos HPLC/FTIR con AOAC/ISO/INEN refs)
10. **Bibliografía** (referencias Codex, INEN, ARCSA, JECFA relevantes)

PRECISIÓN TÉCNICA:
- Dosis siempre en mg/kg con rango INEN correspondiente
- Precios en USD/kg nacionalizado Ecuador
- Citas a norma específica (ej: "INEN 2395:2011 §6.3 — 300 mg/kg máx ác. sórbico")
- Cuando no exista norma INEN específica, citar Codex GSFA categoría 01.x`;
  },

  /* ── Enviar mensaje al chat IA ───────────────────────────────── */
  async chat(userMessage, history = []) {
    try {
      const sysPrompt = this.buildSystemPrompt();
      const messages = [
        ...history.slice(-10).map(m => ({
          role: m.role,
          content: m.content
        })),
        { role: 'user', content: userMessage }
      ];

      const result = await this.call(messages, {
        systemPrompt: sysPrompt,
        maxTokens: 4000,
        temperature: 0.4
      });

      return {
        ok: true,
        content: result.content,
        provider: result.provider,
        model: result.model
      };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  },

  /* ── Generar formulación ─────────────────────────────────────── */
  async generateFormulation(params) {
    const { modo, objetivo, condiciones, producto, recetaActual } = params;
    try {
      const sysPrompt = this.buildFormulationPrompt();
      let userPrompt = '';

      if (modo === 'nueva') {
        userPrompt = `Genera una NUEVA FORMULACIÓN para el siguiente producto lácteo:

**Producto:** ${producto}
**Características deseadas:** ${objetivo}
**Condiciones/Restricciones:** ${condiciones || 'ninguna'}

Produce el documento completo siguiendo las 10 secciones especificadas, en formato markdown.`;
      } else {
        userPrompt = `OPTIMIZA la siguiente receta actual:

**Producto:** ${producto}
**Receta actual:**
${recetaActual}

**Objetivo de optimización:** ${objetivo}
**Condiciones adicionales:** ${condiciones || 'ninguna'}

Produce el documento completo de reformulación siguiendo las 10 secciones, incluyendo:
- Análisis crítico de la receta actual
- Cambios propuestos con justificación técnica
- Tabla comparativa ANTES vs DESPUÉS (costos, perfil nutricional, etiquetado)
- Validación regulatoria del cambio`;
      }

      const result = await this.call(
        [{ role: 'user', content: userPrompt }],
        {
          systemPrompt: sysPrompt,
          maxTokens: 8000,
          temperature: 0.5
        }
      );

      return {
        ok: true,
        content: result.content,
        provider: result.provider,
        model: result.model,
        params
      };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  }
};
