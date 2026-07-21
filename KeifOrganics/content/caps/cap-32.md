## Capítulo 32: Bioquímico Complementario

# CAPÍTULO 31 — AMPLIACIÓN BIOQUÍMICA EXHAUSTIVA DE LAS CATEGORÍAS COMPLEMENTARIAS DE ADITIVOS ALIMENTARIOS EN LÁCTEOS

### Acidulantes, Antioxidantes, Colorantes, Edulcorantes y Sales Fundentes

> **Documento técnico complementario** a los Capítulos/Prompts 1, 2 y 3 de la serie.
> **Autor del rol:** Bioquímico de alimentos (Ph.D. en Química), con enfoque en química molecular, fisicoquímica de aditivos, toxicología y aplicación industrial en la matriz láctea.
> **Nivel:** Posgrado / aplicación en planta y laboratorio de I+D.
> **Idioma:** Español técnico (con equivalente en inglés entre paréntesis en la primera aparición).
> **Códigos internos:** Tablas `[TAB-31-###]`, Figuras/estructuras `[FIG-31-###]`, Ecuaciones `[EC-31-###]`.

---

## AVISO TÉCNICO-LEGAL

La información regulatoria, los valores de Ingesta Diaria Admisible (IDA / *Acceptable Daily Intake*, ADI), los límites máximos permitidos (LMP) y las dosis aquí presentadas se basan en evaluaciones de organismos de referencia (Codex Alimentarius/JECFA, EFSA, FDA, NTE INEN/ARCSA) **vigentes a la fecha de redacción (junio de 2026)**. Las normas se actualizan periódicamente: por ejemplo, EFSA reevaluó recientemente sacarinas (2024), acesulfame K y neotamo (2025) y sucralosa (2026). **Antes de cualquier uso industrial, el lector debe verificar la normativa vigente en la jurisdicción de aplicación.** Los pesos moleculares se calculan con masas atómicas estándar IUPAC 2021; las pequeñas diferencias frente a otras fuentes provienen del redondeo de masas atómicas.

---

## ÍNDICE

1. Introducción bioquímica y alcance
2. Marco fisicoquímico transversal (constantes, convenciones, métodos)
3. **CATEGORÍA 1 — ACIDULANTES** (E330, E270, E260, E338, E575, E296, E331, E339)
4. **CATEGORÍA 2 — ANTIOXIDANTES** (E300, E301, E304, E306–E309, E320, E321, E310, E319)
5. **CATEGORÍA 3 — COLORANTES** (E160b, E160a, E100, E162, E150, E140/E141, E163, E160c, E101, E102)
6. **CATEGORÍA 4 — EDULCORANTES** (E951, E955, E950, E954, E952, E960, E961, E969, E420, E967)
7. **CATEGORÍA 5 — SALES FUNDENTES** (E331, E332, E333, E339i, E339ii, E339iii, E452, E450, E341)
8. Tablas comparativas integradoras
9. Aplicación en la matriz láctea ecuatoriana (ARCSA / NTE INEN)
10. Bibliografía (≥ 50 referencias)
11. Apéndices (A–E)


---

# 1. INTRODUCCIÓN BIOQUÍMICA Y ALCANCE

Los Capítulos/Prompts 1, 2 y 3 de esta serie desarrollaron, respectivamente, la compatibilidad general de aditivos lácteos, la innovación/futuro de los aditivos y los aditivos de la leche fluida y en polvo, abordando con detalle conservantes, estabilizantes, emulgentes y espesantes. **El presente capítulo complementa esos documentos** desarrollando, a nivel de bioquímica molecular y fisicoquímica de detalle, las cinco categorías que quedaron fuera de aquel alcance: **acidulantes, antioxidantes, colorantes, edulcorantes y sales fundentes**.

El enfoque es deliberadamente **molecular y mecanístico**: para cada aditivo se describe su estructura (con representación ASCII de la fórmula estructural), sus constantes fisicoquímicas (peso molecular exacto, p. fusión/ebullición, solubilidad, pKa, densidad, índice de refracción), el mecanismo bioquímico de acción (blanco molecular, cinética, reversibilidad), las interacciones moleculares relevantes en la matriz láctea (con caseínas, proteínas del suero, iones Ca²⁺/Fe³⁺/Cu²⁺, lactosa y lípidos), el perfil ADME-toxicológico (absorción, distribución, metabolismo, excreción, IDA, DL₅₀) y, finalmente, su aplicación tecnológica en lácteos.

## 1.1 La matriz láctea como sistema bioquímico

La leche es una emulsión-suspensión coloidal compuesta por: (i) **micelas de caseína** (αs1-, αs2-, β- y κ-caseína) estabilizadas por fosfato de calcio coloidal (PCC) y la "capa pilosa" de κ-caseína; (ii) **proteínas del suero** (β-lactoglobulina, α-lactoalbúmina, seroalbúmina, inmunoglobulinas, lactoferrina); (iii) **glóbulos de grasa** rodeados por la membrana del glóbulo graso (MFGM); (iv) **lactosa** disuelta; (v) **minerales** en equilibrio soluble↔coloidal (especialmente el sistema calcio-fosfato-citrato); y (vi) **vitaminas y enzimas**. Cualquier aditivo introducido en esta matriz interacciona con uno o varios de estos compartimentos, lo que define su funcionalidad y sus límites de uso.

Tres ejes bioquímicos gobiernan la interacción aditivo–matriz:

- **Eje ácido-base (pH/pKa):** condiciona la carga de proteínas (punto isoeléctrico de la caseína ≈ pH 4,6), la solubilidad mineral y la actividad de muchos aditivos. Los acidulantes y las sales fundentes operan principalmente sobre este eje.
- **Eje redox (potencial de oxidación/reducción):** gobierna la rancidez oxidativa de la grasa, la degradación de vitaminas y pigmentos, y el pardeamiento. Los antioxidantes operan aquí.
- **Eje de quelación/secuestro iónico:** el equilibrio del calcio coloidal y los metales pro-oxidantes (Fe, Cu) determina textura, estabilidad y vida útil. Citratos y fosfatos actúan como secuestrantes y como sales fundentes.

## 1.2 Convenciones de nomenclatura

En la primera aparición se cita el nombre en español seguido del inglés entre paréntesis y, cuando aplica, el número E (sistema europeo) y el número SIN (*Système International de Numérotation*, idéntico al número INS del Codex). El número CAS (*Chemical Abstracts Service*) identifica unívocamente cada especie química. Los pesos moleculares se expresan en g/mol (equivalente a u, unidad de masa atómica unificada) con tres a cuatro decimales.

---

# 2. MARCO FISICOQUÍMICO TRANSVERSAL

Antes de las fichas individuales conviene fijar las herramientas conceptuales comunes.

## 2.1 Equilibrio ácido-base y ecuación de Henderson–Hasselbalch

La fracción ionizada de un ácido débil (acidulante) o de un grupo ácido de un aditivo se rige por:

**[EC-31-001]** Ecuación de Henderson–Hasselbalch:

```
        [A⁻]
pH = pKa + log ───────
        [HA]
```

A pH = pKa, el ácido está 50 % disociado. En la leche (pH ≈ 6,6–6,8), un acidulante con pKa ≈ 3 (p. ej. ácido cítrico, pKa1 = 3,13) está casi totalmente ionizado, lo que maximiza su capacidad tamponante y quelante pero exige más masa para descender el pH. Para ácidos polipróticos se aplica una ecuación por cada pKa.

## 2.2 Capacidad tamponante (buffer)

**[EC-31-002]** Capacidad tampón β:

```
        dC_base
β = ───────────  ≈ 2,303 · C · (Ka·[H⁺]) / (Ka + [H⁺])²
        d(pH)
```

La leche posee un sistema tampón complejo (fosfatos, citratos, proteínas, CO₂/bicarbonato). Esto explica por qué para acidificar leche de pH 6,7 a 4,6 (cuajada ácida) se requiere considerablemente más ácido que para acidificar agua: gran parte del ácido se consume neutralizando el tampón fosfo-cítrico-proteico antes de que el pH descienda.

## 2.3 Termodinámica de la oxidación lipídica

La autooxidación de los ácidos grasos insaturados de la grasa láctea (oleico C18:1, linoleico C18:2, linolénico C18:3) sigue un mecanismo radicalario en cadena:

**[EC-31-003]** Etapas de la autooxidación:

```
Iniciación:    LH  → L•  + H•           (catalizada por luz, calor, Fe²⁺/Cu⁺)
Propagación:   L•  + O₂ → LOO•
               LOO• + LH → LOOH + L•
Terminación:   LOO• + LOO• → productos no radicalarios
```

Donde LH = lípido, L• = radical alquilo, LOO• = radical peroxilo, LOOH = hidroperóxido. Los antioxidantes **primarios** (fenólicos: tocoferoles, BHA, BHT, galatos, TBHQ) interrumpen la propagación donando un H• al radical LOO•; los antioxidantes **secundarios** (ascórbico, secuestrantes) regeneran al primario o quelan los metales iniciadores.

**[EC-31-004]** Acción del antioxidante primario (AH):

```
LOO• + AH → LOOH + A•      (A• estabilizado por resonancia, poco reactivo)
```

## 2.4 Quelación de metales pro-oxidantes

Los metales de transición catalizan la descomposición de hidroperóxidos (reacción de Fenton/Haber-Weiss):

**[EC-31-005]** Descomposición catalizada por hierro:

```
Fe²⁺ + LOOH → Fe³⁺ + LO•  + OH⁻
Fe³⁺ + LOOH → Fe²⁺ + LOO• + H⁺
```

El ácido cítrico, los citratos y los fosfatos actúan como **secuestrantes** (chelating agents), formando complejos estables que retiran el metal del ciclo catalítico. Esta es la base bioquímica del sinergismo antioxidante ácido cítrico + tocoferol.

## 2.5 Las sales fundentes y el intercambio iónico de la caseína

En el queso fundido, las sales fundentes (citratos y fosfatos sódicos) ejercen tres funciones simultáneas: (i) **secuestran el Ca²⁺** unido a la caseína desplazando el equilibrio Ca-paracaseinato → Na-paracaseinato soluble; (ii) **tamponan** el pH a 5,6–6,0 (zona óptima de hidratación de la caseína); y (iii) **dispersan e hidratan** la proteína, emulsionando la grasa liberada. El parámetro clave es la capacidad de intercambio Ca²⁺↔2Na⁺ y el pH resultante, que se modula combinando sales de distinto carácter ácido-base.

**[EC-31-006]** Intercambio iónico caseinato:

```
[Caseína]–Ca + 2 Na₃Citrato ⇌ 2 [Caseína]–Na + Ca₃(Citrato)₂↓(secuestrado)
```

---

# 3. CATEGORÍA 1 — ACIDULANTES

Los acidulantes (acidulants / acidity regulators) cumplen en lácteos funciones de: control de pH, potenciación del sabor (acidez/frescura), conservación indirecta (descenso de aw efectiva y del pH por debajo de óptimos microbianos), coagulación ácida directa (queso fresco, requesón, dulce de leche cortado), quelación de metales (sinergia antioxidante) y ajuste de la estabilidad proteica. A continuación, la visión panorámica y luego cada ficha.

**[TAB-31-001] Panorámica comparativa de acidulantes en lácteos**

| Aditivo | E/SIN | CAS | Fórmula | PM (g/mol) | pKa(s) | Función principal en lácteos |
|---|---|---|---|---|---|---|
| Ácido cítrico | E330 | 77-92-9 | C₆H₈O₇ | 192,12 | 3,13 / 4,76 / 6,40 | Acidulante, secuestrante, sinergista antiox. |
| Ácido láctico | E270 | 50-21-5 | C₃H₆O₃ | 90,08 | 3,86 | Acidulante suave, sabor lácteo, conservación |
| Ácido acético | E260 | 64-19-7 | C₂H₄O₂ | 60,05 | 4,76 | Acidulante, antimicrobiano (quesos en salmuera) |
| Ácido fosfórico | E338 | 7664-38-2 | H₃PO₄ | 97,99 | 2,15 / 7,20 / 12,38 | Acidulante fuerte, ajuste rápido de pH |
| Glucono-δ-lactona | E575 | 90-80-2 | C₆H₁₀O₆ | 178,14 | (hidroliza a ác. glucónico, pKa 3,86) | Acidulante de liberación lenta, coagulación |
| Ácido málico | E296 | 6915-15-7 (DL) | C₄H₆O₅ | 134,09 | 3,40 / 5,11 | Acidulante, perfil de acidez prolongado |
| Citrato de sodio | E331 | 68-04-2 (tri) | C₆H₅Na₃O₇ | 258,07 | (tampón en zona 5–7) | Regulador de pH, secuestrante, sal fundente |
| Fosfato de sodio | E339 | 7558-80-7 (mono) | NaH₂PO₄ | 119,98 | (tampón fosfato) | Regulador de pH, sal de fundido, estabilizante |

---

## 3.1 ÁCIDO CÍTRICO (E330)

### A) Estructura molecular

Ácido 2-hidroxipropano-1,2,3-tricarboxílico. Ácido tricarboxílico con un grupo hidroxilo central; intermediario del ciclo de Krebs.

**[FIG-31-001] Ácido cítrico (forma anhidra):**

```
            COOH
             |
   HOOC — CH₂ — C — CH₂ — COOH
             |
             OH
```

- **Fórmula molecular:** C₆H₈O₇ (anhidro); C₆H₈O₇·H₂O (monohidrato, PM 210,14)
- **Peso molecular exacto:** 192,123 g/mol (anhidro)
- **Número CAS:** 77-92-9 (anhidro); 5949-29-1 (monohidrato)
- **Número E / SIN:** E330 / INS 330

### B) Propiedades fisicoquímicas

- **Estado físico / apariencia:** sólido cristalino blanco, inodoro, sabor ácido intenso.
- **Punto de fusión:** 153–159 °C (anhidro); se descompone hacia 175 °C (descarboxilación a ácido aconítico/itacónico).
- **Punto de ebullición:** se descompone antes de hervir (≈ 310 °C teórico con descomposición).
- **Solubilidad:** muy soluble en agua (1,47 kg/L a 20 °C); soluble en etanol (~38 g/100 mL); poco soluble en grasas/aceites.
- **pKa:** pKa₁ = 3,13; pKa₂ = 4,76; pKa₃ = 6,40 (25 °C).
- **Densidad:** 1,665 g/cm³ (anhidro, 20 °C).
- **Índice de refracción:** ~1,49–1,51 (en disolución concentrada); n.a. directo para el sólido.

### C) Mecanismo de acción

- **Bioquímica:** como ácido triprótico, dona hasta tres protones; a pH lácteo está mayoritariamente como citrato²⁻/³⁻, especies con altísima afinidad por cationes di/trivalentes. **Blanco molecular:** iones Ca²⁺ del fosfato cálcico coloidal y metales pro-oxidantes (Fe³⁺, Cu²⁺).
- **Cinética:** la disociación es prácticamente instantánea; la quelación sigue cinética de formación de complejo rápida (constantes de estabilidad log K(Ca-citrato) ≈ 3,5; log K(Fe³⁺-citrato) ≈ 11–13).
- **Reversibilidad:** la quelación es reversible (depende del pH y de competencia iónica); la acidificación es reversible por neutralización.
- **Efectos colaterales:** un exceso secuestra demasiado Ca²⁺, desestabilizando las micelas de caseína (puede provocar adelgazamiento o gelificación indeseada).

### D) Interacciones moleculares

- **Con proteínas lácteas:** al secuestrar Ca²⁺ coloidal, solubiliza la caseína y reduce su sensibilidad a la coagulación por calor (efecto estabilizante en leches UHT/evaporadas). En exceso, desestabiliza.
- **Con otros aditivos:** sinergia con tocoferoles/ascorbato (regenera y protege quelando metales); compatible con la mayoría de estabilizantes.
- **Con iones metálicos:** quelante de Ca²⁺, Mg²⁺, Fe³⁺, Cu²⁺ (clave anti-rancidez).
- **Con componentes del producto:** modula la mineralización y la textura; en dulce de leche controla la cristalización y el pardeamiento (Maillard) por su efecto sobre el pH.

### E) Metabolismo y toxicología

- **Absorción/distribución:** se absorbe en intestino delgado; se incorpora directamente al ciclo del ácido cítrico (Krebs).
- **Metabolismo/excreción:** se oxida completamente a CO₂ + H₂O; aporte energético ~2,5 kcal/g; excreción urinaria mínima como citrato.
- **IDA:** "no especificada/no limitada" (JECFA: *ADI not limited*), por ser metabolito fisiológico.
- **DL₅₀ (oral, rata):** ~3.000 mg/kg (algunas fuentes 5.040 mg/kg pc).
- **Efectos adversos:** prácticamente nulos a dosis alimentarias; erosión dental por acidez con exposición crónica concentrada.

### F) Estabilidad

- **pH de estabilidad:** estable en todo el rango alimentario; tampona en 3–6,5.
- **Temperatura:** estable hasta ~150 °C; se descarboxila por encima.
- **Luz/oxígeno:** estable (no fotosensible ni oxidable en condiciones normales).
- **Compatibilidad con procesado:** excelente; resiste pasteurización y UHT.

### G) Aplicaciones en lácteos

- **Función específica / dosis / punto de adición / efecto:**
  - *Quesos fundidos:* como citrato; ajuste fino de pH 5,6–5,9 (combinado con sales fundentes).
  - *Leche evaporada/UHT:* 0,5–2 g/L como estabilizante del equilibrio salino (estabilidad al calor); adición previa al tratamiento térmico.
  - *Bebidas lácteas/sueros saborizados:* 0,1–0,3 % para acidez y frescura; adición en mezcla.
  - *Sinergia antioxidante en grasa butírica:* 0,01–0,02 % junto a tocoferol; quelación de Fe/Cu.

**[EC-31-007]** Ejemplo de quelación de calcio (estequiometría):
```
2 C₆H₈O₇ + 3 Ca²⁺ → Ca₃(C₆H₅O₇)₂ + 6 H⁺
1 mol citrato (192,12 g) secuestra 1,5 mol Ca²⁺ (60,1 g) → ~0,31 g Ca²⁺ por g de ácido cítrico
```

---

## 3.2 ÁCIDO LÁCTICO (E270)

### A) Estructura molecular

Ácido 2-hidroxipropanoico. Quiral: existen los enantiómeros L(+) (fisiológico), D(–) y la mezcla racémica DL. En lácteos predomina el L(+) producido por bacterias lácticas (LAB).

**[FIG-31-002] Ácido láctico:**

```
        OH
         |
   CH₃ — C — COOH
         |
         H
```

- **Fórmula molecular:** C₃H₆O₃
- **Peso molecular exacto:** 90,078 g/mol
- **Número CAS:** 50-21-5 (DL); 79-33-4 (L+); 10326-41-7 (D–)
- **Número E / SIN:** E270 / INS 270

### B) Propiedades fisicoquímicas

- **Estado físico/apariencia:** líquido viscoso higroscópico, incoloro a amarillento; comercial como solución 80–90 %.
- **Punto de fusión:** 16,8 °C (L o D puros); la mezcla DL funde ~16–18 °C.
- **Punto de ebullición:** 122 °C a 15 mmHg (se descompone a presión atmosférica ~ 227 °C).
- **Solubilidad:** miscible con agua y etanol en todas proporciones; poco soluble en grasas.
- **pKa:** 3,86 (25 °C).
- **Densidad:** 1,206 g/cm³ (sol. 100 %, 20 °C).
- **Índice de refracción:** ~1,4262 (solución concentrada).

### C) Mecanismo de acción

- **Bioquímica:** monoácido débil; en lácteos es el producto natural de la fermentación de lactosa por LAB (vía glucólisis → piruvato → lactato por la lactato deshidrogenasa). **Blanco:** descenso de pH hacia el punto isoeléctrico de la caseína (4,6), provocando coagulación ácida.
- **Cinética:** disociación inmediata; cuando es de origen fermentativo, la acidificación es gradual (cinética microbiana).
- **Reversibilidad:** acidificación reversible por neutralización; la coagulación isoeléctrica es parcialmente reversible.
- **Efectos colaterales:** sabor "lácteo/ácido" deseado; en exceso, astringencia.

### D) Interacciones moleculares

- **Con proteínas lácteas:** al aproximar el pH al pI, neutraliza la carga negativa de la caseína → agregación y gelificación (base del yogur, queso fresco, requesón).
- **Con otros aditivos:** compatible con estabilizantes; sinergia con cultivos.
- **Con iones metálicos:** quelante débil (forma lactatos de Ca/Mg solubles, mejora biodisponibilidad de calcio).
- **Con componentes:** el lactato de calcio puede cristalizar en quesos madurados (defecto de "cristales blancos").

### E) Metabolismo y toxicología

- **Absorción/metabolismo:** el L(+) se metaboliza vía gluconeogénesis (ciclo de Cori) y oxidación; el D(–) se metaboliza más lentamente (precaución en lactantes < 3 meses, por capacidad limitada).
- **Excreción:** completa como CO₂/glucosa; aporte ~3,6 kcal/g.
- **IDA:** "no limitada" para L(+) y DL; restricción de D(–)/DL en alimentos infantiles.
- **DL₅₀ (oral, rata):** ~3.730 mg/kg.
- **Efectos adversos:** nulos a dosis alimentarias.

