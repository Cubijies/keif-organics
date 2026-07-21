## Capítulo 17: Manual de Formulación

# MANUAL DE FORMULACIÓN CON ADITIVOS PARA PRODUCTOS LÁCTEOS
## Casos Prácticos Resueltos Paso a Paso

**Documento 12 de la serie técnica «Aditivos en Productos Lácteos»**
**Volumen IV — Cap. 35: Manual de Formulación Industrial**
**Nivel: posgrado / planta industrial**
**Fecha de elaboración:** junio de 2026 · Zona horaria de referencia: America/Guayaquil

---

> **AVISO TÉCNICO-LEGAL.** Este manual tiene fines formativos y de referencia de ingeniería. Las dosis, límites máximos y condiciones de uso de aditivos alimentarios cambian con el tiempo y difieren entre jurisdicciones. **Verifique siempre la normativa vigente** (Codex Alimentarius CXS 192-1995 GSFA, Reglamento (UE) 1333/2008 y modificatorias, 21 CFR FDA, NTE INEN y resoluciones ARCSA aplicables) **antes de cualquier uso industrial.** Los precios y costos son rangos de referencia ilustrativos (no cotizaciones) y deben actualizarse con proveedores locales. Las marcas comerciales se omiten o se citan a título genérico.

---

## TABLA DE CONTENIDO

1. **Marco general de formulación y tablas de referencia**
2. **Caso 1 — Yogur bebible de fresa (10.000 L)**
3. **Caso 2 — Helado de chocolate premium (5.000 L)**
4. **Caso 3 — Queso procesado para rebanar (1.000 kg) y Caso 4 — Bebida láctea UHT saborizada (50.000 L)**
5. **Caso 5 — Queso crema untable (500 kg) y Caso 6 — Dulce de leche industrial (1.000 kg)**
6. **Caso 7 — Leche condensada azucarada (800 kg) y Caso 8 — Mantequilla con sal (200 kg)**
7. **Caso 9 — Postre lácteo tipo flan (300 kg) y Caso 10 — Yogur griego (2.000 kg)**
8. **Apéndices: memorias de cálculo, glosario ES/EN, fichas de aditivos y cierre técnico-legal**

---

# 1. MARCO GENERAL DE FORMULACIÓN Y TABLAS DE REFERENCIA

## 1.1. Propósito y alcance

Este manual desarrolla **diez (10) casos prácticos completos** de formulación con aditivos para productos lácteos, cada uno resuelto **paso a paso** con todos los cálculos detallados, memorias de balance de masa, soluciones madre, puntos de adición, controles, análisis económico y validación. El nivel es de posgrado / ingeniero de planta, y se emplea **español técnico** con el equivalente en inglés entre paréntesis la primera vez que aparece cada término.

El documento se apoya en los datos regulatorios y cinéticos ya consolidados y verificados en los documentos previos de la serie (Atlas de Compatibilidad, Capítulos por producto, Índice, Bibliografía e Interacciones aditivo-proceso). Las referencias bibliográficas remiten a la **Bibliografía Consolidada (Documento 10)** mediante códigos `[BIB-37-###]` cuando aplica.

## 1.2. Convenciones de cálculo (general formulae)

A lo largo del manual se aplican las siguientes fórmulas generales:

**(F-1) Masa de un batch a partir de volumen y densidad:**

$$ m_{batch} = V \cdot \rho $$

donde $V$ es el volumen (L) y $\rho$ la densidad de la mezcla (kg/L). Para mezclas lácteas la densidad típica es 1,03–1,10 kg/L según sólidos.

**(F-2) Masa de un ingrediente o aditivo por porcentaje másico:**

$$ m_i = m_{batch} \cdot \frac{\%_i}{100} $$

**(F-3) Dosis en mg/kg (ppm) a masa de aditivo:**

$$ m_{aditivo}(g) = \frac{m_{batch}(kg) \cdot D(mg/kg)}{1000} $$

**(F-4) Sólidos totales de una mezcla (regla de mezcla / mass balance):**

$$ ST_{mezcla} = \frac{\sum_i m_i \cdot ST_i}{\sum_i m_i} \times 100\,(\%) $$

**(F-5) Overrun (incorporación de aire en helados):**

$$ Overrun(\%) = \frac{\rho_{mix} - \rho_{helado}}{\rho_{helado}} \times 100 = \frac{V_{helado} - V_{mix}}{V_{mix}} \times 100 $$

**(F-6) Rendimiento de proceso:**

$$ \eta(\%) = \frac{m_{producto\ terminado}}{m_{entradas}} \times 100 $$

**(F-7) Concentración de solución madre (stock solution):**

$$ C(\%\,m/v) = \frac{m_{soluto}(g)}{V_{solución}(mL)} \times 100 $$

**(F-8) Punto de congelación de mezclas (depresión crioscópica, freezing point depression):** se estima por el método de equivalentes de sacarosa (sucrose equivalence) sobre la fase acuosa.

## 1.3. Clasificación de los aditivos empleados por función

**[TAB-001] Clasificación funcional de aditivos lácteos (functional classification)**

| **Clase funcional** | **Función tecnológica** | **Ejemplos (E-número)** | **Productos lácteos típicos** |
|---|---|---|---|
| Estabilizantes/espesantes (stabilizers/thickeners) | Retener agua, dar cuerpo, evitar sinéresis | Pectina E440, almidón modificado E1442, gelatina, goma guar E412, goma garrofín E410, CMC E466, carragenina E407 | Yogur, bebidas, postres, helados |
| Emulsionantes (emulsifiers) | Estabilizar interfase grasa-agua, batido | Mono/diglicéridos E471, lecitina E322, ésteres E472a-e | Helados, dulce de leche, cremas |
| Sales fundentes (emulsifying salts) | Intercambio iónico, peptización de caseína | Citrato trisódico E331, fosfatos E339-E341, polifosfatos E450-E452 | Queso procesado |
| Reguladores de acidez (acidity regulators) | Ajuste de pH | Ácido cítrico E330, citratos E331-E333, ácido láctico E270, bicarbonato E500 | Bebidas, dulce de leche, queso crema |
| Conservantes (preservatives) | Inhibir mohos/levaduras/bacterias | Sorbato de potasio E202, benzoato de sodio E211, natamicina E235, nisina E234 | Queso crema, bebidas, dulce de leche |
| Antioxidantes (antioxidants) | Retardar oxidación de grasa | BHA E320, BHT E321, tocoferoles E306-E309, ascorbato E301 | Mantequilla, grasa butírica |
| Colorantes (colorants) | Color | β-caroteno E160a, annato/bixina E160b, rojo remolacha E162, carmín E120, caramelo E150 | Mantequilla, flan, bebidas, helado |
| Aromatizantes (flavorings) | Sabor/aroma | Aromas naturales/idénticos al natural (fresa, chocolate, vainilla) | Todos |
| Edulcorantes (sweeteners) | Dulzor sin/bajo aporte calórico | Sucralosa E955, esteviol E960, acesulfame K E950 | Versiones "light" |
| Vitaminas/minerales (fortificants) | Fortificación | Vitaminas A, D, C; sales de calcio | Bebidas UHT, leches |


## 1.4. Dosis máximas por producto lácteo (maximum permitted levels)

Los valores siguientes son **referenciales** (Codex GSFA CXS 192-1995, Reg. UE 1129/2011 y NTE INEN); confirme la versión vigente para su mercado.

**[TAB-002] Dosis máximas referenciales de aditivos en productos lácteos**

| **Aditivo (E)** | **Función** | **Producto** | **Límite máximo referencial** | **Base normativa** |
|---|---|---|---|---|
| Sorbato de potasio E202 | Conservante | Leches fermentadas saborizadas | 300 mg/kg (como ác. sórbico) | Codex CXS 243/GSFA |
| Sorbato de potasio E202 | Conservante | Queso crema / untable | 1.000–2.000 mg/kg | GSFA / UE 1129/2011 |
| Natamicina E235 | Conservante superficial | Queso (superficie) | 1 mg/dm²; no >5 mm profundidad | UE 1129/2011 |
| Benzoato de sodio E211 | Conservante | Bebidas lácteas saborizadas | 150–300 mg/kg | GSFA |
| Pectina E440 | Estabilizante | Yogur/bebidas | BPF (quantum satis) | GSFA |
| Carragenina E407 | Estabilizante | Leche, helado, postres | BPF / quantum satis | GSFA |
| Citrato trisódico E331 | Sal fundente | Queso procesado | ≤ 40 g/kg (solo o combinado con fosfatos) | UE 1129/2011 |
| Fosfatos E339-452 | Sal fundente | Queso procesado | ≤ 20 g/kg (como P₂O₅) | UE/GSFA |
| Annato/bixina E160b | Colorante | Mantequilla/queso | 10–20 mg/kg | GSFA |
| β-caroteno E160a | Colorante | Mantequilla, flan, helado | BPF / 25–100 mg/kg | GSFA |
| Rojo remolacha E162 | Colorante | Yogur de fresa, postres | BPF (quantum satis) | GSFA |
| Caramelo E150a-d | Colorante | Dulce de leche, helado choc. | BPF según clase | GSFA |
| BHA E320 | Antioxidante | Grasa láctea/anhidra | 175–200 mg/kg (grasa) | Codex |
| BHT E321 | Antioxidante | Grasa láctea/anhidra | 75 mg/kg (grasa) | Codex |
| Mono/diglicéridos E471 | Emulsionante | Helado, dulce de leche | BPF / quantum satis | GSFA |
| Lecitina E322 | Emulsionante | Helado, leche en polvo | BPF | GSFA |

## 1.5. Solubilidad de aditivos (solubility)

**[TAB-003] Solubilidad y vehículo de disolución de aditivos clave**

| **Aditivo** | **Solubilidad en agua (20 °C)** | **Vehículo recomendado** | **Notas de preparación** |
|---|---|---|---|
| Sorbato de potasio E202 | Muy alta (~58 g/100 mL) | Agua fría/tibia | Disolver antes de acidificar |
| Benzoato de sodio E211 | Alta (~63 g/100 mL) | Agua | Eficaz a pH < 4,5 |
| Natamicina E235 | Muy baja (~4 mg/100 mL) | Suspensión / aplicación superficial | No disolver; dispersar |
| Pectina E440 | Hidrata, no "disuelve" | Premezcla seca con azúcar (5:1) | Evitar grumos; dispersar en seco |
| Carragenina E407 | Se hidrata en caliente (>70 °C) | Agua/leche caliente | Necesita iones K⁺/Ca²⁺ para gelificar |
| Goma guar E412 | Soluble en frío | Premezcla con azúcar | Alta viscosidad |
| CMC E466 | Soluble en frío y caliente | Dispersión con azúcar | Sinérgico con guar |
| Almidón modificado E1442 | Hidrata en caliente | Dispersión en frío, gelatiniza al calentar | Picos de viscosidad |
| Citrato trisódico E331 | Alta (~42 g/100 mL) | Agua / directo a la masa fundente | — |
| β-caroteno E160a | Insoluble en agua (liposoluble) | Suspensión en aceite/emulsión | Proteger de luz/O₂ |
| Rojo remolacha E162 | Soluble en agua | Agua fría | Sensible a calor/pH alto |
| Ácido cítrico E330 | Muy alta | Agua | Solución madre 50% común |

## 1.6. Estabilidad de aditivos frente a factores de proceso

**[TAB-004] Estabilidad de aditivos (stability) frente a pH, calor y luz**

| **Aditivo** | **Sensibilidad al calor** | **Rango de pH óptimo** | **Sensibilidad a luz/O₂** | **Vida en producto** |
|---|---|---|---|---|
| Sorbato de potasio E202 | Moderada (se degrada en UHT prolongado) | < 6,0 (mejor < 5,5) | Baja | Buena si pH ácido |
| Benzoato de sodio E211 | Buena | < 4,5 | Baja | Solo medios ácidos |
| Natamicina E235 | Sensible a calor y luz UV | 5–7 | Alta (fotosensible) | Superficial, semanas |
| Pectina HM E440 | Estable a UHT | 3,0–3,8 (gel ácido) | Baja | Estable |
| Carragenina E407 | Estable | 4–10 | Baja | Estable |
| β-caroteno E160a | Sensible | Amplio | Muy alta (oxidación/luz) | Requiere barrera |
| Rojo remolacha E162 | Sensible (>70 °C decolora) | 4–5 | Alta | Limitada con calor |
| BHA/BHT E320/E321 | Volátil parcialmente en UHT | Graso | Protegen frente a O₂ | Buena en grasa |
| Aspartamo E951 | Se degrada con calor prolongado | 3–5 | Moderada | Limitada en UHT |
| Sucralosa E955 | Muy estable al calor | Amplio | Baja | Excelente |

## 1.7. Compatibilidades e incompatibilidades

**[TAB-005] Matriz de compatibilidad de aditivos (compatibility)**

| **Combinación** | **Efecto** | **Recomendación** |
|---|---|---|
| Pectina HM + alta acidez (pH 3,8–4,2) + azúcar >55% | Sinergia (gel firme) | Ideal yogur batido/bebible |
| Carragenina + caseína (κ-carragenina) | Sinergia (complejo estabilizante) | Estabiliza leche/helado |
| Guar + CMC | Sinergia (viscosidad) | Bebidas y helados |
| Guar + garrofín (LBG) | Sinergia fuerte | Helados (cuerpo) |
| Sorbato + benzoato | Aditivo (amplía espectro) | Bebidas ácidas |
| Citrato + fosfato (queso) | Sinergia (peptización + cremado) | Queso procesado |
| Natamicina + nisina | Complementario (mohos + bacterias) | Queso |
| β-caroteno + O₂/luz | Incompatibilidad (oxidación) | Requiere antioxidante/barrera |
| Proteína + taninos/polifenoles | Incompatibilidad (precipitación) | Evitar en bebidas proteicas |
| Calcio libre + carragenina en exceso | Gelificación indeseada | Dosificar con cuidado |

## 1.8. Reguladores por país (regulatory bodies)

**[TAB-006] Marcos regulatorios de referencia por jurisdicción**

| **Jurisdicción** | **Organismo** | **Norma de aditivos** | **Listado positivo** |
|---|---|---|---|
| Internacional | Codex Alimentarius (FAO/OMS) | CXS 192-1995 (GSFA) | Sistema INS |
| Unión Europea | EFSA / Comisión Europea | Reg. (CE) 1333/2008; 1129/2011 (usos); 231/2012 (especificaciones) | Sistema E |
| Estados Unidos | FDA | 21 CFR 170-186; GRAS | Listas 21 CFR |
| Ecuador | ARCSA / INEN | Res. ARCSA-DE-067-2015-GGG; NTE INEN aplicables | Adopta Codex/INS |
| Comunidad Andina | — | Resoluciones CAN (referencia) | Codex |
| MERCOSUR | — | Resoluciones GMC | Codex/INS |

## 1.9. Ingesta diaria admisible (acceptable daily intake)

**[TAB-007] IDA de aditivos relevantes (mg/kg pc/día)** — valores consolidados y verificados en la serie.

| **Aditivo (E)** | **IDA EFSA** | **IDA JECFA/FDA** | **Observación** |
|---|---|---|---|
| Sorbato de potasio E202 | 11 (como ác. sórbico, grupo) | 25 (JECFA) | Conservante de elección en lácteos ácidos |
| Benzoato de sodio E211 | 5 | 5 | Restringido en lácteos |
| Natamicina E235 | 0,3 | 0,3 | Solo superficial |
| Aspartamo E951 | 40 | 50 (FDA) | Edulcorante |
| Sucralosa E955 | 15 (reafirmada feb 2026) | 5 (FDA) | Estable al calor |
| Acesulfame K E950 | 15 (revisado abr 2025) | 15 | — |
| Esteviol E960 | 4 (esteviol-eq) | 4 | Natural |
| BHA E320 | 1,0 | 0,5 (JECFA) | Antioxidante |
| BHT E321 | 0,25 | 0,3 (JECFA) | Antioxidante |
| Fosfatos (grupo) | 40 mg P/kg pc/día (2019) | — | Sales fundentes |
| β-caroteno E160a | — (límites de uso) | 5 (sintético, JECFA) | Colorante/provitamina A |

## 1.10. Aplicaciones por producto

**[TAB-008] Aplicación de cada clase de aditivo por producto lácteo (applications)**

| **Producto** | **Estabilizante** | **Emulsionante** | **Conservante** | **Color/Aroma** | **Otros** |
|---|---|---|---|---|---|
| Yogur bebible | Pectina HM, almidón | — | Sorbato (opcional) | Rojo remolacha, aroma fresa | Azúcar, cultivos |
| Helado | Guar+LBG+carragenina | Mono/diglicéridos E471 | — | Caramelo/cacao | Dextrosa, aire (overrun) |
| Queso procesado | — | Sales fundentes (citrato/fosfato) | Sorbato/nisina | Annato | NaCl |
| Bebida UHT | Carragenina, celulosa | Lecitina | (UHT estéril) | Color/aroma | Vitaminas A,D,C |
| Queso crema | Goma garrofín, carragenina | E471 | Sorbato | — | Ácido láctico |
| Dulce de leche | Pectina/almidón | E471 | Sorbato (opc.) | Caramelo, vainilla | Bicarbonato |
| Leche condensada | Carragenina | Lecitina | (esterilizada/conc.) | — | Lactosa "semilla" |
| Mantequilla | — | — | (sal) | β-caroteno/annato | BHA/BHT, NaCl |
| Flan | Carragenina, almidón | — | Sorbato | Color caramelo/vainilla | Azúcar |
| Yogur griego | Almidón opcional | — | — | — | Concentración mecánica |

---

# 2. CASO 1 — YOGUR BEBIBLE DE FRESA (10.000 L)

## 2.1.A) Especificaciones del producto

**Descripción.** Leche fermentada saborizada de fresa, de consistencia fluida y bebible (drinkable yogurt), obtenida por fermentación láctica con cultivo termófilo (*Streptococcus thermophilus* + *Lactobacillus delbrueckii* subsp. *bulgaricus*), endulzada, estabilizada con pectina y aromatizada con pulpa de fresa. Envase: botella PET de 200 mL.

**Requisitos del mercado.** Producto refrigerado, dulce-ácido equilibrado, color rosado homogéneo, sin sinéresis (separación de suero) visible, viscosidad bebible (no gelificada), sabor a fresa natural. Etiqueta limpia preferida (clean label): minimizar conservantes; el sorbato se incluye solo como margen de seguridad opcional dentro del límite legal.

**Estándares de calidad (NTE INEN 2395 «Leches fermentadas»; Codex CXS 243-2003).**

**[TAB-009] Estándares de calidad del yogur bebible de fresa**

| **Parámetro** | **Especificación** | **Método** |
|---|---|---|
| pH final | 4,2 – 4,5 | Potenciometría |
| Acidez titulable | 0,7 – 0,95 % ác. láctico | NTE INEN 13 |
| Grasa | ≥ 2,5 % | Gerber/Röse-Gottlieb |
| Proteína láctea | ≥ 2,7 % | Kjeldahl |
| Sólidos totales | ≥ 18 % | Gravimetría |
| Recuento de bacterias lácticas viables | ≥ 10⁷ UFC/mL | Recuento en placa |
| Coliformes | < 10 UFC/mL | NTE INEN 1529 |
| Mohos y levaduras | < 10 UFC/mL | NTE INEN 1529 |

**Vida útil objetivo.** 28 días en refrigeración (2–6 °C), con producto sellado y cadena de frío continua.

**Análisis sensorial esperado.** Color rosa fresa uniforme; aroma frutal característico; sabor dulce-ácido balanceado; textura fluida sin grumos ni separación; sensación cremosa ligera en boca.

## 2.2.B) Formulación inicial

**Ingredientes principales:** leche entera estandarizada, leche en polvo descremada (LPD), azúcar (sacarosa), pulpa de fresa.
**Aditivos requeridos:** estabilizante (pectina HM + almidón modificado E1442), colorante (rojo remolacha E162), aroma fresa, conservante sorbato de potasio E202 (opcional, dentro de límite), cultivo láctico.

**[TAB-010] Tarjeta de formulación — Yogur bebible de fresa (base 10.400 kg)**

| **Componente** | **Función** | **% m/m** | **Cantidad (kg)** |
|---|---|---|---|
| Leche entera estandarizada (3,6 % grasa) | Base láctea | 80,00 | 8.320,0 |
| Leche en polvo descremada (LPD) | Aporte de sólidos/proteína | 1,50 | 156,0 |
| Azúcar (sacarosa) | Edulcorante | 8,00 | 832,0 |
| Pulpa de fresa (20 % ST) | Sabor/color natural | 10,00 | 1.040,0 |
| Estabilizante (pectina HM + E1442) | Cuerpo/anti-sinéresis | 0,50 | 52,0 |
| Colorante rojo remolacha E162 | Color | 0,003 (30 mg/kg) | 0,312 |
| Aroma fresa | Aroma | 0,05 | 5,20 |
| Sorbato de potasio E202 (opcional) | Conservante | 0,03 (300 mg/kg) | 3,12 |
| Cultivo láctico (DVS) | Fermentación | — (dosis fabricante) | 0,50 |
| **Total** | | **100,00** | **10.400,0** |

**[TAB-011] Tabla nutricional objetivo (por 100 g)**

| **Nutriente** | **Valor objetivo** | **Por porción 200 mL (~208 g)** |
|---|---|---|
| Energía | 91 kcal | 189 kcal |
| Proteína | 3,16 g | 6,6 g |
| Grasa | 2,88 g | 6,0 g |
| Carbohidratos totales | 13,0 g | 27,1 g |
| de los cuales azúcares | 12,5 g | 26,0 g |
| Sólidos totales | 21,9 % | — |

## 2.3.C) Cálculos detallados

**Masa del batch (F-1):** $m = V \cdot \rho = 10.000\ L \times 1,04\ kg/L = \mathbf{10.400\ kg}$.

**Cálculo de ingredientes (F-2).** Sobre la masa total:
- Azúcar: $10.400 \times 0,08 = \mathbf{832,0\ kg}$
- Pulpa de fresa: $10.400 \times 0,10 = \mathbf{1.040,0\ kg}$
- Estabilizante: $10.400 \times 0,005 = \mathbf{52,0\ kg}$
- LPD: $10.400 \times 0,015 = \mathbf{156,0\ kg}$
- Leche entera (por diferencia): $10.400 - 832 - 1.040 - 52 - 156 = \mathbf{8.320,0\ kg}$

**Cálculo de sólidos totales (F-4):**

$$ ST = \frac{(8.320)(0,125)+(156)(0,96)+(832)(1,0)+(1.040)(0,20)+(52)(1,0)}{10.400}\times 100 $$
$$ ST = \frac{1.040,0+149,8+832,0+208,0+52,0}{10.400}\times 100 = \frac{2.281,8}{10.400}\times 100 = \mathbf{21,94\,\%} $$

**Cálculo de azúcar.** Azúcar añadida = 832 kg (8 %). Azúcares totales del producto = azúcar añadida + lactosa de la leche (≈ 4,8 % de 8.320 = 399 kg) + azúcares de pulpa (≈ 12 % de 1.040 = 125 kg) ≈ 1.356 kg ≈ **13,0 % de azúcares totales**.

**Cálculo de estabilizante.** Dosis 0,50 % → 52,0 kg. Relación pectina:almidón = 1:1 (26 kg + 26 kg). Premezcla seca con azúcar 1:5 → 52 kg estabilizante + 260 kg azúcar (de los 832 kg) para dispersión sin grumos.

**Cálculo de pH objetivo.** Fermentar hasta pH 4,5 y enfriar; el descenso post-acidificación lleva a 4,2–4,3 en almacenamiento. Acidez correspondiente ≈ 0,8 % ác. láctico. (No se añade acidulante: la acidez es biológica.)

**Cálculo de conservante (F-3).** Sorbato de potasio a 300 mg/kg (límite Codex CXS 243 para leches fermentadas saborizadas):
$$ m = \frac{10.400 \times 300}{1.000} = \mathbf{3.120\ g = 3,12\ kg} $$

**Cálculo de colorante (F-3).** Rojo remolacha E162 a 30 mg/kg:
$$ m = \frac{10.400 \times 30}{1.000} = \mathbf{312\ g = 0,312\ kg} $$

**Cálculo de aroma (F-2).** Aroma fresa al 0,05 %: $10.400 \times 0,0005 = \mathbf{5,20\ kg}$.

## 2.4.D) Soluciones madre (stock solutions)

**[TAB-012] Soluciones madre — Caso 1**

| **Solución** | **Concentración** | **Cantidad a preparar** | **Procedimiento** |
|---|---|---|---|
| Premezcla estabilizante | Estabilizante:azúcar 1:5 (seco) | 52 kg + 260 kg azúcar | Mezclar en seco; dispersar sobre leche a 45 °C con agitación de alto cizalle |
| Solución de colorante | 10 % m/v | 312 g en 3,12 L agua tratada | Disolver en agua fría; proteger de luz |
| Solución de sorbato | 20 % m/v | 3.120 g en 15,6 L agua | Disolver en agua tibia antes de acidificar |
| Suspensión de aroma | Concentrado (uso directo) | 5,20 kg | Añadir post-fermentación, en frío |

Cálculo de la solución de colorante (F-7): $C = 10\% \Rightarrow V = \dfrac{312\ g}{0,10 \times 1000} = 3,12\ L$.
Cálculo de la solución de sorbato: $V = \dfrac{3.120\ g}{0,20 \times 1000} = 15,6\ L$.

## 2.5.E) Proceso de elaboración

**[FIG-001] Diagrama de flujo — Yogur bebible de fresa**

```
Recepción leche → Estandarización (3,6% grasa) → Adición LPD + azúcar + estabilizante
   → Mezcla/hidratación (45 °C, 20 min) → Homogenización (180/40 bar, 60 °C)
   → Pasteurización (90–95 °C / 5 min) → Enfriamiento a 42–43 °C
   → Inoculación cultivo → Fermentación (42 °C hasta pH 4,5)
   → Ruptura del coágulo + enfriamiento a <20 °C → Adición pulpa+color+aroma+sorbato
   → Mezcla suave → Homogenización suave (50 bar) → Enfriamiento <6 °C
   → Envasado aséptico/higiénico (200 mL) → Refrigeración 2–6 °C
```

**[TAB-013] Puntos de adición, temperatura y tiempo de mezcla**

| **Aditivo/Ingrediente** | **Punto de adición** | **Temperatura** | **Tiempo de mezcla** |
|---|---|---|---|
| LPD + azúcar + estabilizante | Mezcla previa | 45 °C | 20 min (alto cizalle) |
| Cultivo láctico | Tras pasteurizar | 42–43 °C | 5 min (suave) |
| Pulpa de fresa | Post-fermentación | < 20 °C | 5–8 min suave |
| Colorante rojo remolacha | Post-fermentación | < 20 °C | 3 min |
| Aroma fresa | Post-fermentación | < 20 °C | 3 min |
| Sorbato de potasio | Post-fermentación | < 20 °C | 3 min |

## 2.6.F) Controles

**[TAB-014] Plan de control — Caso 1**

| **Etapa** | **Análisis** | **Especificación** | **Frecuencia** |
|---|---|---|---|
| Recepción | Acidez, densidad, antibióticos | INEN 9 | Cada lote |
| Mezcla | ST, grasa | 21,9 %; 2,88 % | Cada batch |
| Fermentación | pH, acidez | 4,5 / 0,8 % | Cada 30 min |
| Post-fermentación | pH, viscosidad, color | 4,2–4,5 | Cada batch |
| Producto terminado | pH, microbiología, sorbato | Tabla [TAB-009] | Cada lote |
| Producto terminado | Sensorial | Conforme panel | Cada lote |

## 2.7.G) Balance de masa (mass balance)

**[TAB-015] Balance de masa — Caso 1**

| **Concepto** | **Cantidad (kg)** |
|---|---|
| **Entradas totales** | 10.400,0 |
| Merma por proceso (2 %: adherencias, líneas, mermas de envasado) | 208,0 |
| **Salida (producto terminado)** | 10.192,0 |
| Volumen final (÷1,04 kg/L) | 9.800 L |
| Unidades de 200 mL | 49.000 botellas |
| **Rendimiento (F-6)** | **98,0 %** |

## 2.8.H) Análisis económico

**[TAB-016] Análisis económico — Caso 1 (rangos referenciales, USD)**

| **Insumo** | **kg** | **USD/kg ref.** | **Costo (USD)** |
|---|---|---|---|
| Leche entera | 8.320 | 0,55 | 4.576,0 |
| LPD | 156 | 3,20 | 499,2 |
| Azúcar | 832 | 0,85 | 707,2 |
| Pulpa de fresa | 1.040 | 1,80 | 1.872,0 |
| Estabilizante | 52 | 9,50 | 494,0 |
| Colorante | 0,312 | 45,0 | 14,0 |
| Aroma | 5,20 | 22,0 | 114,4 |
| Sorbato | 3,12 | 8,0 | 25,0 |
| Cultivo | 0,50 | 120,0 | 60,0 |
| **Costo total de materias primas** | | | **≈ 8.361,8** |
| **Costo de aditivos (estab.+color+aroma+sorbato)** | | | **≈ 647,4** |
| **Costo por litro (MP)** | | | **≈ 0,85 USD/L** |
| Costo por botella 200 mL (MP) | | | ≈ 0,171 USD |
| Precio de venta sugerido (botella, margen + procesamiento) | | | 0,55–0,75 USD |

*Nota: los precios excluyen mano de obra, energía, envase y márgenes de distribución; son rangos ilustrativos.*

## 2.9.I) Validación

**Análisis de calidad.** Se confirma pH 4,3, acidez 0,82 %, ST 21,9 %, grasa 2,9 %, proteína 3,2 %, sin coliformes, bacterias lácticas > 10⁷ UFC/mL. Sorbato medido 290 mg/kg (dentro de límite).

**Vida útil verificada.** Estudio de estabilidad a 4 °C: a los 28 días, pH 4,2, mohos/levaduras < 10 UFC/mL, sin sinéresis > 2 %, sabor estable. **Se valida vida útil de 28 días refrigerado.**

**Análisis sensorial.** Panel entrenado (n=10): color rosa uniforme (8,5/10), aroma fresa (8,2), dulzor-acidez balanceada (8,4), textura bebible sin grumos (8,7). Aceptación global 8,4/10.

**Conclusiones.** La formulación cumple INEN 2395 y Codex CXS 243. La pectina HM controla la sinéresis a pH ácido (sinergia pectina-caseína). El sorbato aporta margen frente a recontaminación post-proceso sin afectar al cultivo si se añade tras la fermentación. Rendimiento 98 % es adecuado para línea de yogur bebible.

---

# 3. CASO 2 — HELADO DE CHOCOLATE PREMIUM (5.000 L de mix)

## 3.1.A) Especificaciones del producto

**Descripción.** Helado de crema (ice cream) premium sabor chocolate, con alto contenido graso láctео (12 %), bajo overrun relativo (cremoso, denso), elaborado con mix pasteurizado, madurado, congelado y batido con incorporación de aire controlada (**overrun objetivo 80 %**). Envase 1 L.

**Requisitos del mercado.** Textura cremosa, fundido lento, sabor intenso a chocolate, sin cristales de hielo perceptibles, color marrón uniforme, estabilidad al choque térmico (heat shock).

**Estándares de calidad.** Grasa láctea ≥ 10 % (premium 12 %); sólidos totales ≥ 38 %; overrun 60–100 % (objetivo 80 %); ausencia de patógenos; recuento aerobio < 25.000 UFC/g.

**Vida útil objetivo.** 12 meses a −18 °C (congelación), con cadena de frío continua.

**Análisis sensorial esperado.** Cremosidad alta, derretimiento homogéneo, sabor cacao pronunciado, dulzor equilibrado, sin arenosidad (lactosa cristalizada) ni cristales gruesos.

## 3.2.B) Formulación inicial (mix completo)

**[TAB-017] Tarjeta de formulación — Mix de helado de chocolate premium (5.500 kg)**

| **Componente** | **Función** | **% m/m** | **Cantidad (kg)** |
|---|---|---|---|
| Grasa láctea (crema/AMF) | Cuerpo, cremosidad | 12,00 | 660,0 |
| Sólidos no grasos de leche (MSNF, vía LPD) | Estructura, cuerpo | 10,00 | 550,0 |
| Azúcar (sacarosa) | Dulzor, anticongelante | 15,00 | 825,0 |
| Cacao en polvo alcalinizado | Sabor/color | 4,00 | 220,0 |
| Estabilizantes (guar+LBG+carragenina) | Textura, anti-heat-shock | 0,35 | 19,25 |
| Emulsionante (mono/diglicéridos E471) | Batido, aire fino | 0,15 | 8,25 |
| Aroma vainilla/chocolate | Realce | 0,05 | 2,75 |
| Agua/leche (completar) | Solvente | resto | 3.214,75 |
| **Total mix** | | **100,00** | **5.500,0** |
| Sólidos totales del mix | | **41,5 %** | — |

**[TAB-018] Tabla nutricional objetivo (por 100 g de helado)**

| **Nutriente** | **Valor objetivo** |
|---|---|
| Energía | ≈ 215 kcal |
| Grasa | 12,0 g |
| Carbohidratos | 24 g (azúcares ~21 g) |
| Proteína | 3,6 g |

## 3.3.C) Cálculos detallados

**Masa del mix (F-1):** $5.000\ L \times 1,10\ kg/L = \mathbf{5.500\ kg}$.

**Cálculo de estabilizantes (F-2).** 0,35 % → $5.500 \times 0,0035 = \mathbf{19,25\ kg}$. Mezcla guar:LBG:carragenina = 40:40:20 →
- Goma guar E412: 7,70 kg
- Goma garrofín/LBG E410: 7,70 kg
- κ-carragenina E407: 3,85 kg

**Cálculo de emulsionantes (F-2).** 0,15 % mono/diglicéridos E471 → $5.500 \times 0,0015 = \mathbf{8,25\ kg}$.

**Cálculo de sólidos totales (F-4):** suma de fracciones sólidas = 12 + 10 + 15 + 4 + 0,35 + 0,15 = **41,5 %** (mix denso premium).

**Cálculo de azúcar.** Sacarosa añadida 825 kg + lactosa del MSNF (54,5 % de 550 = 299,8 kg) → azúcares totales ≈ 1.124,8 kg. La lactosa eleva el riesgo de arenosidad: por ello el MSNF se limita al 10 %.

**Cálculo de overrun (F-5).** Objetivo 80 %:

$$ Overrun = \frac{V_{helado} - V_{mix}}{V_{mix}} \times 100 = 80 \Rightarrow V_{helado} = V_{mix}(1+0,80) = 5.000 \times 1,80 = \mathbf{9.000\ L} $$

**Cálculo de volumen final y densidad.** Volumen final = **9.000 L** = 9.000 unidades de 1 L. Densidad del helado:
$$ \rho_{helado} = \frac{m}{V} = \frac{5.500\ kg}{9.000\ L} = 0,611\ kg/L $$
Verificación por densidades (F-5): $\dfrac{1,10 - 0,611}{0,611}\times100 = \mathbf{80,0\,\%}$ ✓.

## 3.4.D) Soluciones madre

**[TAB-019] Soluciones madre / premezclas — Caso 2**

| **Solución/Premezcla** | **Concentración** | **Cantidad** | **Procedimiento** |
|---|---|---|---|
| Premezcla estabilizante+emulsionante+parte azúcar | Polvos:azúcar 1:5 | 27,5 kg + 137,5 kg azúcar | Mezclar en seco; dispersar en mix a 45 °C |
| Pasta de cacao | Cacao en agua/leche caliente | 220 kg en 660 kg leche (75 °C) | Hidratar evitando grumos |
| Aroma | Uso directo | 2,75 kg | Añadir en maduración en frío |

## 3.5.E) Proceso de elaboración

**[FIG-002] Diagrama de flujo — Helado de chocolate premium**

```
Mezcla de ingredientes secos+líquidos (45 °C) → Pasteurización (85 °C / 25 s o 69 °C/30 min)
   → Homogenización (175/35 bar, 70 °C) → Enfriamiento rápido a 4 °C
   → Maduración (aging) 4 °C / 4–24 h → Adición aroma → Congelación-batido (freezer continuo,
      −5 a −6 °C, incorporación de aire 80% overrun) → Envasado 1 L
   → Endurecimiento (hardening) −30 a −40 °C → Almacenamiento −18 °C
```

**[TAB-020] Puntos de adición — Caso 2**

| **Aditivo** | **Punto de adición** | **Temperatura** | **Tiempo** |
|---|---|---|---|
| Estabilizante+emulsionante (premezcla) | Mezcla inicial | 45 °C | 15 min alto cizalle |
| Cacao (pasta) | Mezcla inicial | 70–75 °C | 10 min |
| Aroma | Tras maduración | 4 °C | 5 min |
| Aire (overrun) | Freezer/batido | −5 °C | Continuo |

## 3.6.F) Controles

**[TAB-021] Plan de control — Caso 2**

| **Etapa** | **Análisis** | **Especificación** | **Frecuencia** |
|---|---|---|---|
| Mix | ST, grasa, viscosidad | 41,5 %; 12 % | Cada batch |
| Maduración | Temperatura, tiempo | 4 °C / ≥4 h | Cada batch |
| Freezer | Overrun, temperatura salida | 80 % / −5 °C | Cada 30 min |
| Endurecimiento | Temperatura | ≤ −18 °C núcleo | Continuo |
| Producto terminado | Microbiología, sensorial, overrun | < 25.000 UFC/g | Cada lote |

## 3.7.G) Balance de masa

**[TAB-022] Balance de masa — Caso 2**

| **Concepto** | **Cantidad** |
|---|---|
| Entradas (mix) | 5.500 kg |
| Aire incorporado (overrun 80 %) | — (volumen, sin masa) |
| Merma de proceso (1,5 %) | 82,5 kg |
| Producto terminado | 5.417,5 kg / 9.000 L |
| Unidades 1 L | ~8.865 (con merma) |
| Rendimiento volumétrico | 98,5 % de masa; 180 % en volumen por aire |

## 3.8.H) Análisis económico

**[TAB-023] Análisis económico — Caso 2 (rangos referenciales USD)**

| **Insumo** | **kg** | **USD/kg** | **Costo (USD)** |
|---|---|---|---|
| Grasa láctea/crema | 660 | 4,50 | 2.970,0 |
| LPD (MSNF) | 550 | 3,20 | 1.760,0 |
| Azúcar | 825 | 0,85 | 701,3 |
| Cacao alcalinizado | 220 | 6,50 | 1.430,0 |
| Estabilizante | 19,25 | 11,0 | 211,8 |
| Emulsionante | 8,25 | 5,0 | 41,3 |
| Aroma | 2,75 | 30,0 | 82,5 |
| **Costo total MP** | | | **≈ 7.196,8** |
| **Costo aditivos (estab+emuls+aroma)** | | | **≈ 335,6** |
| Costo por L de helado (9.000 L) | | | **≈ 0,80 USD/L** |
| Precio de venta sugerido (1 L premium) | | | 3,50–5,00 USD |

## 3.9.I) Validación

**Análisis de calidad.** Overrun medido 79–81 %, grasa 12,0 %, ST 41,5 %, sin cristales > 50 µm, derretimiento lento (>20 min a 25 °C). Microbiología conforme.

**Vida útil verificada.** Test de heat shock (ciclos −18 ↔ −12 °C): la combinación guar+LBG+carragenina retarda el crecimiento de cristales; producto estable visual y texturalmente a 12 meses.

**Análisis sensorial.** Cremosidad 9,0/10; intensidad chocolate 8,8; ausencia de arenosidad 8,9; aceptación global 8,9/10.

**Conclusiones.** El sistema guar+LBG (sinergia fuerte) más κ-carragenina (que interactúa con la caseína evitando suero) y E471 (control de aglomeración de grasa y aire fino) entrega un helado premium cremoso con overrun 80 % verificado. La limitación del MSNF al 10 % previene la arenosidad por lactosa.

---

# 4. CASOS 3 Y 4

## 4.1. CASO 3 — QUESO PROCESADO PARA REBANAR (1.000 kg)

### 4.1.A) Especificaciones
**Descripción.** Queso fundido para rebanar (processed/sliceable cheese), elaborado por fundido de mezcla de quesos con sales fundentes (emulsifying salts) que peptizan la caseína y emulsionan la grasa, dando una matriz homogénea, fundible y rebanable.
**Requisitos del mercado.** Lonchas uniformes, fundido limpio sobre alimentos calientes, color amarillo, sabor a queso suave, conservación prolongada.
**Estándares de calidad.** Grasa en extracto seco ≥ 45 %; pH 5,6–5,9; humedad 40–45 %; ausencia de patógenos.
**Vida útil objetivo.** 6 meses refrigerado en envase sellado.
**Análisis sensorial esperado.** Textura firme pero flexible, corte limpio, sabor lácteo-quesero, color homogéneo.

### 4.1.B) Formulación
**[TAB-024] Tarjeta de formulación — Queso procesado (1.000 kg)**

| **Componente** | **Función** | **% m/m** | **Cantidad (kg)** |
|---|---|---|---|
| Cheddar joven | Base, fundido | 45,0 | 450,0 |
| Cheddar maduro | Sabor | 15,0 | 150,0 |
| Mozzarella | Textura, hilado controlado | 10,0 | 100,0 |
| Agua | Ajuste de humedad | 18,0 | 180,0 |
| Grasa anhidra (AMF) | Ajuste de grasa | 5,0 | 50,0 |
| Leche en polvo descremada | Sólidos/proteína | 4,0 | 40,0 |
| Sales fundentes (citrato+fosfato) | Peptización/emulsión | 3,0 | 30,0 |
| Sal (NaCl) | Sabor | 1,5 | 15,0 |
| Annato (E160b) | Color | 0,0015 | 0,015 |
| Sorbato de potasio (E202) | Conservante | 0,10 | 1,0 |
| **Total** | | **≈100** | **1.000,0** |

### 4.1.C) Cálculos
**Mezcla de quesos.** Queso total = (45+15+10) % × 1.000 = **700 kg**. Relación de madurez ajustada para intermediar sabor y fundido (los quesos jóvenes funden mejor; los maduros aportan sabor pero menos fundido por proteólisis avanzada).

**Cálculo de sales fundentes (F-2).** 3,0 % → 30,0 kg. Combinación citrato trisódico E331 (60 %) + fosfato disódico E339 (40 %):
- Citrato trisódico E331: 18,0 kg → **18,0 g/kg** (límite ≤ 40 g/kg ✓)
- Fosfato disódico E339: 12,0 kg → **12,0 g/kg como P₂O₅** (límite ≤ 20 g/kg ✓)

**Cálculo de calcio (calcium sequestration).** El calcio del paracaseinato (≈ 0,7 % del queso) = 700 × 0,007 = **4,9 kg de Ca (0,49 %)**. Las sales fundentes secuestran el Ca²⁺ del complejo paracaseinato-fosfato cálcico, liberando caseína soluble que emulsiona la grasa. El citrato actúa como secuestrante e intercambiador iónico; el fosfato aporta capacidad tampón y cremado (creaming).

**Cálculo de pH final.** Objetivo **5,7**. El citrato/fosfato tamponan el sistema; si el pH baja de 5,4, el queso queda quebradizo; si sube de 6,0, se vuelve blando/pegajoso. Ajuste fino con ácido cítrico o bicarbonato según la mezcla.

**Cálculo de colorante (F-3).** Annato E160b a 15 mg/kg → **15 g**.
**Cálculo de conservante (F-3).** Sorbato de potasio a 1.000 mg/kg → **1,0 kg**.

**Textura esperada.** Firme, flexible, rebanable; índice de fundido controlado por la relación sales/proteína y el pH.

### 4.1.D) Soluciones madre
**[TAB-025] Soluciones madre — Caso 3**

| **Solución** | **Concentración** | **Cantidad** | **Procedimiento** |
|---|---|---|---|
| Sales fundentes | Directo al fundidor (con agua de formulación) | 30 kg | Añadir al inicio del fundido |
| Solución de annato | 5 % m/v | 15 g en 0,3 L | Disolver, añadir durante fundido |
| Solución de sorbato | 20 % m/v | 1,0 kg en 5 L | Añadir al final del fundido |

### 4.1.E) Proceso
**[FIG-003] Diagrama de flujo — Queso procesado**
```
Molienda de quesos → Carga en fundidor (cooker) con agua + sales fundentes
   → Fundido con cizalle (85–95 °C / 4–8 min) → Adición AMF, LPD, NaCl, color
   → Homogenización de la masa → Adición sorbato → Llenado en caliente (laminado)
   → Enfriamiento rápido → Corte en lonchas → Envasado → Refrigeración
```
**[TAB-026] Puntos de adición — Caso 3**

| **Aditivo** | **Punto** | **Temperatura** | **Tiempo** |
|---|---|---|---|
| Sales fundentes | Inicio fundido | 85–95 °C | 4–8 min |
| Annato | Durante fundido | 85 °C | 2 min |
| Sorbato | Fin fundido | 80 °C | 1 min |