### F) Estabilidad

- **pH:** estable; puede esterificarse/lactonizarse (lactida) por concentración y calor.
- **Temperatura/luz/oxígeno:** estable; higroscópico.
- **Compatibilidad:** excelente en procesos lácteos.

### G) Aplicaciones en lácteos

- *Queso fresco/requesón/quark:* acidificación directa o vía cultivo a pH 4,6; coagulación.
- *Salmueras de queso:* 0,2–0,5 % para ajuste de pH y control microbiano.
- *Bebidas lácteas fermentadas:* perfil de sabor; 0,5–1,2 % de acidez titulable.
- *Mantequilla ácida (cultured butter):* sabor característico.

---

## 3.3 ÁCIDO ACÉTICO (E260)

### A) Estructura molecular

Ácido etanoico. El ácido carboxílico más simple después del fórmico.

**[FIG-31-003] Ácido acético:**

```
   CH₃ — COOH
```

- **Fórmula molecular:** C₂H₄O₂ (CH₃COOH)
- **Peso molecular exacto:** 60,052 g/mol
- **Número CAS:** 64-19-7
- **Número E / SIN:** E260 / INS 260

### B) Propiedades fisicoquímicas

- **Estado físico/apariencia:** líquido incoloro de olor pungente; "ácido acético glacial" cuando es ≥ 99,5 %.
- **Punto de fusión:** 16,6 °C (cristaliza como hielo: "glacial").
- **Punto de ebullición:** 118,1 °C.
- **Solubilidad:** miscible con agua, etanol y muchos disolventes orgánicos; parcialmente miscible con grasas.
- **pKa:** 4,76 (25 °C).
- **Densidad:** 1,049 g/cm³ (glacial, 20 °C).
- **Índice de refracción:** 1,3716 (20 °C).

### C) Mecanismo de acción

- **Bioquímica:** monoácido débil; la forma no disociada (HAc) penetra la membrana microbiana y la acidifica intracelularmente → **acción antimicrobiana**. **Blanco:** homeostasis de pH celular de bacterias y mohos.
- **Cinética:** efecto antimicrobiano dependiente de la fracción no disociada (máxima a pH bajo).
- **Reversibilidad:** bacteriostático/bactericida según concentración.
- **Efectos colaterales:** aroma característico (puede ser defecto si excede umbral).

### D) Interacciones moleculares

- **Con proteínas:** acidifica; coagula caseína (uso tradicional en queso tipo "paneer", coagulado con vinagre).
- **Con otros aditivos:** compatible; el acetato sódico (E262) tampona.
- **Con iones metálicos:** forma acetatos solubles; quelante muy débil.
- **Con componentes:** contribuye al perfil aromático de quesos en salmuera.

### E) Metabolismo y toxicología

- **Metabolismo:** se activa a acetil-CoA y entra al ciclo de Krebs; oxidación completa.
- **IDA:** "no limitada".
- **DL₅₀ (oral, rata):** 3.310 mg/kg.
- **Efectos adversos:** corrosivo concentrado (manipulación); inocuo a dosis alimentarias diluidas.

### F) Estabilidad

- Estable; volátil (se pierde por calentamiento abierto).
- Compatible con procesos en frío y pasteurización suave.

### G) Aplicaciones en lácteos

- *Queso fresco tipo paneer/ricotta ácida:* coagulación directa (vinagre/ácido acético) a ~85 °C.
- *Salmueras y conservación:* control de mohos superficiales.
- *Quesos procesados/análogos:* ajuste de sabor.

---

## 3.4 ÁCIDO FOSFÓRICO (E338)

### A) Estructura molecular

Ácido ortofosfórico. Triprótico inorgánico.

**[FIG-31-004] Ácido fosfórico:**

```
          O
          ‖
   HO — P — OH
          |
          OH
```

- **Fórmula molecular:** H₃PO₄
- **Peso molecular exacto:** 97,994 g/mol
- **Número CAS:** 7664-38-2
- **Número E / SIN:** E338 / INS 338

### B) Propiedades fisicoquímicas

- **Estado físico/apariencia:** sólido cristalino o líquido viscoso (sol. 75–85 %); incoloro.
- **Punto de fusión:** 42,4 °C (anhidro).
- **Punto de ebullición:** ~158 °C (pierde agua → ácido pirofosfórico).
- **Solubilidad:** muy soluble en agua y etanol; insoluble en grasas.
- **pKa:** pKa₁ = 2,15; pKa₂ = 7,20; pKa₃ = 12,38.
- **Densidad:** 1,685 g/cm³ (sol. 85 %).
- **Índice de refracción:** ~1,43 (sol. 85 %).

### C) Mecanismo de acción

- **Bioquímica:** ácido fuerte (pKa₁ bajo) → acidificación rápida y económica. **Blanco:** descenso directo de pH; aporta fosfato al sistema mineral.
- **Cinética:** acidificación inmediata.
- **Reversibilidad:** reversible por neutralización.
- **Efectos colaterales:** el exceso de fosfato altera el equilibrio Ca/P y puede afectar la mineralización ósea (relación dietética Ca:P).

### D) Interacciones moleculares

- **Con proteínas:** acidifica y aporta iones fosfato que interactúan con el calcio coloidal.
- **Con otros aditivos:** base de las sales fundentes (sus sales sódicas).
- **Con iones metálicos:** forma fosfatos (algunos insolubles, p. ej. fosfato cálcico).
- **Con componentes:** ajusta pH en bebidas lácteas saborizadas tipo cola/ácidas.

### E) Metabolismo y toxicología

- **Metabolismo:** el fosfato se incorpora al pool fisiológico de fosfatos.
- **IDA:** IDA grupal para fosfatos (EFSA 2019) = **40 mg P/kg pc/día** (expresada como fósforo, conjunta para todos los aditivos fosfatados).
- **DL₅₀ (oral, rata):** 1.530 mg/kg.
- **Efectos adversos:** alta ingesta de fosfatos asociada a desequilibrio Ca:P, relevante en poblaciones con alta exposición.

### F) Estabilidad

- Muy estable; resiste tratamientos térmicos.
- Compatible con todo proceso lácteo.

### G) Aplicaciones en lácteos

- *Bebidas lácteas ácidas / saborizadas:* acidulante de bajo costo.
- *Ajuste de pH industrial:* corrección rápida.
- *Base de sales fundentes:* materia prima de E339/E340/E341.

---

## 3.5 GLUCONO-DELTA-LACTONA — GDL (E575)

### A) Estructura molecular

δ-lactona del ácido glucónico (éster cíclico intramolecular de 6 miembros).

**[FIG-31-005] Glucono-δ-lactona:**

```
        O
        ‖
        C
       / \
   HO–CH   O
      |     \
   H–C–OH    CH–CH₂OH
      |     /
   HO–CH–CH
      |
      OH   (anillo δ-lactona de 6 miembros)
```

- **Fórmula molecular:** C₆H₁₀O₆
- **Peso molecular exacto:** 178,140 g/mol
- **Número CAS:** 90-80-2
- **Número E / SIN:** E575 / INS 575

### B) Propiedades fisicoquímicas

- **Estado físico/apariencia:** polvo cristalino blanco, inodoro, sabor dulce que vira a ácido al hidratarse.
- **Punto de fusión:** 150–152 °C (con descomposición).
- **Punto de ebullición:** se descompone.
- **Solubilidad:** muy soluble en agua (~60 g/100 mL); poco soluble en etanol; insoluble en grasas.
- **pKa:** la GDL como tal no tiene pKa; al hidrolizarse libera ácido glucónico (pKa = 3,86).
- **Densidad:** ~1,61 g/cm³.
- **Índice de refracción:** n.a. (sólido).

### C) Mecanismo de acción

- **Bioquímica:** **acidulante de liberación lenta**: en agua se hidroliza progresivamente a ácido glucónico, bajando el pH de forma gradual y controlada. **Blanco:** acidificación lenta hacia el pI de la caseína → gelificación homogénea sin sinéresis brusca.
- **Cinética:** la velocidad de hidrólisis depende de temperatura y concentración (mayor T → más rápida); permite "programar" la coagulación.
- **Reversibilidad:** la hidrólisis es prácticamente irreversible.
- **Efectos colaterales:** sabor inicial dulce.

### D) Interacciones moleculares

- **Con proteínas:** gelificación ácida fina y uniforme (base del tofu y de quesos frescos de acidificación directa, mozzarella de acidificación directa, paneer).
- **Con otros aditivos:** compatible con sales de calcio (sinergia en geles).
- **Con iones metálicos:** el gluconato quela débilmente Ca/Fe.
- **Con componentes:** controla la textura de geles lácteos.

### E) Metabolismo y toxicología

- **Metabolismo:** el ácido glucónico se metaboliza vía pentosas-fosfato; oxidación a CO₂.
- **IDA:** "no limitada".
- **DL₅₀ (oral, rata):** ~7.000 mg/kg (muy baja toxicidad).
- **Efectos adversos:** laxante en dosis muy altas.

### F) Estabilidad

- Estable en sólido seco; se hidroliza en disolución.
- Sensible a la temperatura (acelera hidrólisis); útil para control de proceso.

### G) Aplicaciones en lácteos

- *Queso fresco de acidificación directa:* 0,5–2 % para coagulación uniforme sin cultivo.
- *Mozzarella/paneer de acidificación directa:* control de pH a 5,2–5,6.
- *Postres lácteos gelificados:* textura controlada.

---

## 3.6 ÁCIDO MÁLICO (E296)

### A) Estructura molecular

Ácido hidroxibutanodioico (diácido). Quiral (L-, D-, DL-); el L- es natural.

**[FIG-31-006] Ácido málico:**

```
                 OH
                 |
   HOOC — CH₂ — CH — COOH
```

- **Fórmula molecular:** C₄H₆O₅
- **Peso molecular exacto:** 134,087 g/mol
- **Número CAS:** 6915-15-7 (DL); 97-67-6 (L)
- **Número E / SIN:** E296 / INS 296

### B) Propiedades fisicoquímicas

- **Estado físico/apariencia:** sólido cristalino blanco, sabor ácido persistente.
- **Punto de fusión:** 130 °C (DL); 100–103 °C (L).
- **Punto de ebullición:** se descompone ~150 °C (a anhídrido maleico/fumárico).
- **Solubilidad:** muy soluble en agua (~55 g/100 mL); soluble en etanol; insoluble en grasas.
- **pKa:** pKa₁ = 3,40; pKa₂ = 5,11.
- **Densidad:** 1,609 g/cm³.
- **Índice de refracción:** n.a. (sólido).

### C) Mecanismo de acción

- **Bioquímica:** diácido; intermediario del ciclo de Krebs (malato). **Blanco:** acidificación con perfil de acidez **prolongado** (la percepción de acidez decae más lentamente que con cítrico).
- **Cinética:** disociación inmediata.
- **Reversibilidad:** reversible.
- **Efectos colaterales:** acidez "redonda" y persistente; potencia sabores frutales.

### D) Interacciones moleculares

- **Con proteínas:** acidulante; coagula caseína a pI.
- **Con otros aditivos:** sinergia con cítrico para perfiles de acidez complejos.
- **Con iones metálicos:** quelante moderado (malatos de Ca/Mg).
- **Con componentes:** realza sabores en bebidas lácteas frutales.

### E) Metabolismo y toxicología

- **Metabolismo:** el L-malato entra directo en Krebs; el D- más lento.
- **IDA:** "no limitada" (con reserva sobre DL en lactantes).
- **DL₅₀ (oral, rata):** 1.600–3.500 mg/kg.
- **Efectos adversos:** nulos a dosis alimentarias.

### F) Estabilidad

- Estable; resiste procesos térmicos.

### G) Aplicaciones en lácteos

- *Bebidas lácteas frutales / sueros saborizados:* 0,05–0,2 % para acidez persistente.
- *Postres lácteos ácidos:* perfil sensorial.
- *Combinado con cítrico:* en mezclas acidulantes de frescura.

---

## 3.7 CITRATO DE SODIO (E331)

> El citrato de sodio es a la vez **acidulante/regulador de pH**, **secuestrante** y **sal fundente**; aquí se desarrolla su rol como regulador, y se amplía como sal fundente en la Categoría 5 (§7.1).

### A) Estructura molecular

Sal sódica del ácido cítrico. Las formas son: monosódico (E331i), disódico (E331ii) y **trisódico (E331iii)**, el más usado.

**[FIG-31-007] Citrato trisódico:**

```
            COO⁻ Na⁺
             |
 Na⁺ ⁻OOC — CH₂ — C — CH₂ — COO⁻ Na⁺
             |
             OH
```

- **Fórmula molecular:** C₆H₅Na₃O₇ (anhidro); C₆H₅Na₃O₇·2H₂O (dihidrato, comercial)
- **Peso molecular exacto:** 258,069 g/mol (anhidro); 294,10 g/mol (dihidrato)
- **Número CAS:** 68-04-2 (trisódico anhidro); 6132-04-3 (dihidrato)
- **Número E / SIN:** E331(iii) / INS 331(iii)

### B) Propiedades fisicoquímicas

- **Estado físico/apariencia:** cristales blancos o polvo granular, sabor salino-ácido suave.
- **Punto de fusión:** ~300 °C (descompone); el dihidrato pierde agua a ~150 °C.
- **Solubilidad:** muy soluble en agua (~42 g/100 mL); insoluble en etanol.
- **pKa:** tampona en zona 5–7 (par citrato/H-citrato).
- **Densidad:** 1,7 g/cm³ (dihidrato).
- **Índice de refracción:** n.a.

### C) Mecanismo de acción

- **Bioquímica:** tampón y secuestrante de Ca²⁺. **Blanco:** equilibrio del calcio coloidal de la caseína.
- **Cinética:** intercambio iónico rápido.
- **Reversibilidad:** reversible (dependiente de pH).
- **Efectos colaterales:** en exceso, desestabiliza micelas.

### D) Interacciones moleculares

- **Con proteínas:** solubiliza caseína (Ca-caseinato → Na-caseinato); estabiliza al calor (UHT, evaporada, queso fundido).
- **Con otros aditivos:** sinergia con fosfatos en mezclas de sales fundentes.
- **Con iones metálicos:** secuestrante eficaz de Ca²⁺/metales pro-oxidantes.
- **Con componentes:** clave en la estabilidad térmica de leches concentradas.

### E) Metabolismo y toxicología

- Metabolismo del citrato (Krebs) + sodio fisiológico.
- **IDA:** "no limitada" (citrato); considerar aporte de sodio.
- **DL₅₀ (oral, rata):** ~5.000–6.700 mg/kg.
- **Efectos adversos:** carga de sodio (relevante en dietas hiposódicas).

### F) Estabilidad

- Muy estable; resiste UHT y fundido.

### G) Aplicaciones en lácteos

- *Leche evaporada/UHT:* estabilizante del balance salino (0,5–2 g/L).
- *Queso fundido:* sal fundente (ver §7.1), 1,5–3 %.
- *Bebidas lácteas:* regulador de pH/secuestrante.

---

## 3.8 FOSFATO DE SODIO (E339)

> Análogamente, el fosfato de sodio es regulador de pH **y** sal fundente; se detallan sus subtipos (mono/di/tri) en la Categoría 5 (§7.4–7.6). Aquí, su función reguladora general.

### A) Estructura molecular

Sales sódicas del ácido ortofosfórico: monosódico NaH₂PO₄ (E339i), disódico Na₂HPO₄ (E339ii), trisódico Na₃PO₄ (E339iii).

**[FIG-31-008] Fosfatos de sodio (serie):**

```
   NaH₂PO₄        Na₂HPO₄        Na₃PO₄
  (monosódico)   (disódico)    (trisódico)
   pH ácido       pH neutro     pH alcalino
```

- **Fórmula molecular:** NaH₂PO₄ / Na₂HPO₄ / Na₃PO₄
- **Peso molecular exacto:** 119,976 / 141,958 / 163,94 g/mol (anhidros)
- **Número CAS:** 7558-80-7 (mono); 7558-79-4 (di); 7601-54-9 (tri)
- **Número E / SIN:** E339(i/ii/iii) / INS 339

### B) Propiedades fisicoquímicas

- **Estado físico/apariencia:** polvos/cristales blancos.
- **Punto de fusión:** varía por subtipo (mono ~ 60 °C pierde agua; di descompone > 240 °C; tri ~ 1.583 °C anhidro).
- **Solubilidad:** muy solubles en agua; insolubles en etanol.
- **pKa:** sistema tampón fosfato (pKa₂ = 7,20 dominante en alimentos).
- **Densidad:** 1,7–2,5 g/cm³ según subtipo/hidratación.

### C) Mecanismo de acción

- **Bioquímica:** par tampón H₂PO₄⁻/HPO₄²⁻; aporta fosfato que interacciona con calcio coloidal. **Blanco:** pH y equilibrio mineral.
- **Cinética:** tamponamiento inmediato.
- **Reversibilidad:** reversible.
- **Efectos colaterales:** carga de sodio y fosfato.

### D) Interacciones moleculares

- **Con proteínas:** intercambio Ca²⁺↔Na⁺; hidratación de caseína (fundido).
- **Con otros aditivos:** combinable con citratos y polifosfatos.
- **Con iones metálicos:** secuestra Ca²⁺; los polifosfatos quelan más.
- **Con componentes:** estabiliza emulsiones de queso fundido.

### E) Metabolismo y toxicología

- Fosfato fisiológico + sodio.
- **IDA:** grupal fosfatos = 40 mg P/kg pc/día (EFSA 2019).
- **DL₅₀ (oral, rata):** ~7.000–8.000 mg/kg (di).
- **Efectos adversos:** desequilibrio Ca:P en alta exposición.

### F) Estabilidad

- Muy estable; resiste fundido y UHT.

### G) Aplicaciones en lácteos

- *Queso fundido:* sales de fundido (mono/di/tri y polifosfatos), 1–3 %.
- *Leches concentradas/evaporadas:* estabilizante térmico.
- *Ajuste de pH:* tampón en bebidas lácteas.

**[TAB-31-002] Comparativa funcional de acidulantes (perfil sensorial y técnico)**

| Aditivo | Fuerza ácida (pKa₁) | Perfil de acidez | Velocidad de acidificación | Capacidad quelante | Aporte calórico |
|---|---|---|---|---|---|
| Cítrico (E330) | 3,13 | Brillante, frutal | Inmediata | Alta | 2,5 kcal/g |
| Láctico (E270) | 3,86 | Suave, lácteo | Inmediata o gradual (ferment.) | Baja | 3,6 kcal/g |
| Acético (E260) | 4,76 | Pungente, avinagrado | Inmediata | Muy baja | ~3,5 kcal/g |
| Fosfórico (E338) | 2,15 | Plano, seco | Inmediata (fuerte) | Media (fosfato) | 0 |
| GDL (E575) | (vía glucónico 3,86) | Dulce→ácido suave | **Lenta/programable** | Baja | ~2 kcal/g |
| Málico (E296) | 3,40 | Persistente, redondo | Inmediata | Media | ~2,4 kcal/g |
| Citrato Na (E331) | tampón 5–7 | Salino-ácido | Tampón | Alta | mínimo |
| Fosfato Na (E339) | tampón ~7 | Salino | Tampón | Media | 0 |

**[TAB-31-003] Especies iónicas predominantes de acidulantes según pH lácteo**

| Aditivo | pH 4,6 (queso fresco) | pH 5,6 (fundido) | pH 6,7 (leche) |
|---|---|---|---|
| Cítrico | H₂Cit⁻ / HCit²⁻ | HCit²⁻ / Cit³⁻ | Cit³⁻ |
| Láctico | HLac / Lac⁻ (~85% Lac⁻) | Lac⁻ | Lac⁻ |
| Acético | HAc / Ac⁻ (~40% Ac⁻) | Ac⁻ (~87%) | Ac⁻ |
| Fosfórico | H₂PO₄⁻ | H₂PO₄⁻ / HPO₄²⁻ | H₂PO₄⁻ / HPO₄²⁻ |
| Málico | HMal⁻ / Mal²⁻ | Mal²⁻ | Mal²⁻ |

---

# 4. CATEGORÍA 2 — ANTIOXIDANTES

Los antioxidantes (antioxidants) protegen la grasa láctea (especialmente la fracción insaturada y la mantequilla/grasa butírica anhidra), las vitaminas liposolubles (A, D, E) y los pigmentos frente a la **rancidez oxidativa**. Se clasifican en: **primarios** (rompedores de cadena radicalaria, fenólicos: tocoferoles, BHA, BHT, galatos, TBHQ) y **secundarios/sinergistas** (donadores de H/regeneradores y secuestrantes: ácido ascórbico, ascorbatos, palmitato de ascorbilo, ácido cítrico).

**[TAB-31-004] Panorámica comparativa de antioxidantes**