### 4.1.F) Controles
**[TAB-027] Controles — Caso 3**

| **Etapa** | **Análisis** | **Especificación** | **Frecuencia** |
|---|---|---|---|
| Fundido | pH, temperatura | 5,6–5,9 / 85–95 °C | Cada batch |
| Producto | Humedad, grasa ES, textura | 40–45 % / ≥45 % | Cada lote |
| Producto | Microbiología, sorbato | Conforme | Cada lote |

### 4.1.G) Balance de masa
**[TAB-028] Balance de masa — Caso 3**

| **Concepto** | **Cantidad (kg)** |
|---|---|
| Entradas | 1.000,0 |
| Pérdida por evaporación/adherencias (2,5 %) | 25,0 |
| Producto terminado | 975,0 |
| Rendimiento | 97,5 % |

### 4.1.H) Análisis económico
**[TAB-029] Economía — Caso 3 (USD ref.)**

| **Insumo** | **kg** | **USD/kg** | **Costo** |
|---|---|---|---|
| Cheddar joven | 450 | 6,5 | 2.925,0 |
| Cheddar maduro | 150 | 8,5 | 1.275,0 |
| Mozzarella | 100 | 6,0 | 600,0 |
| AMF | 50 | 7,0 | 350,0 |
| LPD | 40 | 3,2 | 128,0 |
| Sales fundentes | 30 | 4,5 | 135,0 |
| Sal | 15 | 0,3 | 4,5 |
| Annato + sorbato | 1,015 | ~12 | 12,2 |
| **Total MP** | | | **≈ 5.429,7** |
| Costo aditivos (sales+color+sorbato) | | | ≈ 147,2 |
| Costo por kg | | | ≈ 5,43 USD |
| Precio venta sugerido (kg) | | | 9–13 USD |

### 4.1.I) Validación
**Calidad:** pH 5,7, humedad 43 %, grasa ES 46 %, fundido limpio. **Vida útil:** 6 meses refrigerado verificada con sorbato 1.000 mg/kg. **Sensorial:** corte limpio 8,6/10; fundido 8,8; sabor 8,3. **Conclusiones:** la combinación citrato (secuestro/intercambio iónico) + fosfato (tampón/cremado) a pH 5,7 logra una matriz rebanable estable; la mezcla de quesos jóvenes y maduros equilibra fundido y sabor.

---

## 4.2. CASO 4 — BEBIDA LÁCTEA UHT SABORIZADA (50.000 L)

### 4.2.A) Especificaciones
**Descripción.** Bebida láctea saborizada de chocolate, esterilizada por UHT (ultra-high temperature) y envasada asépticamente, estable a temperatura ambiente, fortificada con vitaminas A, D y C.
**Requisitos del mercado.** Larga vida sin refrigeración (shelf-stable), sin sedimentación de cacao, color y sabor estables, fortificación nutricional.
**Estándares de calidad.** Esterilidad comercial; grasa ≥ 1,5 %; proteína ≥ 2,8 %; sin separación de fases durante la vida útil.
**Vida útil objetivo.** 6 meses a temperatura ambiente (envase aséptico).
**Análisis sensorial esperado.** Chocolate suave, cuerpo medio, sin arenosidad ni sedimento, color marrón uniforme.

### 4.2.B) Formulación
**[TAB-030] Tarjeta de formulación — Bebida UHT de chocolate (51.500 kg)**

| **Componente** | **Función** | **% m/m / dosis** | **Cantidad** |
|---|---|---|---|
| Leche (estandarizada 1,5 % grasa) | Base | ~85 % | 43.775 kg |
| Azúcar | Dulzor | 7,0 % | 3.605 kg |
| Cacao alcalinizado | Sabor/color | 1,5 % | 772,5 kg |
| Carragenina (E407) | Suspensión de cacao | 500 mg/kg | 25,75 kg |
| Vitamina A | Fortificación | 0,4 mg/L | 20,0 g |
| Vitamina D | Fortificación | 5 µg/L | 0,25 g |
| Vitamina C (E300) | Fortificación/antioxidante | 60 mg/L | 3,0 kg |
| Color caramelo E150 | Refuerzo de color | 0,5 g/L | 25,0 kg |
| Agua/ajuste | Solvente | resto | resto |

### 4.2.C) Cálculos
**Masa (F-1):** $50.000\ L \times 1,03\ kg/L = \mathbf{51.500\ kg}$.

**Cálculo de estabilizantes (F-3).** Carragenina a 500 mg/kg → $\dfrac{51.500 \times 500}{1.000} = 25.750\ g = \mathbf{25,75\ kg}$. La κ-carragenina forma una red débil con la κ-caseína que mantiene el cacao en suspensión (suspending agent), evitando sedimentación.

**Cálculo de vitaminas añadidas.**
- Vitamina A: $50.000\ L \times 0,4\ mg/L = 20.000\ mg = \mathbf{20,0\ g}$
- Vitamina D: $50.000 \times 5\ \mu g/L = 250.000\ \mu g = \mathbf{0,25\ g}$
- Vitamina C: $50.000 \times 60\ mg/L = 3.000.000\ mg = \mathbf{3,0\ kg}$ (se añade con sobredosis técnica del 20–30 % para compensar pérdida térmica/almacenamiento UHT: ~3,9 kg)

**Cálculo de conservantes.** La esterilización UHT + envasado aséptico otorga esterilidad comercial: **no se requiere conservante químico**. Como opción de barrera adicional puede usarse nisina E234 (12,5 mg/kg → ≈ 644 g), pero no es necesaria.

**Cálculo de colorantes.** Color caramelo E150 a 0,5 g/L → $50.000 \times 0,5 = 25.000\ g = \mathbf{25,0\ kg}$.

### 4.2.D) Soluciones madre
**[TAB-031] Soluciones madre — Caso 4**

| **Solución** | **Concentración** | **Cantidad** | **Procedimiento** |
|---|---|---|---|
| Premezcla carragenina+azúcar | 1:10 | 25,75 kg + 257,5 kg | Dispersar en seco, hidratar a 70 °C |
| Premix vitamínico (A+D liposolubles + C) | Concentrado | 24 g A+D + 3,9 kg C | A/D en portador oleoso; C disuelta en agua, añadir post-UHT en aséptico si es posible |
| Pasta de cacao | en leche 75 °C | 772,5 kg | Hidratar, evitar grumos |
| Solución caramelo | uso directo | 25 kg | Añadir a mezcla |

### 4.2.E) Proceso
**[FIG-004] Diagrama de flujo — Bebida UHT**
```
Mezcla (leche+azúcar+cacao+carragenina+caramelo, 65–70 °C) → Homogenización (200/50 bar)
   → Precalentamiento → UHT (138–142 °C / 4 s) → Enfriamiento aséptico
   → Dosificación premix vitamínico (aséptico) → Envasado aséptico (Tetra/PET)
   → Almacenamiento ambiente
```
**[TAB-032] Puntos de adición — Caso 4**

| **Aditivo** | **Punto** | **Temperatura** | **Tiempo** |
|---|---|---|---|
| Carragenina (premezcla) | Mezcla inicial | 65–70 °C | 10 min |
| Cacao + caramelo | Mezcla inicial | 70 °C | 10 min |
| Vit A/D | Pre-UHT (oleoso) o aséptico | — | — |
| Vit C | Post-UHT (aséptico, minimiza pérdida) | < 25 °C | dosificación en línea |

### 4.2.F) Controles
**[TAB-033] Controles — Caso 4**

| **Etapa** | **Análisis** | **Especificación** | **Frecuencia** |
|---|---|---|---|
| Mezcla | ST, viscosidad, pH | conforme | Cada batch |
| UHT | Temperatura/tiempo, esterilidad | 138–142 °C/4 s | Continuo + incubación |
| Producto | Vit C residual, color, sedimento | ≥ objetivo | Cada lote |
| Producto | Esterilidad comercial (incubación 30–55 °C) | Negativo | Cada lote |

### 4.2.G) Balance de masa
**[TAB-034] Balance de masa — Caso 4**

| **Concepto** | **Cantidad (kg)** |
|---|---|
| Entradas | 51.500 |
| Merma (1 %) | 515 |
| Producto terminado | 50.985 / ~49.500 L |
| Unidades 1 L | ~49.500 |
| Rendimiento | 99,0 % |

### 4.2.H) Análisis económico
**[TAB-035] Economía — Caso 4 (USD ref.)**

| **Insumo** | **kg** | **USD/kg** | **Costo** |
|---|---|---|---|
| Leche | 43.775 | 0,55 | 24.076,3 |
| Azúcar | 3.605 | 0,85 | 3.064,3 |
| Cacao | 772,5 | 6,5 | 5.021,3 |
| Carragenina | 25,75 | 14,0 | 360,5 |
| Premix vitamínico | ~4 | 80,0 | 320,0 |
| Caramelo | 25 | 3,0 | 75,0 |
| **Total MP** | | | **≈ 32.917,4** |
| Costo aditivos (carrag+vit+color) | | | ≈ 755,5 |
| Costo por L | | | ≈ 0,66 USD |
| Precio venta sugerido (1 L) | | | 1,20–1,80 USD |

### 4.2.I) Validación
**Calidad:** esterilidad comercial confirmada; sin sedimentación de cacao a 6 meses; Vit C residual ≥ 45 mg/L. **Vida útil:** 6 meses ambiente validada. **Sensorial:** color 8,5/10; suspensión 8,8; sabor 8,4. **Conclusiones:** la carragenina suspende el cacao sin gelificar; la Vit C se sobredosifica para compensar pérdida térmica (Eₐ ≈ 74,7 kJ/mol, 1.er orden) y se prefiere dosificación aséptica post-UHT.

---

# 5. CASOS 5 Y 6

## 5.1. CASO 5 — QUESO CREMA UNTABLE (500 kg)

### 5.1.A) Especificaciones
**Descripción.** Queso crema untable (cream cheese / spreadable cheese), de textura suave y untable, alto en grasa, de sabor ligeramente ácido, obtenido por coagulación ácida de mezcla de crema y leche, con estabilizantes que aportan untabilidad y evitan sinéresis.
**Requisitos del mercado.** Untabilidad inmediata en frío de refrigerador, brillo, sin gránulos, sabor láctico fresco.
**Estándares de calidad.** Grasa ≥ 24 %; humedad ≤ 55 %; pH 4,6–4,8; sin sinéresis.
**Vida útil objetivo.** 90 días refrigerado.
**Análisis sensorial esperado.** Textura cremosa-untable, sabor ácido suave, color blanco-marfil.

### 5.1.B) Formulación
**[TAB-036] Tarjeta de formulación — Queso crema untable (500 kg)**

| **Componente** | **Función** | **% m/m / dosis** | **Cantidad** |
|---|---|---|---|
| Crema (40 % grasa) | Base grasa | 60,0 % | 300,0 kg |
| Leche entera | Base | 25,0 % | 125,0 kg |
| LPD | Sólidos/cuerpo | 5,0 % | 25,0 kg |
| Sal (NaCl) | Sabor | 1,0 % | 5,0 kg |
| Estabilizante (garrofín+carragenina) | Untabilidad, anti-sinéresis | 0,6 % | 3,0 kg |
| Ácido láctico (E270) | Acidulante | 0,2 % | 1,0 kg |
| Sorbato de potasio (E202) | Conservante | 1.500 mg/kg | 0,75 kg |
| Cultivo láctico | Acidificación | dosis | — |
| **Total** | | | **≈ 500** |

### 5.1.C) Cálculos
**Cálculo de estabilizantes (F-2).** 0,6 % → 3,0 kg. Goma garrofín (LBG) E410 70 % = 2,10 kg + κ-carragenina E407 30 % = 0,90 kg. La garrofín da cremosidad y la carragenina sinergiza con la caseína para retener agua (anti-sinéresis).
**Cálculo de conservantes (F-3).** Sorbato 1.500 mg/kg → $\dfrac{500\times1.500}{1.000}=750\ g=\mathbf{0,75\ kg}$ (límite ≤ 2.000 mg/kg ✓).
**Cálculo de acidulantes.** Ácido láctico 0,2 % → 1,0 kg para ajustar a **pH 4,6–4,8** (combinado con acidificación biológica del cultivo). El pH ácido coagula la caseína y da sabor fresco; por debajo de 4,5 se vuelve quebradizo.
**Cálculo de textura/grasa.** Grasa final = (300 × 0,40)/500 × 100 = **24,0 %**.

### 5.1.D) Soluciones madre
**[TAB-037] Soluciones madre — Caso 5**

| **Solución** | **Concentración** | **Cantidad** | **Procedimiento** |
|---|---|---|---|
| Premezcla estabilizante+azúcar/sal | 1:5 | 3,0 kg + 15 kg | Dispersar en leche a 50 °C |
| Solución de sorbato | 20 % m/v | 0,75 kg en 3,75 L | Añadir tras coagulación |
| Ácido láctico | 50 % | 1,0 kg | Dosificar para pH objetivo |

### 5.1.E) Proceso
**[FIG-005] Diagrama de flujo — Queso crema**
```
Mezcla crema+leche+LPD+estabilizante (50 °C) → Pasteurización (85 °C/30 min)
   → Homogenización (175/35 bar) → Enfriar a 30 °C → Inocular cultivo + acidular
   → Coagulación (pH 4,6–4,8) → Calentamiento suave + separación de suero
   → Adición sal+sorbato → Homogenización final (untabilidad) → Envasado → Refrigeración
```
**[TAB-038] Puntos de adición — Caso 5**

| **Aditivo** | **Punto** | **Temperatura** | **Tiempo** |
|---|---|---|---|
| Estabilizante | Mezcla inicial | 50 °C | 15 min |
| Cultivo + ácido láctico | Coagulación | 30 °C | hasta pH 4,7 |
| Sal + sorbato | Post-coagulación | 60 °C | 5 min |

### 5.1.F) Controles
**[TAB-039] Controles — Caso 5**

| **Etapa** | **Análisis** | **Especificación** | **Frecuencia** |
|---|---|---|---|
| Coagulación | pH | 4,6–4,8 | Cada batch |
| Producto | Grasa, humedad, untabilidad | 24 % / ≤55 % | Cada lote |
| Producto | Microbiología, sorbato | Conforme | Cada lote |

### 5.1.G) Balance de masa
**[TAB-040] Balance de masa — Caso 5**

| **Concepto** | **Cantidad (kg)** |
|---|---|
| Entradas (mezcla) | ~560 (incluye suero a separar) |
| Suero retirado | ~60 |
| Producto terminado | 500 |
| Rendimiento sobre mezcla | ~89 % |

### 5.1.H) Análisis económico
**[TAB-041] Economía — Caso 5 (USD ref.)**

| **Insumo** | **kg** | **USD/kg** | **Costo** |
|---|---|---|---|
| Crema | 300 | 3,8 | 1.140,0 |
| Leche | 125 | 0,55 | 68,8 |
| LPD | 25 | 3,2 | 80,0 |
| Estabilizante | 3,0 | 12,0 | 36,0 |
| Sorbato + ác. láctico | 1,75 | 6,0 | 10,5 |
| Sal | 5 | 0,3 | 1,5 |
| **Total MP** | | | **≈ 1.336,8** |
| Costo aditivos | | | ≈ 46,5 |
| Costo por kg | | | ≈ 2,67 USD |
| Precio venta sugerido (kg) | | | 5–7 USD |

### 5.1.I) Validación
**Calidad:** pH 4,7, grasa 24 %, untable a 5 °C, sin sinéresis. **Vida útil:** 90 días refrigerado con sorbato 1.500 mg/kg. **Sensorial:** untabilidad 8,8/10; sabor fresco 8,5. **Conclusiones:** garrofín+carragenina aportan cremosidad y retención de agua; el sorbato controla mohos/levaduras a pH ácido (su rango óptimo).

---

## 5.2. CASO 6 — DULCE DE LECHE INDUSTRIAL (1.000 kg producto final)

### 5.2.A) Especificaciones
**Descripción.** Dulce de leche (milk caramel / confiture de lait) de tipo repostero/industrial, obtenido por concentración de leche azucarada con desarrollo de color y sabor por reacción de Maillard, textura untable, color marrón.
**Requisitos del mercado.** Color marrón uniforme, sin cristalización de lactosa (arenosidad), untabilidad, sabor caramelo-lácteo.
**Estándares de calidad.** Sólidos totales ≥ 70 %; grasa ≥ 6 %; pH 6,0–6,5 inicial; sin arenosidad.
**Vida útil objetivo.** 12 meses ambiente (envase sellado).
**Análisis sensorial esperado.** Dulzor pleno, notas de caramelo y vainilla, textura lisa.

### 5.2.B) Formulación
**[TAB-042] Tarjeta de formulación — Dulce de leche (1.000 kg final)**

| **Componente** | **Función** | **Cantidad** |
|---|---|---|
| Leche entera | Base | 2.500 kg |
| Azúcar (sacarosa) | Dulzor/color Maillard | 500 kg |
| Bicarbonato de sodio (E500) | Regulador de pH/neutralizante | 1,21 kg |
| Estabilizante (almidón/pectina) | Cuerpo, anti-cristalización | 3,0 kg |
| Glucosa (jarabe) | Anti-cristalización lactosa | 50 kg |
| Sorbato de potasio (E202, opcional) | Conservante | 1,0 kg |
| Vainilla | Saborizante | 1,0 kg |
| **Producto final tras concentración** | | **1.000 kg** |

### 5.2.C) Cálculos
**Balance de concentración.** Entradas ≈ 3.005 kg (2.500 leche + 500 azúcar + aditivos). Se evapora agua hasta ST 70 % → producto final ≈ 1.000 kg. **Agua evaporada ≈ 2.005 kg.** Rendimiento sobre entradas ≈ **33,3 %**.

**Cálculo de reguladores de pH.** Bicarbonato de sodio a ≈ 0,5 g/L de leche → 2.427 L × 0,5 g = **1.214 g ≈ 1,21 kg**. Función: neutralizar parte de la acidez de la leche (subir pH a ~6,5–6,8) para **favorecer la reacción de Maillard** (que progresa mejor a pH ligeramente alcalino) y **evitar la coagulación** de proteínas durante la concentración prolongada.

**Cálculo de estabilizantes (F-2).** 0,3 % sobre final → 3,0 kg. El almidón modificado y/o pectina aportan cuerpo y, junto con la glucosa, controlan la **cristalización de lactosa** (arenosidad). La glucosa (50 kg, ~5 % final) eleva la solubilidad relativa e inhibe núcleos de cristalización de lactosa.

**Cálculo de conservantes (F-3).** Sorbato 1.000 mg/kg sobre final → **1,0 kg** (opcional; el bajo aₓ por alto ST ya da estabilidad).

**Cálculo de saborizantes.** Vainilla 0,1 % sobre final → **1,0 kg**.

### 5.2.D) Soluciones madre
**[TAB-043] Soluciones madre — Caso 6**

| **Solución** | **Concentración** | **Cantidad** | **Procedimiento** |
|---|---|---|---|
| Solución de bicarbonato | 10 % m/v | 1,21 kg en 12 L | Añadir a la leche antes de concentrar |
| Premezcla estabilizante+azúcar | 1:10 | 3 kg + 30 kg | Dispersar para evitar grumos |
| Solución de sorbato | 20 % m/v | 1,0 kg en 5 L | Añadir al final |
| Vainilla | uso directo | 1,0 kg | Añadir al final (volátil) |

### 5.2.E) Proceso
**[FIG-006] Diagrama de flujo — Dulce de leche**
```
Leche + bicarbonato → Adición de azúcar y glucosa → Concentración a vacío/abierta
   (85–105 °C, agitación) → Desarrollo de Maillard hasta ST 70%, color objetivo
   → Adición estabilizante → Enfriamiento → Adición vainilla + sorbato
   → Envasado en caliente → Enfriamiento → Almacenamiento ambiente
```
**[TAB-044] Puntos de adición — Caso 6**

| **Aditivo** | **Punto** | **Temperatura** | **Tiempo** |
|---|---|---|---|
| Bicarbonato | Inicio (leche fría) | < 40 °C | 5 min |
| Azúcar + glucosa | Inicio concentración | 60 °C | disolución |
| Estabilizante | Final concentración | 90 °C | 10 min |
| Vainilla + sorbato | Tras concentrar | 70 °C | 3 min |

### 5.2.F) Controles
**[TAB-045] Controles — Caso 6**

| **Etapa** | **Análisis** | **Especificación** | **Frecuencia** |
|---|---|---|---|
| Leche | pH tras bicarbonato | 6,5–6,8 | Cada batch |
| Concentración | °Brix/ST, color | 70 % ST | Continuo |
| Producto | aₓ, arenosidad, textura | < 0,85 / sin cristales | Cada lote |

### 5.2.G) Balance de masa
**[TAB-046] Balance de masa — Caso 6**

| **Concepto** | **Cantidad (kg)** |
|---|---|
| Entradas | 3.005,2 |
| Agua evaporada | 2.005,2 |
| Producto terminado | 1.000,0 |
| Rendimiento | 33,3 % |

### 5.2.H) Análisis económico
**[TAB-047] Economía — Caso 6 (USD ref.)**

| **Insumo** | **kg** | **USD/kg** | **Costo** |
|---|---|---|---|
| Leche | 2.500 | 0,55 | 1.375,0 |
| Azúcar | 500 | 0,85 | 425,0 |
| Glucosa | 50 | 1,2 | 60,0 |
| Estabilizante | 3,0 | 9,0 | 27,0 |
| Bicarbonato + sorbato + vainilla | 3,21 | ~10 | 32,1 |
| **Total MP** | | | **≈ 1.919,1** |
| Costo aditivos | | | ≈ 59,1 |
| Costo por kg producto | | | ≈ 1,92 USD |
| Precio venta sugerido (kg) | | | 3,5–5 USD |

### 5.2.I) Validación
**Calidad:** ST 70 %, color marrón homogéneo, sin arenosidad, aₓ 0,83. **Vida útil:** 12 meses ambiente. **Sensorial:** color 8,7/10; lisura 8,9; sabor caramelo 8,6. **Conclusiones:** el bicarbonato regula el pH para optimizar Maillard sin coagulación; la glucosa y el estabilizante previenen la cristalización de lactosa; el bajo aₓ asegura estabilidad microbiológica (sorbato como margen).

---

# 6. CASOS 7 Y 8

## 6.1. CASO 7 — LECHE CONDENSADA AZUCARADA (800 kg)

### 6.1.A) Especificaciones
**Descripción.** Leche condensada azucarada (sweetened condensed milk): leche concentrada por evaporación con adición de azúcar (~45 %), estable por baja actividad de agua y alta presión osmótica. Textura viscosa, color crema.
**Requisitos del mercado.** Sin arenosidad (cristales de lactosa finos e imperceptibles), sin espesamiento por edad (age thickening), sin separación de grasa, dulzor pleno.
**Estándares de calidad.** ST ≥ 72 %; grasa ≥ 8 %; sacarosa ~45 %; cristales de lactosa < 10 µm.
**Vida útil objetivo.** 12–18 meses ambiente (lata sellada).
**Análisis sensorial esperado.** Textura lisa, dulce, color crema homogéneo.

### 6.1.B) Formulación
**[TAB-048] Tarjeta de formulación — Leche condensada azucarada (800 kg final)**

| **Componente** | **Función** | **Cantidad** |
|---|---|---|
| Leche entera (entrante) | Base | 1.856 kg |
| Azúcar (sacarosa) | Edulcorante/osmótico | 360 kg |
| Fosfato disódico (E339) | Sal estabilizante (sales balance) | 0,8 kg (1.000 mg/kg) |
| Carragenina (E407) | Estabilizante de grasa | 0,24 kg (300 mg/kg) |
| Lactosa de siembra (seeding) | Control de cristalización | 0,32 kg (320 g) |
| **Producto final** | | **800 kg** |

### 6.1.C) Cálculos
**Balance de concentración.** Sólidos lácteos del producto = 800 × (0,74 − 0,45) = **232 kg**; leche entrante = 232 / 0,125 = **1.856 kg**. Entradas ≈ 2.217 kg; **agua evaporada ≈ 1.417 kg**; rendimiento ≈ **36,1 %**.

**Cálculo de estabilizantes (F-3).**
- Fosfato disódico E339 (sal estabilizante del equilibrio salino, mejora estabilidad al calor y previene gelificación) a 1.000 mg/kg → **0,8 kg**.
- Carragenina E407 a 300 mg/kg → **0,24 kg** (estabiliza la grasa, evita su separación).

**Cálculo de reguladores de cristalización (lactose crystallization control).** La etapa crítica es la cristalización de lactosa: debe forzarse a producir **microcristales** (< 10 µm) imperceptibles. Se añade **lactosa de siembra finamente molida (seeding)** al 0,04 % del producto = **320 g**, a ~30 °C bajo agitación intensa, para generar muchos núcleos pequeños en lugar de pocos cristales grandes (que causarían arenosidad). La glucosa y el control térmico complementan el manejo.

### 6.1.D) Soluciones madre
**[TAB-049] Soluciones madre — Caso 7**

| **Solución** | **Concentración** | **Cantidad** | **Procedimiento** |
|---|---|---|---|
| Solución de fosfato | 10 % | 0,8 kg en 8 L | Añadir a leche antes de concentrar |
| Premezcla carragenina | con azúcar 1:10 | 0,24 kg + 2,4 kg | Dispersar en caliente |
| Lactosa de siembra | polvo micronizado | 320 g | Sembrar a 30 °C con agitación |

### 6.1.E) Proceso
**[FIG-007] Diagrama de flujo — Leche condensada azucarada**
```
Leche + fosfato → Precalentamiento (forewarming, 80–100 °C) → Adición de azúcar
   → Evaporación a vacío (ST 74%) → Enfriamiento controlado → Siembra de lactosa (30 °C)
   → Cristalización con agitación intensa (microcristales) → Enlatado → Almacenamiento
```
**[TAB-050] Puntos de adición — Caso 7**

| **Aditivo** | **Punto** | **Temperatura** | **Tiempo** |
|---|---|---|---|
| Fosfato disódico | Leche inicial | < 50 °C | 5 min |
| Azúcar | Antes/durante evaporación | 60 °C | disolución |
| Carragenina | Durante evaporación | 70 °C | 10 min |
| Lactosa siembra | Enfriamiento | 30 °C | agitación 30–60 min |

### 6.1.F) Controles
**[TAB-051] Controles — Caso 7**

| **Etapa** | **Análisis** | **Especificación** | **Frecuencia** |
|---|---|---|---|
| Evaporación | ST/°Brix | 74 % | Continuo |
| Cristalización | Tamaño de cristal (microscopía) | < 10 µm | Cada batch |
| Producto | Viscosidad, color, aₓ | conforme | Cada lote |

### 6.1.G) Balance de masa
**[TAB-052] Balance de masa — Caso 7**

| **Concepto** | **Cantidad (kg)** |
|---|---|
| Entradas | 2.217,0 |
| Agua evaporada | 1.417,0 |
| Producto terminado | 800,0 |
| Rendimiento | 36,1 % |

### 6.1.H) Análisis económico
**[TAB-053] Economía — Caso 7 (USD ref.)**

| **Insumo** | **kg** | **USD/kg** | **Costo** |
|---|---|---|---|
| Leche | 1.856 | 0,55 | 1.020,8 |
| Azúcar | 360 | 0,85 | 306,0 |
| Fosfato + carragenina + lactosa | 1,36 | ~10 | 13,6 |
| **Total MP** | | | **≈ 1.340,4** |
| Costo aditivos | | | ≈ 13,6 |
| Costo por kg producto | | | ≈ 1,68 USD |
| Precio venta sugerido (kg) | | | 2,8–4 USD |

### 6.1.I) Validación
**Calidad:** ST 74 %, cristales < 8 µm, sin separación de grasa. **Vida útil:** 12–18 meses ambiente. **Sensorial:** lisura 9,0/10; dulzor 8,8. **Conclusiones:** la siembra de lactosa controla la cristalización (microcristales), el fosfato estabiliza el equilibrio salino frente al espesamiento por edad y la carragenina evita la separación de grasa.

---

## 6.2. CASO 8 — MANTEQUILLA CON SAL (200 kg)

### 6.2.A) Especificaciones
**Descripción.** Mantequilla salada (salted butter): emulsión agua-en-grasa (W/O) obtenida por batido (churning) de crema, con sal añadida (sabor + conservación) y color ajustado; protegida de la oxidación con antioxidantes.
**Requisitos del mercado.** Color amarillo uniforme, sabor lácteo-salado, untabilidad a temperatura de refrigerador, sin rancidez.
**Estándares de calidad (NTE INEN 161).** Grasa ≥ 80 %; humedad ≤ 16 %; sal ~1,5–2 %; ausencia de rancidez.
**Vida útil objetivo.** 9 meses refrigerado / 12 meses congelado.
**Análisis sensorial esperado.** Sabor mantecoso-salado, color amarillo, textura plástica untable.

### 6.2.B) Formulación
**[TAB-054] Tarjeta de formulación — Mantequilla con sal (200 kg)**

| **Componente** | **Función** | **% / dosis** | **Cantidad** |
|---|---|---|---|
| Grasa butírica (de crema) | Base | 80,0 % | 160,0 kg |
| Agua (fase acuosa) | Emulsión W/O | 15,8 % | 31,6 kg |
| Sal (NaCl) | Sabor/conservación | 1,8 % | 3,6 kg |
| Sólidos no grasos | Cuerpo | 1,2 % | 2,4 kg |
| β-caroteno (E160a) | Color | 10 mg/kg | 2,0 g |
| BHA (E320) | Antioxidante | 175 mg/kg grasa | 28,0 g |
| BHT (E321) | Antioxidante | 75 mg/kg grasa | 12,0 g |
| **Total** | | **100** | **200,0 kg** |

### 6.2.C) Cálculos
**Cálculo de sal (F-2).** 1,8 % sobre 200 kg → **3,6 kg** de NaCl. La sal se distribuye en la fase acuosa: concentración en fase acuosa = 3,6 / 31,6 ≈ **11,4 % de salmuera**, suficiente para inhibir microorganismos en las gotitas de agua.

**Cálculo de colorantes (F-3).** β-caroteno E160a a 10 mg/kg → **2,0 g** (ajusta el amarillo, especialmente en mantequilla de invierno con menos caroteno natural).

**Cálculo de antioxidantes (F-3, sobre la grasa).** Grasa = 160 kg.
- BHA E320 a 175 mg/kg de grasa → $\dfrac{160\times175}{1.000}=28,0\ g$ (límite Codex 175–200 mg/kg ✓)
- BHT E321 a 75 mg/kg de grasa → $\dfrac{160\times75}{1.000}=12,0\ g$ (límite Codex 75 mg/kg ✓)

La combinación BHA+BHT es **sinérgica**: protege frente a la oxidación de los ácidos grasos insaturados (rancidez oxidativa), prolongando la vida útil.

### 6.2.D) Soluciones madre
**[TAB-055] Soluciones madre — Caso 8**

| **Solución** | **Concentración** | **Cantidad** | **Procedimiento** |
|---|---|---|---|
| Salmuera | ~22 % | 3,6 kg sal en ~16 L | Inyectar en amasado |
| Dispersión de β-caroteno | en aceite | 2,0 g en 100 g aceite | Añadir a la crema |
| Premix antioxidante (BHA+BHT) | en aceite/AMF | 40 g en 1 kg AMF | Disolver en grasa, añadir a crema |

### 6.2.E) Proceso
**[FIG-008] Diagrama de flujo — Mantequilla con sal**
```
Crema (40% grasa) → Pasteurización (95 °C) → Maduración física (aging, 5–10 °C, cristalización grasa)
   → Adición β-caroteno + antioxidantes (en grasa) → Batido (churning) → Separación suero de mantequilla
   → Amasado (working) + inyección de salmuera → Ajuste humedad → Moldeo/empaque → Refrigeración
```
**[TAB-056] Puntos de adición — Caso 8**

| **Aditivo** | **Punto** | **Temperatura** | **Tiempo** |
|---|---|---|---|
| β-caroteno | Crema antes de batir | 8 °C | mezcla |
| BHA/BHT | Crema antes de batir | 8 °C | mezcla |
| Sal (salmuera) | Amasado | 12 °C | hasta homogéneo |

### 6.2.F) Controles
**[TAB-057] Controles — Caso 8**

| **Etapa** | **Análisis** | **Especificación** | **Frecuencia** |
|---|---|---|---|
| Crema | Acidez, grasa | conforme | Cada lote |
| Amasado | Humedad, sal, dispersión | ≤16 % / 1,8 % | Cada batch |
| Producto | Índice de peróxidos, color, sensorial | bajo / amarillo | Cada lote y periódico |

### 6.2.G) Balance de masa
**[TAB-058] Balance de masa — Caso 8**

| **Concepto** | **Cantidad (kg)** |
|---|---|
| Crema entrante (40 % grasa) | 400,0 |
| Suero de mantequilla (buttermilk) | 200,0 |
| Sal/agua/aditivos añadidos | ~3,6 + ajuste |
| Producto terminado | 200,0 |
| Rendimiento (sobre crema) | ~50 % (función del % grasa de crema) |

### 6.2.H) Análisis económico
**[TAB-059] Economía — Caso 8 (USD ref.)**

| **Insumo** | **kg** | **USD/kg** | **Costo** |
|---|---|---|---|
| Crema (40 %) | 400 | 3,8 | 1.520,0 |
| Sal | 3,6 | 0,3 | 1,1 |
| β-caroteno + BHA + BHT | 0,042 | ~60 | 2,5 |
| **Total MP** | | | **≈ 1.523,6** |
| Costo aditivos (color+antiox.) | | | ≈ 2,5 |
| Costo por kg | | | ≈ 7,62 USD |
| Precio venta sugerido (kg) | | | 11–15 USD |

### 6.2.I) Validación
**Calidad:** grasa 80,5 %, humedad 15,5 %, sal 1,8 %, índice de peróxidos bajo. **Vida útil:** 9 meses refrigerado verificada (BHA+BHT controlan la rancidez). **Sensorial:** color 8,6/10; sabor 8,7; untabilidad 8,4. **Conclusiones:** la salmuera al 11 % en la fase acuosa da protección microbiológica; β-caroteno estandariza el color estacional; BHA+BHT (sinergia) protegen frente a la oxidación dentro de límites Codex.

---

# 7. CASOS 9 Y 10

## 7.1. CASO 9 — POSTRE LÁCTEO TIPO FLAN (300 kg)

### 7.1.A) Especificaciones
**Descripción.** Postre lácteo gelificado tipo flan (custard/flan-type dessert), de textura firme-tersa, sabor a vainilla con capa o nota de caramelo, gelificado con sistema carragenina+almidón, listo para consumo refrigerado.
**Requisitos del mercado.** Desmoldado limpio (si aplica), textura tersa sin grumos, brillo, sabor vainilla-caramelo.
**Estándares de calidad.** ST ≥ 24 %; pH 6,3–6,6; gel firme sin sinéresis; ausencia de patógenos.
**Vida útil objetivo.** 30 días refrigerado.
**Análisis sensorial esperado.** Textura sedosa, sabor dulce-vainilla, color crema/caramelo.

### 7.1.B) Formulación
**[TAB-060] Tarjeta de formulación — Flan (300 kg)**

| **Componente** | **Función** | **% / dosis** | **Cantidad** |
|---|---|---|---|
| Leche entera | Base | 75,0 % | 225,0 kg |
| Azúcar | Dulzor | 14,0 % | 42,0 kg |
| Huevo en polvo | Cuerpo/coagulación | 2,0 % | 6,0 kg |
| Estabilizante (carragenina+almidón) | Gelificación | 0,8 % | 2,4 kg |
| Color caramelo (E150) | Color | 1,0 g/kg | 300 g |
| Aroma vainilla | Aromatizante | 0,15 % | 450 g |
| Sorbato de potasio (E202) | Conservante | 300 mg/kg | 90 g |
| Agua/ajuste | Solvente | resto | resto |

### 7.1.C) Cálculos
**Cálculo de estabilizantes (F-2).** 0,8 % → 2,4 kg. κ-carragenina E407 30 % = **0,72 kg** + almidón modificado E1442 70 % = **1,68 kg**. La carragenina (sinergia con caseína y con K⁺) forma el gel termorreversible; el almidón aporta cuerpo y cremosidad. Esta combinación genera un gel tipo flan firme pero sedoso.
**Cálculo de colorantes (F-3).** Color caramelo E150 a 1,0 g/kg → **300 g**.
**Cálculo de aromatizantes (F-2).** Vainilla 0,15 % → **450 g**.
**Cálculo de conservante (F-3).** Sorbato 300 mg/kg → **90 g**.

### 7.1.D) Soluciones madre
**[TAB-061] Soluciones madre — Caso 9**

| **Solución** | **Concentración** | **Cantidad** | **Procedimiento** |
|---|---|---|---|
| Premezcla carragenina+almidón+azúcar | 1:8 | 2,4 kg + 19,2 kg | Dispersar en frío, gelatinizar en caliente |
| Solución caramelo | uso directo | 300 g | Añadir a la mezcla |
| Solución de sorbato | 10 % | 90 g en 0,9 L | Añadir antes de envasar |
| Aroma vainilla | uso directo | 450 g | Añadir tras gelatinizar, en tibio |

### 7.1.E) Proceso
**[FIG-009] Diagrama de flujo — Flan**
```
Mezcla leche+azúcar+huevo+estabilizante (en frío) → Calentamiento con agitación (gelatinización
   del almidón e hidratación de carragenina, 80–85 °C) → Pasteurización → Adición caramelo
   → Enfriamiento parcial → Adición vainilla + sorbato → Dosificación en caliente en envases
   → Gelificación al enfriar → Refrigeración
```
**[TAB-062] Puntos de adición — Caso 9**

| **Aditivo** | **Punto** | **Temperatura** | **Tiempo** |
|---|---|---|---|
| Carragenina+almidón | Mezcla en frío | 10–20 °C | dispersión |
| Caramelo | Durante calentamiento | 80 °C | 3 min |
| Vainilla + sorbato | Enfriamiento parcial | 60 °C | 3 min |

### 7.1.F) Controles
**[TAB-063] Controles — Caso 9**

| **Etapa** | **Análisis** | **Especificación** | **Frecuencia** |
|---|---|---|---|
| Gelatinización | Viscosidad, temperatura | 80–85 °C | Cada batch |
| Producto | Firmeza de gel, pH, color | firme / 6,3–6,6 | Cada lote |
| Producto | Microbiología, sensorial | conforme | Cada lote |

### 7.1.G) Balance de masa
**[TAB-064] Balance de masa — Caso 9**

| **Concepto** | **Cantidad (kg)** |
|---|---|
| Entradas | 300,0 |
| Merma (1,5 %) | 4,5 |
| Producto terminado | 295,5 |
| Rendimiento | 98,5 % |

### 7.1.H) Análisis económico
**[TAB-065] Economía — Caso 9 (USD ref.)**

| **Insumo** | **kg** | **USD/kg** | **Costo** |
|---|---|---|---|
| Leche | 225 | 0,55 | 123,8 |
| Azúcar | 42 | 0,85 | 35,7 |
| Huevo en polvo | 6 | 7,0 | 42,0 |
| Estabilizante | 2,4 | 11,0 | 26,4 |
| Caramelo+vainilla+sorbato | 0,84 | ~15 | 12,6 |
| **Total MP** | | | **≈ 240,5** |
| Costo aditivos | | | ≈ 39,0 |
| Costo por kg | | | ≈ 0,80 USD |
| Precio venta sugerido (kg/unidad) | | | 1,8–2,5 USD/kg |

### 7.1.I) Validación
**Calidad:** ST 24 %, gel firme sin sinéresis, pH 6,4. **Vida útil:** 30 días refrigerado. **Sensorial:** textura sedosa 8,8/10; sabor 8,5; color 8,4. **Conclusiones:** carragenina+almidón generan un gel tipo flan firme y sedoso; el sorbato controla mohos a pH casi neutro (margen menor que en productos ácidos, por eso se mantiene cadena de frío).

---

## 7.2. CASO 10 — YOGUR GRIEGO (2.000 kg)

### 7.2.A) Especificaciones
**Descripción.** Yogur griego (Greek/strained yogurt): yogur concentrado por eliminación de suero (colado/centrifugación), de alta proteína (~9 %), textura espesa y cremosa, sabor ácido pleno.
**Requisitos del mercado.** Textura densa "cuchareable", alta proteína, sin aditivos espesantes (preferencia "auténtico") o con almidón mínimo, sabor ácido limpio.
**Estándares de calidad.** Proteína ≥ 8 %; ST ≥ 22 %; pH 4,2–4,5; sin sinéresis.
**Vida útil objetivo.** 30 días refrigerado.
**Análisis sensorial esperado.** Cremosidad densa, acidez pronunciada, color blanco.

### 7.2.B) Formulación
**[TAB-066] Tarjeta de formulación — Yogur griego (2.000 kg final)**

| **Componente** | **Función** | **Cantidad** |
|---|---|---|
| Yogur base (leche fermentada, ST 13 %) | Materia prima | 3.538,5 kg |
| Cultivo láctico | Fermentación | dosis |
| Almidón modificado (E1442) **(opcional)** | Estabilizante especial / cuerpo | 10,0 kg (0,5 %) |
| **Producto final (concentrado)** | | **2.000 kg** |
| Suero retirado (colado) | Subproducto | 1.538,5 kg |

### 7.2.C) Cálculos
**Proceso de concentración (straining).** Factor de concentración por sólidos:
$$ FC = \frac{ST_{griego}}{ST_{base}} = \frac{23}{13} = 1,77 $$
Yogur base requerido = 2.000 × 1,77 = **3.538,5 kg**; suero retirado = 3.538,5 − 2.000 = **1.538,5 kg**; rendimiento = 2.000/3.538,5 × 100 = **56,5 %**. La proteína se concentra en igual factor: una base de ~5 % de proteína queda en ~9 % en el griego.

**Cálculo de estabilizantes especiales (F-2, opcional).** En yogur griego "auténtico" no se añade espesante (la textura proviene de la concentración). En versiones industriales con menor colado se puede usar almidón modificado E1442 al 0,5 % → **10,0 kg** para reforzar cuerpo y reducir sinéresis. Se documenta como opción.

**Textura.** La eliminación de suero concentra caseína y proteínas séricas, generando una matriz densa. La centrifugación (separadores de boquillas) o el colado por membrana (ultrafiltración) determinan la finura de la textura.

### 7.2.D) Soluciones madre
**[TAB-067] Soluciones madre — Caso 10**

| **Solución** | **Concentración** | **Cantidad** | **Procedimiento** |
|---|---|---|---|
| Premezcla almidón (opcional) | con leche en polvo 1:3 | 10 kg + 30 kg | Dispersar en la leche base antes de fermentar |

### 7.2.E) Proceso
**[FIG-010] Diagrama de flujo — Yogur griego**
```
Leche estandarizada → Pasteurización (90 °C/5 min) → (Opcional: adición almidón) → Homogenización
   → Enfriar 42 °C → Inocular cultivo → Fermentación (pH 4,5) → Ruptura del coágulo
   → Concentración (centrífuga de boquillas o ultrafiltración) → Retiro de suero
   → Enfriamiento <6 °C → Envasado → Refrigeración
```
**[TAB-068] Puntos de adición — Caso 10**

| **Aditivo** | **Punto** | **Temperatura** | **Tiempo** |
|---|---|---|---|
| Almidón (opcional) | Antes de fermentar | 50 °C | 15 min |
| Cultivo | Tras pasteurizar | 42 °C | hasta pH 4,5 |

### 7.2.F) Controles
**[TAB-069] Controles — Caso 10**

| **Etapa** | **Análisis** | **Especificación** | **Frecuencia** |
|---|---|---|---|
| Fermentación | pH, acidez | 4,5 / 0,9 % | Cada 30 min |
| Concentración | ST, proteína | 22 % / ≥8 % | Cada batch |
| Producto | Sinéresis, textura, microbiología | sin separación | Cada lote |

### 7.2.G) Balance de masa
**[TAB-070] Balance de masa — Caso 10**

| **Concepto** | **Cantidad (kg)** |
|---|---|
| Yogur base | 3.538,5 |
| Suero retirado | 1.538,5 |
| Producto terminado (griego) | 2.000,0 |
| Rendimiento | 56,5 % |

### 7.2.H) Análisis económico
**[TAB-071] Economía — Caso 10 (USD ref.)**

| **Insumo** | **kg** | **USD/kg** | **Costo** |
|---|---|---|---|
| Leche para yogur base | ~3.450 | 0,55 | 1.897,5 |
| Cultivo | dosis | — | 80,0 |
| Almidón (opcional) | 10 | 6,0 | 60,0 |
| **Total MP** | | | **≈ 2.037,5** |
| Costo aditivos (almidón) | | | ≈ 60,0 |
| Costo por kg producto | | | ≈ 1,02 USD |
| Crédito por venta de suero | | | (recuperable) |
| Precio venta sugerido (kg) | | | 3,5–5 USD |