| Aditivo | E/SIN | CAS | Fórmula | PM (g/mol) | Tipo | IDA (mg/kg pc) |
|---|---|---|---|---|---|---|
| Ácido ascórbico | E300 | 50-81-7 | C₆H₈O₆ | 176,12 | Secundario/sinergista | No limitada |
| Ascorbato de sodio | E301 | 134-03-2 | C₆H₇NaO₆ | 198,11 | Secundario | No limitada |
| Palmitato de ascorbilo | E304 | 137-66-6 | C₂₂H₃₈O₇ | 414,54 | Primario liposoluble | 0–1,25 (grupo) |
| Tocoferoles | E306–E309 | 59-02-9 (α) | C₂₉H₅₀O₂ (α) | 430,71 (α) | Primario (natural) | 0,15 (α-toco) |
| BHA | E320 | 25013-16-5 | C₁₁H₁₆O₂ | 180,24 | Primario sintético | 1,0 (EFSA) |
| BHT | E321 | 128-37-0 | C₁₅H₂₄O | 220,35 | Primario sintético | 0,25 (EFSA) |
| Galato de propilo | E310 | 121-79-9 | C₁₀H₁₂O₅ | 212,20 | Primario sintético | 0,5 (EFSA) |
| TBHQ | E319 | 1948-33-0 | C₁₀H₁₄O₂ | 166,22 | Primario sintético | 0,7 (EFSA/JECFA) |

---

## 4.1 ÁCIDO ASCÓRBICO (E300)

### A) Estructura molecular

Vitamina C; γ-lactona de un ácido azúcar (L-ascórbico). El enediol entre C2–C3 es el centro redox.

**[FIG-31-009] Ácido L-ascórbico:**

```
        O=C
         |
    HO–C       O
         ‖     |
    HO–C       (anillo lactona 5 miembros)
         |
       H–C
         |
     HO–C–H
         |
       CH₂OH
```

- **Fórmula molecular:** C₆H₈O₆
- **Peso molecular exacto:** 176,124 g/mol
- **Número CAS:** 50-81-7
- **Número E / SIN:** E300 / INS 300

### B) Propiedades fisicoquímicas

- **Estado físico/apariencia:** sólido cristalino blanco a amarillo pálido, sabor ácido.
- **Punto de fusión:** 190–192 °C (descompone).
- **Solubilidad:** muy soluble en agua (33 g/100 mL); poco soluble en etanol; insoluble en grasas.
- **pKa:** pKa₁ = 4,17 (enol C3); pKa₂ = 11,57 (C2).
- **Densidad:** 1,65 g/cm³.
- **Índice de refracción:** n.a.

### C) Mecanismo de acción

- **Bioquímica:** **antioxidante hidrosoluble**; dona dos electrones/H secuencialmente → radical ascorbilo → dehidroascórbico. **Blanco:** captura de oxígeno disuelto (scavenger de O₂), regeneración de tocoferol oxidado (sinergia), reducción de metales.
- **Cinética:** reacción rápida con O₂ y radicales; consumo de oxígeno cabeza-espacio.
- **Reversibilidad:** el par ascórbico/dehidroascórbico es reversible (regenerable por glutatión in vivo).
- **Efectos colaterales:** **paradoja pro-oxidante** en presencia de Fe/Cu libres (reduce Fe³⁺→Fe²⁺, que cataliza Fenton). Por ello suele asociarse a secuestrantes.

### D) Interacciones moleculares

- **Con proteínas:** protege grupos tiol; puede participar en reacciones de pardeamiento con aminoácidos.
- **Con otros aditivos:** **sinergia clásica con tocoferoles** (regenera vitamina E) y con ácido cítrico (secuestrante).
- **Con iones metálicos:** reduce Fe³⁺/Cu²⁺ (cuidado pro-oxidante sin quelante).
- **Con componentes:** protege vitamina A y carotenoides; estabiliza color.

### E) Metabolismo y toxicología

- **Absorción/metabolismo:** absorción intestinal saturable; cofactor enzimático (hidroxilaciones); excreción urinaria del exceso.
- **IDA:** "no limitada".
- **DL₅₀ (oral, rata):** 11.900 mg/kg (muy baja toxicidad).
- **Efectos adversos:** dosis masivas → molestias GI, oxaluria.

### F) Estabilidad

- **pH:** más estable en medio ácido; se degrada en alcalino.
- **Temperatura/luz/oxígeno:** **lábil** (se oxida con O₂, luz, calor y trazas de Cu); por eso "se sacrifica" protegiendo el alimento.
- **Compatibilidad:** añadir tarde en proceso; envasado con barrera a O₂.

### G) Aplicaciones en lácteos

- *Leche en polvo / fórmulas infantiles:* protección de grasa y vitaminas (50–100 mg/kg); fortificación.
- *Mantequilla / grasa butírica:* secuestro de O₂ (sinergia con tocoferol).
- *Leches fortificadas:* aporte vitamínico + antioxidante.

---

## 4.2 ASCORBATO DE SODIO (E301)

### A) Estructura molecular

Sal sódica del ácido ascórbico (más estable y de pH neutro).

**[FIG-31-010] Ascorbato de sodio:**

```
   (anillo ascorbato)–O⁻ Na⁺   ↔ misma estructura redox que E300
```

- **Fórmula molecular:** C₆H₇NaO₆
- **Peso molecular exacto:** 198,106 g/mol
- **Número CAS:** 134-03-2
- **Número E / SIN:** E301 / INS 301

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo cristalino blanco-amarillento.
- **Punto de fusión:** ~218 °C (descompone).
- **Solubilidad:** muy soluble en agua (62 g/100 mL); insoluble en grasas.
- **pH (sol. 10 %):** 6,5–8,0 (neutro, ventaja sobre el ácido).
- **Densidad:** 1,66 g/cm³.

### C) Mecanismo de acción

- Idéntico al ácido ascórbico (mismo sistema redox enediol), pero sin descender el pH, lo que evita coagulación indeseada de la caseína. **Blanco:** O₂ y radicales.
- Reversibilidad y cinética como E300.

### D) Interacciones moleculares

- Igual perfil que E300; preferido cuando no se desea acidificar (productos neutros, leche en polvo, cárnicos).

### E) Metabolismo y toxicología

- Metabolismo como vitamina C + sodio. **IDA:** no limitada. **DL₅₀:** ~5.000–11.000 mg/kg. Aporte de sodio a considerar.

### F) Estabilidad

- Más estable que el ácido por ser neutro; igualmente sensible a O₂/Cu.

### G) Aplicaciones en lácteos

- *Leche en polvo / fórmulas:* antioxidante/fortificante sin bajar pH.
- *Productos neutros:* preferido frente a E300.

---

## 4.3 PALMITATO DE ASCORBILO (E304)

### A) Estructura molecular

Éster del ácido ascórbico con ácido palmítico (C16) → **vitamina C liposoluble**; combina cabeza polar redox y cola lipófila.

**[FIG-31-011] Palmitato de ascorbilo:**

```
   [Anillo ascorbato redox]–O–CO–(CH₂)₁₄–CH₃
            (cabeza polar)        (cola C16 lipófila)
```

- **Fórmula molecular:** C₂₂H₃₈O₇
- **Peso molecular exacto:** 414,536 g/mol
- **Número CAS:** 137-66-6
- **Número E / SIN:** E304(i) / INS 304(i)

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo blanco-crema.
- **Punto de fusión:** 107–117 °C.
- **Solubilidad:** soluble en grasas/aceites y etanol; muy poco soluble en agua.
- **Densidad:** ~1,1 g/cm³.

### C) Mecanismo de acción

- **Bioquímica:** se ubica en la **fase lipídica** (a diferencia de E300/E301 hidrosolubles), protegiendo la grasa desde dentro. **Blanco:** radicales peroxilo en la grasa; regenera tocoferol. Sinergia primario+secundario en la interfase.
- Reversibilidad: par redox ascorbilo reversible.

### D) Interacciones moleculares

- **Con grasa láctea:** se disuelve en glóbulos/grasa anhidra.
- **Con tocoferoles:** fuerte sinergia (regeneración).
- **Con metales:** sinergia con secuestrantes.

### E) Metabolismo y toxicología

- Se hidroliza a ácido ascórbico + ácido palmítico (ambos metabolitos fisiológicos).
- **IDA:** grupal ésteres de ascorbilo (E304/E305) = **0–1,25 mg/kg pc** (JECFA).
- **DL₅₀ (oral, rata):** > 10.000 mg/kg.
- **Efectos adversos:** prácticamente nulos.

### F) Estabilidad

- Más estable en grasa que el ascórbico libre; proteger de O₂/luz.

### G) Aplicaciones en lácteos

- *Grasa butírica anhidra / butteroil:* antioxidante liposoluble (sinergia tocoferol).
- *Leche en polvo entera / fórmulas:* protección de la fracción grasa encapsulada.
- *Margarinas y untables lácteos:* protección de fase grasa.

---

## 4.4 TOCOFEROLES (E306–E309)

### A) Estructura molecular

Familia de vitámeros E: α (E307), β, γ (E308), δ (E309); E306 = extracto natural rico en tocoferoles. Núcleo cromanol + cadena fitilo.

**[FIG-31-012] α-Tocoferol:**

```
   HO                CH₃
     \               |
      [cromanol]–O–C–(CH₂)₃–CH–(CH₂)₃–CH–(CH₂)₃–CH–CH₃
     /     (núcleo)        cadena fitilo (C16) saturada
   CH₃ (–OH fenólico = centro antioxidante)
```

- **Fórmula molecular (α):** C₂₉H₅₀O₂
- **Peso molecular exacto (α):** 430,706 g/mol
- **Número CAS:** 59-02-9 (α-tocoferol, RRR); 10191-41-0 (DL-α)
- **Número E / SIN:** E306 (extracto), E307 (α), E308 (γ), E309 (δ)

### B) Propiedades fisicoquímicas

- **Estado físico:** líquido viscoso oleoso amarillo a marrón claro.
- **Punto de fusión:** 2,5–3 °C (α); prácticamente líquido a Tª ambiente.
- **Punto de ebullición:** 200–220 °C a 0,1 mmHg.
- **Solubilidad:** liposoluble; insoluble en agua; soluble en etanol/aceites.
- **Densidad:** 0,95 g/cm³.
- **Índice de refracción:** 1,503–1,507.

### C) Mecanismo de acción

- **Bioquímica:** antioxidante primario fenólico; el –OH del cromanol dona H• al radical peroxilo (LOO•) → radical tocoferoxilo, estabilizado por resonancia. **Blanco:** ruptura de la cadena radicalaria en la grasa.
- **Cinética:** muy eficaz a bajas concentraciones; **efecto pro-oxidante a sobredosis** (γ y δ más estables que α frente a la inversión).
- **Reversibilidad:** el tocoferoxilo se regenera con ascorbato/ascorbilo.
- **Eficacia relativa antioxidante in vitro:** δ > γ > β > α (inversa a la actividad vitamínica).

### D) Interacciones moleculares

- **Con grasa láctea:** se reparte en la fase lipídica (protección nativa de la leche).
- **Con ascorbato/ascorbilo:** sinergia de regeneración.
- **Con metales:** sinergia con secuestrantes (cítrico).

### E) Metabolismo y toxicología

- **Metabolismo:** absorción con grasas (micelas biliares); transporte por proteína de transferencia de α-tocoferol; almacenamiento en tejido adiposo; excreción biliar.
- **IDA:** α-tocoferol JECFA 0,15–2 mg/kg pc; tocoferoles "no limitada" como antioxidante a niveles de uso.
- **DL₅₀ (oral, rata):** > 5.000 mg/kg.
- **Efectos adversos:** muy seguro; megadosis vitamínicas → interferencia con vitamina K.

### F) Estabilidad

- Sensible a O₂, luz UV y álcali; estable al calor moderado.

### G) Aplicaciones en lácteos

- *Grasa butírica / mantequilla / butteroil:* antioxidante natural (50–500 mg/kg), "etiqueta limpia".
- *Leche en polvo entera / fórmulas:* protección de grasa y vitamina A.
- *Productos "clean label":* sustituye a BHA/BHT.

---

## 4.5 BHA — BUTILHIDROXIANISOL (E320)

### A) Estructura molecular

Mezcla de isómeros 2- y 3-*tert*-butil-4-hidroxianisol. Fenol con grupo metoxi y *tert*-butilo (impedimento estérico que estabiliza el radical).

**[FIG-31-013] BHA (isómero 3-):**

```
        OH
        |
     [anillo]–OCH₃
        |
      C(CH₃)₃   (tert-butilo)
```

- **Fórmula molecular:** C₁₁H₁₆O₂
- **Peso molecular exacto:** 180,244 g/mol
- **Número CAS:** 25013-16-5
- **Número E / SIN:** E320 / INS 320

### B) Propiedades fisicoquímicas

- **Estado físico:** cera/sólido blanco-amarillento, olor fenólico tenue.
- **Punto de fusión:** 48–63 °C (según mezcla de isómeros).
- **Punto de ebullición:** 264–270 °C.
- **Solubilidad:** liposoluble; insoluble en agua; soluble en etanol, propilenglicol, grasas.
- **Densidad:** 1,06 g/cm³.

### C) Mecanismo de acción

- **Bioquímica:** antioxidante primario fenólico; dona H• al LOO•. **Blanco:** propagación radicalaria en la grasa. Eficaz en grasas animales y en superficie.
- **Cinética:** alta termoestabilidad → protege durante el horneado/freído ("carry-through").
- **Reversibilidad:** radical fenoxilo estabilizado por resonancia.

### D) Interacciones moleculares

- **Con grasa:** se concentra en la fase lipídica.
- **Con BHT/galatos:** sinergia entre fenólicos.
- **Con cítrico:** sinergia secuestrante.

### E) Metabolismo y toxicología

- **Metabolismo:** glucuronización/sulfatación hepática; excreción urinaria.
- **IDA:** **0–1,0 mg/kg pc** (EFSA); JECFA 0–0,5 mg/kg pc.
- **DL₅₀ (oral, rata):** ~2.000 mg/kg.
- **Efectos adversos:** hiperplasia en preestómago de roedores a dosis altas (no extrapolable directamente; humanos sin preestómago); clasificado por IARC como posible carcinógeno 2B (con controversia).

### F) Estabilidad

- Muy estable térmicamente; volátil parcialmente con vapor.

### G) Aplicaciones en lácteos

- *Grasa butírica / butteroil para industria:* hasta 175–200 mg/kg (Codex, según producto).
- *Leche en polvo entera para almacenamiento prolongado.*
- Tendencia: sustitución por tocoferoles ("clean label").

---

## 4.6 BHT — BUTILHIDROXITOLUENO (E321)

### A) Estructura molecular

2,6-di-*tert*-butil-4-metilfenol. Fenol con dos *tert*-butilos (gran impedimento estérico).

**[FIG-31-014] BHT:**

```
            OH
            |
 (H₃C)₃C —[anillo]— C(CH₃)₃
            |
           CH₃
```

- **Fórmula molecular:** C₁₅H₂₄O
- **Peso molecular exacto:** 220,350 g/mol
- **Número CAS:** 128-37-0
- **Número E / SIN:** E321 / INS 321

### B) Propiedades fisicoquímicas

- **Estado físico:** sólido cristalino blanco, casi inodoro.
- **Punto de fusión:** 70 °C.
- **Punto de ebullición:** 265 °C.
- **Solubilidad:** liposoluble; insoluble en agua; soluble en etanol, grasas.
- **Densidad:** 1,048 g/cm³.

### C) Mecanismo de acción

- **Bioquímica:** primario fenólico; los dos *tert*-butilos estabilizan fuertemente el radical fenoxilo. **Blanco:** radicales peroxilo.
- **Cinética:** termoestable; sinergia con BHA (BHA capta radical, BHT regenera al BHA).
- **Reversibilidad:** radical estabilizado por resonancia/estérico.

### D) Interacciones moleculares

- **Con BHA:** sinergia clásica (mezcla más eficaz que cada uno).
- **Con grasa:** liposoluble.
- **Con metales:** sinergia con secuestrantes.

### E) Metabolismo y toxicología

- **Metabolismo:** oxidación/conjugación hepática; excreción urinaria y biliar.
- **IDA:** **0–0,25 mg/kg pc** (EFSA); JECFA 0–0,3 mg/kg pc.
- **DL₅₀ (oral, rata):** 890–1.700 mg/kg.
- **Efectos adversos:** efectos hepáticos/tiroideos a dosis altas en roedores.

### F) Estabilidad

- Muy estable; sublimable; algo volátil.

### G) Aplicaciones en lácteos

- *Butteroil / grasa butírica:* Codex hasta 75 mg/kg (milkfat); a menudo combinado con BHA.
- *Leche en polvo entera de larga conservación.*

---

## 4.7 GALATO DE PROPILO (E310)

### A) Estructura molecular

Éster n-propílico del ácido gálico (3,4,5-trihidroxibenzoico). Tres –OH fenólicos contiguos (alta capacidad antioxidante y quelante).

**[FIG-31-015] Galato de propilo:**

```
        OH
        |
   HO–[anillo]–OH
        |
      C(=O)–O–CH₂CH₂CH₃
```

- **Fórmula molecular:** C₁₀H₁₂O₅
- **Peso molecular exacto:** 212,200 g/mol
- **Número CAS:** 121-79-9
- **Número E / SIN:** E310 / INS 310

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo cristalino blanco a crema.
- **Punto de fusión:** 146–150 °C.
- **Solubilidad:** poco soluble en agua (0,35 g/100 mL); soluble en etanol y grasas.
- **Densidad:** ~1,2 g/cm³.

### C) Mecanismo de acción

- **Bioquímica:** primario fenólico polihidroxilado; dona varios H• y **quela metales** (los tres –OH adyacentes forman complejos con Fe → coloración azul-negra, defecto a vigilar). **Blanco:** radicales y metales.
- **Cinética:** muy eficaz a baja Tª; menos termoestable (se degrada al freír).
- **Reversibilidad:** radical estabilizado.

### D) Interacciones moleculares

- **Con hierro:** forma complejos coloreados (oscurecimiento) → controlar contacto con equipos de Fe.
- **Con BHA/BHT:** sinergia.
- **Con ácido cítrico:** sinergia (evita el complejo con Fe).

### E) Metabolismo y toxicología

- **Metabolismo:** hidrólisis a ácido gálico + propanol; conjugación; excreción urinaria.
- **IDA:** **0–0,5 mg/kg pc** (EFSA 2014; JECFA histórico 0–1,4).
- **DL₅₀ (oral, rata):** 2.600–3.800 mg/kg.
- **Efectos adversos:** dermatitis de contacto ocasional; metahemoglobinemia a dosis muy altas.

### F) Estabilidad

- Sensible a calor y a metales (oscurece); mejor para almacenamiento que para fritura.

### G) Aplicaciones en lácteos

- *Grasa butírica para almacenamiento:* a menudo en mezcla con BHA/BHT + cítrico.
- *Productos lácteos grasos de larga vida.*
- Uso decreciente en lácteos por el riesgo de coloración con Fe.

---

## 4.8 TBHQ (E319)

### A) Estructura molecular

*tert*-Butilhidroquinona: hidroquinona con un *tert*-butilo. Dos –OH en para.

**[FIG-31-016] TBHQ:**

```
        OH
        |
     [anillo]
        |
        OH
        |
      C(CH₃)₃   (tert-butilo en posición orto a un –OH)
```

- **Fórmula molecular:** C₁₀H₁₄O₂
- **Peso molecular exacto:** 166,217 g/mol
- **Número CAS:** 1948-33-0
- **Número E / SIN:** E319 / INS 319

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo cristalino blanco a beige claro.
- **Punto de fusión:** 127–129 °C.
- **Punto de ebullición:** 295 °C.
- **Solubilidad:** poco soluble en agua (~1 g/100 mL); soluble en etanol y grasas/aceites.
- **Densidad:** ~1,05 g/cm³.

### C) Mecanismo de acción

- **Bioquímica:** primario fenólico tipo hidroquinona; dona H• (par hidroquinona/quinona). **Blanco:** radicales peroxilo. **No forma complejos coloreados con Fe** (ventaja sobre galatos). Más eficaz que BHA/BHT/PG en muchos aceites vegetales.
- **Cinética:** alta termoestabilidad; buen "carry-through".
- **Reversibilidad:** par redox hidroquinona/quinona.

### D) Interacciones moleculares

- **Con metales:** no se colorea con Fe (ventaja).
- **Con BHA/cítrico:** sinergia.
- **Con grasa:** liposoluble.

### E) Metabolismo y toxicología

- **Metabolismo:** conjugación hepática; excreción urinaria.
- **IDA:** **0–0,7 mg/kg pc** (EFSA/JECFA).
- **DL₅₀ (oral, rata):** 700–1.000 mg/kg.
- **Efectos adversos:** a dosis altas, efectos en preestómago de roedores; no GRAS irrestricto en EE. UU. (límite 0,02 % de la grasa).

### F) Estabilidad

- Muy estable térmicamente; no decolora; sin sabor/olor a dosis de uso.

### G) Aplicaciones en lácteos

- *Grasa butírica / butteroil industrial:* antioxidante eficaz (combinado o solo, ≤ 200 mg/kg según jurisdicción).
- *Leche en polvo entera de exportación.*

**[TAB-31-005] Eficacia, termoestabilidad y "carry-through" de antioxidantes primarios**

| Antioxidante | Termoestabilidad | Carry-through (fritura/horneado) | Coloración con Fe | Origen |
|---|---|---|---|---|
| Tocoferoles | Media | Bajo-medio | No | Natural |
| BHA | Alta | Bueno | No | Sintético |
| BHT | Alta | Bueno | No | Sintético |
| Galato de propilo | Baja-media | Pobre | **Sí (azul-negro)** | Sintético |
| TBHQ | Muy alta | Muy bueno | No | Sintético |