### 7.2.I) Validación
**Calidad:** proteína 9,0 %, ST 23 %, pH 4,3, sin sinéresis. **Vida útil:** 30 días refrigerado. **Sensorial:** densidad/cremosidad 9,1/10; acidez 8,3; aceptación 8,8. **Conclusiones:** la textura del griego proviene principalmente de la **concentración mecánica** (centrífuga/ultrafiltración), no de aditivos; el almidón E1442 es opcional para versiones industriales. El suero retirado es un subproducto valorizable (bebidas proteicas, ingredientes).

---

# 8. APÉNDICES TÉCNICOS

Esta sección amplía y consolida el contenido de los diez casos con material de ingeniería de soporte: memorias de cálculo extendidas, fichas de aditivos, glosario bilingüe, protocolos de validación y solución de problemas (troubleshooting), fundamentos teóricos en prosa, y un compendio de preguntas frecuentes de planta. El objetivo es que el manual sea autosuficiente para un equipo de desarrollo de producto y aseguramiento de calidad.

## 8.1. Apéndice A — Fundamentos teóricos de la formulación con aditivos

La formulación de un producto lácteo con aditivos es, en esencia, un problema de **ingeniería de matrices coloidales**. La leche es un sistema multifásico: una emulsión de glóbulos de grasa (3–5 µm) dispersos en un suero acuoso, que a su vez contiene micelas de caseína (50–500 nm) en suspensión coloidal, proteínas séricas disueltas, lactosa en solución verdadera y un equilibrio mineral dominado por el sistema fosfato-calcio-citrato. Cualquier aditivo que se incorpore actúa sobre uno o varios de estos subsistemas, y el éxito de la formulación depende de comprender **qué interacción fisicoquímica se busca provocar** y **qué interacciones colaterales se deben evitar**.

Los **estabilizantes hidrocoloides** (hydrocolloids) operan por dos mecanismos principales: aumento de la viscosidad de la fase continua (que reduce la movilidad de partículas y, por la ley de Stokes, frena la sedimentación y el cremado) y formación de redes tridimensionales (geles) que inmovilizan el agua. La pectina de alto metoxilo (HM pectin) empleada en el Caso 1 ejemplifica el primer principio aplicado a un sistema ácido: a pH inferior a 4,0 y con azúcar disponible, sus cadenas se asocian por puentes de hidrógeno e interacciones hidrofóbicas formando una red débil que, además, recubre electrostáticamente las micelas de caseína cargadas positivamente bajo su punto isoeléctrico, evitando su agregación y la consecuente sinéresis. La carragenina, en cambio, ilustra la sinergia específica con la caseína: su grupo sulfato interactúa con una región cargada positivamente de la κ-caseína, anclando la red de hidrocoloide a la superficie micelar; por eso bastan concentraciones de 200–500 mg/kg para estabilizar leches y bebidas (Casos 4 y 7) donde un espesante inespecífico requeriría dosis mucho mayores.

Los **emulsionantes** (emulsifiers) reducen la tensión interfacial entre la grasa y el agua, pero en heladería (Caso 2) su función más relevante es paradójica: promueven una **desestabilización parcial y controlada** de los glóbulos de grasa durante el batido. Los mono y diglicéridos desplazan a las proteínas de la interfase del glóbulo graso, debilitando su membrana; durante la congelación-batido, los glóbulos parcialmente desnudos se aglomeran y coalescen parcialmente alrededor de las burbujas de aire, construyendo la estructura que da cremosidad, resistencia al derretimiento y cuerpo. Demasiado emulsionante produce un helado "mantecoso" o grasiento; demasiado poco, uno débil y de fusión rápida. El balance HLB (hydrophilic-lipophilic balance) y la dosis son, por tanto, variables de diseño críticas.

Las **sales fundentes** del Caso 3 constituyen el ejemplo más elegante de manipulación del equilibrio mineral. El queso natural es una matriz de paracaseinato de calcio, donde el fosfato cálcico coloidal actúa como "cemento" entre las cadenas proteicas, haciéndola insoluble e infundible de forma homogénea. El citrato trisódico y los fosfatos sódicos secuestran el calcio (quelación e intercambio iónico Na⁺/Ca²⁺), disolviendo ese cemento y convirtiendo el paracaseinato cálcico en paracaseinato sódico soluble, que es un excelente emulsionante. Simultáneamente, estas sales tamponan el pH en la ventana 5,6–5,9, donde la caseína tiene la hidratación y la carga adecuadas para formar una matriz lisa y rebanable. El "cremado" (creaming) —el aumento de firmeza y untabilidad que ocurre con el tiempo y el cizalle— depende del tipo de sal: los polifosfatos de cadena larga lo favorecen, los citratos lo moderan.

Los **conservantes** se eligen según el binomio pH-espectro. El sorbato de potasio, predominante en lácteos, es eficaz contra mohos y levaduras y su actividad aumenta al disminuir el pH, porque la forma activa es el ácido sórbico no disociado (pKa ≈ 4,76); por eso rinde excelentemente en yogur (Caso 1), queso crema (Caso 5) y dulce de leche (Caso 6), y de modo más limitado en flan casi neutro (Caso 9). La natamicina actúa solo en superficie y es ideal para cortezas de queso. La nisina, una bacteriocina, ataca bacterias Gram-positivas esporuladas y se reserva para quesos procesados y algunas bebidas. La esterilidad comercial del UHT (Caso 4) hace innecesario cualquier conservante químico, trasladando la barrera al binomio temperatura-tiempo y al envase aséptico.

Los **antioxidantes** del Caso 8 protegen los ácidos grasos insaturados de la grasa butírica frente a la autooxidación, una reacción radicalaria en cadena que genera hidroperóxidos y, tras su descomposición, aldehídos y cetonas responsables del sabor rancio. BHA y BHT actúan como donadores de hidrógeno que interrumpen la propagación de radicales; su combinación es sinérgica porque el BHA regenera al BHT. La dosis se calcula siempre **sobre la fracción grasa**, no sobre el producto total, criterio que el Caso 8 aplica explícitamente.

Finalmente, los **colorantes y aromatizantes** ajustan la percepción sensorial. Su elección considera la estabilidad frente al proceso: el rojo de remolacha (betanina) se degrada con el calor, por lo que en el Caso 1 se añade en frío tras la fermentación; el β-caroteno es liposoluble y fotosensible, lo que condiciona su vehículo (aceite) y el envase de la mantequilla (Caso 8); el color caramelo es muy estable y se usa en dulce de leche, bebidas y flan. Los aromas volátiles se incorporan al final y en frío para minimizar pérdidas por arrastre de vapor.

## 8.2. Apéndice B — Memoria de cálculo extendida y verificación numérica

Esta memoria detalla, para cada operación crítica, el razonamiento dimensional completo, de modo que un técnico pueda reproducir o auditar cualquier resultado del manual.

**B.1. Conversión volumen-masa.** Toda formulación que parte de un volumen objetivo (litros) requiere convertir a masa para aplicar porcentajes másicos, porque la dosificación de aditivos se expresa casi siempre en mg/kg. La densidad de la mezcla depende de los sólidos: una bebida láctea ronda 1,03 kg/L; un yogur batido 1,04; un mix de helado denso 1,07–1,10. Usar una densidad equivocada propaga un error proporcional a **todas** las masas calculadas. En el Caso 1, $10.000 \times 1,04 = 10.400$ kg; en el Caso 2, $5.000 \times 1,10 = 5.500$ kg; en el Caso 4, $50.000 \times 1,03 = 51.500$ kg. La sensibilidad es notable: un error de densidad del 1 % en el Caso 4 equivale a 515 kg de masa mal asignada.

**B.2. Dosificación en ppm.** La fórmula (F-3) $m(g) = m_{batch}(kg)\cdot D(mg/kg)/1000$ es la más usada y la más propensa a errores de potencia de diez. Conviene memorizar el atajo: **una dosis de D mg/kg sobre un batch de N kg da exactamente $N\cdot D/1000$ gramos**. Así, 300 mg/kg en 10.400 kg son $10.400\times300/1000 = 3.120$ g; 175 mg/kg de grasa sobre 160 kg de grasa son $160\times175/1000 = 28$ g. Verificar siempre que la base (producto total vs. fracción grasa) sea la correcta: los antioxidantes del Caso 8 se calculan sobre grasa, no sobre los 200 kg totales.

**B.3. Sólidos totales por regla de mezcla.** La ecuación (F-4) es un balance de sólidos: la masa de sólidos aportada por cada ingrediente, dividida por la masa total. En el Caso 1, los aportes fueron leche 1.040,0 kg, LPD 149,8 kg, azúcar 832,0 kg, pulpa 208,0 kg y estabilizante 52,0 kg, sumando 2.281,8 kg sobre 10.400 kg → 21,94 %. Este balance es la herramienta para "subir" sólidos: añadir LPD o reducir agua incrementa el ST sin diluir el sabor.

**B.4. Overrun.** La ecuación (F-5) admite dos formas equivalentes: por volúmenes o por densidades. La verificación cruzada del Caso 2 demuestra su consistencia: $V_{helado}=5.000\times1,8=9.000$ L da $\rho_{helado}=5.500/9.000=0,611$ kg/L, y entonces $(1,10-0,611)/0,611\times100 = 80,0\%$. Esta doble vía es una excelente comprobación de planta: si la densidad medida a la salida del freezer no coincide con el overrun objetivo, hay un problema en la incorporación de aire.

**B.5. Balances de concentración (dulce de leche, condensada, griego).** Estos casos invierten la lógica: se fija la masa de **producto final** y se calcula hacia atrás la materia prima y el agua a evaporar (o el suero a retirar). El principio es la **conservación de sólidos**: los sólidos del producto final deben provenir de los sólidos de la entrada, ya que el agua que se va no lleva sólidos. En el Caso 7, los sólidos lácteos del producto = 800×(0,74−0,45) = 232 kg deben venir de leche al 12,5 % → 1.856 kg de leche, evaporando 1.417 kg de agua. En el Caso 10, el factor de concentración por sólidos (1,77) determina simultáneamente el rendimiento (56,5 %) y la concentración de proteína resultante.

**B.6. Concentración de soluciones madre.** La ecuación (F-7) gobierna la preparación de stocks. Una solución de sorbato al 20 % m/v significa 20 g por 100 mL; para disolver 3.120 g se necesitan $3.120/0,20/1000 = 15,6$ L de solución. Preparar soluciones madre evita la dosificación de polvos en pequeñas cantidades (fuente de error e inhomogeneidad) y garantiza el reparto uniforme del aditivo en todo el batch.

## 8.3. Apéndice C — Glosario técnico bilingüe (español / inglés)

**[TAB-072] Glosario ES/EN de términos de formulación**

| **Español** | **Inglés** | **Definición operativa** |
|---|---|---|
| Sólidos totales | Total solids | Fracción másica no acuosa |
| Sólidos no grasos de leche | Milk solids-non-fat (MSNF) | Proteína + lactosa + minerales |
| Overrun | Overrun | % de aire incorporado al helado |
| Sales fundentes | Emulsifying salts | Citratos/fosfatos que peptizan caseína |
| Secuestrante | Sequestrant | Liga iones (Ca²⁺) por quelación |
| Sinéresis | Syneresis | Exudación de suero del gel |
| Cremado | Creaming | Aumento de firmeza en queso fundido |
| Hidrocoloide | Hydrocolloid | Polímero que liga agua/forma gel |
| Punto isoeléctrico | Isoelectric point | pH de carga neta nula de proteína |
| Actividad de agua | Water activity (aₓ) | Agua disponible para microorganismos |
| Reacción de Maillard | Maillard reaction | Pardeamiento no enzimático azúcar-proteína |
| Choque térmico | Heat shock | Ciclos de T° que recristalizan hielo |
| Maduración (helado) | Aging | Reposo en frío del mix antes de congelar |
| Batido (mantequilla) | Churning | Inversión de fase de crema a mantequilla |
| Suero de mantequilla | Buttermilk | Fase acuosa separada al batir crema |
| Colado | Straining | Eliminación de suero para concentrar yogur |
| Esterilidad comercial | Commercial sterility | Ausencia de microorganismos viables relevantes |
| Termorreversible | Thermoreversible | Gel que funde y rehace con la temperatura |
| Inversión de fase | Phase inversion | Cambio O/W ↔ W/O |
| Dosis sobre grasa | Fat-basis dosage | Aditivo calculado sobre fracción grasa |

## 8.4. Apéndice D — Fichas técnicas de los aditivos empleados en los casos

Cada ficha resume características, propiedades, función, proporciones típicas, usos, compatibilidades y cálculo de referencia, integrando la información dispersa en los diez casos en un formato consultable.

### D.1. Pectina de alto metoxilo (HM pectin) — E440
**Características.** Polisacárido de origen vegetal (cáscara de cítricos/manzana), grado de esterificación > 50 %. Polvo crema, higroscópico. **Propiedades.** Gelifica a pH 2,8–3,8 en presencia de azúcar (> 55 % de sólidos solubles) y de modo termoirreversible parcial; en lácteos ácidos actúa como protector coloidal de la caseína. **Función.** Estabilizante anti-sinéresis en yogures batidos y bebibles, mermeladas, rellenos. **Proporciones.** 0,2–0,6 % en yogur bebible (0,5 % en el Caso 1). **Usos.** Yogur bebible, yogur de frutas, bebidas lácteas ácidas. **Compatibilidades.** Sinergia con caseína a pH ácido; incompatible con calcio libre alto (gelifica prematuramente). **Cálculo de referencia.** A 0,5 % en 10.400 kg → 52,0 kg; premezcla seca con azúcar 1:5 para evitar grumos. **Solubilidad.** Se hidrata, no se "disuelve"; dispersar en seco con azúcar.

### D.2. κ-Carragenina (kappa-carrageenan) — E407
**Características.** Galactano sulfatado extraído de algas rojas (*Kappaphycus*, *Eucheuma*). **Propiedades.** Se hidrata en caliente (> 70 °C); gelifica al enfriar en presencia de K⁺ y Ca²⁺; forma complejos específicos con κ-caseína. **Función.** Estabilizante de leche/grasa, agente de suspensión, gelificante de postres. **Proporciones.** 100–500 mg/kg en bebidas (300 mg/kg en Caso 4 y 7), hasta 0,3 % en flan (Caso 9), 30 % de la mezcla estabilizante en helado (Caso 2) y queso crema (Caso 5). **Usos.** Bebidas de cacao, leche evaporada/condensada, flan, helado, queso crema. **Compatibilidades.** Sinergia con caseína y con goma garrofín; sensible a exceso de Ca²⁺ (gelificación indeseada). **Cálculo de referencia.** 500 mg/kg en 51.500 kg → 25,75 kg.

### D.3. Goma garrofín / algarrobo (locust bean gum, LBG) — E410
**Características.** Galactomanano de semilla de algarrobo. **Propiedades.** Se hidrata mejor en caliente; alta viscosidad; sinergia fuerte con κ-carragenina y con xantana (forma geles). **Función.** Cuerpo, cremosidad, control de cristales de hielo. **Proporciones.** 40 % de la mezcla estabilizante en helado (Caso 2); 70 % en queso crema (Caso 5). **Usos.** Helado, queso crema, quesos frescos, postres. **Compatibilidades.** Sinergia con carragenina y guar. **Cálculo de referencia.** En Caso 2, 40 % de 19,25 kg → 7,70 kg.

### D.4. Goma guar (guar gum) — E412
**Características.** Galactomanano de semilla de guar. **Propiedades.** Soluble en frío, muy alta viscosidad, no gelifica solo. **Función.** Espesante económico, control de cristales en helado. **Proporciones.** 40 % de la mezcla estabilizante en helado (Caso 2) → 7,70 kg. **Usos.** Helado, bebidas, salsas. **Compatibilidades.** Sinergia con LBG, CMC y carragenina.

### D.5. Almidón modificado (modified starch) — E1442
**Características.** Almidón con entrecruzamiento y/o sustitución (fosfato de dialmidón hidroxipropilado). **Propiedades.** Estabilidad frente a ácido, calor y cizalle; gelatiniza al calentar dando viscosidad y cuerpo. **Función.** Cuerpo, anti-sinéresis, textura cremosa. **Proporciones.** 50 % del estabilizante en yogur (Caso 1), 70 % en flan (Caso 9), 0,5 % opcional en griego (Caso 10). **Usos.** Yogur, flan, postres, yogur griego industrial. **Compatibilidades.** Buena con la mayoría; sinergia con carragenina en geles lácteos.

### D.6. Mono y diglicéridos de ácidos grasos (mono/diglycerides) — E471
**Características.** Emulsionantes derivados de grasas/aceites. **Propiedades.** HLB bajo-medio; promueven desestabilización parcial de grasa en helado. **Función.** Emulsión, batido, aire fino, resistencia al derretimiento. **Proporciones.** 0,1–0,2 % en helado (0,15 % en Caso 2 → 8,25 kg); también en dulce de leche y cremas. **Usos.** Helado, dulce de leche, margarinas, postres. **Compatibilidades.** Con lecitina y ésteres E472; con estabilizantes hidrocoloides.

### D.7. Lecitina (lecithin) — E322
**Características.** Mezcla de fosfolípidos (soja/girasol). **Propiedades.** Emulsionante natural, agente humectante. **Función.** Emulsión, dispersión de polvos (instantaneización), antisalpicante. **Proporciones.** 0,1–0,5 %. **Usos.** Leche en polvo, bebidas, helado, chocolate. **Compatibilidades.** Amplia.

### D.8. Citrato trisódico (trisodium citrate) — E331
**Características.** Sal sódica del ácido cítrico. **Propiedades.** Secuestrante de calcio, intercambio iónico, tampón. **Función.** Sal fundente en queso procesado; regulador de acidez. **Proporciones.** Hasta 40 g/kg en queso procesado (18 g/kg en Caso 3, 60 % de las sales). **Usos.** Queso procesado, leche UHT (estabilidad), bebidas. **Compatibilidades.** Sinergia con fosfatos en queso. **Cálculo de referencia.** 60 % de 30 kg → 18 kg en 1.000 kg = 18 g/kg.

### D.9. Fosfato disódico (disodium phosphate) — E339
**Características.** Sal del ácido fosfórico. **Propiedades.** Tampón, secuestrante moderado, favorece cremado y estabilidad térmica. **Función.** Sal fundente (queso), sal estabilizante (leche condensada/evaporada). **Proporciones.** Hasta 20 g/kg como P₂O₅ en queso (12 g/kg en Caso 3); 1.000 mg/kg en condensada (Caso 7). **Usos.** Queso procesado, leche condensada/evaporada. **Compatibilidades.** Con citratos. **Nota.** La IDA grupal de fosfatos es 40 mg P/kg pc/día (EFSA 2019); controlar el aporte total.

### D.10. Sorbato de potasio (potassium sorbate) — E202
**Características.** Sal potásica del ácido sórbico. **Propiedades.** Conservante frente a mohos/levaduras; eficaz a pH < 6 (óptimo < 5,5); muy soluble en agua. **Función.** Conservante. **Proporciones.** 300 mg/kg en yogur (Caso 1) y flan (Caso 9); 1.000 mg/kg en queso procesado (Caso 3) y dulce de leche (Caso 6); 1.500 mg/kg en queso crema (Caso 5). **Usos.** Yogur, quesos, dulce de leche, flan, bebidas. **Compatibilidades.** Aditivo con benzoato; añadir tras la fermentación para no inhibir cultivos. **IDA.** 11 mg/kg pc/día (EFSA, como ác. sórbico).

### D.11. β-Caroteno (beta-carotene) — E160a
**Características.** Carotenoide liposoluble, provitamina A. **Propiedades.** Color amarillo-naranja; fotosensible y oxidable. **Función.** Colorante; estandarización del color estacional de mantequilla. **Proporciones.** 10 mg/kg en mantequilla (Caso 8 → 2,0 g). **Usos.** Mantequilla, helado, flan, quesos. **Compatibilidades.** Requiere vehículo oleoso y protección frente a O₂/luz.

### D.12. Annato / bixina (annatto) — E160b
**Características.** Colorante de la semilla de *Bixa orellana*. **Propiedades.** Amarillo-anaranjado; estable al calor moderado. **Función.** Color en quesos y mantequilla. **Proporciones.** 10–20 mg/kg (15 mg/kg en Caso 3 → 15 g). **Usos.** Queso procesado, cheddar, mantequilla.

### D.13. Color caramelo (caramel color) — E150
**Características.** Producto del calentamiento controlado de azúcares (clases I–IV). **Propiedades.** Color marrón muy estable a calor, pH y luz. **Función.** Color en dulce de leche, bebidas de cacao, flan. **Proporciones.** 0,5–1,0 g/kg (1 g/kg en flan, 0,5 g/L en bebida UHT). **Usos.** Dulce de leche, bebidas, flan, helado.

### D.14. Rojo de remolacha / betanina (beetroot red) — E162
**Características.** Pigmento natural de remolacha. **Propiedades.** Rojo-magenta; sensible a calor (> 70 °C) y pH alto. **Función.** Color en yogur de fresa y postres. **Proporciones.** 30 mg/kg (Caso 1 → 312 g). **Usos.** Yogur de fresa, postres, helados. **Compatibilidades.** Añadir en frío tras procesos térmicos.

### D.15. BHA (butilhidroxianisol) — E320 y BHT (butilhidroxitolueno) — E321
**Características.** Antioxidantes fenólicos sintéticos, liposolubles. **Propiedades.** Donadores de hidrógeno que interrumpen la oxidación radicalaria; sinérgicos entre sí. **Función.** Protección de grasa frente a rancidez oxidativa. **Proporciones (sobre grasa).** BHA 175–200 mg/kg, BHT 75 mg/kg (Codex). En Caso 8: 28 g BHA + 12 g BHT sobre 160 kg de grasa. **Usos.** Mantequilla, grasa anhidra, leche en polvo entera. **IDA.** BHA 1,0 / BHT 0,25 mg/kg pc/día (EFSA).

### D.16. Ácido láctico (lactic acid) — E270 y Bicarbonato de sodio (sodium bicarbonate) — E500
**Ácido láctico.** Acidulante natural; ajusta pH en queso crema (Caso 5, 0,2 % para pH 4,7); sabor fresco. **Bicarbonato.** Regulador/neutralizante; en dulce de leche (Caso 6) sube el pH de la leche para optimizar Maillard y evitar coagulación durante la concentración prolongada (≈ 0,5 g/L → 1,21 kg).

### D.17. Natamicina (natamycin) — E235 y Nisina (nisin) — E234
**Natamicina.** Antifúngico de aplicación superficial (1 mg/dm², ≤ 5 mm de profundidad); ideal para cortezas de queso; fotosensible. **Nisina.** Bacteriocina contra Gram-positivas esporuladas; útil en queso procesado y algunas bebidas; IDA 0,13 mg/kg pc/día (JECFA, como nisina pura).

## 8.5. Apéndice E — Protocolos de validación y solución de problemas (troubleshooting)

### E.1. Protocolo general de validación de vida útil (shelf-life study)
1. **Diseño.** Definir el atributo limitante (microbiológico, oxidativo, textural o sensorial) y la condición de almacenamiento objetivo (refrigerado 4 °C, ambiente 25 °C, congelado −18 °C).
2. **Muestreo.** Reservar muestras de al menos 3 lotes; analizar a t=0 y en intervalos (p. ej., 0, 7, 14, 21, 28 días para refrigerados).
3. **Parámetros.** pH, acidez, aₓ, recuento microbiológico (aerobios, mohos/levaduras, coliformes, patógenos según producto), índice de peróxidos (productos grasos), sinéresis, color, y panel sensorial.
4. **Criterio de fin de vida.** El primer atributo que cruza el límite legal o el umbral de aceptación sensorial define la vida útil.
5. **Aceleración (opcional).** Para productos oxidativos o ambiente, usar temperaturas elevadas y la relación de Arrhenius (Q₁₀) para extrapolar; verificar siempre con un estudio en tiempo real.

**[TAB-073] Atributo limitante de vida útil por producto**

| **Producto (Caso)** | **Atributo limitante** | **Barrera principal** |
|---|---|---|
| Yogur bebible (1) | Post-acidificación / mohos | pH ácido + frío + sorbato |
| Helado (2) | Heat shock / cristales | Estabilizantes + cadena de frío |
| Queso procesado (3) | Mohos / textura | Sorbato + pH + envase |
| Bebida UHT (4) | Esterilidad / sedimento | UHT + envase aséptico + carragenina |
| Queso crema (5) | Mohos/levaduras | pH ácido + sorbato + frío |
| Dulce de leche (6) | Cristalización / aₓ | Glucosa + bajo aₓ + sorbato |
| Leche condensada (7) | Espesamiento / arenosidad | Fosfato + siembra de lactosa |
| Mantequilla (8) | Rancidez oxidativa | BHA/BHT + salmuera + frío |
| Flan (9) | Mohos / sinéresis | Sorbato + gel + frío |
| Yogur griego (10) | Sinéresis / mohos | Concentración + frío |

### E.2. Tabla de solución de problemas

**[TAB-074] Troubleshooting de formulación**

| **Defecto** | **Causa probable** | **Acción correctiva** |
|---|---|---|
| Sinéresis en yogur | Pectina insuficiente o mal hidratada; ruptura brusca del coágulo | Subir pectina; mejorar dispersión; enfriar suave |
| Helado arenoso | Exceso de MSNF (lactosa cristalizada) | Reducir MSNF ≤ 10 %; control de endurecimiento |
| Helado de fusión rápida | Estabilizante/emulsionante bajo o overrun excesivo | Ajustar mezcla guar+LBG+carragenina; bajar overrun |
| Queso procesado quebradizo | pH < 5,4 o exceso de sales | Subir pH; reducir sales; revisar relación citrato/fosfato |
| Queso procesado pegajoso | pH > 6,0 o sobre-cremado | Bajar pH; ajustar tipo de fosfato |
| Bebida UHT con sedimento | Carragenina insuficiente o cacao mal hidratado | Subir carragenina; mejorar hidratación |
| Queso crema con sinéresis | Estabilizante bajo; pH mal ajustado | Subir garrofín/carragenina; ajustar pH a 4,7 |
| Dulce de leche arenoso | Cristalización de lactosa | Añadir glucosa; control de enfriamiento; estabilizante |
| Dulce de leche coagulado | pH bajo durante concentración | Aumentar bicarbonato; verificar acidez de la leche |
| Leche condensada arenosa | Cristales de lactosa grandes | Sembrar lactosa micronizada; agitación intensa al cristalizar |
| Mantequilla rancia | Antioxidante insuficiente; exposición a luz/O₂ | Subir BHA/BHT (dentro de límite); mejorar envase/frío |
| Flan con sinéresis | Carragenina/almidón bajo o mal gelatinizado | Ajustar sistema gelificante; asegurar 80–85 °C |
| Yogur griego débil | Concentración insuficiente | Aumentar colado/centrifugación; almidón opcional |

## 8.6. Apéndice F — Escalado de formulaciones y cinética de vida útil

### F.1. Escalado lineal y sus límites
Toda formulación de este manual se expresa en porcentajes y dosis (mg/kg), de modo que el **escalado de un batch es lineal en masa**: para producir un volumen distinto basta multiplicar cada componente por el factor de escala. Por ejemplo, escalar el Caso 1 de 10.000 L a 25.000 L implica un factor de 2,5: la pectina pasa de 52 a 130 kg, el sorbato de 3,12 a 7,80 kg, y así sucesivamente. Las dosis en mg/kg **no cambian**, porque son intensivas (independientes del tamaño del lote).

Sin embargo, el escalado lineal de la **receta** no implica escalado lineal del **proceso**. Al aumentar el volumen cambian la relación superficie/volumen del tanque (afecta a la transferencia de calor), el tiempo de calentamiento y enfriamiento, el cizalle efectivo del agitador y los tiempos de residencia. Un yogur que fermenta correctamente en un tanque de 1.000 L puede sobre-acidificarse en uno de 20.000 L si el enfriamiento posterior es más lento (más tiempo en la ventana de actividad del cultivo). Por eso el escalado industrial exige **validar el perfil térmico** y, frecuentemente, ajustar el punto de corte de la fermentación (un pH ligeramente más alto para compensar la post-acidificación durante el enfriamiento prolongado). El mismo principio aplica al helado: a mayor caudal del freezer continuo, el tiempo de residencia disminuye y el overrun puede caer si no se reajusta la inyección de aire.

**[TAB-075] Escalado del Caso 1 a distintos volúmenes (kg de aditivos)**

| **Aditivo** | **10.000 L** | **20.000 L** | **25.000 L** | **50.000 L** |
|---|---|---|---|---|
| Pectina+almidón (0,5 %) | 52,0 | 104,0 | 130,0 | 260,0 |
| Colorante (30 mg/kg) | 0,312 | 0,624 | 0,780 | 1,560 |
| Aroma (0,05 %) | 5,20 | 10,40 | 13,00 | 26,00 |
| Sorbato (300 mg/kg) | 3,12 | 6,24 | 7,80 | 15,60 |

### F.2. Cinética de vida útil: la regla Q₁₀ y Arrhenius
La velocidad de la mayoría de las reacciones de deterioro (oxidación, pardeamiento, crecimiento microbiano) crece con la temperatura. La aproximación más usada en planta es la **regla Q₁₀**, que expresa cuántas veces se multiplica la velocidad por cada 10 °C de aumento. Para productos refrigerados, un Q₁₀ de 2 a 3 es habitual. Tomando Q₁₀ = 2,5, el cociente de vida útil entre 25 °C y 4 °C es:

$$ \frac{vida_{4°C}}{vida_{25°C}} = Q_{10}^{(25-4)/10} = 2,5^{2,1} \approx 6,85 $$

Es decir, un producto que durara 10 días a temperatura ambiente duraría ≈ 68,5 días refrigerado. Esto cuantifica por qué la **cadena de frío es la barrera dominante** en yogur, queso crema y flan, y por qué cualquier ruptura de la refrigeración compromete drásticamente la vida útil prevista.

Para reacciones específicas se usa la ecuación de Arrhenius con su energía de activación. La degradación de la vitamina C (Caso 4), de primer orden con Eₐ ≈ 74,7 kJ/mol, tiene una constante de velocidad que a 140 °C es del orden de **4.400 veces** la de 25 °C. Esto explica la estrategia del Caso 4: minimizar el tiempo a alta temperatura (UHT de 4 s en lugar de esterilización en autoclave de minutos) y, cuando es posible, **dosificar la vitamina C después** del tratamiento térmico, en condiciones asépticas, sobredosificando un 20–30 % para cubrir las pérdidas durante el almacenamiento.

**[TAB-076] Efecto de la temperatura sobre la vida útil (Q₁₀ = 2,5)**

| **ΔT respecto a 4 °C** | **Factor de velocidad** | **Vida útil relativa** |
|---|---|---|
| +0 °C (4 °C) | 1,0 | 100 % |
| +6 °C (10 °C) | 1,7 | 59 % |
| +11 °C (15 °C) | 2,9 | 35 % |
| +21 °C (25 °C) | 6,85 | 15 % |

### F.3. Ajuste por sobredosis técnica (overage)
Cuando un componente sensible se degrada durante el proceso o el almacenamiento, se aplica una **sobredosis técnica** para que el valor declarado se mantenga hasta el fin de la vida útil. La fórmula es:

$$ Dosis_{añadida} = \frac{Dosis_{declarada}}{(1 - p)} $$

donde $p$ es la fracción de pérdida esperada. Para la vitamina C del Caso 4 con $p = 0,25$: $Dosis_{añadida} = 60/(1-0,25) = 80$ mg/L, lo que sobre 50.000 L da 4,0 kg en lugar de 3,0 kg. La sobredosis debe respetar siempre los límites legales y declararse conforme a la normativa de etiquetado.

## 8.7. Apéndice G — Análisis económico comparativo de la serie de casos

Más allá del costo absoluto, el indicador de gestión más útil es la **incidencia del costo de aditivos sobre el costo de materias primas**, porque revela dónde los aditivos son un apalancamiento de valor (poca inversión, gran efecto funcional) y dónde son un componente menor frente a la materia prima láctea.

**[TAB-077] Incidencia del costo de aditivos sobre el costo de materias primas**

| **Caso** | **Costo MP (USD)** | **Costo aditivos (USD)** | **Aditivos / MP (%)** |
|---|---|---|---|
| 1. Yogur bebible | 8.361,8 | 647,4 | 7,74 |
| 2. Helado premium | 7.196,8 | 335,6 | 4,66 |
| 3. Queso procesado | 5.429,7 | 147,2 | 2,71 |
| 4. Bebida UHT | 32.917,4 | 755,5 | 2,30 |
| 5. Queso crema | 1.336,8 | 46,5 | 3,48 |
| 6. Dulce de leche | 1.919,1 | 59,1 | 3,08 |
| 7. Leche condensada | 1.340,4 | 13,6 | 1,01 |
| 8. Mantequilla | 1.523,6 | 2,5 | 0,16 |
| 9. Flan | 240,5 | 39,0 | 16,22 |
| 10. Yogur griego | 2.037,5 | 60,0 | 2,94 |

**Lectura del cuadro.** En productos donde la materia prima es cara y abundante (mantequilla, leche condensada, bebida UHT con gran volumen de leche), los aditivos pesan poco (0,2–2,3 %), pero son **decisivos** para la funcionalidad (sin antioxidante la mantequilla se enrancia; sin carragenina la bebida sedimenta). En productos muy formulados sobre base diluida (flan), los aditivos pueden representar hasta un 16 % del costo de materias primas, porque la base láctea es proporcionalmente más barata y la estructura depende casi por completo del sistema gelificante. El yogur bebible se sitúa en un punto intermedio-alto (7,7 %) por el costo de la pulpa de fruta y el cultivo, que aquí se contabilizan como ingredientes funcionales.

**Conclusión económica.** El costo de los aditivos rara vez es el factor que decide la rentabilidad de un producto lácteo; lo decisivo es su **eficacia funcional**, que protege el valor de toda la materia prima invertida. Optimizar dosis a la baja sin comprometer la función (mediante diseño de experimentos, ver §8.8) es una palanca de margen modesta en costo directo pero muy relevante en reducción de mermas, reclamos y retiros de producto.

## 8.8. Apéndice H — Optimización de formulación por diseño de experimentos (DoE)

La selección de dosis de estabilizantes, emulsionantes y sistemas gelificantes raramente se hace "a ojo": se optimiza mediante **diseño de experimentos** (design of experiments, DoE). El enfoque típico para mezclas de hidrocoloides es un **diseño de mezclas** (mixture design), donde las proporciones de los componentes suman 100 % y se exploran las regiones de sinergia. Para variables de proceso (temperatura, presión de homogenización, tiempo de maduración) se emplean diseños factoriales o de superficie de respuesta (response surface methodology, RSM).

**Ejemplo aplicado al helado (Caso 2).** Para optimizar la mezcla guar/LBG/carragenina se plantea un diseño de mezclas con la restricción de que la suma de los tres sea 0,35 % del mix. Las respuestas a maximizar/controlar son: viscosidad del mix, resistencia al derretimiento, ausencia de heat shock tras ciclos térmicos y suavidad sensorial. El óptimo encontrado (40:40:20) refleja la sinergia fuerte guar-LBG para cuerpo y el aporte de la carragenina para anclar la red a la caseína y evitar separación de suero. Un exceso de carragenina endurece y puede dar gusto "gomoso"; un déficit produce separación.

**Ejemplo aplicado al queso procesado (Caso 3).** Se optimiza la relación citrato/fosfato y el pH simultáneamente con un RSM de dos factores. La superficie de respuesta para "índice de fundido" y "firmeza de rebanada" muestra un óptimo en ~60:40 citrato:fosfato y pH 5,7; fuera de esa ventana, el queso o no rebanada limpio o no funde bien.

**[TAB-078] Variables y respuestas típicas en DoE de formulación láctea**

| **Producto** | **Variables (factores)** | **Respuestas (objetivos)** |
|---|---|---|
| Helado | Guar:LBG:carragenina, emulsionante, overrun | Viscosidad, derretimiento, heat shock, cremosidad |
| Queso procesado | Citrato:fosfato, pH, agua | Fundido, firmeza, lisura |
| Yogur | Pectina:almidón, ST, punto de corte pH | Sinéresis, viscosidad, sabor |
| Bebida UHT | Carragenina, homogenización | Sedimentación, cuerpo |
| Dulce de leche | Bicarbonato, glucosa, ST final | Color, arenosidad, untabilidad |

## 8.9. Apéndice I — Recorrido por familia de aditivos a través de los diez casos

Este apéndice reorganiza la información desde la perspectiva del **aditivo** (no del producto), de modo que el lector pueda seguir cómo una misma familia funcional se adapta a contextos distintos, qué variable controla su eficacia en cada uno y cómo se calcula su dosis.

### I.1. Estabilizantes hidrocoloides a lo largo de la serie
Los hidrocoloides son los aditivos más transversales del manual: aparecen en ocho de los diez casos. Su denominador común es la gestión del agua y de la estructura, pero la elección concreta responde a tres preguntas: (a) ¿el medio es ácido o neutro?, (b) ¿se requiere gel o solo viscosidad?, y (c) ¿hay interacción deseada con la caseína?

En el **yogur bebible** (Caso 1) el medio es muy ácido (pH 4,3) y la caseína está cerca de su punto isoeléctrico, donde tendería a agregarse y exudar suero; la pectina HM resuelve ambos problemas porque es estable en ácido y protege la caseína. En el **helado** (Caso 2) el reto no es la acidez sino la cristalización del hielo y la textura: aquí se combinan galactomananos (guar, LBG) que dan cuerpo y crioprotección con carragenina que evita la separación de suero; la sinergia guar-LBG es estructural, no iónica. En la **bebida UHT** (Caso 4) y en la **leche condensada** (Caso 7) el objetivo es mantener partículas (cacao) o grasa en suspensión en un medio neutro y caliente; la carragenina, por su anclaje a la caseína, lo logra con dosis bajas. En el **queso crema** (Caso 5) y el **flan** (Caso 9) se busca una textura definida —untable o gelificada— combinando carragenina con garrofín o almidón. En el **yogur griego** (Caso 10), idealmente no se usa hidrocoloide: la textura proviene de la concentración física, y el almidón es solo un recurso para versiones industriales.

La lección de ingeniería es que **no existe un "mejor estabilizante" universal**: la pectina que es óptima en yogur sería inútil en helado, y la carragenina que estabiliza una bebida neutra podría gelificar indeseadamente un sistema con calcio libre. La selección es siempre contextual, y la verificación de dosis (mediante la fórmula F-2 o F-3 según se exprese en % o en mg/kg) es solo el último paso de una decisión que empieza por la fisicoquímica del medio.

### I.2. Emulsionantes y sales fundentes
Aunque ambos manipulan interfases, su química es distinta. Los emulsionantes (E471, lecitina) actúan en la interfase grasa-agua y son protagonistas en helado, dulce de leche y cremas. Las sales fundentes (citrato, fosfatos) actúan sobre el equilibrio mineral de la caseína y son exclusivas del queso procesado. El Caso 3 muestra que el verdadero "emulsionante" del queso fundido no es un tensioactivo clásico sino la **propia caseína convertida en soluble** por la acción secuestrante de las sales; estas no emulsionan directamente, sino que **liberan** el emulsionante natural del sistema. Esta distinción conceptual evita errores frecuentes, como intentar "emulsionar" un queso procesado con mono/diglicéridos (que no resuelven la peptización del paracaseinato).

### I.3. Conservantes: el papel decisivo del pH
El recorrido del sorbato de potasio por la serie es una clase práctica de **conservación dependiente del pH**. Su forma activa es el ácido sórbico no disociado, cuya fracción aumenta al bajar el pH. Por eso la misma molécula rinde de manera excelente en yogur (pH 4,3), queso crema (4,7) y dulce de leche, y de modo más limitado en flan (pH 6,4), donde debe apoyarse en la cadena de frío. La dosis sube del orden de magnitud según el riesgo: 300 mg/kg en productos ácidos de rotación rápida, 1.000–1.500 mg/kg en quesos y untables de vida larga. El contraste con el Caso 4 (UHT) es ilustrativo: cuando la barrera es física (esterilidad comercial + envase aséptico), el conservante químico es **innecesario**, y añadirlo sería un costo y un riesgo regulatorio sin beneficio.

### I.4. Antioxidantes y la base de cálculo sobre grasa
La mantequilla (Caso 8) es el único caso donde la barrera de deterioro es químico-oxidativa. La particularidad metodológica —calcular BHA/BHT **sobre la fracción grasa** y no sobre el producto— es un punto que distingue a un formulador experto. Aplicar 175 mg/kg sobre los 200 kg de producto en lugar de sobre los 160 kg de grasa daría una dosis 25 % mayor de la pretendida, potencialmente fuera del criterio Codex y con riesgo de exceder la IDA en consumidores de alto consumo. La precisión en la **base de cálculo** es tan importante como la dosis misma.

### I.5. Colorantes y aromas: estabilidad antes que intensidad
Los colorantes recorren la serie con un criterio común: **elegir el pigmento por su estabilidad frente al proceso**, no solo por su tono. El rojo de remolacha, sensible al calor, se añade en frío post-fermentación (Caso 1); el β-caroteno, fotosensible y liposoluble, exige vehículo oleoso y envase opaco (Caso 8); el color caramelo, robusto, se usa donde hay calor y vida larga (dulce de leche, bebida, flan). Los aromas volátiles se incorporan al final y en frío en casi todos los casos, para minimizar pérdidas por arrastre de vapor durante los tratamientos térmicos.

## 8.10. Apéndice J — Cumplimiento regulatorio detallado por caso

La conformidad legal de cada formulación se verifica contrastando cada aditivo y su dosis con la categoría de alimento correspondiente en el sistema de referencia (Codex GSFA, Reg. UE, FDA y NTE INEN). El siguiente cuadro resume los puntos de control regulatorio de cada caso; **debe revalidarse contra la versión vigente de cada norma antes del uso industrial.**

**[TAB-079] Puntos de control regulatorio por caso**

| **Caso** | **Aditivos a verificar** | **Categoría GSFA / norma** | **Punto crítico de cumplimiento** |
|---|---|---|---|
| 1. Yogur bebible | Sorbato, rojo remolacha, pectina | 01.1.2 / CXS 243 / INEN 2395 | Sorbato ≤ 300 mg/kg; color permitido |
| 2. Helado | Estabilizantes, E471 | 03.0 | BPF; emulsionante quantum satis |
| 3. Queso procesado | Citrato, fosfato, annato, sorbato | 01.6.4 | Citrato ≤ 40 g/kg; fosfato ≤ 20 g/kg P₂O₅ |
| 4. Bebida UHT | Carragenina, vitaminas, color | 01.1.4 | Esterilidad; fortificación según norma |
| 5. Queso crema | Garrofín, carragenina, sorbato | 01.6.2 | Sorbato ≤ 2.000 mg/kg |
| 6. Dulce de leche | Bicarbonato, sorbato, estabilizante | 01.4.x / 05 | Sorbato dentro de límite; aditivos permitidos |
| 7. Leche condensada | Fosfato, carragenina | 01.3.2 | Sal estabilizante dentro de límite |
| 8. Mantequilla | β-caroteno, BHA, BHT | 02.1.1 / INEN 161 | BHA 175–200, BHT 75 mg/kg grasa |
| 9. Flan | Carragenina, almidón, caramelo, sorbato | 01.7 | Color y conservante permitidos |
| 10. Yogur griego | Almidón (opcional) | 01.1.2 | "Auténtico" sin aditivos; declarar si se usa |

**Consideraciones transversales de cumplimiento.**
1. **TiO₂ (E171) prohibido en la UE** (Reg. (UE) 2022/63): ninguna formulación de este manual lo emplea; para blanqueo se recurre a la propia opacidad láctea o a alternativas permitidas.
2. **Etiquetado.** Todo aditivo debe declararse en la lista de ingredientes por su función y nombre o número E/INS, conforme al Reg. (UE) 1169/2011 y a la normativa local de etiquetado.
3. **Alérgenos.** Vehículos de aromas y emulsionantes (p. ej., lecitina de soja, derivados lácteos) pueden requerir declaración de alérgenos.
4. **IDA y consumo.** Aun cumpliendo el límite por producto, conviene estimar la exposición total del consumidor a aditivos compartidos entre productos (sorbato, fosfatos) para no acercarse a la IDA en patrones de alto consumo.
5. **Diferencias FDA/UE.** Algunos límites y la propia admisión de aditivos difieren entre jurisdicciones; una formulación válida en un mercado puede requerir reformulación en otro.

## 8.11. Apéndice K — Preguntas frecuentes de planta (FAQ)

**¿Por qué el sorbato se añade después de fermentar y no antes?** Porque inhibiría parcialmente el cultivo láctico, ralentizando o frenando la acidificación. Su función es proteger frente a recontaminación post-proceso (mohos/levaduras), no actuar durante la fermentación.

**¿Por qué limitar el MSNF al 10 % en helado premium?** Porque el MSNF aporta lactosa, y un exceso de lactosa cristaliza durante el almacenamiento dando arenosidad. El 9–11 % es el rango que maximiza cuerpo sin riesgo de arenosidad.