**[TAB-31-006] IDA y límites orientativos de antioxidantes en grasa láctea (verificados)**

| Antioxidante | IDA EFSA (mg/kg pc) | IDA JECFA | Límite típico en milkfat |
|---|---|---|---|
| Ácido ascórbico (E300) | No limitada | No limitada | Quantum satis |
| Palmitato de ascorbilo (E304) | 0–1,25 (grupo) | 0–1,25 | ~ 500 mg/kg |
| Tocoferoles (E306–309) | No limitada (uso) | 0,15–2 (α) | Quantum satis |
| BHA (E320) | 1,0 | 0,5 | Codex 175–200 mg/kg* |
| BHT (E321) | 0,25 | 0,3 | Codex 75 mg/kg (milkfat) |
| Galato de propilo (E310) | 0,5 | 1,4 (histórico) | 100–200 mg/kg |
| TBHQ (E319) | 0,7 | 0,7 | ≤ 200 mg/kg |

\* Los límites por producto varían según jurisdicción y la combinación con otros antioxidantes; verificar Codex/EFSA/ARCSA vigentes.

**[EC-31-008]** Sinergia antioxidante (regeneración tocoferol–ascorbilo):
```
Toco–OH + LOO• → Toco–O• + LOOH      (tocoferol rompe la cadena)
Toco–O• + AscH₂ → Toco–OH + AscH•     (ascorbato regenera el tocoferol)
Resultado: el tocoferol se "recicla" → menor dosis necesaria, mayor vida útil
```

---

# 5. CATEGORÍA 3 — COLORANTES

Los colorantes (colorants) en lácteos compensan la pérdida de color natural, estandarizan el aspecto (queso amarillo, mantequilla, postres) y aportan identidad visual. Se dividen en **naturales** (carotenoides, betalaínas, antocianinas, clorofilas, curcumina, riboflavina, caramelo) y **sintéticos** (tartrazina). En la UE rige el etiquetado de los "colorantes de Southampton" (advertencia de posible efecto sobre atención infantil). El dióxido de titanio (E171) está **prohibido en la UE** (Reg. 2022/63) y se cita solo como referencia comparativa.

**[TAB-31-007] Panorámica comparativa de colorantes**

| Aditivo | E/SIN | CAS | Tono | Origen | Hidro/Liposoluble | IDA (mg/kg pc) |
|---|---|---|---|---|---|---|
| Annatto (norbixina/bixina) | E160b | 1393-63-1 | Amarillo-naranja | Natural (Bixa orellana) | Norbixina: hidro; bixina: lipo | 0–6 (norbixina) |
| Carotenos | E160a | 7235-40-7 (β) | Amarillo-naranja | Natural/sintético | Liposoluble | No limitada (β) |
| Curcumina | E100 | 458-37-7 | Amarillo | Natural (Curcuma longa) | Liposoluble | 0–3 |
| Rojo de remolacha (betanina) | E162 | 7659-95-2 | Rojo-magenta | Natural (Beta vulgaris) | Hidrosoluble | No limitada |
| Caramelo | E150a–d | varios | Marrón | Procesado (azúcar) | Hidrosoluble | Clase: 0–200/300 |
| Clorofilas/clorofilinas | E140/E141 | 1406-65-1 | Verde | Natural | E140 lipo / E141 hidro | No limitada / 0–15 |
| Antocianinas | E163 | 11029-12-2 | Rojo-azul-púrpura | Natural | Hidrosoluble | No especificada |
| Paprika (capsantina) | E160c | 465-42-9 | Rojo-naranja | Natural (Capsicum) | Liposoluble | No especificada |
| Riboflavina | E101 | 83-88-5 | Amarillo | Natural (vit. B2) | Poco hidrosoluble | 0–0,5 |
| Tartrazina | E102 | 1934-21-0 | Amarillo limón | Sintético (azoico) | Hidrosoluble | 0–10 (JECFA)/7,5 (EFSA) |

---

## 5.1 ANNATTO / BIXINA / NORBIXINA (E160b)

### A) Estructura molecular

Pigmentos apocarotenoides de la semilla de achiote (*Bixa orellana*). **Bixina** = monometil éster (liposoluble); **norbixina** = diácido (hidrosoluble, su sal sódica/potásica).

**[FIG-31-017] Bixina/Norbixina (cadena poliénica conjugada):**

```
   HOOC–CH=CH–(C=C)n…–COOCH₃   (bixina, éster)
   HOOC–CH=CH–(C=C)n…–COOH     (norbixina, diácido)
        cadena de dobles enlaces conjugados = cromóforo
```

- **Fórmula molecular:** C₂₅H₃₀O₄ (bixina); C₂₄H₂₈O₄ (norbixina)
- **Peso molecular:** 394,50 g/mol (bixina); 380,48 g/mol (norbixina)
- **Número CAS:** 6983-79-5 (bixina); 542-40-5 (norbixina); 1393-63-1 (extracto)
- **Número E / SIN:** E160b / INS 160b

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo/pasta rojo-anaranjado.
- **Punto de fusión:** bixina ~198 °C; norbixina ~ 300 °C (descompone).
- **Solubilidad:** bixina liposoluble; norbixina (sal) hidrosoluble; sensibles a pH.
- **λmáx:** ~456–502 nm (amarillo-naranja).

### C) Mecanismo de acción

- **Bioquímica del color:** la cadena poliénica conjugada absorbe en el visible (cromóforo carotenoide). **Blanco visual:** confiere tono amarillo-mantequilla a naranja-queso.
- **Cinética:** tinción inmediata; estabilidad dependiente de pH/luz.
- **Reversibilidad:** la degradación oxidativa/fotólisis es irreversible (pérdida de color).

### D) Interacciones moleculares

- **Con proteínas:** la norbixina se fija a la caseína (queso); la bixina se reparte en la grasa (mantequilla).
- **Con pH:** en medio ácido la norbixina puede precipitar (defecto en bebidas ácidas).
- **Con metales/luz:** se decolora por oxidación.

### E) Metabolismo y toxicología

- **Metabolismo:** escasa absorción; hidrólisis del éster.
- **IDA:** norbixina 0–6 mg/kg pc; bixina 0–12 mg/kg pc (JECFA/EFSA, reevaluaciones recientes).
- **DL₅₀ (oral, rata):** > 5.000 mg/kg.
- **Efectos adversos:** raras reacciones de hipersensibilidad.

### F) Estabilidad

- Sensible a luz, oxígeno y pH ácido; estable en grasa y a pH neutro.

### G) Aplicaciones en lácteos

- *Quesos (Cheddar, mozzarella, fundidos):* norbixina, 10–25 mg/kg, en la leche antes de cuajar.
- *Mantequilla:* bixina liposoluble, tono uniforme.
- *Ecuador:* achiote (*Bixa orellana*) es colorante autóctono ampliamente disponible.

---

## 5.2 CAROTENOS (E160a)

### A) Estructura molecular

β-caroteno (provitamina A) y mezclas de carotenos. Tetraterpeno (C40) con anillos β-ionona y cadena poliénica.

**[FIG-31-018] β-Caroteno:**

```
   [anillo β-ionona]–(CH=CH–C(CH₃)=CH)₄…–[anillo β-ionona]
            cadena conjugada simétrica C40
```

- **Fórmula molecular:** C₄₀H₅₆
- **Peso molecular:** 536,87 g/mol
- **Número CAS:** 7235-40-7 (β)
- **Número E / SIN:** E160a / INS 160a

### B) Propiedades fisicoquímicas

- **Estado físico:** cristales/polvo rojo-violáceo a naranja.
- **Punto de fusión:** 178–183 °C.
- **Solubilidad:** liposoluble; insoluble en agua; soluble en aceites.
- **λmáx:** 450–480 nm.

### C) Mecanismo de acción

- **Color:** cromóforo poliénico. **Doble función:** colorante + provitamina A + antioxidante (atrapa oxígeno singlete). **Blanco:** tono amarillo natural (idéntico al de la grasa láctea de vacas a pasto).

### D) Interacciones moleculares

- **Con grasa:** se disuelve en la fase lipídica (mantequilla, leche).
- **Con O₂/luz:** se oxida (pérdida de color y de actividad provitamínica).

### E) Metabolismo y toxicología

- **Metabolismo:** conversión a retinol en mucosa intestinal (regulada).
- **IDA:** β-caroteno "no especificada" como colorante; precaución con dosis altas en fumadores (suplementos, no aplicable a uso como colorante).
- **DL₅₀:** > 5.000 mg/kg.

### F) Estabilidad

- Muy sensible a O₂, luz y calor (encapsular).

### G) Aplicaciones en lácteos

- *Mantequilla/margarina:* tono amarillo natural.
- *Leche en polvo/bebidas:* color + fortificación con provitamina A.
- *Quesos:* alternativa "natural" al annatto.

---

## 5.3 CÚRCUMA / CURCUMINA (E100)

### A) Estructura molecular

Diferuloilmetano, polifenol de la cúrcuma (*Curcuma longa*). Existe en equilibrio ceto-enólico.

**[FIG-31-019] Curcumina (forma enol):**

```
   [anillo guayacol]–CH=CH–C(OH)=CH–CO–CH=CH–[anillo guayacol]
       (dos anillos metoxifenol unidos por cadena dicetona/enol conjugada)
```

- **Fórmula molecular:** C₂₁H₂₀O₆
- **Peso molecular:** 368,38 g/mol
- **Número CAS:** 458-37-7
- **Número E / SIN:** E100 / INS 100

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo cristalino naranja-amarillo.
- **Punto de fusión:** 183 °C.
- **Solubilidad:** liposoluble; insoluble en agua; soluble en etanol, álcali (vira a rojo).
- **λmáx:** ~420–430 nm.

### C) Mecanismo de acción

- **Color:** cromóforo polifenólico conjugado; sensible a pH (amarillo en ácido/neutro, rojo-pardo en alcalino). **Blanco:** tono amarillo intenso.
- También antioxidante.

### D) Interacciones moleculares

- **Con proteínas/grasa:** se fija a ambas; mejor dispersión en fase grasa.
- **Con pH/luz:** fotolábil; vira con álcali.

### E) Metabolismo y toxicología

- **Metabolismo:** baja biodisponibilidad; glucuronización/sulfatación.
- **IDA:** 0–3 mg/kg pc (JECFA/EFSA).
- **DL₅₀:** > 2.000 mg/kg.

### F) Estabilidad

- Muy fotolábil; sensible a álcali; estable en seco.

### G) Aplicaciones en lácteos

- *Postres lácteos, helados, quesos análogos:* tono amarillo.
- *Bebidas lácteas funcionales ("golden milk"):* color + claim.

---

## 5.4 ROJO DE REMOLACHA / BETANINA (E162)

### A) Estructura molecular

Betanina: betalaína glucosídica de la remolacha (*Beta vulgaris*); cromóforo betalámico unido a ciclo-DOPA-glucósido.

**[FIG-31-020] Betanina:**

```
   [ácido betalámico]=N⁺...–[ciclo-DOPA–O–glucosa]
        cromóforo conjugado N-heterocíclico (color magenta)
```

- **Fórmula molecular:** C₂₄H₂₆N₂O₁₃
- **Peso molecular:** 550,47 g/mol
- **Número CAS:** 7659-95-2
- **Número E / SIN:** E162 / INS 162

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo/concentrado rojo-púrpura.
- **Solubilidad:** muy hidrosoluble; insoluble en grasa.
- **λmáx:** ~535 nm (rojo-magenta).

### C) Mecanismo de acción

- **Color:** cromóforo betalámico. **Blanco:** tono rosa-rojo en productos neutros a ligeramente ácidos. Estable en pH 4–6 (ideal para lácteos fermentados/postres).

### D) Interacciones moleculares

- **Con agua/proteínas:** disuelto en fase acuosa.
- **Con calor/luz/O₂:** se degrada (pierde color, vira a pardo).

### E) Metabolismo y toxicología

- **Metabolismo:** escasa absorción; betalaínas excretadas (betaninuria).
- **IDA:** "no especificada" (no limitada).
- **DL₅₀:** > 10.000 mg/kg.

### F) Estabilidad

- **Termolábil:** sensible a calor (limita uso en UHT); mejor en frío y pH 4–6; sensible a luz/O₂.

### G) Aplicaciones en lácteos

- *Yogur/postres de fresa, helados:* tono rosa-rojo natural.
- *Bebidas lácteas frías:* color natural (evitar tratamientos térmicos intensos).

---

## 5.5 CARAMELO (E150a–d)

### A) Estructura molecular

Mezcla compleja de polímeros pardos obtenidos por calentamiento controlado de carbohidratos. Cuatro clases: E150a (simple), E150b (sulfito-cáustico), E150c (amónico), E150d (sulfito-amónico). Estructura no única (macromoléculas coloidales).

**[FIG-31-021] Caramelo (esquema de formación):**

```
   Azúcares + calor (± catalizadores) → caramelización/Maillard
        → cromóforos furánicos/melanoidinas poliméricos (pardo)
```

- **Fórmula molecular:** indefinida (polímero).
- **Número CAS:** 8028-89-5 (genérico).
- **Número E / SIN:** E150a–d / INS 150a–d.

### B) Propiedades fisicoquímicas

- **Estado físico:** líquido viscoso o polvo pardo oscuro a negro.
- **Solubilidad:** hidrosoluble.
- **Carga coloidal:** E150a/c ± según clase (importante para compatibilidad con proteínas).

### C) Mecanismo de acción

- **Color:** cromóforos poliméricos (melanoidinas/furánicos). **Blanco:** tonos pardos. La clase se elige según carga coloidal para evitar floculación con proteínas lácteas.

### D) Interacciones moleculares

- **Con proteínas:** la carga del caramelo debe ser compatible (evitar precipitación en bebidas lácteas).
- **Estable** a pH, calor y luz (ventaja).

### E) Metabolismo y toxicología

- **IDA:** por clase; E150c (4-MEI como subproducto) tiene IDA grupal; valores 0–100 a 0–300 mg/kg según clase (JECFA).
- **DL₅₀:** muy alta (> 18.000 mg/kg).
- **Efectos adversos:** 4-metilimidazol (4-MEI) en E150c/d bajo escrutinio.

### F) Estabilidad

- Muy estable (calor, luz, pH).

### G) Aplicaciones en lácteos

- *Dulce de leche/manjar, postres, leches saborizadas (café, chocolate, caramelo):* tono pardo.
- *Bebidas lácteas:* elegir clase compatible con proteínas.

---

## 5.6 CLOROFILAS Y CLOROFILINAS (E140, E141)

### A) Estructura molecular

E140 = clorofilas naturales (anillo porfirínico con Mg²⁺ central + cadena fitilo). E141 = complejos cúprico de clorofilinas (más estables; Cu²⁺ sustituye al Mg²⁺).

**[FIG-31-022] Clorofila / Clorofilina cúprica:**

```
   [anillo porfirina tetrapirrólico]
            |
           Mg²⁺ (E140) / Cu²⁺ (E141, complejo cúprico)
            |
        cadena fitilo (E140) / carboxilato (E141 hidrosoluble)
```

- **Fórmula (clorofila a):** C₅₅H₇₂MgN₄O₅; PM 893,5 g/mol.
- **Número CAS:** 1406-65-1 (clorofilas); 11006-34-1 (clorofilina cúprica).
- **Número E / SIN:** E140 (clorofilas), E141 (complejos cúpricos).

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo/pasta verde oscuro.
- **Solubilidad:** E140 liposoluble; E141 (sales) hidrosoluble.
- **λmáx:** ~405 y 650–660 nm (verde).

### C) Mecanismo de acción

- **Color:** cromóforo porfirínico. **Blanco:** tono verde. En E141 el Cu²⁺ confiere mayor estabilidad al color y al pH/calor.

### D) Interacciones moleculares

- **Con ácido:** la clorofila natural (E140) pierde Mg → feofitina parda (defecto); el complejo cúprico (E141) resiste mejor.
- **Con proteínas/grasa:** según solubilidad.

### E) Metabolismo y toxicología

- **IDA:** E140 "no limitada"; E141 (clorofilina cúprica) 0–15 mg/kg pc (control de cobre libre).
- **DL₅₀:** alta.

### F) Estabilidad

- E141 más estable que E140; ambos sensibles a luz prolongada.

### G) Aplicaciones en lácteos

- *Helados, postres y quesos análogos verdes (menta, pistacho, té matcha):* E141 preferida por estabilidad.

---

## 5.7 ANTOCIANINAS (E163)

### A) Estructura molecular

Glucósidos flavílicos (catión flavilio) de frutas/vegetales rojos-azules; el color depende del pH y de la sustitución.

**[FIG-31-023] Antocianina (catión flavilio):**

```
   [anillo A]––O⁺=[anillo C]––[anillo B(–OH/–OCH₃)]
             |
            O–glucosa     (catión flavilio, rojo en ácido)
```

- **Fórmula:** variable (p. ej. cianidina-3-glucósido C₂₁H₂₁O₁₁⁺, PM 449,4).
- **Número CAS:** 11029-12-2 (genérico).
- **Número E / SIN:** E163 / INS 163.

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo/extracto rojo-púrpura.
- **Solubilidad:** muy hidrosoluble.
- **Color dependiente de pH:** rojo (ácido) → púrpura/azul (neutro) → verde-amarillo (alcalino).
- **λmáx:** 500–540 nm (forma flavilio).

### C) Mecanismo de acción

- **Color:** equilibrio flavilio/base quinoidal según pH. **Blanco:** tonos rojo-púrpura en productos ácidos (yogur, postres de fruta).

### D) Interacciones moleculares

- **Con pH:** crítico (solo estable y rojo a pH ácido).
- **Con metales:** forma complejos coloreados (Al, Fe → virajes).
- **Con SO₂/ácido ascórbico:** decoloración.

### E) Metabolismo y toxicología

- **IDA:** "no especificada".
- **DL₅₀:** muy alta.

### F) Estabilidad

- Sensible a pH alto, calor, luz, O₂; ideal para lácteos ácidos y fríos.

### G) Aplicaciones en lácteos

- *Yogures y postres de frutos rojos:* color natural (pH ácido favorable).
- *Bebidas lácteas fermentadas.*

---

## 5.8 PAPRIKA / CAPSANTINA (E160c)

### A) Estructura molecular

Oleorresina de pimentón (*Capsicum annuum*); capsantina y capsorrubina (xantofilas, carotenoides oxigenados).

**[FIG-31-024] Capsantina:**

```
   [anillo]–(cadena poliénica C40 oxigenada)–[anillo κ con cetona]
            cromóforo carotenoide rojo-naranja
```

- **Fórmula (capsantina):** C₄₀H₅₆O₃; PM 584,85 g/mol.
- **Número CAS:** 465-42-9 (capsantina); 68917-78-2 (extracto paprika).
- **Número E / SIN:** E160c / INS 160c.

### B) Propiedades fisicoquímicas

- **Estado físico:** oleorresina roja viscosa.
- **Solubilidad:** liposoluble.
- **λmáx:** ~470–490 nm (rojo-naranja).

### C) Mecanismo de acción

- **Color:** cromóforo carotenoide. **Blanco:** tono rojo-naranja cálido.

### D) Interacciones moleculares

- **Con grasa:** se disuelve en fase lipídica (quesos, untables).
- **Con O₂/luz:** se oxida.

### E) Metabolismo y toxicología

- **IDA:** "no especificada"; reevaluación EFSA de extractos de paprika con atención a capsaicinoides residuales.
- **DL₅₀:** alta.

### F) Estabilidad

- Sensible a luz/O₂; estable en grasa.

### G) Aplicaciones en lácteos

- *Quesos tipo Mimolette/anaranjados, untables, análogos:* tono rojo-naranja en fase grasa.

---

## 5.9 RIBOFLAVINA (E101)

### A) Estructura molecular

Vitamina B₂; isoaloxazina (anillo flavina) + ribitol.

**[FIG-31-025] Riboflavina:**

```
   [anillo isoaloxazina tricíclico]
            |
          ribitol (–CH₂–(CHOH)₃–CH₂OH)
   (cromóforo flavina = amarillo fluorescente)
```

- **Fórmula molecular:** C₁₇H₂₀N₄O₆
- **Peso molecular:** 376,36 g/mol
- **Número CAS:** 83-88-5
- **Número E / SIN:** E101 / INS 101.

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo cristalino amarillo-naranja, fluorescente.
- **Punto de fusión:** ~280 °C (descompone).
- **Solubilidad:** poco soluble en agua (0,012 g/100 mL); insoluble en grasas.
- **λmáx:** ~445 nm.

### C) Mecanismo de acción

- **Color:** cromóforo flavina (amarillo). **Doble función:** colorante + vitamina B₂. **Nota:** la riboflavina es **fotosensibilizadora** (cataliza la oxidación de la leche por luz → "sabor a luz/oxidado"), por lo que su presencia natural exige envases opacos.

### D) Interacciones moleculares

- **Con luz:** genera oxígeno singlete (pro-oxidante de la grasa/vitaminas).
- **Con proteínas:** se une débilmente.

### E) Metabolismo y toxicología

- **Metabolismo:** absorción saturable; cofactor (FAD/FMN); excreción urinaria (orina amarilla).
- **IDA:** 0–0,5 mg/kg pc.
- **DL₅₀:** > 10.000 mg/kg.

### F) Estabilidad

- Estable al calor/ácido; **muy fotolábil** (protección de luz obligatoria).

### G) Aplicaciones en lácteos

- *Postres lácteos, fortificación de leches:* color amarillo + vitamina.
- *Atención:* el sabor a luz de la leche se debe a la riboflavina nativa.

---

## 5.10 TARTRAZINA (E102)

### A) Estructura molecular

Colorante azoico sintético (grupo –N=N–); pirazolona sulfonada.

**[FIG-31-026] Tartrazina:**

```
   [anillo sulfofenil]–N=N–[anillo pirazolona–COOH/SO₃Na]
            grupo azo (–N=N–) = cromóforo amarillo
```

- **Fórmula molecular:** C₁₆H₉N₄Na₃O₉S₂
- **Peso molecular:** 534,36 g/mol
- **Número CAS:** 1934-21-0
- **Número E / SIN:** E102 / INS 102.

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo amarillo-naranja.
- **Solubilidad:** muy hidrosoluble; insoluble en grasa.
- **λmáx:** ~427 nm.

### C) Mecanismo de acción

- **Color:** cromóforo azo. **Blanco:** amarillo limón brillante, muy estable.

### D) Interacciones moleculares

- **Con agua/proteínas:** soluble en fase acuosa; estable.
- **Con agentes reductores (ác. ascórbico):** puede decolorarse (ruptura del azo).

### E) Metabolismo y toxicología

- **Metabolismo:** reducción del enlace azo por microbiota intestinal → sulfanílico + aminopirazolona; excreción.
- **IDA:** 0–10 mg/kg pc (JECFA); 0–7,5 mg/kg pc (EFSA).
- **DL₅₀:** > 2.000 mg/kg.
- **Efectos adversos:** pseudoalergias en sensibles (intolerancia a azoicos), asociación con hiperactividad infantil (advertencia obligatoria UE: "puede afectar la actividad y la atención de los niños").

### F) Estabilidad

- Muy estable (luz, calor, pH); reducible por antioxidantes.

### G) Aplicaciones en lácteos

- *Postres, helados, bebidas lácteas amarillas:* color intenso y económico (donde esté permitido y etiquetado).
- *Tendencia:* sustitución por colorantes naturales (riboflavina, curcumina, β-caroteno) por presión del consumidor.

**[TAB-31-008] Estabilidad de colorantes frente a factores de proceso**

| Colorante | Calor (UHT) | Luz | pH ácido | pH neutro | Oxígeno |
|---|---|---|---|---|---|
| Annatto/norbixina (E160b) | Media | Sensible | Precipita | Estable | Sensible |
| β-Caroteno (E160a) | Media | Sensible | Estable | Estable | **Muy sensible** |
| Curcumina (E100) | Media | **Muy sensible** | Estable | Vira | Sensible |
| Betanina (E162) | **Termolábil** | Sensible | Estable (4–6) | Estable | Sensible |
| Caramelo (E150) | **Muy estable** | Estable | Estable | Estable | Estable |
| Clorofilina Cu (E141) | Buena | Sensible | Media | Estable | Media |
| Antocianinas (E163) | Media | Sensible | **Estable/rojo** | Vira azul | Sensible |
| Paprika (E160c) | Media | Sensible | Estable | Estable | Sensible |
| Riboflavina (E101) | Estable | **Muy fotolábil** | Estable | Estable | (fotosensibilizador) |
| Tartrazina (E102) | **Muy estable** | Estable | Estable | Estable | Estable |

**[TAB-31-009] Solubilidad y vehículo de aplicación de colorantes en lácteos**

| Colorante | Fase de aplicación | Producto típico | Tono final |
|---|---|---|---|
| Norbixina (E160b) | Acuosa (leche) | Queso Cheddar/fundido | Naranja |
| Bixina (E160b) | Grasa | Mantequilla | Amarillo cálido |
| β-Caroteno (E160a) | Grasa | Mantequilla/margarina | Amarillo |
| Curcumina (E100) | Grasa/etanol | Postres, helados | Amarillo |
| Betanina (E162) | Acuosa fría | Yogur de fresa | Rosa-rojo |
| Caramelo (E150) | Acuosa | Dulce de leche, leche con café | Pardo |
| Clorofilina (E141) | Acuosa | Helado de menta | Verde |
| Antocianinas (E163) | Acuosa ácida | Yogur frutos rojos | Rojo-púrpura |
| Riboflavina (E101) | Acuosa | Leche fortificada | Amarillo |
| Tartrazina (E102) | Acuosa | Postres (donde permitido) | Amarillo limón |

---

# 6. CATEGORÍA 4 — EDULCORANTES

Los edulcorantes (sweeteners) se dividen en **intensos/no calóricos** (de alta potencia: aspartamo, sucralosa, acesulfame K, sacarina, ciclamato, esteviósidos, neotamo, advantame) y **polialcoholes/polioles** (de potencia ≤ azúcar y bajo aporte calórico: sorbitol, xilitol). Permiten reducir azúcar en yogures, postres, leches saborizadas y bebidas lácteas para diabéticos/control de peso. **Nota regulatoria clave:** las IDA de EFSA y FDA difieren en varios casos (resaltado abajo) y EFSA ha revisado al alza varias en 2024–2025.

**[TAB-31-010] Panorámica comparativa de edulcorantes**

| Aditivo | E/SIN | CAS | Fórmula | PM (g/mol) | Dulzor (×sacarosa) | IDA EFSA (mg/kg pc) | IDA FDA (mg/kg pc) |
|---|---|---|---|---|---|---|---|
| Aspartamo | E951 | 22839-47-0 | C₁₄H₁₈N₂O₅ | 294,30 | 180–200 | 40 | 50 |
| Sucralosa | E955 | 56038-13-2 | C₁₂H₁₉Cl₃O₈ | 397,64 | 600 | 15 | 5 |
| Acesulfame K | E950 | 55589-62-3 | C₄H₄KNO₄S | 201,24 | 200 | **15 (subió 2025)** | 15 |
| Sacarina | E954 | 81-07-2 | C₇H₅NO₃S | 183,18 | 300–400 | subió 2024 (~9) | 15 |
| Ciclamato | E952 | 100-88-9 (ácido) | C₆H₁₃NO₃S | 179,24 | 30–50 | 7 | Prohibido (FDA) |
| Esteviósido/glucósidos de esteviol | E960 | 57817-89-7 | C₃₈H₆₀O₁₈ | 804,87 | 200–300 | 4 (esteviol-eq) | 4 (esteviol-eq) |
| Neotamo | E961 | 165450-17-9 | C₂₀H₃₀N₂O₅ | 378,46 | 7.000–13.000 | 2 (reev. 2025) | 0,3 |
| Advantame | E969 | 714229-20-6 | C₂₄H₃₀N₂O₇ | 458,50 | 20.000–37.000 | 5 | 32,8 |
| Sorbitol | E420 | 50-70-4 | C₆H₁₄O₆ | 182,17 | 0,5–0,6 | No limitada (laxante) | GRAS |
| Xilitol | E967 | 87-99-0 | C₅H₁₂O₅ | 152,15 | 1,0 | No limitada (laxante) | GRAS |

---

## 6.1 ASPARTAMO (E951)

### A) Estructura molecular

Éster metílico del dipéptido L-aspartil-L-fenilalanina.

**[FIG-31-027] Aspartamo:**

```
   HOOC–CH(NH₂)–CH₂–CO–NH–CH(CH₂C₆H₅)–COOCH₃
   (Asp)              (enlace peptídico)  (Phe-OMe, éster metílico)
```

- **Fórmula molecular:** C₁₄H₁₈N₂O₅
- **Peso molecular exacto:** 294,30 g/mol
- **Número CAS:** 22839-47-0
- **Número E / SIN:** E951 / INS 951

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo cristalino blanco, inodoro.
- **Punto de fusión:** 246–247 °C (descompone).
- **Solubilidad:** poco soluble en agua (~1 g/100 mL a 25 °C, máx ~pH 2,2); muy poco en grasa.
- **pKa:** ~3,1 (carboxilo) / ~7,9 (amino).
- **Estabilidad máxima:** pH 4,3.

### C) Mecanismo de acción

- **Bioquímica del dulzor:** se une a los receptores T1R2/T1R3 (heterodímero del sabor dulce) en la lengua. **Blanco:** receptor gustativo dulce.
- **Cinética:** dulzor de inicio limpio, sin amargor; ligero retrogusto.
- **No aporta dulzor tras hidrólisis** (pierde poder edulcorante al degradarse).

### D) Interacciones moleculares

- **Con proteínas/matriz:** estable a pH ácido de yogures; se hidroliza a pH neutro/alto y con calor (limita su uso en UHT).
- **Con acesulfame K:** **sinergia** (mezcla más dulce y de mejor perfil que cada uno).
- **Con humedad/calor:** se degrada (a dicetopiperazina y a aminoácidos + metanol).

### E) Metabolismo y toxicología

- **Metabolismo:** hidrólisis completa en el tracto GI a **ácido aspártico + fenilalanina + metanol** (metabolitos idénticos a los de alimentos comunes); **no entra como tal a la circulación**.
- **IDA:** **40 mg/kg pc (EFSA/JECFA, reafirmada 2023)**; **50 mg/kg pc (FDA)**.
- **DL₅₀ (oral, rata):** > 5.000 mg/kg.
- **Efectos adversos:** **contraindicado en fenilcetonuria (PKU)** → etiquetado obligatorio "contiene una fuente de fenilalanina"; IARC 2023 lo clasificó 2B (posible carcinógeno) sin cambiar la IDA.

### F) Estabilidad

- Óptima a pH 3–5 en frío; se degrada con calor, humedad y pH neutro/alcalino.

### G) Aplicaciones en lácteos

- *Yogures y postres ácidos "light":* edulcorante (pH favorable).
- *Bebidas lácteas frías:* a menudo con acesulfame K.
- *Limitación:* no apto para productos UHT/horneados (termolábil).

---

## 6.2 SUCRALOSA (E955)

### A) Estructura molecular

Triclorogalactosacarosa: sacarosa con 3 –OH sustituidos por –Cl (1,6-dicloro-1,6-didesoxi-fructosa + 4-cloro-galactosa).

**[FIG-31-028] Sucralosa:**

```
   [galactosa: Cl en C4]–O–[fructosa: Cl en C1' y C6']
        (sacarosa con 3 cloros que la hacen no metabolizable)
```

- **Fórmula molecular:** C₁₂H₁₉Cl₃O₈
- **Peso molecular exacto:** 397,64 g/mol
- **Número CAS:** 56038-13-2
- **Número E / SIN:** E955 / INS 955

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo cristalino blanco.
- **Punto de fusión:** ~125 °C (descompone hacia 130 °C).
- **Solubilidad:** muy soluble en agua (28 g/100 mL); soluble en etanol.
- **Estabilidad:** muy estable en amplio rango de pH y al calor moderado (mejor que aspartamo).

### C) Mecanismo de acción

- **Dulzor:** ~600× sacarosa; se une a T1R2/T1R3. **Blanco:** receptor dulce. Perfil limpio, sin retrogusto marcado.
- **No metabolizable:** la sustitución por cloro impide la hidrólisis enzimática.

### D) Interacciones moleculares

- **Con la matriz:** estable a pH ácido y neutro; resiste pasteurización y muchos procesos (más versátil que aspartamo).
- **Con acesulfame K/estevia:** sinergia.
- **Calentamiento prolongado a alta T:** EFSA (2026) señaló incertidumbre por posible formación de cloropropanoles/compuestos clorados en aplicaciones de alta temperatura prolongada.

### E) Metabolismo y toxicología

- **Metabolismo:** ~85 % no se absorbe (excreción fecal); lo absorbido se excreta sin metabolizar por orina.
- **IDA:** **15 mg/kg pc (EFSA, reafirmada feb 2026; JECFA 15)**; **5 mg/kg pc (FDA)**.
- **DL₅₀:** > 10.000 mg/kg.
- **Efectos adversos:** muy seguro a niveles de uso; debate sobre microbiota.

### F) Estabilidad

- Excelente (pH, calor moderado, almacenamiento); precaución en alta T prolongada.

### G) Aplicaciones en lácteos

- *Yogures, postres, leches saborizadas, helados "sin azúcar":* edulcorante versátil.
- *Bebidas lácteas tratadas térmicamente:* preferida sobre aspartamo por estabilidad.

---

## 6.3 ACESULFAME K (E950)

### A) Estructura molecular

Sal potásica del 6-metil-1,2,3-oxatiazin-4(3H)-ona-2,2-dióxido.

**[FIG-31-029] Acesulfame K:**

```
   [anillo oxatiazinona–SO₂]–N⁻ K⁺
        (CH₃ en el anillo; sal de potasio)
```

- **Fórmula molecular:** C₄H₄KNO₄S
- **Peso molecular exacto:** 201,24 g/mol
- **Número CAS:** 55589-62-3
- **Número E / SIN:** E950 / INS 950

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo cristalino blanco.
- **Punto de fusión:** ~225 °C (descompone).
- **Solubilidad:** muy soluble en agua (27 g/100 mL).
- **Estabilidad:** muy estable al calor y al pH (apto para UHT/horneado).

### C) Mecanismo de acción

- **Dulzor:** ~200× sacarosa; T1R2/T1R3. **Blanco:** receptor dulce. Dulzor rápido con ligero retrogusto amargo/metálico a alta dosis (se enmascara mezclando).

### D) Interacciones moleculares

- **Con aspartamo/sucralosa:** **sinergia** muy usada (mejora perfil y reduce dosis).
- **Con la matriz:** estable en todo el proceso lácteo.

### E) Metabolismo y toxicología

- **Metabolismo:** **no se metaboliza**; se excreta inalterado por orina.
- **IDA:** **15 mg/kg pc (EFSA, subida en abr 2025 desde 9; FDA 15)**.
- **DL₅₀:** > 6.000 mg/kg.
- **Efectos adversos:** sin preocupación de genotoxicidad (EFSA 2025).

### F) Estabilidad

- Excelente (calor, pH, almacenamiento).

### G) Aplicaciones en lácteos

- *Yogures, postres, bebidas y leches saborizadas:* casi siempre en mezcla con aspartamo o sucralosa.
- *Productos UHT/tratados térmicamente:* apto por termoestabilidad.

---

## 6.4 SACARINA (E954)

### A) Estructura molecular

1,2-bencisotiazol-3(2H)-ona-1,1-dióxido (y sus sales sódica/potásica/cálcica).

**[FIG-31-030] Sacarina:**

```
   [anillo bencénico fusionado a anillo isotiazol–SO₂–NH/N⁻]
        (sal sódica = sacarina soluble)
```

- **Fórmula molecular:** C₇H₅NO₃S (ácida); C₇H₄NNaO₃S (sódica, PM 205,17)
- **Peso molecular exacto:** 183,18 g/mol (ácida)
- **Número CAS:** 81-07-2 (ácida); 128-44-9 (sódica)
- **Número E / SIN:** E954 / INS 954

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo cristalino blanco.
- **Punto de fusión:** 228–229 °C.
- **Solubilidad:** la forma ácida es poco soluble; la sal sódica muy soluble (100 g/100 mL).
- **Estabilidad:** muy estable al calor y al pH.

### C) Mecanismo de acción

- **Dulzor:** ~300–400× sacarosa; T1R2/T1R3. **Blanco:** receptor dulce. **Retrogusto amargo-metálico** notable (se mezcla con ciclamato 10:1 clásico).

### D) Interacciones moleculares

- **Con ciclamato:** sinergia clásica que enmascara mutuamente sus retrogustos.
- **Con la matriz:** muy estable.

### E) Metabolismo y toxicología

- **Metabolismo:** no se metaboliza; excreción urinaria inalterada.
- **IDA:** **EFSA subió la IDA en 2024**; **FDA 15 mg/kg pc**. (La antigua alarma de cáncer de vejiga en rata se descartó: mecanismo no aplicable a humanos; IARC la retiró del grupo 2B).
- **DL₅₀:** > 5.000 mg/kg.
- **Efectos adversos:** ninguno relevante a dosis de uso.

### F) Estabilidad

- Excelente (calor, pH, larga vida).

### G) Aplicaciones en lácteos

- *Postres y bebidas lácteas "sin azúcar":* a menudo con ciclamato/acesulfame.
- *Edulcorante de mesa* asociado a lácteos para diabéticos.

---

## 6.5 CICLAMATO (E952)

### A) Estructura molecular

Ácido ciclohexilsulfámico y sus sales sódica/cálcica (ciclohexilsulfamato).

**[FIG-31-031] Ciclamato (sódico):**

```
   [ciclohexil]–NH–SO₃⁻ Na⁺
```

- **Fórmula molecular:** C₆H₁₃NO₃S (ácido); C₆H₁₂NNaO₃S (sódico, PM 201,22)
- **Peso molecular exacto:** 179,24 g/mol (ácido)
- **Número CAS:** 100-88-9 (ácido); 139-05-9 (sódico)
- **Número E / SIN:** E952 / INS 952

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo cristalino blanco.
- **Solubilidad:** muy soluble en agua.
- **Estabilidad:** muy estable al calor y al pH.

### C) Mecanismo de acción

- **Dulzor:** ~30–50× sacarosa (el menos potente de los intensos); T1R2/T1R3 + canales adicionales. **Blanco:** receptor dulce. Perfil más "azúcar-símil", enmascara el amargor de la sacarina.

### D) Interacciones moleculares

- **Con sacarina:** mezcla 10:1 (ciclamato:sacarina) clásica.
- **Con la matriz:** estable.

### E) Metabolismo y toxicología

- **Metabolismo:** parte se convierte en ciclohexilamina por microbiota (interés toxicológico).
- **IDA:** **7 mg/kg pc (EFSA/JECFA)**; **PROHIBIDO en EE. UU. (FDA, desde 1969/70)** — diferencia regulatoria mayor.
- **DL₅₀:** ~12.000 mg/kg.
- **Efectos adversos:** controversia histórica (ciclohexilamina); permitido en UE y muchos países, prohibido en EE. UU.

### F) Estabilidad

- Excelente.

### G) Aplicaciones en lácteos

- *Postres/bebidas lácteas "sin azúcar"* (en jurisdicciones que lo permiten; **no en EE. UU.**).

---

## 6.6 ESTEVIA / GLUCÓSIDOS DE ESTEVIOL (E960)

### A) Estructura molecular

Glucósidos de diterpeno (esqueleto esteviol) de *Stevia rebaudiana*: esteviósido, rebaudiósido A (Reb A), etc.

**[FIG-31-032] Esteviósido / Rebaudiósido A:**

```
   [esteviol (diterpeno ent-kaurano)]–O–(glucosas)
        esteviósido: 3 glucosas; Reb A: 4 glucosas
```

- **Fórmula molecular:** C₃₈H₆₀O₁₈ (esteviósido); C₄₄H₇₀O₂₃ (Reb A, PM 967,01)
- **Peso molecular:** 804,87 g/mol (esteviósido)
- **Número CAS:** 57817-89-7 (esteviósido); 58543-16-1 (Reb A)
- **Número E / SIN:** E960 (E960a–d según tipo) / INS 960

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo blanco.
- **Solubilidad:** soluble en agua (Reb A más que esteviósido).
- **Estabilidad:** estable al calor y al pH (apto para muchos procesos).

### C) Mecanismo de acción

- **Dulzor:** 200–300× sacarosa; T1R2/T1R3 + interacción con receptores amargos (retrogusto). **Blanco:** receptor dulce; Reb A tiene menor amargor que esteviósido.

### D) Interacciones moleculares

- **Con eritritol/otros:** mezclas para enmascarar retrogusto (regaliz/amargo).
- **Con la matriz:** estable; "etiqueta natural".

### E) Metabolismo y toxicología

- **Metabolismo:** hidrólisis por microbiota a esteviol → glucuronización hepática → excreción.
- **IDA:** **4 mg/kg pc expresada como esteviol-equivalentes (JECFA/EFSA/FDA)**. (Reb A FDA ≈ 12 mg/kg como Reb A).
- **DL₅₀:** > 8.000 mg/kg.
- **Efectos adversos:** ninguno relevante; retrogusto el principal reto sensorial.

### F) Estabilidad

- Buena (calor, pH, almacenamiento).

### G) Aplicaciones en lácteos

- *Yogures y leches "naturalmente endulzadas":* claim "stevia/natural".
- *Bebidas lácteas y postres reducidos en azúcar.*

---

## 6.7 NEOTAMO (E961)

### A) Estructura molecular

Derivado N-alquilado del aspartamo (N-[3,3-dimetilbutil]-aspartamo); el grupo neohexilo bloquea la hidrólisis del enlace peptídico → más estable y mucho más potente.

**[FIG-31-033] Neotamo:**

```
   (CH₃)₃C–CH₂–CH₂–NH–[Asp]–CO–NH–[Phe-OMe]
        (N-neohexil sobre el aspartilo del aspartamo)
```

- **Fórmula molecular:** C₂₀H₃₀N₂O₅
- **Peso molecular exacto:** 378,46 g/mol
- **Número CAS:** 165450-17-9
- **Número E / SIN:** E961 / INS 961

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo blanco.
- **Solubilidad:** moderada en agua (~1,3 g/100 mL).
- **Estabilidad:** más termoestable que el aspartamo.