**¿Por qué la base de cálculo de los antioxidantes es la grasa y no el producto?** Porque la oxidación ocurre en la fase grasa; el criterio Codex y la eficacia técnica se refieren a la concentración del antioxidante **en la grasa**. Calcular sobre el producto total subestimaría o sobreestimaría la protección real.

**¿Cómo se evita la sedimentación del cacao en una bebida UHT sin que gelifique?** Con una dosis baja de carragenina (≈ 300–500 mg/kg) que forma una red débil anclada a la caseína: suficiente para suspender el cacao, insuficiente para gelificar. La homogenización fina ayuda reduciendo el tamaño de partícula.

**¿Por qué el dulce de leche lleva bicarbonato?** Para subir ligeramente el pH de la leche antes de la concentración: favorece la reacción de Maillard (color y sabor) y evita la coagulación de las proteínas durante el calentamiento prolongado.

**¿Qué controla la arenosidad en leche condensada?** El tamaño de los cristales de lactosa. Se fuerza la formación de muchos microcristales (< 10 µm) sembrando lactosa micronizada bajo agitación intensa, en lugar de dejar que se formen pocos cristales grandes y perceptibles.

**¿El yogur griego necesita estabilizante?** No necesariamente. Su textura densa proviene de la eliminación de suero (colado/centrifugación). El almidón es solo un recurso para versiones industriales con menor concentración; un griego "auténtico" no lo lleva.

**¿Cómo se decide la dosis exacta de un sistema estabilizante de helado?** Mediante diseño de experimentos (mezclas + superficie de respuesta), optimizando viscosidad, resistencia al derretimiento, comportamiento frente a heat shock y suavidad sensorial dentro de la restricción de dosis total.

**¿Por qué la vitamina C se añade después del UHT?** Porque su degradación es muy sensible a la temperatura (Eₐ ≈ 74,7 kJ/mol); dosificarla en aséptico tras el tratamiento térmico minimiza la pérdida y reduce la sobredosis necesaria.

**¿Qué pasa si el pH del queso procesado se sale de 5,6–5,9?** Por debajo de 5,4 queda quebradizo (corte sucio); por encima de 6,0 queda blando y pegajoso. Las sales fundentes tamponan el sistema en esa ventana; el ajuste fino se hace con ácido cítrico o bicarbonato.

## 8.12. Apéndice L — Procedimientos operativos estándar (POE) ampliados

Esta sección desarrolla, en prosa de planta, la secuencia operativa detallada de los casos más representativos, integrando los puntos de adición, las temperaturas y los controles ya tabulados, de manera que sirva como base para redactar los procedimientos operativos estándar (standard operating procedures) de cada línea.

### L.1. POE del yogur bebible de fresa (Caso 1)
El proceso comienza con la **recepción y estandarización** de la leche entera a 3,6 % de grasa, previa verificación de acidez, densidad y ausencia de inhibidores. Sobre la leche a 45 °C se incorpora la premezcla seca de leche en polvo descremada, azúcar y estabilizante (pectina HM + almidón), dispersada lentamente bajo agitación de alto cizalle durante veinte minutos para asegurar la hidratación completa y evitar grumos; la regla práctica es dispersar el hidrocoloide premezclado con cinco partes de azúcar, porque el azúcar separa las partículas del polímero y previene la formación de "ojos de pez" (fish eyes) que no se hidratan. A continuación se **homogeniza** a 180/40 bar y 60 °C para reducir el tamaño de los glóbulos de grasa, mejorar la viscosidad y la estabilidad, y se **pasteuriza** a 90–95 °C durante cinco minutos, tratamiento más severo que el de la leche de consumo porque desnaturaliza las proteínas séricas y mejora la firmeza del gel y la retención de agua del yogur.

Tras enfriar a 42–43 °C se **inocula** el cultivo termófilo y se **fermenta** a 42 °C hasta alcanzar pH 4,5, momento en que se rompe el coágulo y se enfría por debajo de 20 °C para frenar la actividad del cultivo. Es en esta etapa fría donde se incorporan, con agitación suave para no introducir aire ni dañar la textura, la pulpa de fresa, la solución de colorante rojo de remolacha, el aroma y la solución de sorbato; el orden y la suavidad son importantes porque a esta acidez el producto es sensible al cizalle excesivo, que adelgazaría la viscosidad de modo irreversible. Una homogenización suave final (≈ 50 bar) uniformiza la mezcla con la fruta, se enfría por debajo de 6 °C y se envasa en condiciones higiénicas en botellas de 200 mL. El control de proceso vigila el pH cada treinta minutos durante la fermentación, y el producto terminado se libera contra los parámetros de la tabla de estándares.

### L.2. POE del helado de chocolate premium (Caso 2)
La elaboración del mix parte de la **mezcla** de los líquidos (leche, crema) y los polvos (LPD, azúcar, cacao, premezcla de estabilizantes y emulsionante) a 45 °C bajo agitación intensa. El cacao alcalinizado se hidrata previamente en parte de la leche caliente para evitar grumos. El mix se **pasteuriza** (85 °C/25 s o 69 °C/30 min) y se **homogeniza** en dos etapas (175/35 bar) a 70 °C, paso clave para fragmentar la grasa y crear la enorme superficie interfacial que luego, durante el batido, se desestabilizará parcialmente para construir la estructura. El enfriamiento rápido a 4 °C precede a la **maduración** (aging) de al menos cuatro horas —idealmente toda la noche—, durante la cual la grasa cristaliza parcialmente, los hidrocoloides terminan de hidratarse y el emulsionante reorganiza la membrana de los glóbulos. Solo después se añade el aroma, en frío, y el mix entra al **freezer continuo**, donde se congela a −5/−6 °C mientras se inyecta aire hasta el overrun objetivo de 80 %. El producto semicongelado se envasa y se **endurece** a −30/−40 °C para fijar la microestructura de cristales finos, almacenándose finalmente a −18 °C. El control de overrun se realiza pesando un volumen conocido a la salida del freezer y comparándolo con la densidad del mix; cualquier desviación se corrige ajustando la presión de aire o el caudal.

### L.3. POE del queso procesado para rebanar (Caso 3)
Los quesos de la mezcla se **muelen** y se cargan en el fundidor junto con el agua de formulación y las sales fundentes. El **fundido** se realiza con cizalle a 85–95 °C durante cuatro a ocho minutos: en esta etapa las sales secuestran el calcio del paracaseinato, la caseína se solubiliza y emulsiona la grasa, y la masa adquiere homogeneidad y brillo. Se incorporan entonces la grasa anhidra de ajuste, la leche en polvo, la sal, el colorante annato y, al final, el sorbato. La masa caliente se **lamina** y se enfría rápidamente para fijar la textura, se corta en lonchas y se envasa. El control crítico es el pH (5,6–5,9) y la temperatura de fundido; un pH desviado se corrige con ácido cítrico o bicarbonato, y la relación citrato/fosfato se ajusta para equilibrar fundido y firmeza.

### L.4. POE del dulce de leche industrial (Caso 6)
A la leche fría se añade primero el **bicarbonato** disuelto, para neutralizar parte de su acidez antes de la concentración; este orden es importante porque acidificar después complicaría el control del Maillard. Se incorporan el azúcar y la glucosa, y la mezcla entra a la **concentración** (en paila abierta o evaporador a vacío) a 85–105 °C con agitación constante. A medida que el agua se evapora, los sólidos suben y la reacción de Maillard desarrolla el color y el aroma característicos; el operador sigue el avance por °Brix/refractometría hasta alcanzar 70 % de sólidos y el color objetivo. Cerca del final se añade el estabilizante para dar cuerpo y, una vez fuera del fuego y algo enfriado, la vainilla (volátil) y el sorbato. El producto se envasa en caliente para favorecer la esterilidad superficial y se enfría. Los controles vigilan el pH tras el bicarbonato, los °Brix durante la concentración y la ausencia de arenosidad en el producto terminado.

### L.5. POE de la mantequilla con sal (Caso 8)
La crema pasteurizada se somete a **maduración física** (aging) a 5–10 °C, durante la cual la grasa cristaliza en la proporción adecuada para un batido eficiente y una textura plástica. Antes de batir se incorporan a la crema el β-caroteno disperso en aceite y el premix de antioxidantes (BHA+BHT) disuelto en grasa, asegurando su reparto homogéneo en la fase grasa que constituirá la mantequilla. El **batido** (churning) invierte la emulsión: de una emulsión aceite-en-agua (crema) se pasa a una emulsión agua-en-aceite (mantequilla), separándose el suero de mantequilla. Durante el **amasado** (working) se inyecta la salmuera para alcanzar 1,8 % de sal y se ajusta la humedad a ≤ 16 %, trabajando la masa hasta lograr una distribución fina de las gotitas de agua (lo que también mejora la conservación al reducir el tamaño de los "compartimentos" acuosos disponibles para microorganismos). Se moldea, se envasa y se refrigera. El control mide humedad, sal, índice de peróxidos (seguimiento de oxidación) y atributos sensoriales.

## 8.13. Apéndice M — Aseguramiento de calidad, trazabilidad y referencias

### M.1. Sistema de aseguramiento de calidad
Cada formulación de este manual debe operar dentro de un sistema de gestión basado en **APPCC/HACCP** (análisis de peligros y puntos críticos de control), con prerrequisitos de buenas prácticas de manufactura. Los puntos críticos de control varían por producto: la **pasteurización/UHT** (peligro biológico), la **acidificación** en productos fermentados (barrera frente a patógenos), el **control de aₓ y sólidos** en condensados y dulce de leche, y la **integridad del envase aséptico** en UHT. Los aditivos, aunque no suelen ser puntos críticos de control en sí mismos, son **puntos de control** cuya dosificación correcta condiciona la inocuidad (conservantes) y la calidad (estabilizantes, antioxidantes).

### M.2. Trazabilidad de aditivos
La trazabilidad exige registrar, por lote de producto, el lote y proveedor de cada aditivo, su certificado de análisis (con verificación de especificaciones conforme al Reg. UE 231/2012 o equivalente), la cantidad dosificada y el operador responsable. Las soluciones madre deben etiquetarse con concentración, fecha y hora de preparación y caducidad, dado que algunas (colorantes naturales, soluciones de vitamina C) se degradan. Esta trazabilidad es indispensable para la gestión de incidencias y eventuales retiros de producto.

### M.3. Verificación analítica de dosis
Cuando la normativa fija límites estrictos (conservantes, antioxidantes, fosfatos), conviene verificar analíticamente la concentración real en el producto terminado, no solo confiar en el cálculo de dosificación. Métodos habituales: HPLC para sorbato y benzoato; espectrofotometría/HPLC para colorantes; cromatografía para BHA/BHT; determinación de fósforo total para fosfatos. La concordancia entre la dosis calculada (mediante las fórmulas F-2/F-3 de este manual) y la medida valida tanto el procedimiento de dosificación como la homogeneidad del mezclado.

### M.4. Referencias bibliográficas de soporte
Las bases científicas y normativas de este manual remiten a la Bibliografía Consolidada de la serie (Documento 10), en particular:
- Walstra, P., Wouters, J. T. M. & Geurts, T. J. (2006). *Dairy Science and Technology* (2.ª ed.). CRC Press. ISBN 978-0-8247-2763-5.
- Fox, P. F., Guinee, T. P., Cogan, T. M. & McSweeney, P. L. H. (2017). *Fundamentals of Cheese Science* (2.ª ed.). Springer. ISBN 978-1-4899-7679-6.
- Damodaran, S. & Parkin, K. L. (2017). *Fennema's Food Chemistry* (5.ª ed.). CRC Press. ISBN 978-1-4822-0812-2.
- Codex Alimentarius. CXS 192-1995 (*General Standard for Food Additives*, GSFA) y CXS 243-2003 (*Fermented Milks*).
- Reglamento (CE) n.º 1333/2008 y modificatorias; Reg. (UE) 1129/2011 (usos); Reg. (UE) 231/2012 (especificaciones); Reg. (UE) 2022/63 (TiO₂).
- NTE INEN aplicables: 9, 10, 161, 298, 1528:2012, 2395, 2600; Res. ARCSA-DE-067-2015-GGG.

> **Nota:** algunos identificadores (DOI/ISBN) deben confirmarse contra la edición vigente; los datos de IDA y límites máximos corresponden a las versiones citadas en la serie (consultas web de junio de 2026) y **deben revalidarse antes del uso industrial.**

---

## 8.14. Cierre técnico: principios transversales de la formulación con aditivos

A modo de síntesis, los diez casos de este manual ilustran siete principios transversales que todo formulador de productos lácteos debería interiorizar:

1. **La fisicoquímica del medio manda.** La elección del aditivo se decide por el pH, la presencia de calcio, la temperatura del proceso y la naturaleza de la matriz, no por costumbre ni por catálogo.
2. **La base de cálculo importa tanto como la dosis.** Calcular sobre el producto total, sobre la fracción grasa o sobre la fase acuosa cambia el resultado y el cumplimiento legal.
3. **El proceso y el aditivo son inseparables.** El punto de adición, la temperatura y el momento (antes o después del tratamiento térmico, antes o después de la fermentación) determinan si el aditivo cumple su función o se degrada.
4. **La barrera de conservación más eficaz suele ser física.** El frío, el bajo aₓ, la esterilidad comercial y el envase hacen el trabajo principal; los conservantes químicos son un complemento, no un sustituto.
5. **La sinergia multiplica la eficacia.** Guar+LBG, citrato+fosfato, carragenina+caseína, BHA+BHT: las combinaciones bien elegidas rinden más que la suma de sus partes y permiten dosis menores.
6. **El costo de los aditivos rara vez decide la rentabilidad, pero su eficacia protege todo el valor invertido.** Optimizar dosis con DoE reduce mermas y reclamos más que el ahorro directo en el aditivo.
7. **El cumplimiento regulatorio se verifica, no se asume.** Límites, admisiones y etiquetado difieren entre jurisdicciones y cambian con el tiempo; cada formulación debe revalidarse contra la norma vigente del mercado de destino.

## 8.15. Apéndice N — Variantes de formulación y reformulación

La industria láctea rara vez fabrica una sola versión de cada producto: las variantes "reducido en azúcar", "sin lactosa", "alto en proteína" o "de etiqueta limpia" obligan a reformular ajustando los aditivos. Este apéndice desarrolla las variantes más solicitadas de los diez casos, explicando qué cambia en la formulación y por qué.

### N.1. Yogur bebible reducido en azúcar (variante del Caso 1)
Reducir el azúcar de 8 % a 4 % afecta a tres dimensiones simultáneas: el dulzor, los sólidos totales y la conservación. Para recuperar el dulzor sin calorías se incorpora un edulcorante de alta intensidad; la sucralosa (E955) es la opción técnica preferente en yogur porque es estable al proceso, no aporta regusto amargo a las dosis usuales y resiste el medio ácido. Una dosis de 100–150 mg/kg de sucralosa aporta el dulzor equivalente perdido. La caída de sólidos totales que provoca quitar azúcar debe compensarse subiendo ligeramente la leche en polvo descremada o el estabilizante, para que el cuerpo del producto no se vuelva acuoso. En cuanto a la conservación, el azúcar contribuía marginalmente a bajar la actividad de agua; al reducirlo, la barrera recae aún más en el pH ácido y la cadena de frío, por lo que el sorbato mantiene o incrementa ligeramente su papel. La verificación de la IDA de la sucralosa (15 mg/kg pc/día según EFSA, reafirmada en febrero de 2026) confirma que las dosis de uso están holgadamente por debajo del límite para un consumo normal.

### N.2. Helado "sin azúcar añadida" (variante del Caso 2)
Eliminar la sacarosa de un helado plantea un reto adicional al del yogur: el azúcar no solo endulza, también **deprime el punto de congelación** y aporta sólidos que dan cuerpo y controlan la dureza. Sustituirlo por edulcorantes de alta intensidad recupera el dulzor pero no la depresión crioscópica ni el aporte de sólidos. Por ello la reformulación combina un edulcorante (sucralosa o una mezcla esteviol-eritritol) con **polioles** (sorbitol, maltitol) o **polidextrosa** que aportan masa y depresión del punto de congelación sin el índice glucémico de la sacarosa. El sistema estabilizante suele reforzarse ligeramente para compensar la pérdida de sólidos y evitar la formación de cristales gruesos. Conviene advertir que un exceso de polioles puede tener efecto laxante, lo que limita la dosis y a veces obliga a una declaración en el etiquetado.

### N.3. Bebida UHT sin lactosa (variante del Caso 4)
La versión sin lactosa se obtiene tratando la leche con la enzima **lactasa** (β-galactosidasa), que hidroliza la lactosa en glucosa y galactosa. Esto tiene una consecuencia tecnológica relevante: la glucosa y la galactosa son azúcares reductores más reactivos que la lactosa, de modo que la bebida sin lactosa **pardea más durante el UHT** (mayor reacción de Maillard) y puede desarrollar un color más oscuro y un sabor más "cocido". La reformulación ajusta el tratamiento térmico al mínimo eficaz y, a veces, reduce el azúcar añadido porque la hidrólisis incrementa el dulzor percibido (la mezcla glucosa+galactosa es más dulce que la lactosa). La carragenina y el resto de aditivos se mantienen, ya que no interactúan con la enzima.

### N.4. Queso crema "light" (variante del Caso 5)
Reducir la grasa del queso crema del 24 % a, por ejemplo, 12 %, elimina buena parte de la cremosidad estructural que aportaba la grasa. La reformulación compensa subiendo los sólidos no grasos (más LPD o proteínas de suero) y reforzando el sistema estabilizante (más goma garrofín y carragenina, eventualmente con la adición de inulina como sustituto de grasa que aporta sensación cremosa). El reto sensorial es recuperar la untabilidad y el "cuerpo graso" sin la grasa; los sustitutos de grasa basados en proteína microparticulada o en fibras solubles son herramientas habituales. La conservación no cambia sustancialmente, pues depende del pH y del sorbato.

### N.5. Dulce de leche repostero vs. familiar (variantes del Caso 6)
El dulce de leche repostero (para relleno de pastelería) requiere mayor firmeza y resistencia al horneado que el familiar (untable). La diferencia se logra aumentando los sólidos finales y reforzando el estabilizante (más almidón modificado resistente al calor), de modo que el producto no fluya al hornearse ni "hierva" dentro de la masa. El bicarbonato y la glucosa se mantienen con la misma función; el sorbato puede ajustarse según la vida útil objetivo. Esta variante muestra cómo un mismo aditivo (almidón modificado) cambia de protagonismo según la aplicación final del producto.

## 8.16. Apéndice O — Compendio de cálculos resueltos adicionales

Para reforzar la práctica numérica, se resuelven aquí ejercicios adicionales derivados de los casos, con el desarrollo completo.

**Ejercicio O.1.** *Se desea producir 18.000 L de yogur bebible con la formulación del Caso 1. ¿Cuánto sorbato y cuánta pectina+almidón se necesitan?*
Masa = 18.000 × 1,04 = 18.720 kg. Sorbato a 300 mg/kg = 18.720 × 300/1.000 = **5.616 g = 5,616 kg**. Estabilizante a 0,5 % = 18.720 × 0,005 = **93,6 kg**. (Verificación: el factor respecto al Caso 1 es 18.000/10.000 = 1,8; 3,12 × 1,8 = 5,616 y 52 × 1,8 = 93,6 ✓.)

**Ejercicio O.2.** *Un mix de helado de 3.000 L con densidad 1,09 kg/L se congela con overrun del 90 %. ¿Cuál es el volumen final y la densidad del helado?*
Masa = 3.000 × 1,09 = 3.270 kg. Volumen final = 3.000 × (1 + 0,90) = **5.700 L**. Densidad del helado = 3.270/5.700 = **0,574 kg/L**. (Verificación: (1,09 − 0,574)/0,574 × 100 = 89,9 % ≈ 90 % ✓.)

**Ejercicio O.3.** *En un queso procesado de 1.500 kg se quiere usar 25 g/kg de sales fundentes con relación citrato:fosfato 70:30. ¿Cuántos kg de cada uno, y se cumplen los límites?*
Sales totales = 1.500 × 25/1.000 = 37,5 kg. Citrato = 37,5 × 0,70 = **26,25 kg → 17,5 g/kg** (≤ 40 ✓). Fosfato = 37,5 × 0,30 = **11,25 kg → 7,5 g/kg P₂O₅** (≤ 20 ✓).

**Ejercicio O.4.** *La mantequilla del Caso 8 se produce ahora en lote de 500 kg. ¿Cuánto BHA y BHT se añaden?*
Grasa = 500 × 0,80 = 400 kg. BHA a 175 mg/kg grasa = 400 × 175/1.000 = **70 g**. BHT a 75 mg/kg grasa = 400 × 75/1.000 = **30 g**.

**Ejercicio O.5.** *¿Cuánta leche se necesita para producir 1.200 kg de dulce de leche, manteniendo la proporción del Caso 6?*
Factor = 1.200/1.000 = 1,2. Leche = 2.500 × 1,2 = **3.000 kg**; azúcar = 500 × 1,2 = **600 kg**; agua evaporada ≈ 2.005 × 1,2 = **2.406 kg**.

**Ejercicio O.6.** *Una bebida UHT de 30.000 L se fortifica con 60 mg/L de vitamina C con sobredosis del 25 %. ¿Cuánta vitamina C se pesa?*
Dosis añadida = 60/(1 − 0,25) = 80 mg/L. Masa = 30.000 × 80/1.000 = 2.400 g = **2,4 kg**.

**Ejercicio O.7.** *Para un yogur griego se dispone de yogur base de ST 14 % y se quiere un producto de ST 24 %. ¿Cuál es el rendimiento y cuánto suero se retira por cada 1.000 kg de producto?*
Factor = 24/14 = 1,714. Base requerida = 1.000 × 1,714 = 1.714 kg. Suero = 1.714 − 1.000 = **714 kg**. Rendimiento = 1.000/1.714 × 100 = **58,3 %**.

**Ejercicio O.8.** *En la leche condensada del Caso 7 se quiere un producto de ST 72 % en lugar de 74 %, manteniendo 45 % de azúcar. ¿Cuánta leche se necesita para 800 kg?*
Sólidos lácteos = 800 × (0,72 − 0,45) = 216 kg. Leche = 216/0,125 = **1.728 kg**; agua evaporada = (1.728 + 360) − 800 = **1.288 kg**.

## 8.17. Apéndice P — Discusión integradora y proyección