### C) Mecanismo de acción

- **Dulzor:** 7.000–13.000× sacarosa; T1R2/T1R3. **Blanco:** receptor dulce. Se usa en dosis ínfimas.
- El grupo neohexilo impide la acción de peptidasas → **no libera fenilalanina relevante** (apto para PKU, a diferencia del aspartamo).

### D) Interacciones moleculares

- **Con la matriz:** más estable que aspartamo; tolera mejor calor/pH neutro.
- **Sinergia** con otros intensos.

### E) Metabolismo y toxicología

- **Metabolismo:** hidrólisis del éster metílico a de-esteril-neotamo + metanol (cantidades ínfimas).
- **IDA:** **2 mg/kg pc (EFSA, reevaluado 2025)**; **0,3 mg/kg pc (FDA)**.
- **DL₅₀:** > 5.000 mg/kg.
- **Efectos adversos:** no requiere advertencia de PKU.

### F) Estabilidad

- Buena; mejor que aspartamo.

### G) Aplicaciones en lácteos

- *Postres, yogures, bebidas:* dosis muy bajas; sin advertencia de fenilalanina.

---

## 6.8 ADVANTAME (E969)

### A) Estructura molecular

Derivado del aspartamo y vainillina (N-sustituido); el edulcorante más potente autorizado.

**[FIG-31-034] Advantame:**

```
   [3-(3-hidroxi-4-metoxifenil)propil]–NH–[Asp]–CO–NH–[Phe-OMe]
        (porción derivada de vainillina sobre el aspartilo)
```

- **Fórmula molecular:** C₂₄H₃₀N₂O₇ (anhidro)
- **Peso molecular exacto:** 458,50 g/mol
- **Número CAS:** 714229-20-6
- **Número E / SIN:** E969 / INS 969

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo blanco-amarillento.
- **Solubilidad:** poco soluble en agua.
- **Estabilidad:** estable al calor y al pH (mejor que aspartamo).

### C) Mecanismo de acción

- **Dulzor:** 20.000–37.000× sacarosa; T1R2/T1R3. **Blanco:** receptor dulce. Dosis ínfimas.

### D) Interacciones moleculares

- **Con la matriz:** muy estable; tolera procesos.
- **Sinergia** con otros edulcorantes.

### E) Metabolismo y toxicología

- **Metabolismo:** hidrólisis del éster; la fenilalanina liberada es despreciable → **apto para PKU**.
- **IDA:** **5 mg/kg pc (EFSA/JECFA)**; **32,8 mg/kg pc (FDA)**.
- **DL₅₀:** alta.

### F) Estabilidad

- Buena.

### G) Aplicaciones en lácteos

- *Productos reducidos en azúcar:* dosis ínfimas; sin advertencia PKU.

---

## 6.9 SORBITOL (E420)

### A) Estructura molecular

D-glucitol: poliol (azúcar-alcohol) hexahidroxilado, reducción del grupo carbonilo de la glucosa.

**[FIG-31-035] Sorbitol:**

```
   CH₂OH–(CHOH)₄–CH₂OH   (hexitol lineal, 6 –OH)
```

- **Fórmula molecular:** C₆H₁₄O₆
- **Peso molecular exacto:** 182,17 g/mol
- **Número CAS:** 50-70-4
- **Número E / SIN:** E420 / INS 420

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo/jarabe blanco, sabor dulce-fresco (efecto endotérmico al disolverse).
- **Punto de fusión:** 95–98 °C.
- **Solubilidad:** muy soluble en agua (235 g/100 mL); higroscópico (humectante).
- **Estabilidad:** muy estable; no participa en Maillard (no reductor).

### C) Mecanismo de acción

- **Dulzor:** 0,5–0,6× sacarosa; T1R2/T1R3 + efecto refrescante. **Blanco:** receptor dulce + humectante/crioprotector.
- **Funciones tecnológicas:** humectante, controla cristalización, baja aw, aporta cuerpo (a diferencia de los intensos).

### D) Interacciones moleculares

- **Con agua:** retiene humedad (humectante).
- **Con la matriz:** crioprotector en helados (controla cristales de hielo); estabiliza textura.
- **No reductor:** evita pardeamiento.

### E) Metabolismo y toxicología

- **Metabolismo:** absorción lenta; conversión hepática a fructosa (vía sorbitol deshidrogenasa); ~2,6 kcal/g; respuesta glucémica baja.
- **IDA:** "no especificada"; **efecto laxante** a > 20–50 g/día (etiquetado "el consumo excesivo puede tener efectos laxantes").
- **DL₅₀:** > 15.000 mg/kg.
- **Efectos adversos:** laxante/flatulencia por fermentación colónica.

### F) Estabilidad

- Excelente (calor, pH, almacenamiento).

### G) Aplicaciones en lácteos

- *Helados y postres "sin azúcar":* crioprotector, cuerpo, humectante.
- *Dulce de leche dietético:* control de cristalización + aw.

---

## 6.10 XILITOL (E967)

### A) Estructura molecular

Pentitol (azúcar-alcohol de 5 carbonos), reducción de la xilosa.

**[FIG-31-036] Xilitol:**

```
   CH₂OH–(CHOH)₃–CH₂OH   (pentitol lineal, 5 –OH)
```

- **Fórmula molecular:** C₅H₁₂O₅
- **Peso molecular exacto:** 152,15 g/mol
- **Número CAS:** 87-99-0
- **Número E / SIN:** E967 / INS 967

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo cristalino blanco; **fuerte efecto refrescante** (alto calor de disolución endotérmico).
- **Punto de fusión:** 92–96 °C.
- **Solubilidad:** muy soluble en agua (~64 g/100 mL).
- **Estabilidad:** muy estable; no reductor (no Maillard).

### C) Mecanismo de acción

- **Dulzor:** ~1,0× sacarosa (el poliol más dulce). **Blanco:** receptor dulce + efecto refrescante.
- **Funciones:** **anticariogénico** (no fermentable por *S. mutans*); bajo índice glucémico; cuerpo y humectancia.

### D) Interacciones moleculares

- **Con agua:** humectante.
- **Con la matriz:** crioprotector; controla cristalización.
- **No reductor.**

### E) Metabolismo y toxicología

- **Metabolismo:** ~2,4 kcal/g; absorción parcial independiente de insulina; vía pentosas-fosfato.
- **IDA:** "no especificada"; **laxante** a dosis altas; **tóxico para perros** (advertencia relevante en hogares).
- **DL₅₀:** > 22.000 mg/kg (humanos); ¡muy tóxico en caninos!
- **Efectos adversos:** laxante/flatulencia; precaución con mascotas.

### F) Estabilidad

- Excelente.

### G) Aplicaciones en lácteos

- *Helados, postres y yogures "sin azúcar / dental":* dulzor 1:1, frescor, anticariogénico.

**[TAB-31-011] Potencia edulcorante, estabilidad y perfil sensorial**

| Edulcorante | Dulzor (×sacarosa) | Estab. al calor (UHT) | Estab. pH ácido | Retrogusto | Apto PKU |
|---|---|---|---|---|---|
| Aspartamo (E951) | 180–200 | **Pobre** | Buena (pH 3–5) | Leve | **No** |
| Sucralosa (E955) | 600 | Buena | Excelente | Mínimo | Sí |
| Acesulfame K (E950) | 200 | Excelente | Excelente | Amargo/metálico | Sí |
| Sacarina (E954) | 300–400 | Excelente | Excelente | Amargo-metálico | Sí |
| Ciclamato (E952) | 30–50 | Excelente | Excelente | Bajo | Sí |
| Esteviósidos (E960) | 200–300 | Buena | Buena | Regaliz/amargo | Sí |
| Neotamo (E961) | 7.000–13.000 | Buena | Buena | Leve | **Sí** |
| Advantame (E969) | 20.000–37.000 | Buena | Buena | Mínimo | **Sí** |
| Sorbitol (E420) | 0,5–0,6 | Excelente | Excelente | Fresco | Sí |
| Xilitol (E967) | 1,0 | Excelente | Excelente | Fresco/menta | Sí |

**[TAB-31-012] Comparativa de IDA EFSA vs FDA (divergencias regulatorias clave)**

| Edulcorante | IDA EFSA (mg/kg pc) | IDA FDA (mg/kg pc) | Comentario |
|---|---|---|---|
| Aspartamo | 40 | 50 | EFSA más conservador |
| Sucralosa | 15 | 5 | EFSA más permisivo |
| Acesulfame K | 15 (↑2025) | 15 | Convergieron |
| Sacarina | ↑ revisada 2024 | 15 | EFSA subió IDA |
| Ciclamato | 7 | **Prohibido** | Divergencia mayor |
| Esteviol-glucósidos | 4 (esteviol-eq) | 4 (esteviol-eq) | Coinciden |
| Neotamo | 2 (↑2025) | 0,3 | EFSA más permisivo |
| Advantame | 5 | 32,8 | FDA más permisivo |

**[EC-31-009]** Ejemplo de mezcla edulcorante (sinergia y dosis):
```
Objetivo: dulzor equivalente a 100 g sacarosa/L en bebida láctea.
Mezcla aspartamo:acesulfame K = 1:1 (sinergia ~ +20-40% percibido).
Si dulzor combinado equivalente ≈ 200×, se requieren ~0,5 g/L de la mezcla
(vs 100 g/L de sacarosa) → reducción calórica ~99,5% del aporte del azúcar.
```

---

# 7. CATEGORÍA 5 — SALES FUNDENTES

Las sales fundentes (emulsifying salts / melting salts) son la clave bioquímica del **queso fundido** (processed cheese). No emulsionan directamente: **secuestran el Ca²⁺** unido a la caseína (intercambio Ca²⁺↔2Na⁺/K⁺), tamponan el pH a 5,6–6,0 y promueven la **hidratación, dispersión y peptización** de la caseína, que entonces emulsiona la grasa liberada. La elección de la sal (carácter ácido/básico, capacidad de secuestro, longitud de cadena fosfato) determina la textura final (untable vs loncheable). Recuérdese la ecuación [EC-31-006] del intercambio iónico.

**[TAB-31-013] Panorámica comparativa de sales fundentes**

| Aditivo | E/SIN | CAS | Fórmula | PM (g/mol) | pH en sol. | Capacidad secuestro Ca²⁺ |
|---|---|---|---|---|---|---|
| Citrato de sodio | E331 | 68-04-2 | C₆H₅Na₃O₇ | 258,07 | 7,5–9 | Media-alta |
| Citrato de potasio | E332 | 866-84-2 | C₆H₅K₃O₇ | 306,39 | 7,5–9 | Media-alta |
| Citrato de calcio | E333 | 813-94-5 | C₁₂H₁₀Ca₃O₁₄ | 498,43 | ~7 | Baja (aporta Ca) |
| Fosfato monosódico | E339(i) | 7558-80-7 | NaH₂PO₄ | 119,98 | 4,2–4,5 | Baja (ácido) |
| Fosfato disódico | E339(ii) | 7558-79-4 | Na₂HPO₄ | 141,96 | 8,8–9,2 | Media |
| Fosfato trisódico | E339(iii) | 7601-54-9 | Na₃PO₄ | 163,94 | 11,5–12 | Media-alta (alcalino) |
| Polifosfato de sodio | E452 | 68915-31-1 | (NaPO₃)ₙ | variable | 6,5–7,5 | **Muy alta** |
| Pirofosfato ácido de sodio | E450 | 7758-16-9 | Na₂H₂P₂O₇ | 221,94 | 4,0–4,5 | Alta |
| Fosfato de calcio | E341 | 7758-87-4 | Ca₃(PO₄)₂ | 310,17 | ~7 | Baja (aporta Ca) |

---

## 7.1 CITRATO DE SODIO (E331) — como sal fundente

(Estructura, fisicoquímica, ADME ya desarrollados en §3.7; aquí, el rol de fundido.)

- **C) Mecanismo:** secuestra Ca²⁺ formando citrato de calcio; pH alcalino moderado (7,5–9). Da quesos fundidos de textura **suave, cremosa y untable**. **Blanco:** Ca-paracaseinato.
- **D) Interacciones:** sinergia con fosfatos; el citrato no forma cadenas largas (menor secuestro que polifosfatos) → textura más blanda.
- **F) Estabilidad:** muy estable a las temperaturas de fundido (80–95 °C).
- **G) Aplicación:** quesos fundidos untables; 1,5–3 % sobre el peso del producto; adición durante el fundido.

---

## 7.2 CITRATO DE POTASIO (E332)

### A) Estructura molecular

Sal tripotásica del ácido cítrico (análogo del E331 con K⁺ en lugar de Na⁺).

**[FIG-31-037] Citrato tripotásico:**

```
            COO⁻ K⁺
             |
 K⁺ ⁻OOC — CH₂ — C — CH₂ — COO⁻ K⁺
             |
             OH
```

- **Fórmula molecular:** C₆H₅K₃O₇ (anhidro); ·H₂O (monohidrato)
- **Peso molecular exacto:** 306,39 g/mol (anhidro)
- **Número CAS:** 866-84-2 (tripotásico)
- **Número E / SIN:** E332(ii) / INS 332(ii)

### B) Propiedades fisicoquímicas

- **Estado físico:** cristales/polvo blanco, higroscópico.
- **Solubilidad:** muy soluble en agua (167 g/100 mL); insoluble en etanol.
- **pH (sol.):** 7,5–9.
- **Densidad:** ~1,98 g/cm³.

### C) Mecanismo de acción

- **Igual que el citrato sódico** (secuestro de Ca²⁺, tampón), pero **aporta potasio en vez de sodio** → opción para productos **reducidos en sodio**. **Blanco:** Ca-caseinato.

### D) Interacciones moleculares

- Sinergia con fosfatos; aporta K (relevante para etiquetado "bajo en sodio").

### E) Metabolismo y toxicología

- Citrato (Krebs) + potasio fisiológico. **IDA:** "no limitada" (citrato); vigilar carga de K en insuficiencia renal. **DL₅₀:** alta.

### F) Estabilidad

- Muy estable; higroscópico.

### G) Aplicaciones en lácteos

- *Quesos fundidos "reducidos en sodio":* sustituye parcial/total al citrato sódico.

---

## 7.3 CITRATO DE CALCIO (E333)

### A) Estructura molecular

Sal tricálcica del ácido cítrico.

**[FIG-31-038] Citrato de calcio:**

```
   Ca₃(C₆H₅O₇)₂   (dos citratos por tres calcios)
```

- **Fórmula molecular:** Ca₃(C₆H₅O₇)₂ = C₁₂H₁₀Ca₃O₁₄
- **Peso molecular exacto:** 498,43 g/mol (anhidro; tetrahidrato 570,5)
- **Número CAS:** 813-94-5
- **Número E / SIN:** E333(iii) / INS 333

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo blanco.
- **Solubilidad:** **poco soluble** en agua (0,1 g/100 mL) — a diferencia de los citratos alcalinos.
- **pH:** ~ neutro.

### C) Mecanismo de acción

- **No secuestra Ca²⁺ (lo aporta);** actúa como **regulador/estabilizante y fuente de calcio**; tampona suavemente. **Blanco:** equilibrio mineral. En fundido se usa para ajustar/no ablandar en exceso (firmeza).

### D) Interacciones moleculares

- Aporta Ca²⁺ (firmeza/fortificación); contrarresta el exceso de peptización.

### E) Metabolismo y toxicología

- Citrato + calcio fisiológicos; buena biodisponibilidad de Ca. **IDA:** "no limitada". **DL₅₀:** alta.

### F) Estabilidad

- Muy estable.

### G) Aplicaciones en lácteos

- *Fortificación con calcio* de bebidas/leches; *ajuste de textura* en fundidos; estabilizante.

---

## 7.4 FOSFATO MONOSÓDICO (E339i)

### A) Estructura molecular

Dihidrógeno fosfato de sodio (ácido).

**[FIG-31-039] Fosfato monosódico:**

```
          O
          ‖
   HO — P — OH
          |
          O⁻ Na⁺
```

- **Fórmula molecular:** NaH₂PO₄
- **Peso molecular exacto:** 119,98 g/mol (anhidro)
- **Número CAS:** 7558-80-7
- **Número E / SIN:** E339(i) / INS 339(i)

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo/cristales blancos.
- **Solubilidad:** muy soluble en agua (85 g/100 mL).
- **pH (sol.):** 4,2–4,5 (**ácido**).
- **Densidad:** 2,04 g/cm³.

### C) Mecanismo de acción

- **Tampón ácido**; **acidifica** la masa de fundido. **Blanco:** pH (corrige mezclas demasiado alcalinas) y aporta fosfato. Baja capacidad de secuestro.

### D) Interacciones moleculares

- Se combina con disódico/trisódico para ajustar el pH final a 5,6–6,0.

### E) Metabolismo y toxicología

- Fosfato + sodio. **IDA:** grupal fosfatos 40 mg P/kg pc/día (EFSA 2019). **DL₅₀:** ~8.000 mg/kg.

### F) Estabilidad

- Muy estable.

### G) Aplicaciones en lácteos

- *Ajuste de pH (acidificante) en mezclas de sales fundentes;* corrige basicidad.

---

## 7.5 FOSFATO DISÓDICO (E339ii)

### A) Estructura molecular

Hidrógeno fosfato de sodio.

**[FIG-31-040] Fosfato disódico:**

```
          O
          ‖
 Na⁺ ⁻O — P — OH
          |
          O⁻ Na⁺
```

- **Fórmula molecular:** Na₂HPO₄
- **Peso molecular exacto:** 141,96 g/mol (anhidro)
- **Número CAS:** 7558-79-4
- **Número E / SIN:** E339(ii) / INS 339(ii)

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo blanco (anhidro o hidratos).
- **Solubilidad:** muy soluble en agua (~12 g/100 mL anhidro, más los hidratos).
- **pH (sol.):** 8,8–9,2 (**ligeramente alcalino**).
- **Densidad:** 1,7 g/cm³.

### C) Mecanismo de acción

- **La sal fundente "estándar"**: buen tampón en zona útil, secuestro medio de Ca²⁺, pH adecuado. **Blanco:** Ca-caseinato + pH. Da texturas equilibradas.

### D) Interacciones moleculares

- Base de muchas formulaciones; combina con mono (acidular) y poli (secuestrar más).

### E) Metabolismo y toxicología

- Fosfato + sodio. **IDA:** grupal fosfatos 40 mg P/kg pc/día. **DL₅₀:** ~7.000 mg/kg.

### F) Estabilidad

- Muy estable.

### G) Aplicaciones en lácteos

- *Sal fundente de uso general* en quesos fundidos loncheables y untables; 1–3 %.

---

## 7.6 FOSFATO TRISÓDICO (E339iii)

### A) Estructura molecular

Fosfato de sodio (alcalino).

**[FIG-31-041] Fosfato trisódico:**

```
          O
          ‖
 Na⁺ ⁻O — P — O⁻ Na⁺
          |
          O⁻ Na⁺
```

- **Fórmula molecular:** Na₃PO₄
- **Peso molecular exacto:** 163,94 g/mol (anhidro)
- **Número CAS:** 7601-54-9
- **Número E / SIN:** E339(iii) / INS 339(iii)

### B) Propiedades fisicoquímicas

- **Estado físico:** cristales blancos.
- **Solubilidad:** muy soluble (~28 g/100 mL).
- **pH (sol.):** 11,5–12 (**fuertemente alcalino**).
- **Densidad:** 2,54 g/cm³.

### C) Mecanismo de acción

- **Alcalinizante fuerte** y buen secuestrante. **Blanco:** sube el pH del fundido (corrige masas ácidas) y peptiza caseína. Se dosifica con cuidado (exceso → sabor jabonoso/pardeamiento).

### D) Interacciones moleculares

- Combina con mono/disódico para fijar el pH final; alta peptización.

### E) Metabolismo y toxicología

- Fosfato + sodio. **IDA:** grupal fosfatos. **DL₅₀:** ~7.400 mg/kg. Irritante alcalino concentrado (manipulación).

### F) Estabilidad

- Muy estable.

### G) Aplicaciones en lácteos

- *Corrección de pH al alza* y peptización en fundidos; en mezcla, no en exceso.

---

## 7.7 POLIFOSFATO DE SODIO (E452)

### A) Estructura molecular

Polímeros lineales de fosfato (metafosfatos/polifosfatos): hexametafosfato de sodio (SHMP), tripolifosfato de sodio (STPP, Na₅P₃O₁₀), polifosfatos de cadena larga (sal de Graham).

**[FIG-31-042] Polifosfato (cadena lineal):**

```
        O      O      O
        ‖      ‖      ‖
 Na⁺O — P — O — P — O — P — O…Na⁺   (cadena (NaPO₃)ₙ)
        |      |      |
       O⁻Na⁺  O⁻Na⁺  O⁻Na⁺
```

- **Fórmula molecular:** (NaPO₃)ₙ / Na₅P₃O₁₀ (STPP, PM 367,86)
- **Número CAS:** 68915-31-1 (polifosfatos); 7758-29-4 (STPP)
- **Número E / SIN:** E452 (poli) / E451 (tri) / INS 452

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo o vidrio higroscópico blanco.
- **Solubilidad:** muy soluble en agua (forma soluciones viscosas).
- **pH (sol.):** 6,5–7,5 (según tipo).

### C) Mecanismo de acción

- **Máxima capacidad de secuestro de Ca²⁺** (las cadenas envuelven y quelan múltiples cationes). **Blanco:** Ca-caseinato. Producen quesos fundidos **firmes, loncheables, con buena emulsión y cremificación** ("creaming"). También dispersan proteína intensamente.

### D) Interacciones moleculares

- **Hidrólisis progresiva** a orto/pirofosfatos durante el fundido (control del proceso). Sinergia con disódico. Alta interacción con caseína (gel).

### E) Metabolismo y toxicología

- Hidrólisis a ortofosfato; metabolismo fosfato + sodio. **IDA:** grupal fosfatos 40 mg P/kg pc/día (EFSA 2019). **DL₅₀:** variable, ~1.000–4.000 mg/kg (STPP).

### F) Estabilidad

- Estable en seco; se hidroliza en disolución caliente (deseado en proceso).

### G) Aplicaciones en lácteos

- *Quesos fundidos loncheables/firmes:* máxima cremificación; 1–3 % (límite Codex en fundido hasta 9.000 mg/kg como P₂O₅ según producto/jurisdicción).

---

## 7.8 PIROFOSFATO ÁCIDO DE SODIO — SAPP (E450)

### A) Estructura molecular

Difosfato; el pirofosfato ácido (Na₂H₂P₂O₇) es el más usado de la familia E450.

**[FIG-31-043] Pirofosfato ácido de sodio:**

```
        O      O
        ‖      ‖
 Na⁺O — P — O — P — OH
        |      |
       OH     O⁻Na⁺      (Na₂H₂P₂O₇)
```

- **Fórmula molecular:** Na₂H₂P₂O₇
- **Peso molecular exacto:** 221,94 g/mol
- **Número CAS:** 7758-16-9
- **Número E / SIN:** E450(i) / INS 450(i)

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo blanco.
- **Solubilidad:** soluble en agua (~13 g/100 mL).
- **pH (sol.):** 4,0–4,5 (**ácido**).

### C) Mecanismo de acción

- **Secuestrante de cadena corta (difosfato)** con carácter ácido; buena quelación de Ca²⁺. **Blanco:** Ca-caseinato + pH. Aporta textura y controla la fusión.

### D) Interacciones moleculares

- Combina con disódico/polifosfatos; aporta acidez controlada; sinergia de secuestro.

### E) Metabolismo y toxicología

- Hidrólisis a ortofosfato; **IDA:** grupal fosfatos. **DL₅₀:** ~2.000–4.000 mg/kg.

### F) Estabilidad

- Estable; se hidroliza lentamente en solución.

### G) Aplicaciones en lácteos

- *Quesos fundidos:* control de pH/textura; *análogos lácteos*; en mezclas con citratos/fosfatos.

---

## 7.9 FOSFATO DE CALCIO (E341)

### A) Estructura molecular

Orto-fosfatos de calcio: monocálcico Ca(H₂PO₄)₂ (E341i), dicálcico CaHPO₄ (E341ii), tricálcico Ca₃(PO₄)₂ (E341iii).

**[FIG-31-044] Fosfato tricálcico:**

```
   Ca₃(PO₄)₂   (tres calcios por dos fosfatos; muy poco soluble)
```

- **Fórmula molecular:** Ca₃(PO₄)₂ (tricálcico)
- **Peso molecular exacto:** 310,17 g/mol
- **Número CAS:** 7758-87-4 (tricálcico)
- **Número E / SIN:** E341(iii) / INS 341(iii)

### B) Propiedades fisicoquímicas

- **Estado físico:** polvo blanco.
- **Solubilidad:** **muy poco soluble** en agua; soluble en ácidos.
- **pH:** ~ neutro a ligeramente básico.

### C) Mecanismo de acción

- **Aporta Ca²⁺ y fosfato (no secuestra);** **antiaglomerante** (anticaking) en polvos y fuente de minerales (fortificación). **Blanco:** flujo del polvo / aporte mineral.

### D) Interacciones moleculares

- En leche en polvo, recubre partículas (evita apelmazamiento); fortifica Ca/P.

### E) Metabolismo y toxicología

- Ca y fosfato fisiológicos. **IDA:** grupal fosfatos (parte fósforo). **DL₅₀:** muy alta.

### F) Estabilidad

- Muy estable.

### G) Aplicaciones en lácteos

- *Leche en polvo / fórmulas:* antiaglomerante + fortificación Ca/P.
- *Quesos análogos:* ajuste mineral/firmeza.

**[TAB-31-014] Efecto de la sal fundente sobre la textura del queso fundido**

| Sal fundente | pH que aporta | Secuestro Ca²⁺ | Textura resultante | Uso típico |
|---|---|---|---|---|
| Citrato sódico (E331) | Alcalino moderado | Medio | Suave, cremosa | Untable |
| Citrato potásico (E332) | Alcalino moderado | Medio | Suave (bajo Na) | Untable bajo sodio |
| Citrato cálcico (E333) | Neutro | Bajo (aporta Ca) | Firme | Ajuste de firmeza |
| Mono-Na fosfato (E339i) | Ácido (4,2) | Bajo | (corrige pH) | Acidulante de mezcla |
| Di-Na fosfato (E339ii) | Alcalino suave (9) | Medio | Equilibrada | Uso general |
| Tri-Na fosfato (E339iii) | Muy alcalino (12) | Medio-alto | Firme/peptizada | Corrección pH↑ |
| Polifosfato (E452) | Neutro (6,5–7,5) | **Muy alto** | **Firme, loncheable** | Loncheable/cremificación |
| Pirofosfato ácido (E450) | Ácido (4,2) | Alto | Firme, controlada | Textura/pH |
| Fosfato cálcico (E341) | Neutro | Bajo (aporta Ca) | Firme | Antiaglomerante/fortif. |

**[TAB-31-015] Capacidad secuestrante relativa de Ca²⁺ (orden creciente)**

| Sal | Capacidad relativa de secuestro de Ca²⁺ |
|---|---|
| Fosfato cálcico / citrato cálcico | Nula (aportan Ca) |
| Fosfato monosódico | Muy baja |
| Citratos alcalinos (Na/K) | Media |
| Fosfato disódico | Media |
| Fosfato trisódico | Media-alta |
| Pirofosfato ácido (difosfato) | Alta |
| Polifosfatos de cadena larga (E452) | **Muy alta** |

**[EC-31-010]** Balance de pH de una mezcla de sales fundentes (ejemplo):
```
Objetivo pH fundido = 5,8.
Mezcla: 60% disódico (pH 9) + 20% monosódico (pH 4,3) + 20% polifosfato (pH 7).
El monosódico ácido neutraliza el exceso de alcalinidad del disódico/trisódico,
fijando el pH final en la zona óptima de hidratación de la caseína (5,6–6,0).
```

---

# 8. TABLAS COMPARATIVAS INTEGRADORAS (TRANSVERSALES)

Esta sección reúne, en formato comparativo, los datos de las cinco categorías para facilitar la selección y verificación cruzada en planta y en laboratorio.

**[TAB-31-016] Resumen maestro de pesos moleculares y números identificadores (las 5 categorías)**

| Categoría | Aditivo | E | CAS | Fórmula | PM (g/mol) |
|---|---|---|---|---|---|
| Acidulante | Ácido cítrico | E330 | 77-92-9 | C₆H₈O₇ | 192,12 |
| Acidulante | Ácido láctico | E270 | 50-21-5 | C₃H₆O₃ | 90,08 |
| Acidulante | Ácido acético | E260 | 64-19-7 | C₂H₄O₂ | 60,05 |
| Acidulante | Ácido fosfórico | E338 | 7664-38-2 | H₃PO₄ | 97,99 |
| Acidulante | GDL | E575 | 90-80-2 | C₆H₁₀O₆ | 178,14 |
| Acidulante | Ácido málico | E296 | 6915-15-7 | C₄H₆O₅ | 134,09 |
| Antioxidante | Ácido ascórbico | E300 | 50-81-7 | C₆H₈O₆ | 176,12 |
| Antioxidante | Palmitato ascorbilo | E304 | 137-66-6 | C₂₂H₃₈O₇ | 414,54 |
| Antioxidante | α-Tocoferol | E307 | 59-02-9 | C₂₉H₅₀O₂ | 430,71 |
| Antioxidante | BHA | E320 | 25013-16-5 | C₁₁H₁₆O₂ | 180,24 |
| Antioxidante | BHT | E321 | 128-37-0 | C₁₅H₂₄O | 220,35 |
| Antioxidante | Galato de propilo | E310 | 121-79-9 | C₁₀H₁₂O₅ | 212,20 |
| Antioxidante | TBHQ | E319 | 1948-33-0 | C₁₀H₁₄O₂ | 166,22 |
| Colorante | β-Caroteno | E160a | 7235-40-7 | C₄₀H₅₆ | 536,87 |
| Colorante | Norbixina | E160b | 542-40-5 | C₂₄H₂₈O₄ | 380,48 |
| Colorante | Curcumina | E100 | 458-37-7 | C₂₁H₂₀O₆ | 368,38 |
| Colorante | Betanina | E162 | 7659-95-2 | C₂₄H₂₆N₂O₁₃ | 550,47 |
| Colorante | Riboflavina | E101 | 83-88-5 | C₁₇H₂₀N₄O₆ | 376,36 |
| Colorante | Tartrazina | E102 | 1934-21-0 | C₁₆H₉N₄Na₃O₉S₂ | 534,36 |
| Edulcorante | Aspartamo | E951 | 22839-47-0 | C₁₄H₁₈N₂O₅ | 294,30 |
| Edulcorante | Sucralosa | E955 | 56038-13-2 | C₁₂H₁₉Cl₃O₈ | 397,64 |
| Edulcorante | Acesulfame K | E950 | 55589-62-3 | C₄H₄KNO₄S | 201,24 |
| Edulcorante | Sacarina | E954 | 81-07-2 | C₇H₅NO₃S | 183,18 |
| Edulcorante | Esteviósido | E960 | 57817-89-7 | C₃₈H₆₀O₁₈ | 804,87 |
| Edulcorante | Sorbitol | E420 | 50-70-4 | C₆H₁₄O₆ | 182,17 |
| Edulcorante | Xilitol | E967 | 87-99-0 | C₅H₁₂O₅ | 152,15 |
| Sal fundente | Citrato sódico | E331 | 68-04-2 | C₆H₅Na₃O₇ | 258,07 |
| Sal fundente | Polifosfato sódico | E452 | 68915-31-1 | (NaPO₃)ₙ | variable |
| Sal fundente | Pirofosfato ácido Na | E450 | 7758-16-9 | Na₂H₂P₂O₇ | 221,94 |

**[TAB-31-017] Solubilidad comparada (agua / etanol / grasas) por aditivo representativo**

| Aditivo | Agua | Etanol | Grasas/aceites |
|---|---|---|---|
| Ácido cítrico (E330) | Muy alta | Alta | Muy baja |
| Ácido fosfórico (E338) | Muy alta | Alta | Insoluble |
| Ácido ascórbico (E300) | Alta | Baja | Insoluble |
| Palmitato ascorbilo (E304) | Muy baja | Media | **Alta** |
| Tocoferol (E307) | Insoluble | Media | **Alta** |
| BHA/BHT (E320/E321) | Insoluble | Alta | **Alta** |
| Norbixina (E160b) | Alta (sal) | Media | Baja |
| Bixina (E160b) | Baja | Media | **Alta** |
| β-Caroteno (E160a) | Insoluble | Baja | **Alta** |
| Curcumina (E100) | Insoluble | Alta | Alta |
| Betanina (E162) | **Alta** | Baja | Insoluble |
| Aspartamo (E951) | Baja | Baja | Muy baja |
| Sucralosa (E955) | Alta | Media | Baja |
| Sorbitol/Xilitol (E420/E967) | Muy alta | Baja | Insoluble |
| Sales fundentes (citratos/fosfatos) | Alta | Insoluble | Insoluble |

**[TAB-31-018] Constantes ácido-base (pKa) consolidadas**

| Aditivo | pKa₁ | pKa₂ | pKa₃ |
|---|---|---|---|
| Ácido cítrico (E330) | 3,13 | 4,76 | 6,40 |
| Ácido láctico (E270) | 3,86 | — | — |
| Ácido acético (E260) | 4,76 | — | — |
| Ácido fosfórico (E338) | 2,15 | 7,20 | 12,38 |
| Ácido málico (E296) | 3,40 | 5,11 | — |
| Ácido ascórbico (E300) | 4,17 | 11,57 | — |
| Ácido glucónico (de GDL E575) | 3,86 | — | — |

**[TAB-31-019] Blanco molecular y reversibilidad por categoría**

| Categoría | Blanco molecular principal | Reversibilidad |
|---|---|---|
| Acidulantes | Protón/pH; cationes (quelación) | Reversible (neutralización) |
| Antioxidantes primarios | Radical peroxilo LOO• | Radical estabilizado (parcial.) |
| Antioxidantes secundarios | O₂ disuelto / metales / regeneración | Reversible (par redox) |
| Colorantes | Cromóforo–luz visible (percepción) | Degradación irreversible |
| Edulcorantes intensos | Receptor T1R2/T1R3 | Reversible (unión no covalente) |
| Polioles | T1R2/T1R3 + humectancia/aw | Reversible |
| Sales fundentes | Ca²⁺ del Ca-caseinato | Reversible (pH/competencia) |

**[TAB-31-020] Perfil ADME resumido (absorción y destino metabólico)**

| Aditivo | Absorción | Metabolismo | Excreción |
|---|---|---|---|
| Ácido cítrico/láctico/málico/acético | Completa | Ciclo de Krebs (energía) | CO₂/orina |
| GDL | Completa | Vía pentosas (glucónico) | CO₂ |
| Ácido ascórbico | Saturable | Cofactor; redox | Orina |
| Tocoferoles | Con grasa (micelas) | Transporte/almacén adiposo | Bilis |
| BHA/BHT/galato/TBHQ | Buena | Conjugación hepática | Orina/bilis |
| Carotenos | Con grasa | Conversión a retinol | Bilis |
| Aspartamo/neotamo/advantame | Hidrólisis GI | Asp+Phe+metanol | Orina |
| Sucralosa | ~15 % | No metaboliza | Heces/orina |
| Acesulfame K/sacarina/ciclamato | Variable | No metaboliza (ciclamato→ciclohexilamina) | Orina |
| Esteviósidos | Microbiota→esteviol | Glucuronización | Heces/orina |
| Sorbitol/xilitol | Parcial | Vía hepática/pentosas | — |
| Citratos/fosfatos (sales) | Iónica | Pool fisiológico | Orina |

**[TAB-31-021] IDA consolidada (valores de referencia verificados, mg/kg pc/día)**

| Aditivo | IDA (organismo) | Notas |
|---|---|---|
| Cítrico/láctico/acético/málico/GDL | No limitada | Metabolitos fisiológicos |
| Ácido ascórbico/ascorbato | No limitada | Vitamina C |
| Palmitato ascorbilo (E304) | 0–1,25 (JECFA, grupo) | — |
| Tocoferoles | No limitada (uso) | α 0,15–2 (JECFA) |
| BHA (E320) | 1,0 (EFSA) / 0,5 (JECFA) | IARC 2B (controv.) |
| BHT (E321) | 0,25 (EFSA) / 0,3 (JECFA) | — |
| Galato de propilo (E310) | 0,5 (EFSA) / 1,4 (JECFA) | — |
| TBHQ (E319) | 0,7 (EFSA/JECFA) | — |
| Curcumina (E100) | 0–3 | — |
| Riboflavina (E101) | 0–0,5 | — |
| Tartrazina (E102) | 7,5 (EFSA) / 10 (JECFA) | Advertencia UE niños |
| Aspartamo (E951) | 40 (EFSA/JECFA) / 50 (FDA) | PKU |
| Sucralosa (E955) | 15 (EFSA/JECFA) / 5 (FDA) | — |
| Acesulfame K (E950) | 15 (EFSA 2025/FDA) | Subió 2025 |
| Sacarina (E954) | ↑2024 (EFSA) / 15 (FDA) | — |
| Ciclamato (E952) | 7 (EFSA) / prohibido (FDA) | Divergencia |
| Esteviol-glucósidos (E960) | 4 (esteviol-eq) | — |
| Neotamo (E961) | 2 (EFSA 2025) / 0,3 (FDA) | Apto PKU |
| Advantame (E969) | 5 (EFSA) / 32,8 (FDA) | Apto PKU |
| Fosfatos (E338/E339/E450/E452/E341) | 40 mg P/kg pc (EFSA 2019, grupal) | Como fósforo |

---

# 9. APLICACIÓN EN LA MATRIZ LÁCTEA ECUATORIANA (ARCSA / NTE INEN)

En Ecuador, el uso de aditivos en lácteos se rige por la lista positiva del **Codex Alimentarius** adoptada vía **NTE INEN 2074** (aditivos alimentarios permitidos), el etiquetado por **NTE INEN 1334-1/2/3** y el **semáforo nutricional** del **RTE INEN 022**; el control sanitario (registro/notificación sanitaria y BPM) corresponde a la **ARCSA**. La certificación orgánica se gestiona vía **Agrocalidad**.

**[TAB-31-022] Aplicación práctica por categoría en la industria láctea ecuatoriana**

| Categoría | Aditivo recomendado | Producto lácteo EC | Consideración local |
|---|---|---|---|
| Acidulante | Ácido cítrico/láctico | Queso fresco (Sierra), bebidas | Reto psicrótrofos en cadena de frío de altura |
| Acidulante | GDL | Queso fresco de acidificación directa | Estandariza producción artesanal |
| Antioxidante | Tocoferoles | Mantequilla, leche en polvo | "Clean label", exportación |
| Antioxidante | Ácido ascórbico | Leche en polvo/fórmulas | Sinergia + fortificación (déficit vit. en niñez) |
| Colorante | Annatto (achiote) | Quesos, mantequilla | **Bixa orellana autóctona** |
| Colorante | β-Caroteno/riboflavina | Leches fortificadas | Fortificación (anemia/vit. A) |
| Edulcorante | Sucralosa/estevia | Yogur/bebidas "light" | Estevia: claim natural valorado |
| Edulcorante | Sorbitol/xilitol | Postres dietéticos | Etiquetado laxante |
| Sal fundente | Citrato/fosfato disódico | Queso fundido nacional | Verificar límites Codex/INEN |

**[TAB-31-023] Etiquetado y advertencias obligatorias relevantes (Ecuador/UE)**

| Aditivo | Advertencia / declaración |
|---|---|
| Aspartamo (E951) | "Contiene una fuente de fenilalanina" (PKU) |
| Polioles (E420/E967) | "El consumo excesivo puede tener efectos laxantes" |
| Tartrazina (E102) y azoicos | "Puede afectar la actividad y la atención de los niños" (UE) |
| Edulcorantes en general | "Con edulcorante(s)" en denominación |
| Colorantes/aditivos | Declaración por nombre o número E/INS (NTE INEN 1334) |
| Semáforo (RTE INEN 022) | Barras de azúcar, grasa y sal (alto/medio/bajo) |

---

# 10. BIBLIOGRAFÍA

> Referencias de organismos de referencia, monografías, normas y literatura científica. Los datos regulatorios (IDA, reevaluaciones) corresponden a las versiones más recientes verificadas a junio de 2026.