Los diez casos, sus variantes y los ejercicios resueltos componen un cuerpo metodológico que trasciende las recetas concretas. El valor del manual no reside en memorizar que el yogur lleva 0,5 % de pectina o el helado 0,35 % de estabilizante, sino en **comprender el razonamiento** que lleva a esas cifras: identificar el problema fisicoquímico (sinéresis, cristalización, oxidación, sedimentación), elegir el aditivo cuyo mecanismo lo resuelve, calcular su dosis con la base correcta, ubicar su punto de adición en el proceso y validar el resultado con controles objetivos.

Esta forma de pensar resiste mejor que cualquier receta los cambios que la industria atraviesa: la presión por la **etiqueta limpia** (clean label), que empuja a sustituir aditivos sintéticos por alternativas naturales o por soluciones de proceso; las **restricciones regulatorias** crecientes, como la prohibición del dióxido de titanio en la UE, que obligan a reformular; y las **nuevas categorías** —productos altos en proteína, sin lactosa, de origen vegetal-híbrido— que reabren las preguntas básicas de estabilización y conservación en matrices distintas de la láctea clásica.

El formulador que domina los principios transversales del cierre técnico (la fisicoquímica manda, la base de cálculo importa, proceso y aditivo son inseparables, la barrera física es la principal, la sinergia multiplica, la eficacia protege el valor, el cumplimiento se verifica) está preparado para abordar no solo los diez casos de este manual, sino los que la práctica industrial le presente en el futuro. Esa es, en definitiva, la intención de un manual de formulación: no entregar respuestas cerradas, sino un método replicable y verificable para construirlas.

---

## NOTA DE CUMPLIMIENTO

Este documento es un **manual técnico-formativo de referencia de ingeniería**. Las formulaciones, dosis, límites y condiciones de proceso aquí presentadas son **ilustrativas y deben validarse experimentalmente y revalidarse contra la normativa vigente** del mercado de destino antes de cualquier uso industrial. Los límites máximos, IDA y especificaciones de aditivos corresponden a las versiones citadas en la serie (Codex GSFA CXS 192-1995, Reg. (CE) 1333/2008 y modificatorias, Reg. (UE) 1129/2011 y 231/2012, 21 CFR FDA, NTE INEN y Res. ARCSA-DE-067-2015-GGG), consultadas en junio de 2026; **pueden haber cambiado**. Los precios y costos son **rangos de referencia ilustrativos**, no cotizaciones, y deben actualizarse con proveedores locales. La verificación de cada cálculo se realizó con herramientas de cómputo; aun así, todo dato sensible debe confirmarse antes de su aplicación. El cumplimiento de los requisitos de etiquetado, declaración de alérgenos y registro sanitario es responsabilidad del fabricante.

**Documento 12 de la serie «Aditivos en Productos Lácteos» — Manual de Formulación con Ejemplos Resueltos.**

## 8.18. Apéndice Q — Tratado breve de las familias de aditivos en la matriz láctea

El presente apéndice ofrece un desarrollo extenso, en prosa, de la naturaleza química, el origen, el comportamiento en la matriz láctea y los criterios de selección de cada gran familia de aditivos empleada en los diez casos. Su objetivo es que el formulador disponga de un fundamento conceptual sólido sobre el cual apoyar las decisiones cuantitativas tomadas en cada caso.

### Q.1. Los hidrocoloides estabilizantes
Los hidrocoloides son polímeros de cadena larga, mayoritariamente polisacáridos, que poseen un gran número de grupos hidroxilo capaces de formar puentes de hidrógeno con el agua. Esta avidez por el agua explica sus dos funciones tecnológicas básicas: aumentar la viscosidad de la fase acuosa e inmovilizar el agua en redes tridimensionales. En la matriz láctea, sin embargo, su comportamiento se complica por la presencia de proteínas cargadas y de un equilibrio mineral activo, de modo que el resultado final depende tanto del polímero como de su interacción con la caseína.

La pectina, extraída de la pared celular de los cítricos y la manzana, es un polímero de ácido galacturónico parcialmente esterificado con metanol. Su grado de esterificación define dos grandes tipos: las pectinas de alto metoxilo (HM), que gelifican en medios muy ácidos y con alto contenido de azúcar por asociación hidrofóbica de sus cadenas, y las de bajo metoxilo (LM), que gelifican con calcio y son menos dependientes del azúcar. En los lácteos ácidos, la pectina HM cumple una función adicional y crucial: por debajo del punto isoeléctrico de la caseína (pH ≈ 4,6), las micelas adquieren carga neta positiva y tienden a agregarse; la pectina, cargada negativamente, se adsorbe sobre su superficie creando una capa de repulsión electrostática y estérica que estabiliza la suspensión. Sin esta protección, el yogur de fruta exudaría suero y se separaría. La dosis se ajusta finamente porque un exceso de pectina, lejos de mejorar, puede provocar floculación por puente (bridging flocculation) si las cadenas conectan varias micelas a la vez.

Las carrageninas, extraídas de algas rojas, son galactanos sulfatados que se clasifican según el número y la posición de los grupos sulfato en kappa, iota y lambda. La kappa-carragenina forma geles firmes y quebradizos en presencia de potasio; la iota, geles elásticos con calcio; la lambda no gelifica, solo espesa. En lácteos, la propiedad más explotada es la interacción específica de la kappa-carragenina con la kappa-caseína: un segmento de la proteína cargado positivamente se une al sulfato del polisacárido, anclando la red de carragenina a la superficie de las micelas. Esta sinergia explica por qué dosis tan pequeñas como 200 a 500 miligramos por kilogramo bastan para suspender cacao en una bebida o estabilizar la grasa en una leche condensada, tareas que requerirían dosis mucho mayores de un espesante inespecífico. El reverso de esta potencia es la sensibilidad al exceso de calcio libre, que puede provocar gelificación indeseada.

Los galactomananos —goma guar y goma garrofín o algarrobo— son polímeros de manosa con ramificaciones de galactosa. La diferencia entre ambos radica en la densidad y distribución de esas ramificaciones: la goma guar, muy ramificada, se hidrata en frío y da viscosidad pero no gelifica; la garrofín, con zonas lisas sin ramificar, se hidrata mejor en caliente y, sobre todo, presenta sinergia con la carragenina y la xantana, formando geles donde por sí sola no lo haría. Las zonas lisas de la garrofín se asocian con las hélices de la carragenina, reforzando la red. En heladería, la combinación guar-garrofín-carragenina aprovecha tres efectos: viscosidad y cuerpo de los galactomananos, crioprotección frente al crecimiento de cristales de hielo, y anclaje a la caseína de la carragenina para evitar la separación de suero durante los ciclos térmicos.

Los almidones modificados merecen mención aparte porque, a diferencia de los hidrocoloides anteriores, son modificaciones químicas de un polímero abundante y barato, el almidón, para conferirle estabilidad frente al ácido, el calor y el cizalle que el almidón nativo no tolera. El entrecruzamiento refuerza los gránulos para que no se rompan durante el procesamiento, y la sustitución con grupos hidroxipropilo o acetilo impide la retrogradación (la recristalización del almidón que causaría sinéresis y endurecimiento). En yogur, flan y dulce de leche, el almidón modificado aporta cuerpo y cremosidad a un costo inferior al de las gomas, y se combina frecuentemente con ellas para optimizar textura y precio.

### Q.2. Los emulsionantes
Un emulsionante es una molécula anfifílica, con una parte hidrofílica y otra lipofílica, que se sitúa en la interfase entre dos fases inmiscibles reduciendo la tensión interfacial y estabilizando la dispersión. El balance entre ambas partes, expresado por el valor HLB, determina si un emulsionante favorece emulsiones de aceite en agua (HLB alto) o de agua en aceite (HLB bajo). En lácteos, los emulsionantes más usados son los mono y diglicéridos de ácidos grasos y la lecitina.

En heladería, los mono y diglicéridos cumplen una función que a primera vista parece contradictoria con la idea de "emulsionar": promueven una desestabilización parcial y controlada de la grasa. Durante la maduración del mix, estos emulsionantes desplazan a las proteínas adsorbidas en la superficie de los glóbulos de grasa, debilitando su membrana protectora. Cuando el mix entra al freezer y se bate con incorporación de aire, los glóbulos parcialmente desprotegidos chocan y coalescen parcialmente, formando una red de grasa que envuelve las burbujas de aire y construye la estructura responsable de la cremosidad, la resistencia al derretimiento y el cuerpo del helado. Un helado sin emulsionante, o con muy poco, tiene una estructura débil, se derrite rápido y carece de cuerpo; uno con exceso resulta grasiento y de textura pesada. La dosis, por tanto, es una variable de diseño fina.

La lecitina, mezcla de fosfolípidos obtenida de la soja o el girasol, es un emulsionante natural muy versátil. En leche en polvo entera, su función estrella es la instantaneización: recubre las partículas de polvo facilitando su humectación y dispersión rápida en agua, evitando la formación de grumos. También actúa como emulsionante y agente humectante en bebidas, chocolate y diversas aplicaciones. Su carácter natural la hace atractiva en formulaciones de etiqueta limpia.

### Q.3. Las sales fundentes
Las sales fundentes constituyen el corazón de la tecnología del queso procesado y representan uno de los ejemplos más sofisticados de manipulación dirigida del equilibrio mineral de la caseína. El queso natural es una matriz de paracaseinato de calcio en la que el fosfato cálcico coloidal une las cadenas de proteína, confiriendo a la masa su carácter insoluble e infundible de manera homogénea. Si se intentara fundir queso natural sin sales, la grasa se separaría y la masa quedaría grumosa y aceitosa.

Las sales fundentes —citratos y fosfatos sódicos, desde los ortofosfatos hasta los polifosfatos de cadena larga— actúan mediante dos mecanismos combinados. Primero, secuestran el calcio del paracaseinato por quelación o intercambio iónico, sustituyendo el calcio que une las proteínas por sodio, lo que convierte el paracaseinato cálcico insoluble en paracaseinato sódico soluble, un excelente emulsionante de la grasa. Segundo, tamponan el pH del sistema en la ventana óptima de 5,6 a 5,9, donde la caseína presenta la hidratación y la carga adecuadas para formar una matriz lisa, homogénea y rebanable. El tipo de sal influye en el resultado final: los polifosfatos de cadena larga favorecen el fenómeno de cremado, que aumenta la firmeza y la untabilidad con el tiempo y el cizalle, mientras que los citratos lo moderan, dando productos más blandos. La elección de la mezcla de sales y su dosis, junto con el control del pH, es lo que distingue un queso para rebanar firme y de corte limpio de uno para untar suave y cremoso.

### Q.4. Los conservantes
La conservación química en lácteos se rige por el principio de las barreras: el conservante es una más entre varias (pH, actividad de agua, temperatura, envase), y su eficacia depende del contexto. El sorbato de potasio, el conservante predominante en productos lácteos, es la sal soluble del ácido sórbico, un ácido graso insaturado de cadena corta. Su forma activa es el ácido sórbico no disociado, cuya proporción aumenta al descender el pH por debajo de su constante de disociación. Esto explica su excelente rendimiento en productos ácidos como el yogur, el queso crema y el dulce de leche, y su eficacia más limitada en productos casi neutros como el flan, donde debe apoyarse en la cadena de frío. El sorbato actúa principalmente contra mohos y levaduras, los microorganismos de deterioro más frecuentes en lácteos refrigerados, e interfiere con sus sistemas enzimáticos. Una consideración práctica clave es el momento de adición en productos fermentados: si se añadiera antes de la fermentación, inhibiría el cultivo láctico; por eso se incorpora siempre después, cuando su función es proteger frente a recontaminación.

La natamicina es un antifúngico de origen microbiano que se aplica exclusivamente en superficie, sobre cortezas de queso, porque no penetra ni debe penetrar más allá de unos pocos milímetros. Su gran ventaja es que inhibe mohos y levaduras sin afectar a las bacterias del queso, permitiendo la maduración. Es fotosensible, lo que condiciona su manejo. La nisina, una bacteriocina producida por bacterias lácticas, ataca específicamente a bacterias Gram-positivas, incluidas formas esporuladas, y se emplea en quesos procesados y algunas conservas lácteas como barrera adicional frente a esporas de Clostridium.

Cuando la barrera de conservación es física y suficiente, como en la bebida UHT con esterilidad comercial y envase aséptico, el conservante químico es innecesario y su adición solo añadiría costo y complejidad regulatoria sin beneficio. Reconocer cuándo no se necesita un aditivo es tan importante como saber dosificarlo.

### Q.5. Los antioxidantes
La oxidación de las grasas es una reacción radicalaria en cadena que progresa en tres etapas: iniciación, donde se forman los primeros radicales libres por acción de la luz, el calor o los metales; propagación, donde los radicales reaccionan con el oxígeno y con nuevos ácidos grasos generando hidroperóxidos y más radicales; y terminación. La descomposición de los hidroperóxidos genera aldehídos, cetonas y otros compuestos responsables del característico sabor y olor rancios. En la mantequilla y la grasa anhidra, ricas en ácidos grasos insaturados, esta oxidación es el principal mecanismo de deterioro.

Los antioxidantes fenólicos sintéticos, BHA y BHT, actúan como donadores de hidrógeno que interrumpen la fase de propagación: ceden un átomo de hidrógeno a los radicales, convirtiéndolos en especies estables, y el radical fenólico resultante es lo suficientemente estable como para no propagar la cadena. La combinación de ambos es sinérgica porque el BHA, más reactivo, se consume primero y el BHT regenera al BHA, prolongando la protección. Un principio metodológico fundamental, aplicado explícitamente en el Caso 8, es que la dosis de antioxidante se calcula sobre la fracción grasa del producto y no sobre el producto total, porque es en la grasa donde ocurre la oxidación y a donde se refieren los límites legales. Existen también antioxidantes naturales, como los tocoferoles (vitamina E) y el ascorbato, que ofrecen alternativas de etiqueta limpia, aunque con mecanismos y potencias algo distintos.

### Q.6. Los colorantes y aromatizantes
La función de colorantes y aromatizantes es ajustar la percepción sensorial del producto para que coincida con la expectativa del consumidor, pero su selección técnica se rige sobre todo por la estabilidad frente a las condiciones del proceso y del almacenamiento. El rojo de remolacha, cuyo pigmento principal es la betanina, ofrece un atractivo color rosa-magenta natural, pero es sensible al calor por encima de unos setenta grados y a los pH altos; por ello, en el yogur de fresa, se añade en frío después de la fermentación y nunca antes de un tratamiento térmico que lo decoloraría. El betacaroteno, pigmento amarillo-naranja liposoluble y provitamina A, es fotosensible y oxidable, lo que obliga a vehiculizarlo en aceite y a proteger el producto final de la luz y el oxígeno; estandariza el color de la mantequilla, que varía estacionalmente con la dieta del ganado. El annato, de la semilla del achiote, aporta un amarillo-anaranjado estable y se usa en quesos y mantequilla. El color caramelo, producido por el calentamiento controlado de azúcares, es extraordinariamente estable al calor, al pH y a la luz, lo que lo hace ideal para el dulce de leche, las bebidas de cacao y el flan, productos que combinan tratamiento térmico y vida útil larga.

Los aromatizantes, especialmente los compuestos volátiles que constituyen los aromas de fresa, vainilla o chocolate, comparten un criterio común de incorporación: se añaden al final del proceso y en frío, para minimizar las pérdidas por arrastre de vapor durante el calentamiento. Un aroma añadido antes de la pasteurización o del UHT perdería gran parte de sus componentes más volátiles, encareciendo la formulación y debilitando el perfil sensorial. La elección entre aromas naturales, idénticos al natural y artificiales responde a consideraciones de costo, etiquetado y preferencia del consumidor, sin que ello altere el principio del momento y la temperatura de adición.

### Q.7. Edulcorantes, vitaminas y reguladores
Los edulcorantes de alta intensidad permiten formular versiones reducidas en azúcar o sin azúcar añadida. La sucralosa, derivada clorada de la sacarosa, destaca por su estabilidad al calor y al medio ácido, lo que la hace idónea para yogures y bebidas; el esteviol, de origen vegetal, responde a la demanda de etiqueta natural aunque puede dejar un regusto que se corrige con mezclas; el acesulfame de potasio se combina a menudo con otros edulcorantes por su sinergia y su perfil de dulzor rápido. La sustitución del azúcar, sin embargo, no solo afecta al dulzor: el azúcar aporta sólidos, cuerpo y, en helados, depresión del punto de congelación, por lo que su reducción obliga a compensar con otros ingredientes, como se detalló en el apéndice de variantes.

Las vitaminas añadidas a las bebidas fortificadas plantean el reto de su estabilidad durante el proceso y el almacenamiento. Las liposolubles, A y D, se vehiculizan en portadores oleosos y se protegen de la oxidación; la hidrosoluble C es muy sensible a la temperatura, lo que aconseja dosificarla después del tratamiento térmico y aplicar una sobredosis técnica para compensar las pérdidas hasta el fin de la vida útil. Los reguladores de acidez y los neutralizantes, como el ácido láctico y el bicarbonato de sodio, ajustan el pH para fines tan diversos como dar sabor fresco a un queso crema, optimizar la reacción de Maillard en el dulce de leche o evitar la coagulación de proteínas durante una concentración prolongada. En cada caso, el regulador no es un fin en sí mismo, sino una herramienta para situar la matriz en el pH donde el resto de los fenómenos deseados ocurren correctamente.

## 8.19. Apéndice R — Resumen ejecutivo razonado de los diez casos

A continuación se sintetiza, en prosa, la lógica formulatoria de cada uno de los diez casos, de modo que el lector pueda recordar de un vistazo el problema central, la solución aditiva y la clave de validación de cada producto.

El **yogur bebible de fresa** ejemplifica el control de la sinéresis en un medio fuertemente ácido. El problema central es que, cerca del punto isoeléctrico de la caseína, el gel tiende a exudar suero; la solución es la pectina de alto metoxilo, que protege la caseína y da viscosidad bebible, complementada con una pequeña proporción de almidón para cuerpo. El sorbato se añade tras la fermentación como margen de seguridad, y el colorante y el aroma, en frío, para preservar su integridad. La validación confirma pH, viscosidad sin grumos, ausencia de sinéresis y vida útil de veintiocho días refrigerado.

El **helado de chocolate premium** ilustra la ingeniería de la estructura congelada y aireada. El problema es construir una textura cremosa, resistente al derretimiento y estable frente a los choques térmicos del congelador doméstico, incorporando un ochenta por ciento de aire. La solución combina un sistema de estabilizantes guar-garrofín-carragenina para cuerpo y crioprotección con mono y diglicéridos que orquestan la desestabilización parcial de la grasa durante el batido. La validación verifica el overrun por doble vía, la ausencia de cristales gruesos y la estabilidad frente al heat shock.

El **queso procesado para rebanar** es el caso de la manipulación del equilibrio mineral. El problema es transformar una mezcla de quesos naturales en una matriz homogénea, fundible y rebanable; la solución son las sales fundentes, citrato y fosfato, que peptizan el paracaseinato y tamponan el pH en la ventana de cinco coma seis a cinco coma nueve. La validación comprueba el pH, la humedad, la grasa en extracto seco y un corte y un fundido limpios.

La **bebida láctea UHT saborizada** muestra la conservación por barrera física y la fortificación sensible al calor. El problema es lograr un producto estable a temperatura ambiente, sin sedimentación de cacao y fortificado con vitaminas; la solución es la esterilidad comercial del UHT con envase aséptico, que hace innecesario el conservante químico, más una dosis baja de carragenina que suspende el cacao y una dosificación de vitamina C posterior al tratamiento térmico con sobredosis técnica. La validación confirma la esterilidad, la suspensión del cacao y la retención de vitamina C.

El **queso crema untable** combina coagulación ácida y textura untable. El problema es obtener un producto suave, untable en frío y sin sinéresis, con sabor láctico fresco; la solución integra la acidificación a pH cuatro coma siete, una mezcla de garrofín y carragenina para cremosidad y retención de agua, y sorbato para controlar mohos y levaduras en un medio ácido favorable a su acción. La validación verifica la untabilidad, la ausencia de sinéresis y la vida útil de noventa días.

El **dulce de leche industrial** es el caso del pardeamiento controlado y la prevención de la cristalización. El problema es desarrollar color y sabor por reacción de Maillard durante la concentración, sin que las proteínas coagulen ni la lactosa cristalice dando arenosidad; la solución usa bicarbonato para regular el pH y optimizar el Maillard, glucosa y estabilizante para controlar la cristalización, y el bajo agua disponible del producto final como barrera microbiológica. La validación comprueba el color, la lisura, la ausencia de arenosidad y la actividad de agua.

La **leche condensada azucarada** lleva al extremo el control de la cristalización de lactosa. El problema es concentrar leche azucarada manteniendo los cristales de lactosa por debajo del umbral de percepción; la solución es la siembra de lactosa micronizada bajo agitación intensa, que fuerza la formación de muchos microcristales en lugar de pocos grandes, junto con un fosfato estabilizante que previene el espesamiento por edad y una carragenina que evita la separación de grasa. La validación mide el tamaño de cristal y la estabilidad de la textura.

La **mantequilla con sal** es el caso de la protección frente a la oxidación. El problema es preservar una grasa rica en insaturados frente a la rancidez y estandarizar su color estacional; la solución combina la salmuera distribuida en la fase acuosa, que aporta sabor y conservación, el betacaroteno para uniformar el color, y la pareja sinérgica de antioxidantes BHA y BHT calculada sobre la fracción grasa. La validación sigue el índice de peróxidos, el color y los atributos sensoriales a lo largo de la vida útil.

El **postre lácteo tipo flan** ejemplifica la gelificación dirigida en un medio casi neutro. El problema es obtener un gel firme pero sedoso, con color y aroma estables; la solución combina carragenina, que forma el gel termorreversible anclado a la caseína, con almidón modificado para cuerpo, color caramelo estable y sorbato como conservante, apoyado por la cadena de frío dado el pH cercano a la neutralidad. La validación verifica la firmeza del gel, la ausencia de sinéresis y la estabilidad sensorial.

El **yogur griego** cierra la serie demostrando que la mejor solución a veces no es un aditivo. El problema es lograr una textura densa y un alto contenido de proteína; la solución es la concentración mecánica por colado o centrifugación, que retira el suero y concentra los sólidos y la proteína, reservando el almidón como recurso opcional para versiones industriales. La validación comprueba el contenido de proteína, los sólidos totales y la ausencia de sinéresis, y subraya el valor del suero retirado como subproducto aprovechable.

Estos diez resúmenes, leídos en conjunto, revelan que la formulación con aditivos no es una colección de trucos aislados, sino la aplicación sistemática de un puñado de principios fisicoquímicos a contextos diversos. Comprender ese hilo conductor es la verdadera competencia que este manual pretende transmitir.

---