1. **JECFA / FAO-OMS.** *Aspartame: hazard and risk assessment — Summary of findings.* 96.ª reunión, Ginebra, 27 jun–6 jul 2023. (IDA aspartamo reafirmada 0–40 mg/kg pc).
2. **OMS.** "Aspartame hazard and risk assessment results released." Comunicado conjunto IARC/JECFA, 14 jul 2023.
3. **EFSA FAF Panel.** *Re-evaluation of sucralose (E 955) as a food additive.* EFSA Journal, 17 feb 2026. (IDA 15 mg/kg pc reafirmada).
4. **EFSA FAF Panel.** *Re-evaluation of acesulfame K (E 950) as a food additive.* EFSA Journal, 30 abr 2025. (IDA elevada de 9 a 15 mg/kg pc).
5. **EFSA FAF Panel.** *Re-evaluation of saccharins (E 954) as food additives.* EFSA Journal, 2024. (IDA revisada al alza).
6. **EFSA FAF Panel.** *Re-evaluation of neotame (E 961) as a food additive.* EFSA Journal, 2025.
7. **EFSA ANS Panel.** *Scientific Opinion on the re-evaluation of propyl gallate (E 310) as a food additive.* EFSA Journal 2014;12(4):3642. (IDA 0,5 mg/kg pc).
8. **EFSA ANS Panel.** *Re-evaluation of butylated hydroxyanisole – BHA (E 320).* EFSA Journal 2011;9(10):2392. (IDA 1,0 mg/kg pc).
9. **EFSA ANS Panel.** *Re-evaluation of butylated hydroxytoluene – BHT (E 321).* EFSA Journal 2012;10(3):2588. (IDA 0,25 mg/kg pc).
10. **EFSA FAF Panel.** *Re-evaluation of phosphoric acid–phosphates (E 338–341, E 343, E 450–452) — Group ADI 40 mg P/kg bw/day.* EFSA Journal 2019;17(6):5674.
11. **JECFA.** *Compendium of Food Additive Specifications.* FAO JECFA Monographs (TBHQ, gallates, ascorbyl esters, tocopherols).
12. **U.S. FDA.** *Aspartame and Other Sweeteners in Food / Additional Information about High-Intensity Sweeteners.* (Tabla de IDA: aspartamo 50; sucralosa 5; ace-K 15; sacarina 15; neotamo 0,3; advantame 32,8; Reb A 12).
13. **U.S. FDA.** *Safe Levels of Sweeteners (media/168517).*
14. **Codex Alimentarius.** *General Standard for Food Additives (GSFA), CXS 192.* Lista positiva y límites por categoría de alimento.
15. **Codex Alimentarius.** *Standard for a Blend of Evaporated Skimmed Milk and Vegetable Fat / milkfat products* (límites de antioxidantes BHA/BHT en milkfat).
16. **Walstra, P.; Wouters, J.T.M.; Geurts, T.J.** *Dairy Science and Technology,* 2.ª ed., CRC Press, 2006.
17. **Fox, P.F.; McSweeney, P.L.H.; Cogan, T.M.; Guinee, T.P.** *Cheese: Chemistry, Physics and Microbiology,* 4.ª ed., Academic Press, 2017.
18. **Fox, P.F.; Uniacke-Lowe, T.; McSweeney, P.L.H.; O'Mahony, J.A.** *Dairy Chemistry and Biochemistry,* 2.ª ed., Springer, 2015.
19. **Damodaran, S.; Parkin, K.L.** *Fennema's Food Chemistry,* 5.ª ed., CRC Press, 2017. (Capítulos de aditivos, lípidos, pigmentos).
20. **Belitz, H.-D.; Grosch, W.; Schieberle, P.** *Food Chemistry,* 4.ª ed., Springer, 2009.
21. **Branen, A.L.; Davidson, P.M.; Salminen, S.; Thorngate, J.H.** *Food Additives,* 2.ª ed., Marcel Dekker, 2002.
22. **Wiley, A.S.; Nabors, L.O. (ed.).** *Alternative Sweeteners,* 4.ª ed., CRC Press, 2012.
23. **O'Brien, R.D.** *Fats and Oils: Formulating and Processing for Applications,* 3.ª ed., CRC Press, 2009. (Antioxidantes y carry-through).
24. **Shahidi, F.; Zhong, Y.** "Lipid oxidation and improving the oxidative stability." *Chem. Soc. Rev.,* 2010.
25. **Frankel, E.N.** *Lipid Oxidation,* 2.ª ed., Oily Press, 2005.
26. **Gunstone, F.D.** *The Chemistry of Oils and Fats,* Blackwell, 2004.
27. **Reische, D.W.; Lillard, D.A.; Eitenmiller, R.R.** "Antioxidants." En *Food Lipids,* CRC Press.
28. **Buttriss, J.; Saltmarsh, M. (ed.).** *Essential Guide to Food Additives,* 4.ª ed., RSC, 2013.
29. **Emerton, V.; Choi, E. (ed.).** *Essential Guide to Food Additives,* Leatherhead, 2008.
30. **IARC.** *Monographs Volume 134: Aspartame, Methyleugenol, Isoeugenol.* WHO/IARC, 2023.
31. **EFSA ANS Panel.** *Scientific Opinion on the re-evaluation of curcumin (E 100) as a food additive.* EFSA Journal 2010;8(9):1679. (IDA 0–3 mg/kg pc).
32. **EFSA ANS Panel.** *Re-evaluation of annatto extracts (E 160b) as a food additive.* EFSA Journal 2016. (Bixina/norbixina, IDAs específicas).
33. **EFSA ANS Panel.** *Re-evaluation of tartrazine (E 102).* EFSA Journal 2009;7(11):1331. (IDA 7,5 mg/kg pc; Southampton).
34. **EFSA ANS Panel.** *Re-evaluation of riboflavin (E 101).* EFSA Journal 2013.
35. **JECFA.** *Caramel colours (INS 150a–d): specifications and ADIs.* WHO Food Additives Series.
36. **EFSA.** *Re-evaluation of steviol glycosides (E 960) — group ADI 4 mg/kg bw as steviol equivalents.* y opiniones de extensión 2024.
37. **EFSA FAF Panel.** *Re-evaluation of erythritol (E 968)* (contexto polioles), EFSA Journal 2023.
38. **Roberts, A. et al.** "Toxicokinetics of steviol glycosides in rats and humans." *Food Chem. Toxicol.,* 2016.
39. **Debras, C. et al.** "Artificial sweeteners and cancer risk (NutriNet-Santé cohort)." *PLoS Medicine,* 2022; y "Aspartame and cardiovascular risk," 2023.
40. **Mortensen, A.** "Sweeteners permitted in the European Union: safety aspects." *Scand. J. Food Nutr.,* 2006.
41. **Caric, M.; Kalab, M.** "Processed cheese products." En *Cheese: Chemistry, Physics and Microbiology,* vol. 2.
42. **Guinee, T.P.; Carić, M.; Kaláb, M.** "Pasteurized processed cheese and substitute/imitation cheese products." En Fox et al. (2004).
43. **Lucey, J.A.; Johnson, M.E.; Horne, D.S.** "Invited review: Perspectives on the basis of the rheology and texture properties of cheese." *J. Dairy Sci.,* 2003.
44. **Mizuno, R.; Lucey, J.A.** "Effects of emulsifying salts on the turbidity and calcium-phosphate–protein interactions in casein micelles." *J. Dairy Sci.,* 2005.
45. **de Kort, E. et al.** "Effect of calcium chelators on physical changes in casein micelles." *Int. Dairy J.,* 2011.
46. **Holt, C.; Carver, J.A.; Ecroyd, H.; Thorn, D.C.** "Casein micelle structure, functions and interactions." *J. Dairy Sci.,* 2013.
47. **NTE INEN 2074.** *Aditivos alimentarios permitidos para consumo humano. Listas.* Servicio Ecuatoriano de Normalización (INEN).
48. **NTE INEN 1334-1/2/3.** *Rotulado de productos alimenticios para consumo humano.* INEN.
49. **RTE INEN 022.** *Rotulado de productos alimenticios procesados (semáforo nutricional).* INEN.
50. **ARCSA.** *Normativa técnica sanitaria para alimentos procesados y BPM (registro/notificación sanitaria).* Agencia Nacional de Regulación, Control y Vigilancia Sanitaria, Ecuador.
51. **Agrocalidad.** *Normativa de la producción orgánica agropecuaria en Ecuador.*
52. **IUPAC.** *Standard Atomic Weights 2021.* Commission on Isotopic Abundances and Atomic Weights.
53. **PubChem (NCBI).** Fichas de compuestos: ácido cítrico, sucralosa, BHA, BHT, TBHQ, aspartamo, acesulfame K, etc. (CAS, PM, p.f., solubilidad).
54. **Merck Index,** 15.ª ed. Royal Society of Chemistry. (Constantes fisicoquímicas: p.f., p.eb., solubilidad, densidad, índice de refracción).
55. **EFSA / Comisión Europea.** *Reglamento (UE) 2022/63* sobre la prohibición del dióxido de titanio (E 171) como aditivo alimentario.

---

# 11. APÉNDICES

## APÉNDICE A — MECANISMOS REDOX EN DETALLE: LA QUÍMICA DE LA RANCIDEZ Y SU INHIBICIÓN

La rancidez oxidativa de la grasa láctea es el principal mecanismo de deterioro de mantequilla, grasa butírica anhidra (AMF) y leche en polvo entera. Comprenderla a nivel molecular es la base para seleccionar antioxidantes y secuestrantes.

La fracción insaturada de la grasa láctea (≈ 25–30 % de los ácidos grasos, dominada por oleico C18:1 y, en menor medida, linoleico C18:2 y linolénico C18:3) posee carbonos alílicos y bis-alílicos cuya energía de disociación del enlace C–H es baja (≈ 75–88 kcal/mol). Esto los hace susceptibles a la abstracción de hidrógeno por radicales, iniciando la cadena descrita en [EC-31-003]. La velocidad de iniciación se multiplica por la luz (fotooxidación sensibilizada por riboflavina, [TAB-31-008]), el calor y, sobre todo, por trazas de metales de transición (Fe, Cu) según [EC-31-005]. Los hidroperóxidos (LOOH) son inodoros pero se descomponen en aldehídos, cetonas y ácidos de cadena corta (hexanal, heptanal, octanal, 2,4-decadienal) responsables del aroma "rancio/cartón/pintura".

La estrategia de inhibición combina tres líneas: (i) antioxidantes primarios fenólicos (tocoferol, BHA, BHT, galato, TBHQ) que interrumpen la propagación cediendo H• al LOO• ([EC-31-004]); el radical fenoxilo resultante se estabiliza por resonancia y por impedimento estérico (de ahí la eficacia de los *tert*-butilfenoles). (ii) Antioxidantes secundarios reductores (ascórbico, ascorbilo) que regeneran el primario ([EC-31-008]) y consumen el O₂ de cabeza-espacio. (iii) Secuestrantes (cítrico, citratos, fosfatos, polifosfatos) que retiran Fe/Cu del ciclo catalítico de Fenton/Haber-Weiss. La combinación tocoferol + palmitato de ascorbilo + ácido cítrico es un paradigma de sinergia tripartita aplicable a AMF de exportación.

**[TAB-31-024] Aldehídos marcadores de oxidación y su umbral sensorial aproximado**

| Compuesto | Precursor (ácido graso) | Descriptor sensorial | Umbral aprox. (ppb) |
|---|---|---|---|
| Hexanal | Linoleico (C18:2) | Verde, hierba, cartón | 4–5 |
| Heptanal | Oleico (C18:1) | Rancio, grasoso | ~3 |
| Octanal | Oleico (C18:1) | Cítrico-graso | ~0,7 |
| Nonanal | Oleico (C18:1) | Sebáceo | ~1 |
| 2,4-Decadienal | Linoleico | Frito, rancio | ~0,07 |
| 1-Octen-3-ona | Fotooxidación | Metálico/champiñón | ~0,005 |

**[TAB-31-025] Comparación cuantitativa del potencial pro-oxidante de metales en lácteos**

| Metal | Estado | Actividad pro-oxidante relativa | Fuente típica en planta |
|---|---|---|---|
| Cu²⁺/Cu⁺ | Traza | **Muy alta** (~10× Fe) | Equipos de cobre, agua |
| Fe³⁺/Fe²⁺ | Traza | Alta | Acero, agua, fortificación |
| Mn²⁺ | Traza | Media | Agua |
| Zn²⁺ | Traza | Baja | Equipos galvanizados |
| Ca²⁺/Mg²⁺ | Mayor | Despreciable (no redox) | Nativos de la leche |

## APÉNDICE B — TERMODINÁMICA ÁCIDO-BASE APLICADA: POR QUÉ LA LECHE "RESISTE" LA ACIDIFICACIÓN

La leche es un tampón notable: para descender de pH 6,7 a 4,6 (coagulación isoeléctrica) hace falta neutralizar el sistema fosfato (H₂PO₄⁻/HPO₄²⁻, pKa₂ = 7,20), el citrato, los grupos carboxilo/imidazol/amino de las proteínas y el equilibrio CO₂/HCO₃⁻. Aplicando [EC-31-002], la capacidad tampón es máxima cerca de cada pKa. Por eso, en la fabricación de queso fresco por acidificación directa con GDL, se "programa" la hidrólisis (que libera ácido glucónico de forma lenta) para que el descenso de pH sea homogéneo en toda la masa, evitando la sinéresis brusca y la textura arenosa que produciría una acidificación local rápida con un ácido fuerte. La elección entre ácido fuerte (fosfórico, pKa₁ 2,15), medio (cítrico/málico/láctico, pKa₁ 3,1–3,9) o de liberación lenta (GDL) modula tanto la cinética como el perfil sensorial.

**[TAB-31-026] Masa orientativa de acidulante para descender el pH de 100 L de leche**

| Acidulante | Δ pH objetivo | Masa orientativa* | Observación |
|---|---|---|---|
| Ácido cítrico (E330) | 6,7 → 5,8 | 80–150 g | Quelación adicional de Ca |
| Ácido láctico (E270) | 6,7 → 4,6 | 250–400 g (sol. 80%) | Perfil lácteo |
| Ácido fosfórico (E338) | 6,7 → 5,8 | 40–90 g | Fuerte, económico |
| GDL (E575) | 6,7 → 5,2 | 1,0–2,0 kg | Liberación lenta/uniforme |

\* Valores orientativos; dependen de composición, temperatura y tampón real. Verificar siempre con titulación en planta.

## APÉNDICE C — INGENIERÍA DEL COLOR: ESTABILIDAD, COPIGMENTACIÓN Y MATCHING

La selección de un colorante en lácteos no se reduce al tono: exige analizar la **fase de aplicación** (acuosa vs grasa, [TAB-31-009]), la **estabilidad** frente al proceso ([TAB-31-008]) y el **espacio CIELAB** del objetivo (L*, a*, b*). Los carotenoides (annatto, β-caroteno, paprika) tiñen la fase grasa con tonos amarillo-naranja-rojo cálidos y son sensibles a O₂/luz; las betalaínas y antocianinas tiñen la fase acuosa con rojos, pero las antocianinas dependen críticamente del pH (estables y rojas solo en medio ácido) y las betalaínas son termolábiles (limitadas a productos fríos). El caramelo y la tartrazina son los más estables. En productos con virajes indeseados (p. ej. clorofila E140 → feofitina parda en medio ácido) se prefiere la versión estabilizada (clorofilina cúprica E141). La **copigmentación** (interacción antocianina–polifenol/proteína) puede estabilizar e intensificar rojos en yogures de fruta. La riboflavina, además de colorante amarillo, es un **fotosensibilizador** que acelera la oxidación: su presencia (nativa o añadida) obliga a envases con barrera a la luz.

**[TAB-31-027] Guía rápida de selección de colorante por objetivo de tono y matriz**

| Tono objetivo | Matriz/pH | Colorante recomendado | Alternativa |
|---|---|---|---|
| Amarillo mantequilla | Grasa | β-Caroteno / bixina | Curcumina |
| Naranja queso | Acuosa (leche) | Norbixina (annatto) | Paprika |
| Amarillo brillante | Acuosa | Riboflavina | Tartrazina (donde permitido) |
| Rojo/rosa fresa | Acuosa ácida fría | Betanina / antocianinas | Carmín (no tratado aquí) |
| Verde menta | Acuosa | Clorofilina cúprica (E141) | Curcumina+clorofilina |
| Pardo caramelo | Acuosa | Caramelo (clase compatible) | — |

## APÉNDICE D — RECEPTOR DEL DULCE Y QUÍMICA ESTRUCTURA–ACTIVIDAD DE LOS EDULCORANTES

La percepción del dulce está mediada por el heterodímero de receptores acoplados a proteína G **T1R2–T1R3**, que posee múltiples sitios de unión (el "Venus flytrap" de los dominios extracelulares, el dominio rico en cisteína y el dominio transmembrana). La teoría AH–B–X de Shallenberger-Acree-Kier postula que un edulcorante requiere un donador de hidrógeno (AH), un aceptor (B) separados ~3 Å y, para alta potencia, un tercer sitio hidrofóbico (X). Esto explica la enorme potencia de neotamo y advantame (derivados del aspartamo con grupos lipófilos voluminosos que ocupan el sitio X con altísima afinidad) frente al modesto dulzor del ciclamato. Los glucósidos de esteviol y la sacarina activan además receptores del amargo (T2R), de ahí su retrogusto, que se enmascara mediante mezclas (sinergia [EC-31-009]). Los polioles (sorbitol, xilitol) son de baja potencia pero aportan masa, humectancia, control de aw y crioprotección, propiedades de las que carecen los intensos: por eso en helados y dulces "sin azúcar" se combinan polioles (cuerpo) + intensos (dulzor).

**[TAB-31-028] Relación estructura–potencia y aptitud para fenilcetonúricos (PKU)**

| Edulcorante | Base estructural | Potencia | Genera fenilalanina | Apto PKU |
|---|---|---|---|---|
| Aspartamo | Dipéptido Asp-Phe-OMe | 180–200× | **Sí (relevante)** | No |
| Neotamo | Aspartamo N-neohexil | 7.000–13.000× | Despreciable | **Sí** |
| Advantame | Aspartamo + vainillina | 20.000–37.000× | Despreciable | **Sí** |
| Sucralosa | Sacarosa triclorada | 600× | No | Sí |
| Acesulfame K | Oxatiazinona | 200× | No | Sí |
| Sacarina | Bencisotiazol | 300–400× | No | Sí |
| Esteviósidos | Glucósidos diterpénicos | 200–300× | No | Sí |

## APÉNDICE E — FISICOQUÍMICA DEL QUESO FUNDIDO: INTERCAMBIO IÓNICO, CREMIFICACIÓN Y TEXTURA

El queso fundido es un sistema donde las sales fundentes transforman el para-caseinato cálcico (insoluble, agregado) en para-caseinato sódico (soluble, dispersable y emulsionante). El proceso (§7, [EC-31-006]) implica: (1) **secuestro de Ca²⁺** por citratos/fosfatos/polifosfatos (capacidad creciente según [TAB-31-015]); (2) **ajuste de pH** a 5,6–6,0, zona de máxima hidratación e hinchamiento de la caseína ([EC-31-010]); (3) **peptización/dispersión** de la proteína, que migra a la interfase grasa-agua y la emulsiona; y (4) **cremificación ("creaming")**: durante el batido en caliente, la caseína hidratada aumenta su viscosidad y forma una red que retiene grasa y agua, definiendo la textura final. Las cadenas largas de polifosfato (E452) maximizan secuestro y cremificación → texturas firmes y loncheables; los citratos producen texturas suaves y untables. La hidrólisis progresiva de los polifosfatos a orto/pirofosfato durante el fundido es un parámetro de control de proceso (afecta a la firmeza y a la vida útil). El equilibrio entre sales aportadoras de Ca (E333, E341) y secuestrantes permite "afinar" la firmeza sin alterar el pH.

**[TAB-31-029] Defectos del queso fundido y su causa fisicoquímica**

| Defecto | Causa probable (química) | Corrección |
|---|---|---|
| Demasiado blando/pegajoso | Exceso de secuestro / pH bajo | Reducir polifosfato; subir pH (E339ii/iii) |
| Demasiado firme/quebradizo | Secuestro insuficiente / pH alto | Aumentar polifosfato; ajustar mezcla |
| Separación de grasa (aceitado) | Emulsión deficiente / sal inadecuada | Subir disódico/polifosfato; más cremificación |
| Cristales arenosos | Cristalización de fosfato/citrato/lactato | Ajustar tipo y dosis de sal; control de Ca |
| Pardeamiento (Maillard) | pH alto + calor + lactosa | Bajar pH (E339i); controlar tiempo/Tª |
| Sabor jabonoso | Exceso de fosfato trisódico (alcalino) | Reducir E339iii; equilibrar con ácido |

**[TAB-31-030] Formulación tipo de mezcla de sales fundentes según objetivo de textura**

| Objetivo | Citrato Na (E331) | Fosfato diNa (E339ii) | Polifosfato (E452) | pH objetivo |
|---|---|---|---|---|
| Untable cremoso | 60–80 % | 20–40 % | 0–10 % | 5,7–5,9 |
| Loncheable medio | 20–30 % | 40–50 % | 20–30 % | 5,6–5,8 |
| Loncheable firme | 0–10 % | 30–40 % | 50–60 % | 5,6–5,7 |

**[TAB-31-031] Síntesis de funciones múltiples (aditivos polifuncionales destacados)**

| Aditivo | Función 1 | Función 2 | Función 3 |
|---|---|---|---|
| Ácido cítrico (E330) | Acidulante | Secuestrante | Sinergista antioxidante |
| Citrato de sodio (E331) | Regulador pH | Secuestrante | Sal fundente |
| Ácido ascórbico (E300) | Antioxidante | Sinergista (regenera tocoferol) | Fortificante (vit. C) |
| β-Caroteno (E160a) | Colorante | Provitamina A | Antioxidante (¹O₂) |
| Riboflavina (E101) | Colorante | Vitamina B₂ | (Fotosensibilizador – cuidado) |
| Sorbitol/Xilitol (E420/E967) | Edulcorante | Humectante/aw | Crioprotector |
| Fosfato cálcico (E341) | Sal/regulador | Antiaglomerante | Fortificante Ca/P |

---

## NOTA FINAL DE CUMPLIMIENTO Y ALCANCE

Este capítulo desarrolla las **cinco categorías complementarias** (acidulantes, antioxidantes, colorantes, edulcorantes y sales fundentes) con sus **41 aditivos**, cada uno tratado en los siete bloques solicitados (A. estructura molecular; B. propiedades fisicoquímicas; C. mecanismo de acción; D. interacciones moleculares; E. metabolismo/toxicología; F. estabilidad; G. aplicaciones en lácteos). Complementa —sin duplicar— a los Capítulos/Prompts 1, 2 y 3 de la serie. Reitérese el **aviso técnico-legal** inicial: verifíquese siempre la normativa vigente (Codex/JECFA, EFSA, FDA, NTE INEN/ARCSA) antes de cualquier aplicación industrial.

**Fin del Capítulo 31.**

---

