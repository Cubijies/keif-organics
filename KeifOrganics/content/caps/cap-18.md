## Capítulo 18: Almacenamiento y Trazabilidad

---
title: "Sistema Integral de Almacenamiento y Trazabilidad de Aditivos – Planta Láctea"
tags:
  - inocuidad-alimentaria
  - aditivos-lacteos
  - trazabilidad
  - HACCP
  - ISO22000
  - BPM
  - almacen
  - codex-alimentarius
  - ARCSA
aliases:
  - Sistema Aditivos Lácteos
  - Almacén Aditivos
  - Trazabilidad Aditivos
date: 2024
version: "1.0"
status: vigente
normas: ["ISO 22000:2018", "HACCP", "BPM", "Codex Alimentarius", "ARCSA"]
tipo: manual-tecnico
---

> [!abstract]+ **Manual Técnico de Referencia**
> **Sistema Integral de Almacenamiento y Trazabilidad de Aditivos**
> Planta Procesadora de Productos Lácteos
>
> Conforme a: `ISO 22000:2018` | `HACCP` | `BPM` | `Codex Alimentarius` | `ARCSA`
> Versión: **1.0** · 2024

---

## 📋 Navegación Rápida

| N° | Sección | Contenido clave |
| --- | --- | --- |
| §1 | [[#1. DISEÑO DEL ALMACÉN DE ADITIVOS]] | Layout, zonas, equipamiento, incendios |
| §2 | [[#2. CONDICIONES DE ALMACENAMIENTO POR TIPO DE ADITIVO]] | T°, HR, vida útil, incompatibilidades |
| §3 | [[#3. SISTEMA DE CODIFICACIÓN Y TRAZABILIDAD]] | CAI, CLI, LOP, coordenadas WMS |
| §4 | [[#4. RECEPCIÓN Y CUARENTENA]] | Flujo, checklist, análisis QC, liberación |
| §5 | [[#5. SISTEMA DE INVENTARIOS]] | FEFO, EOQ, stock seguridad, punto reorden |
| §6 | [[#6. SISTEMA DE TRAZABILIDAD]] | Forward/backward, WMS-ERP-LIMS |
| §7 | [[#7. GESTIÓN DE NO CONFORMIDADES]] | NC, recall clases I-II-III |
| §8 | [[#8. DESPACHO A PRODUCCIÓN]] | Picking, pesaje, doble verificación |
| §9 | [[#9. MANEJO DE DESECHOS Y SEGURIDAD INDUSTRIAL]] | EPP por aditivo, emergencias, residuos |
| §10 | [[#10. SOFTWARE, TECNOLOGÍA Y AUDITORÍAS]] | WMS, RFID, IoT, plan auditorías |
| §11 | [[#11. MARCO REGULATORIO Y TABLAS DE REFERENCIA TÉCNICA]] | Codex, UE, FDA, ARCSA, IDA |
| §12 | [[#12. CÁLCULOS TÉCNICOS APLICADOS]] | Dosis, natamicina, carragenina, EOQ |
| §13 | [[#13. INDICADORES DE GESTIÓN Y TABLERO DE CONTROL]] | 12 KPIs con semáforo |
| §14 | [[#14. TABLA DE ESTABILIDAD DE ADITIVOS LÁCTEOS]] | Mecanismos de degradación |
| §15 | [[#15. TABLA DE APLICACIONES POR PRODUCTO LÁCTEO]] | Mapa aditivo x producto x dosis |
| §16 | [[#16. TABLA DE REGULADORES POR PAÍS / REGIÓN]] | 12 mercados globales comparados |
| §17 | [[#17. CLASIFICACIÓN COMPLETA DE ADITIVOS POR FUNCIÓN TECNOLÓGICA]] | 15 funciones Codex |
| §18 | [[#18. INTEGRACIÓN CON BPM, HACCP E ISO 22000]] | Análisis peligros, 5 PCCs |
| §19 | [[#19. PROCEDIMIENTOS OPERATIVOS ESTANDARIZADOS (POE)]] | Recepción, muestreo, liberación, rechazo |
| §20 | [[#20. GESTIÓN DE PROVEEDORES Y HOMOLOGACIÓN]] | Homologación, evaluación continua |
| §21 | [[#21. PLAN DE CAPACITACIÓN DEL PERSONAL DEL ALMACÉN]] | 9 módulos, evaluaciones |
| §22 | [[#22. GLOSARIO TÉCNICO]] | 23 términos ES/EN |
| §23 | [[#23. BIBLIOGRAFÍA Y REFERENCIAS NORMATIVAS]] | Normas y literatura |
| §24 | [[#24. ANEXOS]] | Formularios, matrices, checklists |

---

# 1. DISEÑO DEL ALMACÉN DE ADITIVOS

El almacén de aditivos (additive warehouse) constituye el núcleo físico del sistema de gestión de ingredientes funcionales en una planta procesadora de lácteos. Su diseño debe responder a criterios de seguridad alimentaria, eficiencia operativa, cumplimiento regulatorio y sostenibilidad. La correcta concepción arquitectónica y funcional de este espacio impacta directamente en la calidad del producto final, en la integridad de los aditivos almacenados y en la capacidad de respuesta ante eventuales no conformidades o retiros de mercado.

## 1.1 Consideraciones de Diseño

### 1.1.1 Ubicación Estratégica

La ubicación del almacén de aditivos debe obedecer a un análisis de flujo de materiales dentro de la planta. Los principios fundamentales son:
- Adyacencia al área de pesaje y dosificación, minimizando tiempos de transporte y riesgos de contaminación cruzada durante el traslado de materiales.
- Acceso controlado desde el exterior para recepciones de proveedores, con muelle de descarga separado del ingreso de materias primas cárnicas o ingredientes de alto riesgo microbiológico.
- Distancia mínima de 15 m de cualquier fuente de calor significativa (calderas, hornos, compresores), para preservar la integridad térmica de los aditivos sensibles.
- Separación física o funcional respecto al área de almacenamiento de materiales de limpieza y desinfección (CIP chemicals), evitando incompatibilidades químicas.
- Posición elevada respecto al nivel freático para prevenir filtraciones, con cota mínima de 0,50 m sobre el nivel del piso exterior en zonas con riesgo de inundación.

### 1.1.2 Condiciones Ambientales

El control ambiental es determinante para preservar la calidad de los aditivos. Las especificaciones técnicas requeridas incluyen:


> [!info]+ `TAB-001`


| Parámetro | Rango Óptimo | Límite Crítico | Frecuencia de Control | Instrumento |
| --- | --- | --- | --- | --- |
| Temperatura ambiente general | 15 – 22 °C | > 25 °C por > 2 h | Continua (IoT) | Termómetro calibrado / datalogger |
| Temperatura zona frigorífica | 2 – 8 °C | > 10 °C | Continua | Sensor Pt100 |
| Humedad relativa (HR) | 40 – 60 % | > 70 % HR | Continua | Higrómetro digital |
| Presión diferencial (interior/exterior) | +5 a +10 Pa | < 0 Pa (presión negativa) | Continua | Manómetro diferencial |
| Nivel de CO₂ | < 1.000 ppm | > 5.000 ppm | Mensual o alarma | Sensor electroquímico |
| Índice UV (ventanas) | 0 (sin exposición) | Cualquier exposición directa | Visual diaria | Medidor UV |

La temperatura debe ser monitorizada mediante sensores inalámbricos (dataloggers) distribuidos en al menos tres puntos representativos del almacén: zona central, punto más cálido (usualmente próximo a paredes externas) y punto más frío (junto a equipos de clima). Los registros deben conservarse durante al menos 5 años.

### 1.1.3 Iluminación

- Iluminación mínima general: 300 lux en pasillos de circulación; 500 lux en zonas de lectura de etiquetas y muestreo.
- Tecnología LED de bajo calor radiante (< 0,3 W/cm²), con filtro UV para proteger aditivos fotosensibles (colorantes naturales, vitaminas, ácido ascórbico).
- Sistema de iluminación de emergencia autónoma (mínimo 1 lux durante 3 horas) conforme a normativa de seguridad industrial.
- Sistemas de encendido por detección de presencia (sensores PIR) para zonas de baja circulación, reduciendo el calor acumulado y el consumo energético.

### 1.1.4 Ventilación

- Recambio de aire mínimo: 6 – 10 volúmenes/hora para condiciones ambientales normales; 15 volúmenes/hora en zona de aditivos con riesgo de polvo (estabilizantes en polvo, edulcorantes en polvo).
- Sistema HVAC con filtración HEPA (High Efficiency Particulate Air) H13 en zonas de apertura de envases.
- Extracción localizada en mesa de pesaje y zona de muestreo, con conexión a sistema de captación de polvos.
- Control de presión positiva respecto al exterior para prevenir ingreso de polvo, plagas e insectos.

### 1.1.5 Pisos, Paredes y Techos

- Pisos: Resina epoxi de alta resistencia química (≥ 3 mm de espesor), pendiente mínima 1,5 % hacia drenajes, antideslizante (coeficiente de fricción ≥ 0,4 en húmedo), resistencia a impacto de paletas ≥ 3 kN.
- Paredes: Revestimiento de PVC o pintura epóxica color blanco (reflectancia ≥ 75 %), juntas sanitarias cóncavas entre pared-piso (radio ≥ 25 mm), altura de zócalo sanitario mínimo 20 cm.
- Techos: Altura libre mínima 5 m para permitir maniobra de apiladores; material de baja absorción de humedad; sin grietas ni intersticios que faciliten anidamiento de plagas.
- Drenajes: Rejillas de acero inoxidable AISI 304, con sifón hidráulico, accesibles para limpieza; caudal de diseño ≥ 0,5 L/s·m² de área drenada.

### 1.1.6 Sistema Contra Incendios

- Detección temprana: Detectores de humo iónicos y ópticos, detectores de temperatura de acción rápida (68 °C), sistema de alarma acústica y visual.
- Extinción: Rociadores automáticos (sprinklers) tipo ESFR (Early Suppression Fast Response) para estanterías de hasta 9 m de altura. Extintores portátiles ABC de 6 kg cada 200 m² de área.
- Sistema de supresión por agentes limpios (FM-200 o Novec 1230) en zonas de equipos electrónicos (servidores WMS, equipos de calibración).
- Ruta de evacuación señalizada con piso fotoluminiscente; punto de encuentro a más de 25 m del edificio.

## 1.2 Zonificación del Almacén

La zonificación es el instrumento de planificación que asigna funciones específicas a áreas delimitadas físicamente, facilitando la trazabilidad, el control de calidad y el cumplimiento HACCP. 
> [!info]+ `FIG-001`
 Esquema de zonificación recomendado.


> [!info]+ `TAB-002`


| Zona | Código | Superficie Mín. (m²) | Función Principal | Temperatura | Acceso |
| --- | --- | --- | --- | --- | --- |
| Recepción | ZR | 20 – 30 | Recibir, verificar documentos, inspección organoléptica inicial | Ambiente | Controlado – proveedor + calidad |
| Cuarentena | ZQ | 15 – 25 | Retener lotes hasta liberación por QC | Ambiente / refrigerado | Solo QC |
| Aprobados Temperatura Ambiente | ZA-TA | 60 – 120 | Almacenamiento de aditivos liberados estables a T° ambiente | 15 – 22 °C | Almacén + producción |
| Aprobados Refrigerados | ZA-R | 15 – 30 | Aditivos que requieren cadena de frío (natamicina, nisina, colorantes naturales) | 2 – 8 °C | Almacén + producción |
| Rechazados / Devoluciones | ZRJ | 10 – 15 | Aditivos no conformes, pendientes de disposición | Según aditivo | Solo QC + logística |
| Despachos | ZD | 15 – 20 | Preparación de pedidos a producción (picking) | Ambiente | Almacén |
| Muestreo | ZM | 8 – 12 | Extracción de muestras bajo condiciones controladas (flujo laminar) | Ambiente controlado | Solo QC |
| Materiales Peligrosos | ZMP | 10 – 15 | Aditivos con clasificación de riesgo químico especial (BHA/BHT, nitratos) | Según ficha SDS | Solo personal autorizado con EPP |
| Oficina Administrativa | ZO | 10 – 15 | Gestión documental, sistema WMS, archivo | Confort 20-24 °C | Administrativo |

### 1.2.1 Zona de Recepción (ZR)

Es el primer punto de contacto entre el material entrante y el sistema de control interno. Debe contar con:
- Balanza de piso certificada (capacidad 2.000 kg, resolución 0,5 kg), calibrada semestralmente por organismo acreditado.
- Termómetro infrarrojo para verificación rápida de temperatura superficial de envases refrigerados.
- Mesa de inspección de acero inoxidable AISI 304 con iluminación mínima 800 lux.
- Impresora de etiquetas de cuarentena y lector de código de barras.
- Acceso al sistema WMS para registro en tiempo real.

### 1.2.2 Zona de Cuarentena (ZQ)

Todo aditivo ingresado permanece en ZQ hasta que el departamento de Calidad emita la liberación formal. El área debe estar:
- Delimitada físicamente (tabique o barrera) y señalizada con rótulos rojos: 'CUARENTENA – PROHIBIDO DESPACHAR'.
- Con sistema de bloqueo físico o electrónico (candado o estado 'bloqueado' en WMS) que impida el retiro sin autorización.
- Diferenciada por temperatura si el lote es refrigerado vs. ambiente.
- Capacidad mínima equivalente a 3 días de recepción promedio.

## 1.3 Layout del Almacén

El plano en planta del almacén 
> [!info]+ `FIG-002`
 debe diseñarse siguiendo principios de ergonomía, eficiencia de flujos y seguridad. Las directrices de diseño son:

### 1.3.1 Principios de Distribución

- Flujo unidireccional: El material ingresa por un extremo (ZR), avanza por ZQ, luego ZA, y sale por ZD hacia producción. No se cruzan flujos de material aprobado con material en cuarentena o rechazado.
- Zonas de incompatibilidades: Los colorantes no deben almacenarse adyacentes a oxidantes ni a aditivos con pigmentos blancos (dióxido de titanio) que puedan contaminar por polvo.
- Ancho mínimo de pasillos: Pasillo principal 3,0 m (maniobra de montacargas); pasillos secundarios 1,2 m (transpaleta eléctrica); zona de emergencia 1,5 m (libre de obstáculos permanentes).
- Altura de apilado máximo: Limitada por la capacidad estructural de estanterías (generalmente 4 – 6 niveles) y restricciones de seguridad contra incendios (mínimo 1,0 m de espacio libre respecto a sprinklers).

### 1.3.2 Sistema de Coordenadas de Ubicación

Cada posición de almacenamiento se identifica mediante el sistema: [ZONA]-[PASILLO]-[ESTANTERÍA]-[NIVEL]-[POSICIÓN]
Ejemplo: ZA-TA-B-03-2-04 = Zona Aprobados Temperatura Ambiente, Pasillo B, Estantería 03, Nivel 2 (segundo nivel desde el suelo), Posición 04 (cuarta posición de izquierda a derecha).

## 1.4 Mobiliario y Equipamiento


> [!info]+ `TAB-003`


| Equipo / Mobiliario | Especificación Técnica | Cantidad Sugerida | Mantenimiento | Normativa Aplicable |
| --- | --- | --- | --- | --- |
| Estanterías metálicas selectivas | Capacidad 1.000 kg/nivel; acero galvanizado; protectores de esquina; señalización de carga máxima | Según layout | Anual: inspección estructural; semestral: ajuste de pernos | EN 15512:2020 |
| Paletas/tarimas | Plástico HDPE o madera tratada; 1.200×1.000 mm; carga 1.500 kg estático | 1 por posición + 20 % reserva | Inspección visual en cada uso; retiro si hay roturas | ISO 6780 |
| Montacargas eléctrico | Capacidad 2.000 kg; altura elevación 6 m; batería 48V; ancho 1,15 m | 1 – 2 según volumen | Cada 500 h o 3 meses; batería anual | EN 1726 |
| Transpaleta eléctrica | Capacidad 1.500 kg; longitud horquilla 1.150 mm; velocidad máx. 6 km/h | 2 – 3 | Cada 250 h o mensual | EN 1757 |
| Balanza de precisión (mesada) | Rango 0 – 30 kg; resolución 1 g; certificación OIML clase II | 2 (ZR + ZM) | Calibración trimestral | OIML R 76 |
| Balanza de piso | Rango 0 – 2.000 kg; resolución 500 g; plataforma antideslizante | 1 (ZR) | Calibración semestral | OIML R 76 |
| Higrómetro-termómetro | Sensor combinado Pt100 + humedad capacitivo; precisión ±0,3°C / ±2% HR; datalogger integrado | Mínimo 3 por zona | Calibración anual; baterías semestrales | ISO 17511 |
| Impresora de etiquetas industrial | Resolución 300 dpi; ancho cinta 100 mm; velocidad 150 mm/s; código QR y barras | 2 | Limpieza cabezal mensual | --- |
| Sistema aspiración de polvos | Caudal ≥ 1.500 m³/h; filtro HEPA H14; nivel sonoro < 75 dB(A) | 1 en ZM + 1 en ZD | Filtro: cada 6 meses; revisión motores: anual | EN 60335-2-69 |

# 2. CONDICIONES DE ALMACENAMIENTO POR TIPO DE ADITIVO

Los aditivos alimentarios (food additives) empleados en la industria láctea pertenecen a categorías funcionales diversas, cada una con requerimientos de almacenamiento específicos derivados de sus propiedades fisicoquímicas. La comprensión de estas propiedades es indispensable para diseñar un sistema de almacenamiento que preserve su identidad, pureza y eficacia hasta el momento de su uso. A continuación, se detallan las condiciones óptimas de almacenamiento para cada categoría, acompañadas de tablas de referencia rápida.

## 2.1 Conservantes (Preservatives)

Los conservantes son sustancias que prolongan la vida útil de los alimentos protegiéndolos contra el deterioro causado por microorganismos. En la industria láctea se utilizan principalmente para controlar el desarrollo de mohos, levaduras y bacterias patógenas.

### 2.1.1 Sorbato de Potasio (Potassium Sorbate) – E-202

- Características: Polvo blanco cristalino o granulado; fórmula (CH₃CH=CHCH=CHCOO)K; PM = 150,22 g/mol; punto de fusión 270 °C (con descomposición); higroscópico moderado.
- Mecanismo de acción: Inhibe la síntesis de enzimas fúngicas (deshidrogenasas); activo en forma de ácido sórbico libre (pKa = 4,76); eficacia máxima a pH < 6,5.
- Dosis máxima en lácteos: 1.000 – 3.000 mg/kg según producto (Codex STAN 243-2003 para leche fermentada); Reglamento UE 1333/2008: hasta 1.000 mg/kg en quesos curados.
- Temperatura de almacenamiento: 15 – 25 °C; no requiere refrigeración.
- Humedad relativa: < 60 % HR; mayor humedad provoca apelmazamiento y pérdida de solubilidad.
- Protección de luz: No crítica, aunque se recomienda envase opaco para lotes de más de 6 meses.
- Envase recomendado: Sacos de polietileno de baja densidad (LDPE) sellados herméticamente, en tambores de fibra o contenedores metálicos con liner plástico.
- Incompatibilidades: Oxidantes fuertes (hipocloritos, peróxidos); ácidos minerales concentrados; materiales que cedan metales pesados.
- Vida útil esperada: 24 – 36 meses bajo condiciones adecuadas de almacenamiento.

### 2.1.2 Benzoato de Sodio (Sodium Benzoate) – E-211

- Características: Polvo blanco o gránulos; fórmula C₆H₅COONa; PM = 144,10 g/mol; solubilidad 660 g/L en agua a 20 °C; levemente higroscópico.
- Mecanismo de acción: Como ácido benzoico libre (pKa = 4,21), inhibe enzimas bacterianas; eficaz en pH < 4,5; sinergia con sorbatos.
- Dosis máxima: Uso muy limitado en lácteos por restricciones regulatorias. Algunos países aceptan hasta 300 mg/kg en leches saborizadas o postres lácteos.
- Temperatura de almacenamiento: 10 – 30 °C.
- Humedad relativa: < 75 % HR; absorbe humedad lentamente.
- Incompatibilidades: Sales de hierro (precipitado pardo); gelatina; ácidos fuertes; oxidantes.
- Vida útil esperada: 36 meses.

### 2.1.3 Nitratos y Nitritos (Nitrates / Nitrites) – E-251, E-252, E-249, E-250

- Nitrato de sodio (NaNO₃, E-251): Polvo blanco cristalino; PM = 85,00 g/mol; altamente soluble en agua (880 g/L a 20 °C); agente oxidante moderado.
- Nitrito de sodio (NaNO₂, E-250): Polvo blanco o levemente amarillento; PM = 69,00 g/mol; agente reductor/oxidante; concentraciones ≥ 5 % son comburentes clasificados.
- Aplicación en lácteos: Inhibición de Clostridium tyrobutyricum en quesos de maduración prolongada (Emmental, Gouda, Manchego). Dosis máxima: 150 mg/kg de NaNO₃ en quesos (Codex STAN 283-1978).

> [!warning] **ADVERTENCIA**
> Los nitritos deben almacenarse en ZMP (Zona de Materiales Peligrosos) bajo doble llave. Incompatibles con materiales combustibles, ácidos concentrados y sales de amonio. Clasificación ADR: mercancía peligrosa clase 5.1 (agentes oxidantes). Personal debe conocer ficha SDS.

- Temperatura de almacenamiento: 15 – 25 °C; alejados de fuentes de calor.
- Humedad relativa: < 60 % HR; absorben humedad y pueden formar mezclas con propiedades alteradas.
- Envase recomendado: Tambores de polietileno de alta densidad (HDPE) con cierre hermético y precinto de seguridad; etiqueta de peligro ADR.
- Vida útil esperada: 24 meses.

### 2.1.4 Natamicina (Natamycin) – E-235

- Características: Antifúngico poliénico producido por Streptomyces natalensis; polvo amarillento; PM = 665,73 g/mol; prácticamente insoluble en agua (< 0,05 g/100 mL); soluble en DMSO y ácidos/bases diluidos.
- Mecanismo de acción: Se une al ergosterol de la membrana fúngica, formando poros y causando lisis celular. No actúa sobre bacterias (no altera la microbiota beneficiosa).
- Aplicación en lácteos: Tratamiento superficial de quesos (inmersión, aspersión o incorporación en recubrimiento de corteza). Dosis máxima: 1 mg/dm² en superficie; penetración ≤ 2 mm (Codex STAN 283-1978).
- Temperatura de almacenamiento: 2 – 8 °C (OBLIGATORIO refrigeración); sensible al calor (degradación significativa > 30 °C).
- Humedad relativa: < 60 % HR bajo refrigeración.
- Protección de luz: CRÍTICA – fotodegradación rápida bajo UV; envase opaco obligatorio.
- Envase: Frascos de vidrio ámbar o polietileno opaco; sellado hermético con desecante.
- Incompatibilidades: Agentes oxidantes; luz UV; pH < 3 o > 9 (hidrólisis).
- Vida útil esperada: 12 – 18 meses refrigerada; 3 – 6 meses a temperatura ambiente.

### 2.1.5 Nisina (Nisin) – E-234

- Características: Péptido bacteriocinogénico producido por Lactococcus lactis subsp. lactis; PM ≈ 3.354 Da; polvo blanco-amarillento; estable en condiciones ácidas.
- Mecanismo de acción: Forma poros en membranas bacterianas gram-positivas (esporos de Clostridium botulinum, Listeria monocytogenes). Actividad máxima a pH ácido.
- Aplicación en lácteos: Prolongación de vida útil de quesos procesados; leches pasteurizadas de alta acidez. Dosis máxima: 12,5 mg/kg (12.500 UI/kg) en quesos procesados (Codex STAN 283-1978).
- Temperatura de almacenamiento: 2 – 8 °C para máxima estabilidad; tolera hasta 25 °C a corto plazo.
- Humedad relativa: < 60 % HR.
- Vida útil esperada: 18 – 24 meses refrigerada.

> [!info]+ `TAB-004`
 – Tabla Comparativa de Conservantes en Lácteos

| Conservante | E-N° | Dosis Máx. (mg/kg) | pH Óptimo | Espectro | T° Almacén (°C) | HR Máx. | Vida Útil |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Sorbato de potasio | E-202 | 1.000 – 3.000 | < 6,5 | Mohos / levaduras | 15 – 25 | 60 % | 24 – 36 m |
| Benzoato de sodio | E-211 | 300 – 1.000 | < 4,5 | Bacterias / levaduras | 10 – 30 | 75 % | 36 m |
| Nitrato de sodio | E-251 | 150 | N/A | Clostridium (tardío) | 15 – 25 | 60 % | 24 m |
| Nitrito de sodio | E-250 | 150 (como NaNO₂) | < 6,0 | Anaerobios gram+ | 15 – 25 | 60 % | 24 m |
| Natamicina | E-235 | 1 mg/dm² | 3 – 9 | Mohos / levaduras | 2 – 8 | 60 % | 12 – 18 m |
| Nisina | E-234 | 12,5 | < 6,0 | Gram positivos / esporos | 2 – 25 | 60 % | 18 – 24 m |

## 2.2 Estabilizantes (Stabilizers)

Los estabilizantes son hidrocoloides (hydrocolloids) que confieren textura, viscosidad, cohesión y estabilidad a los productos lácteos. Actúan mediante la formación de redes tridimensionales en la fase acuosa o en la interfase aceite-agua, reteniendo humedad y evitando la sinéresis (syneresis).

### 2.2.1 Alginatos (Alginates) – E-400 a E-405

- Alginato de sodio (E-401): Polisacárido extraído de algas pardas (Macrocystis pyrifera, Ascophyllum nodosum); polvo beige o blanco; PM = 10.000 – 600.000 Da; soluble en agua fría y caliente.
- Propiedades funcionales: Gelificación en presencia de calcio (gel termorreversible); viscosidad en solución al 1 %: 200 – 400 mPa·s; sinérgico con proteínas del suero.
- Aplicación en lácteos: Espesante en leches aromatizadas, batidos, quesos procesados; estabilizante de emulsiones en cremas; texturizante en análogos lácteos.
- Temperatura de almacenamiento: 15 – 25 °C; sensible a la humedad (higroscópico).
- Humedad relativa: < 65 % HR; por encima del 70 % se apelmaza y pierde dispersabilidad.
- Vida útil esperada: 24 meses en envase sellado.
- Incompatibilidades: Soluciones de calcio (gelificación prematura); pH < 4 (precipitación del ácido algínico); cationes divalentes en general.

### 2.2.2 Carrageninas (Carrageenans) – E-407

- Origen: Polisacáridos sulfatados extraídos de algas rojas (Chondrus crispus, Gigartina spp.); tres tipos principales: kappa-carragenina (gel firme con K⁺), iota-carragenina (gel elástico con Ca²⁺), lambda-carragenina (no gelifica, solo espesa).
- Propiedades funcionales: Interacción sinérgica con proteínas de la leche (caseínas y proteínas del suero) formando complejos que previenen la separación de fases; concentración de uso 0,005 – 0,05 % en leches listas para beber.
- Aplicación en lácteos: Estabilización de batidos de chocolate y cacao (prevención de sedimentación de partículas de cacao); flanes; postres lácteos gelificados; yogur; helados (inhibición de cristales de hielo).
- Temperatura de almacenamiento: 15 – 25 °C.
- Humedad relativa: < 65 % HR; absorbe humedad ambiente.
- Vida útil: 24 meses en saco sellado de LDPE dentro de saco de polipropileno (PP).
- Incompatibilidades: Enzimas proteasas a altas temperaturas (degradación); pH < 3,5 en presencia de calor (hidrólisis ácida).

### 2.2.3 Gomas (Gums)

- Goma xantana (Xanthan gum, E-415): Polisacárido producido por Xanthomonas campestris; PM ≈ 2.000.000 Da; pseudoplástica (shear-thinning); estable en rango pH 2 – 12 y temperatura –18 a 120 °C.
- Goma guar (Guar gum, E-412): Galactomanano de semillas de Cyamopsis tetragonoloba; alta viscosidad en frío; sinérgico con goma xantana (reducción de dosis hasta 50 %).
- Goma de algarrobo/LBG (Locust Bean Gum, E-410): Galactomanano de Ceratonia siliqua; gelifica en sinergia con carragenina kappa o agar; mejora textura de helados (crioprotección).
- Goma arábiga (Arabic gum, E-414): Exudado de Acacia senegal; excelente emulsionante y encapsulante de aromas; baja viscosidad pero alta solubilidad (50 % p/v).
- Temperatura de almacenamiento general (gomas en polvo): 15 – 25 °C; HR < 65 %.
- Vida útil: 24 – 36 meses en saco sellado.

### 2.2.4 Pectinas (Pectins) – E-440

- Tipos: Alto metoxilo (HM, DM > 50 %): gelificación en presencia de ≥ 55 % azúcar y pH 2,5 – 4,0 (para yogur aflanado, mermeladas sobre postres). Bajo metoxilo (LM, DM < 50 %): gelificación con calcio, sin azúcar (para yogur firme, quesos frescos enriquecidos).
- Aplicación en lácteos: Estabilización de proteínas en bebidas lácteas ácidas (yogur bebible, kéfir): la pectina LM recubre las micelas de caseína con carga negativa, previniendo la agregación a pH < 4,6. Dosis: 0,1 – 0,5 %.
- Temperatura de almacenamiento: 15 – 25 °C.
- Humedad relativa: < 60 % HR (especialmente HM pectinas que absorben humedad rápidamente).
- Vida útil: 18 – 24 meses.
- Incompatibilidades: Electrolitos catiónicos divalentes en concentración alta (gelificación prematura en LM pectinas); temperaturas > 60 °C en solución ácida (hidrólisis).

### 2.2.5 Almidones Modificados (Modified Starches) – E-1400 a E-1450

- Tipos principales en lácteos: Almidón acetilado (E-1420); adipato de almidón acetilado (E-1422); almidón oxidado (E-1404); almidón fosfatado (E-1410, E-1412).
- Propiedades funcionales: Gelificación a temperatura más baja que almidón nativo; resistencia a ciclos de congelación-descongelación; mayor claridad de gel; resistencia a hidrólisis ácida.
- Aplicación en lácteos: Espesante en yogures, salsas de queso, quesos procesados untables, flanes y postres lácteos. Concentración de uso: 0,5 – 3 %.
- Temperatura de almacenamiento: 15 – 25 °C; evitar exposición a calor > 40 °C (gelatinización parcial indeseada si presenta humedad residual).
- Humedad relativa: < 65 % HR.
- Envase: Sacos multilaminados PE/papel; almidones oxidados pueden ser levemente corrosivos para metales no protegidos.
- Vida útil: 24 meses.

> [!info]+ `TAB-005`
 – Condiciones de Almacenamiento: Estabilizantes

| Estabilizante | E-N° | T° Óptima (°C) | HR Máx. (%) | pH de Trabajo | Sinergias | Vida Útil |
| --- | --- | --- | --- | --- | --- | --- |
| Alginato de sodio | E-401 | 15 – 25 | 65 | 5 – 10 | Ca²⁺ (gel) | 24 m |
| Kappa-carragenina | E-407 | 15 – 25 | 65 | 4 – 10 | LBG, K⁺ | 24 m |
| Iota-carragenina | E-407 | 15 – 25 | 65 | 4 – 10 | Ca²⁺ | 24 m |
| Lambda-carragenina | E-407 | 15 – 25 | 65 | Amplio | Proteínas de suero | 24 m |
| Goma xantana | E-415 | 15 – 25 | 65 | 2 – 12 | Guar, LBG | 24 – 36 m |
| Goma guar | E-412 | 15 – 25 | 65 | 4 – 10 | Xantana | 24 – 36 m |
| LBG (Algarrobo) | E-410 | 15 – 25 | 65 | 4 – 10 | Kappa-carr., agar | 24 – 36 m |
| Pectina HM | E-440 | 15 – 25 | 60 | 2,5 – 4,0 | Azúcar, ácido | 18 – 24 m |
| Pectina LM | E-440 | 15 – 25 | 60 | 3,0 – 6,5 | Ca²⁺ | 18 – 24 m |
| Almidón acetilado | E-1420 | 15 – 25 | 65 | 3 – 8 | Gomas | 24 m |

## 2.3 Emulsionantes (Emulsifiers)

Los emulsionantes (surfactantes/tensoactivos) son moléculas anfifílicas con una región hidrófila (hydrophilic) y una región lipófila (lipophilic). Su función es reducir la tensión interfacial aceite-agua, facilitando la formación y estabilización de emulsiones (aceite en agua, O/W, o agua en aceite, W/O). El parámetro HLB (Hydrophilic-Lipophilic Balance) determina su aplicación.

### 2.3.1 Lecitinas (Lecithins) – E-322

- Fuente: Soya (más común), girasol (libre de OGM), huevo. Mezcla de fosfolípidos: fosfatidilcolina (35 %), fosfatidiletanolamina (15 %), fosfatidilinositol (20 %), ácido fosfatídico y otros.
- HLB: 3 – 4 (emulsión W/O) o 7 – 9 según procesamiento; versiones de lecitina fraccionada o hidrolizada tienen HLB hasta 11.
- Aplicación en lácteos: Quesos procesados (mejora plasticidad y reducción de puntos duros en fusión); chocolates con leche (reducción de viscosidad); margarinas lácteas; mezclas instantáneas (mejora humectación de polvos).
- Temperatura de almacenamiento: 15 – 25 °C para lecitina granulada; lecitina líquida 20 – 30 °C.
- Humedad relativa: < 60 % HR; la lecitina es higroscópica y puede formar grumos.
- Protección de luz: Moderada; la oxidación lipídica deteriora la funcionalidad.
- Envase: Tambores de 25 – 200 kg; contenedores de acero inoxidable para lecitina líquida.
- Incompatibilidades: Oxidantes; temperaturas > 60 °C prolongadas (oxidación de ácidos grasos insaturados).
- Vida útil: 12 – 18 meses (granulada); 6 – 12 meses (líquida).

### 2.3.2 Mono y Diglicéridos de Ácidos Grasos (Mono- and Diglycerides) – E-471

- Características: Monoglicéridos (MG): PM ≈ 350 Da; monoglicérido destilado ≥ 90 % MG. HLB variable (3 – 6). Forman fases laminares y hexagonales; interacción con amilosa del almidón (anti-retrogradación).
- Aplicación en lácteos: Aireación de helados (interacción con proteínas en interfase aire-agua); quesos procesados (mejora untabilidad); margarinas (control de cristalización); cremas batibles (estabilización de espuma).
- Temperatura de almacenamiento: 20 – 30 °C; los monoglicéridos son sólidos a temperatura ambiente (punto de fusión 55 – 75 °C); no refrigerar (cristalización indeseable).
- Humedad relativa: < 60 % HR.
- Vida útil: 18 – 24 meses en envase sellado.

### 2.3.3 Ésteres y Derivados (PGE, DATEM, SSL, CSL)

- PGE (Ésteres poliglicerol – E-475): HLB 5 – 13 según grado de esterificación; excelentes para emulsiones W/O y O/W; estabilización de margarinas vegetales lácteas.
- DATEM (E-472e): Ésteres de diacetiltartárico de mono y diglicéridos; fortalece red de gluten en quesos fundidos; mejora volumen.
- SSL (Estearoil-2-lactilato de sodio – E-481): Surfactante aniónico; interacción con gliadinas del gluten; mejora textura de productos horneados con incorporación de leche en polvo.
- Temperatura de almacenamiento: 20 – 25 °C (todos sólidos a T° ambiente); evitar calor.
- Vida útil: 18 – 24 meses.

> [!info]+ `TAB-006`
 – Emulsionantes: HLB, Dosis y Condiciones de Almacenamiento

| Emulsionante | E-N° | HLB | Dosis Típica (%) | Estado Físico | T° Almacén (°C) | Vida Útil |
| --- | --- | --- | --- | --- | --- | --- |
| Lecitina de soya | E-322 | 3 – 9 | 0,1 – 0,5 | Granulado / líquido | 15 – 25 | 12 – 18 m |
| Monoglicérido destilado | E-471 | 3 – 5 | 0,1 – 0,4 | Perlas / polvo | 20 – 30 | 18 – 24 m |
| PGE (Polirricinoleato) | E-476 | 1 – 4 | 0,1 – 0,5 | Líquido viscoso | 20 – 30 | 18 m |
| PGE (Poliglicerol éster) | E-475 | 5 – 13 | 0,1 – 1,0 | Perlas / líquido | 20 – 30 | 18 – 24 m |
| DATEM | E-472e | 9 – 11 | 0,2 – 0,5 | Granulado | 20 – 25 | 18 – 24 m |
| SSL | E-481 | 8 – 10 | 0,2 – 0,5 | Polvo | 20 – 25 | 18 – 24 m |
| Éster de sacarosa | E-473 | 7 – 16 | 0,05 – 0,2 | Polvo | 15 – 25 | 24 m |

## 2.4 Acidulantes (Acidulants)

- Ácido cítrico (Citric acid, E-330): PM = 192,12 g/mol; pKa₁ = 3,13; pKa₂ = 4,76; pKa₃ = 6,40; solubilidad 1.470 g/L a 20 °C. Almacenar a 15 – 25 °C, HR < 60 %. Higroscópico; en ambientes húmedos se humedece superficialmente pero mantiene calidad interna. Aplicación: Acidulación de quesos fundidos, quesos frescos, yogur; ajuste de pH en bebidas lácteas. Dosis: 0,05 – 2 % según producto. Vida útil: 36 meses.
- Ácido láctico (Lactic acid, E-270): Líquido viscoso (80 % p/p en solución acuosa); pKa = 3,86; mezcla racémica o L(+). Almacenar a 5 – 25 °C; evitar temperaturas > 30 °C (polimerización). HR: sin restricción especial (solución acuosa). Vida útil: 24 meses. Contenedor: HDPE o acero inoxidable.
- Ácido fosfórico (Phosphoric acid, E-338): H₃PO₄ al 85 % p/p; pKa₁ = 2,15; corrosivo (clasificación ADR). Almacenar en ZMP; tanques de HDPE o fibra de vidrio; T° 15 – 30 °C. Uso en quesos fundidos para ajuste de pH. Vida útil: indefinida si se mantiene contenedor sellado.
- Citrato de sodio (Sodium citrate, E-331): Polvo/gránulo blanco; PM = 258,07 g/mol; alta solubilidad (720 g/L). Almacenar a 15 – 25 °C; HR < 65 %. Función: sal fundente en quesos procesados; efecto buffer. Vida útil: 36 meses.
- Citrato de calcio (Calcium citrate, E-333): Polvo blanco; baja solubilidad (8 g/L). Uso: enriquecimiento en calcio y fuente de calcio para gelificación de pectinas LM. Almacenar a 15 – 25 °C; HR < 65 %. Vida útil: 36 meses.

## 2.5 Antioxidantes (Antioxidants)

### 2.5.1 Ácido Ascórbico y Ascorbatos – E-300 a E-304

- Ácido ascórbico (Ascorbic acid, E-300): PM = 176,12 g/mol; polvo blanco-amarillento; reductor potente (E° = +0,06 V); solubilidad 330 g/L; sensible al calor, luz y oxígeno.
- Ascorbato de sodio (E-301): Mayor solubilidad (620 g/L); ligeramente menos ácido; más estable en solución.
- Palmitato de ascorbilo (E-304): Esterosoluble; PM = 414,54 g/mol; para protección de fracciones lipídicas en mantequilla, crema y productos con alto contenido graso.
- Condiciones de almacenamiento: T° < 25 °C; HR < 60 %; protección TOTAL de luz UV y oxígeno (envase opaco con gas inerte N₂ o Ar). Temperatura óptima < 15 °C para máxima estabilidad.
- Vida útil: 18 – 24 meses en condiciones adecuadas; la oxidación irreversible reduce la potencia antioxidante progresivamente.

### 2.5.2 Tocoferoles (Tocopherols) – E-306 a E-309

- Tipos: α-tocoferol (mayor actividad vitamínica E, HLB bajo); δ-tocoferol (mayor actividad antioxidante). Mezcla natural de tocoferoles (E-306): extracto de aceites vegetales.
- Mecanismo: Captura radicales libres peroxilo (ROO•) en la interfase lipídica; rompe la cadena de oxidación lipídica.
- Aplicación en lácteos: Estabilización de mantequilla, cremas, helados, leches en polvo enteras; prevención de oxidación de ácidos grasos insaturados.
- Temperatura de almacenamiento: 15 – 25 °C; los tocoferoles son líquidos viscosos o semisólidos amarillos; no requieren refrigeración si se mantiene la temperatura indicada.
- HR: < 60 %. Protección de luz: CRÍTICA (fotodegradación con UV). Purgar con nitrógeno al abrir el envase.
- Vida útil: 18 – 24 meses en envase sellado bajo N₂.

### 2.5.3 BHA y BHT (E-320, E-321)

- BHA (Butilhidroxianisol, Butylated Hydroxyanisole, E-320): PM = 180,24 g/mol; sólido ceroso blanco-amarillento; punto de fusión 48 – 55 °C; soluble en grasas y aceites.
- BHT (Butilhidroxitolueno, Butylated Hydroxytoluene, E-321): PM = 220,35 g/mol; sólido cristalino blanco; punto de fusión 69 – 70 °C; insoluble en agua, soluble en grasas.

> [!warning] **ADVERTENCIA**
> RESTRICCIONES REGULATORIAS: El uso de BHA y BHT en lácteos es muy limitado o prohibido en muchos países (UE: permitido solo en leche deshidratada y determinados quesos, máximo 100 mg/kg según Reg. UE 1333/2008). Verificar regulación vigente antes de cualquier uso. Almacenar en ZMP por su perfil toxicológico bajo evaluación continua por EFSA/JECFA.

- Temperatura de almacenamiento: 15 – 25 °C; fundidos fácilmente por calor.
- HR: < 60 %. Protección de luz recomendada.
- Vida útil: 24 meses en envase cerrado.

## 2.6 Colorantes (Colorants)

### 2.6.1 Colorantes Naturales (Natural Colorants)

- Annato/Bixina (Annatto, E-160b): Carotenoides de semillas de Bixa orellana; soluble en grasas (bixina) o en agua (norbixina); aplicación en quesos cheddar, gouda, mantequilla (tono naranja-amarillo). Almacenar a 2 – 8 °C; protección total de luz; HR < 60 %. Vida útil: 12 – 18 meses.
- Beta-caroteno (E-160a): Carotenoides de síntesis o extracto natural; en suspensión oleosa o forma soluble en agua encapsulada; tono amarillo-anaranjado. Almacenar a 2 – 8 °C (versión natural); protección de luz y oxígeno. Vida útil: 12 – 24 meses.
- Cúrcuma/Curcumina (E-100): Colorante amarillo de Curcuma longa; fotosensible (degradación rápida bajo luz UV); insoluble en agua pura pero soluble en soluciones alcalinas o propilen glicol. T° almacén: 15 – 25 °C, HR < 60 %, oscuridad. Vida útil: 24 meses.
- Riboflavina/B₂ (E-101): Color amarillo verdoso; bifuncional (colorante + vitamina); soluble en agua; muy fotosensible. T° almacén: 15 – 25 °C; protección de luz CRÍTICA. Vida útil: 24 meses.
- Carmín/Cochinilla (E-120): Colorante rojo-rosado (ácido carmínico); obtenido de Dactylopius coccus; soluble en agua; estable al calor (hasta 150 °C); no apto para consumidores alérgicos a cochinilla. T° almacén: 15 – 25 °C; protección de luz. Vida útil: 24 – 36 meses.

### 2.6.2 Colorantes Artificiales (Artificial Colorants) – Uso Muy Limitado en Lácteos

- Tartrazina (E-102): Amarillo; eritrosina (E-127): rosa-rojo; amarillo crepúsculo (E-110): naranja. Estos colorantes azo sintéticos tienen restricciones severas en la UE y algunos están prohibidos en varios países para productos lácteos destinados a niños. Almacenar a 15 – 25 °C; HR < 65 %; sin restricciones especiales de luz. Vida útil: 36 meses.

> [!info]+ `TAB-007`
 – Colorantes en Lácteos: Condiciones Críticas de Almacenamiento

| Colorante | E-N° | Tipo | T° Almacén (°C) | Luz | HR (%) | Vida Útil | Aplicación |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Annato / Bixina | E-160b | Natural carotenoid. | 2 – 8 | CRÍTICA: opaco | < 60 | 12 – 18 m | Queso cheddar, mantequilla |
| Beta-caroteno | E-160a | Natural / sintético | 2 – 8 | CRÍTICA: opaco | < 60 | 12 – 24 m | Margarina, leche, quesos |
| Curcumina | E-100 | Natural | 15 – 25 | CRÍTICA: opaco | < 60 | 24 m | Quesos amarillos, mantequilla |
| Riboflavina | E-101 | Natural / sintético | 15 – 25 | CRÍTICA: opaco | < 60 | 24 m | Leches enriquecidas |
| Carmín | E-120 | Natural (insecto) | 15 – 25 | Moderada | < 65 | 24 – 36 m | Yogures de frutilla, helados |
| Tartrazina | E-102 | Sintético azo | 15 – 25 | Baja | < 65 | 36 m | Helados, postres (restringido) |
| Azul brillante | E-133 | Sintético trifenilmet. | 15 – 25 | Baja | < 65 | 36 m | Postres (muy restringido) |

## 2.7 Edulcorantes (Sweeteners)

### 2.7.1 Alta Intensidad (High Intensity Sweeteners)

- Sucralosa (Sucralose, E-955): 600× más dulce que sacarosa; PM = 397,63 g/mol; estable hasta 120 °C; no cariogénica; apta para diabéticos. Almacenar a 15 – 25 °C, HR < 60 %. Vida útil: 36 meses.
- Aspartamo (Aspartame, E-951): 180 – 200× más dulce; PM = 294,31 g/mol; sensible a hidrólisis a pH > 5 y temperatura > 60 °C (formación de dicetopiperazina). Almacenar a 15 – 25 °C, HR < 50 %. Vida útil: 18 – 24 meses. CONTRAINDICADO para fenilcetonúricos (contiene fenilalanina).
- Acesulfamo K (Acesulfame K, E-950): 200× más dulce; PM = 201,24 g/mol; estable al calor hasta 225 °C; sinergia con aspartamo. Almacenar a 15 – 25 °C, HR < 60 %. Vida útil: 36 meses.
- Esteviósidos/Rebaudiósido A (Steviol glycosides, E-960): Natural; 200 – 400× más dulce; procedentes de Stevia rebaudiana. Almacenar a 15 – 25 °C, HR < 65 %; protección de luz (fotodegradación del rebaudiósido A). Vida útil: 24 – 36 meses.
- Sacarina (Saccharin, E-954): 300× más dulce; PM = 183,18 g/mol; muy estable químicamente; ligero sabor metálico residual. Almacenar a 15 – 25 °C. Vida útil: 48 meses.

### 2.7.2 Edulcorantes Masivos (Bulk Sweeteners / Polialcoholes)

- Sorbitol (E-420): 0,55× dulce vs sacarosa; PM = 182,17 g/mol; higroscópico ALTO; almacenar estrictamente en HR < 55 %; T° 15 – 25 °C. Vida útil: 24 meses.
- Maltitol (E-965): 0,75× dulce; PM = 344,32 g/mol; punto de fusión 144 – 151 °C; usado en chocolates lácteos sin azúcar añadido. Almacenar HR < 65 %; T° 15 – 25 °C. Vida útil: 24 meses.
- Eritritol (E-968): 0,65× dulce; PM = 122,12 g/mol; valor calórico ≈ 0 kcal/g; no higroscópico (ventaja competitiva frente a otros polialcoholes); adecuado para productos 0 % azúcar. Almacenar a 15 – 25 °C, HR < 70 %. Vida útil: 36 meses.

## 2.8 Sales Fundentes (Melting Salts)

Las sales fundentes (también denominadas sales emulsionantes o sales de fusión) son una categoría específica para la industria de quesos procesados. Su función es la quelación de calcio (calcio-quelación) de las proteínas de caseína, transformando la caseína pará en caseinato soluble, lo que permite la fusión homogénea y la obtención de una textura plástica, untable o rebanable en quesos fundidos.

### 2.8.1 Citratos (Citrates) – E-331 a E-333

- Citrato de sodio monobásico (E-331i): pH 1 % solución ≈ 3,8; acción quelante moderada.
- Citrato de sodio dibásico (E-331ii): pH 1 % solución ≈ 4,8.
- Citrato de sodio tribásico (E-331iii): pH 1 % solución ≈ 8,1; más quelante; más alcalinizante.
- Citrato de calcio (E-333): Fuente de calcio adicional; usado en combinación con fosfatos para ajuste de pH y textura.
- Aplicación: Quesos procesados (rebanables, untables, fundidos para pizza). Dosis: 1 – 3 % sobre masa total.
- Temperatura de almacenamiento: 15 – 25 °C; sin requisitos especiales. HR < 65 %. Vida útil: 36 meses.

### 2.8.2 Fosfatos (Phosphates) – E-338 a E-343

- Fosfato monosódico (MSP, E-339i): Acción gelificante mínima; acidificante suave.
- Fosfato disódico (DSP, E-339ii): pH 1 % solución ≈ 9,1; quelante moderado; textura semiblanda.
- Polifosfato de sodio (SAPP, E-450i) y pirofosfato de sodio (E-450iii): Mayor poder quelante; textura más plástica y firme.
- Hexametafosfato de sodio (SHMP, E-452i): Máximo poder quelante; uso en quesos fundidos de alta calidad; viscosidad elevada.
- Temperatura de almacenamiento: 15 – 25 °C; los fosfatos son higroscópicos; almacenar en HR < 60 % y envase hermético.
- Incompatibilidades: Calcio libre (precipitación de fosfato de calcio insoluble); magnesio; iones metálicos pesados. No mezclar con sales de calcio en seco.
- Vida útil: 24 – 36 meses.

> [!info]+ `TAB-008`
 – Sales Fundentes: Comparativa Técnica

| Sal Fundente | E-N° | pH (sol. 1%) | Poder Quelante | Textura Resultante | Dosis (%) | T° Almacén (°C) | HR Máx. |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Citrato de sodio tribásico | E-331iii | 8,1 | Moderado | Suave, untable | 0,5 – 2,0 | 15 – 25 | 65 % |
| Fosfato monosódico (MSP) | E-339i | 4,4 | Bajo | Blanda, húmeda | 0,5 – 1,5 | 15 – 25 | 60 % |
| Fosfato disódico (DSP) | E-339ii | 9,1 | Moderado | Semiblanda | 0,5 – 2,0 | 15 – 25 | 60 % |
| Pirofosfato de sodio (TSPP) | E-450iii | 10,4 | Alto | Firme, elástica | 0,5 – 1,5 | 15 – 25 | 60 % |
| Hexametafosfato (SHMP) | E-452i | 6,4 – 7,0 | Muy alto | Plástica, brillante | 0,2 – 1,0 | 15 – 25 | 60 % |
| Mezcla fosfato-citrato | Blend | Variable 5-8 | Alto (sinérgico) | Controlada por receta | 1,5 – 3,5 | 15 – 25 | 60 % |

# 3. SISTEMA DE CODIFICACIÓN Y TRAZABILIDAD

El sistema de codificación (coding system) es el lenguaje común que articula toda la plataforma de trazabilidad. Cada entidad del sistema (aditivo, lote, ubicación, paleta, orden de producción) recibe un identificador único que permite rastrear su historia completa, desde el proveedor de origen hasta el producto terminado distribuido al consumidor final. El diseño de este sistema debe balancear completitud informativa con practicidad operativa.

## 3.1 Codificación de Aditivos

### 3.1.1 Estructura del Código de Aditivo Interno (CAI)

El Código de Aditivo Interno (CAI) tiene la siguiente estructura alfanumérica:
[CATEGORÍA 2]-[FUNCIÓN 3]-[NÚMERO SECUENCIAL 4]


> [!info]+ `TAB-009`
 – Categorías de Aditivos y sus Códigos

| Código Categoría | Categoría | Subcódigo Función | Descripción | Ejemplo CAI |
| --- | --- | --- | --- | --- |
| CO | Conservantes | SOR / BEN / NIT / NAT / NIS | Por tipo específico | CO-SOR-0001 |
| ES | Estabilizantes | ALG / CAR / GOM / PEC / ALM | Por tipo de hidrocoloide | ES-CAR-0003 |
| EM | Emulsionantes | LEC / MDG / PGE / DAT / SSL | Por tipo de surfactante | EM-LEC-0001 |
| AC | Acidulantes | ACO / ACL / ACF / CIT | Por tipo de ácido/sal | AC-CIT-0002 |
| AN | Antioxidantes | ASC / TOC / BHA / BHT | Por principio activo | AN-ASC-0001 |
| CL | Colorantes | NAT / ART | Natural o artificial | CL-NAT-0004 |
| ED | Edulcorantes | SIT / BLK | Alta intensidad o masivo | ED-SIT-0002 |
| SF | Sales fundentes | CIT / FOS / MIX | Citratos, fosfatos, mezclas | SF-FOS-0003 |
| EN | Enriquecedores | VIT / MIN / AMI | Vitaminas, minerales, aminoác. | EN-VIT-0001 |
| OT | Otros | VAR | Varios | OT-VAR-0001 |

### 3.1.2 Código de Lote Interno (CLI)

Cada lote de aditivo recibido genera un CLI con el siguiente formato:
[AÑO 2]-[MES 2]-[DÍA 2]-[CAI]-[SECUENCIAL DIARIO 3]
Ejemplo: 24-03-15-CO-SOR-0001-001 = Lote recibido el 15 de marzo de 2024; sorbato de potasio; primer lote del día.

### 3.1.3 Enlace con Lote del Proveedor

El WMS (Warehouse Management System) mantiene tabla relacional entre CLI (interno) y LOP (Lote de Proveedor), permitiendo rastrear exactamente qué subpartida del proveedor corresponde a qué lote interno y a qué órdenes de producción fue asignado.


> [!info]+ `TAB-010`
 – Registro de Recepción y Vinculación de Lotes

| Campo | Descripción | Ejemplo | Obligatorio | Sistema |
| --- | --- | --- | --- | --- |
| CLI | Código Lote Interno generado al ingreso | 24-03-15-CO-SOR-0001-001 | Sí | WMS auto |
| CAI | Código Aditivo Interno | CO-SOR-0001 | Sí | WMS / manual |
| LOP | Lote del Proveedor (número exacto del COA) | KP2024B0312 | Sí | Manual |
| Proveedor | Código y nombre del proveedor aprobado | PROV-00142 – Celanese Ltd. | Sí | WMS / maestro |
| País de Origen | País de manufactura (no de distribución) | China / USA / UE | Sí | Manual |
| Fecha Fabricación | Del COA; si no figura, fecha de envasado | 2024-01-15 | Condicional | Manual |
| Fecha Vencimiento | Del COA o calculada según VU declarada | 2026-01-14 | Sí | Manual / auto |
| Cantidad Recibida | En unidad de medida del sistema (kg) | 500,00 kg | Sí | WMS / balanza |
| Número de Envases | Cantidad de sacos, tambores, etc. | 20 sacos × 25 kg | Sí | Manual |
| Resultado QC | APROBADO / RECHAZADO / PENDIENTE | PENDIENTE (cuarentena) | Sí | QC |
| Fecha Liberación | Fecha en que QC emitió el OK | 2024-03-17 | Sí | QC |
| Ubicación Asignada | Código de ubicación WMS | ZA-TA-B-03-2-04 | Sí | WMS auto |

## 3.2 Codificación de Ubicaciones

El sistema de coordenadas de almacenamiento permite localizar cualquier ítem en el almacén sin ambigüedad. El código completo de ubicación tiene la siguiente estructura jerárquica:

[ZONA]-[PASILLO]-[ESTANTERÍA]-[NIVEL]-[POSICIÓN]

- ZONA: 2 letras (ZA-TA, ZA-R, ZQ, ZRJ, ZD, ZM, ZMP)
- PASILLO: 1 letra (A, B, C, D...)
- ESTANTERÍA: 2 dígitos (01, 02... hasta 99)
- NIVEL: 1 dígito (1 = suelo, 2 = 2° nivel, etc.)
- POSICIÓN: 2 dígitos (01, 02... izquierda a derecha al mirar la estantería de frente)
Ejemplo completo: ZA-TA-B-03-2-04 → Zona Aprobados Temperatura Ambiente, Pasillo B, Estantería 03, Nivel 2, Posición 04.

## 3.3 Codificación de Paletas

Cada paleta (pallet) recibe una etiqueta con código QR y código de barras Code-128 que contiene:


> [!info]+ `TAB-011`
 – Información en Etiqueta de Paleta

| Campo | Contenido | Obligatoriedad |
| --- | --- | --- |
| ID Único Paleta (LPN) | Número de licencia de paleta: PA-AAAA-NNNN (año + secuencial) | Obligatorio |
| CLI | Código de lote interno del aditivo | Obligatorio |
| CAI + Nombre | Nombre completo del aditivo + código | Obligatorio |
| Cantidad Neta | Peso neto total en kg en la paleta | Obligatorio |
| N° de Envases | Cantidad y tipo de envases en la paleta | Obligatorio |
| Fecha Ingreso | Fecha de recepción en almacén | Obligatorio |
| Fecha Vencimiento | Fecha límite de uso | Obligatorio |
| Estado | CUARENTENA / APROBADO / RECHAZADO | Obligatorio |
| Ubicación | Código de ubicación asignado por WMS | Obligatorio |
| QR / Barcode | Codifica CLI + LPN; permite lectura rápida en campo | Obligatorio |

# 4. RECEPCIÓN Y CUARENTENA

El proceso de recepción y cuarentena (receiving and quarantine) es el primer punto de control crítico del ciclo de vida del aditivo dentro de la organización. Un procedimiento riguroso en esta etapa previene el ingreso de materiales no conformes que podrían comprometer la seguridad alimentaria del producto terminado. El proceso se estructura en fases secuenciales con responsables definidos y evidencias documentales.

## 4.1 Procedimiento de Recepción – Diagrama de Flujo


> [!info]+ `FIG-003`
 – Diagrama de Flujo: Proceso de Recepción
INICIO → Llegada del vehículo → Verificación del proveedor en lista de proveedores aprobados → ¿Proveedor aprobado? NO → Rechazo y devolución. SÍ → Verificación de condiciones del vehículo (temperatura, limpieza) → ¿Condiciones conformes? NO → Rechazo. SÍ → Descarga y verificación documental → ¿Documentación completa? NO → Cuarentena hasta completar. SÍ → Inspección organoléptica y física → Muestreo para QC → Asignación a Zona Cuarentena (ZQ) → QC realiza análisis → ¿Resultado conforme? NO → Notificación rechazo + disposición. SÍ → Liberación: cambio estado WMS a APROBADO → Almacenamiento en ZA → Actualización inventario → FIN

### 4.1.1 Checklist de Documentos en Recepción


> [!info]+ `TAB-012`
 – Checklist de Documentación Requerida en Recepción

| Documento | Descripción / Contenido Requerido | Acción si Falta | Responsable Verificación |
| --- | --- | --- | --- |
| Factura comercial | Descripción exacta del producto, cantidad, precio, proveedor, cliente | Retener material en cuarentena; contactar proveedor | Recepcionista / Compras |
| Guía de remisión / Bill of Lading | Datos del transporte, cantidades, precintos | Retener material; investigar cadena de custodia | Recepcionista / Logística |
| Certificado de Análisis (COA) | Parámetros de calidad, lote, fecha de fabricación, vencimiento, resultados analíticos | NO INGRESAR; solicitar COA al proveedor antes de descarga | QC |
| Certificado KOSHER / HALAL (si aplica) | Número de certificado, organismo certificador, vigencia | Cuarentena si el producto requiere certificación religiosa | QC / Compras |
| Ficha de Seguridad (SDS/MSDS) | Sección 1-16 según GHS/SGA; en español | Retener si es primera recepción o versión nueva; solicitar inmediata | SHE / QC |
| Certificado de Origen (si aplica) | País de manufactura; visado por autoridad competente | Cuarentena hasta obtener documento | Compras |
| Ficha Técnica del Producto | Especificaciones físicoquímicas, condiciones de almacenamiento, vida útil | Solicitar en próxima recepción; no es bloqueante si COA está disponible | QC |
| Permiso ARCSA / INEN (Ecuador) | Notificación sanitaria del aditivo o exención correspondiente | Verificar en base de datos ARCSA; si no figura, retener | QC / Regulatorio |

### 4.1.2 Inspección Física y Organoléptica

La inspección física incluye los siguientes controles, documentados en el Formulario REG-REC-001:
- Integridad de envases: Sin roturas, perforaciones, humedades externas, deformaciones en tambores metálicos o manchas que indiquen derrame interno.
- Identificación de envases: Cada envase debe tener etiqueta del fabricante con nombre del producto, número de lote, fecha de fabricación y vencimiento, peso neto, condiciones de almacenamiento, símbolo de peligro GHS si aplica.
- Temperatura de llegada (para productos refrigerados): Medición con termómetro infrarrojo sobre la superficie del envase o con sonda calibrada en caso de duda. Registro obligatorio.
- Verificación de peso: Muestreo del 10 % de los envases (mínimo 3) en balanza calibrada; tolerancia ±0,5 % del peso declarado.
- Conteo de unidades: Conteo físico vs. guía de remisión.
- Olor: Identificar aromas atípicos que puedan indicar contaminación cruzada durante el transporte.
- Color y aspecto: Comparar con muestra de referencia o descripción en ficha técnica.

## 4.2 Análisis de Laboratorio


> [!info]+ `TAB-013`
 – Análisis Obligatorios por Categoría de Aditivo

| Categoría | Prueba de Identidad | Pureza Mínima | Análisis Microbiológico | Metales Pesados | Otros |
| --- | --- | --- | --- | --- | --- |
| Conservantes | HPLC o titulación específica | ≥ 99 % (sorbato K) | Recuento total < 100 UFC/g; mohos < 10 UFC/g | Pb < 1 ppm; As < 1 ppm | pH en solución al 5 % |
| Estabilizantes (gomas) | Espectroscopía IR; viscosimetría | ≥ 85 % polisacárido | Recuento total < 5.000 UFC/g | Pb < 2 ppm | Viscosidad (Brookfield) |
| Emulsionantes | Índice de yodo; índice de saponificación | ≥ 90 % MG destilado | Recuento total < 1.000 UFC/g | Pb < 1 ppm | HLB (medición / cálculo) |
| Acidulantes | Titulación ácido-base | ≥ 99,5 % | N/A (actividad de agua baja) | Pb < 0,5 ppm; As < 1 ppm | Color APHA |
| Antioxidantes | HPLC; potenciometría | ≥ 98 % | N/A | Pb < 1 ppm | Índice de pureza; test de BHT |
| Colorantes naturales | Espectrofotometría UV-Vis | Según especificación | Salmonella: ausencia en 25 g | Pb < 1 ppm; Hg < 0,1 ppm | Tono colorimétrico (CIE Lab) |
| Edulcorantes AIS | HPLC; cromatografía iónica | ≥ 98 % | N/A | Pb < 1 ppm | Poder edulcorante relativo |
| Sales fundentes | Complejometría (EDTA) | ≥ 98 % | N/A | Pb < 1 ppm; As < 1 ppm | pH en solución al 1 % |

### 4.2.1 Criterios de Liberación y Rechazo


> [!info]+ `TAB-014`
 – Criterios de Decisión: Aceptación vs. Rechazo

| Criterio | Conforme (LIBERAR) | No Conforme (RECHAZAR) | Gris (EVALUAR CASO A CASO) |
| --- | --- | --- | --- |
| Pureza / concentración | Dentro del ±1 % del valor declarado en COA | Fuera del ±2 % del especificado | Entre ±1 % y ±2 %: consultar proveedor y uso técnico |
| Vida útil remanente | > 75 % de la vida útil total | < 50 % de la vida útil total | 50 – 75 %: aprobar solo si se usará antes del vencimiento |
| Identidad | Coincide al 100 % con prueba de identidad | No coincide o resultado dudoso | Resultado limítrofe: repetir análisis con método alternativo |
| Microbiología | Todos los recuentos dentro de especificación | Un recuento fuera de especificación | N/A (no hay zona gris en microbiología) |
| Metales pesados | Todos < límite máximo | Cualquier metal > límite máximo | N/A |
| Documentación | Todos los documentos completos y correctos | Falta COA o SDS (primer ingreso) | Falta documento secundario: liberar con corrección en próxima entrega |
| Integridad del envase | Sin daños visibles | Envase roto o contaminado exteriormente | Envase levemente deformado sin pérdida de contenido: evaluar caso a caso |

## 4.3 Gestión de la Cuarentena

- Tiempo máximo de retención en cuarentena: 5 días hábiles para análisis rutinarios; 15 días hábiles para análisis especiales o arbitraje.
- Durante cuarentena, el material tiene estado BLOQUEADO en WMS; ningún operario puede despacharlo sin autorización de QC.
- Si el plazo de retención supera el máximo establecido sin resolución, se eleva automáticamente a la Gerencia de Calidad.
- Todo resultado de QC (aprobación o rechazo) debe emitirse mediante el Informe de Resultado QC (IRQ-###) firmado por el Jefe de QC.

# 5. SISTEMA DE INVENTARIOS

La gestión de inventarios (inventory management) de aditivos debe combinar precisión cuantitativa con control cualitativo. Un sistema robusto de inventarios garantiza la disponibilidad de materiales en el momento y cantidad correctos, minimiza pérdidas por vencimiento y facilita la auditoría de trazabilidad. Se recomienda la integración con el sistema ERP (Enterprise Resource Planning) de la empresa.

## 5.1 Métodos de Control de Inventario

### 5.1.1 Sistema Perpetuo (Perpetual Inventory System)

El sistema perpetuo actualiza el stock en tiempo real con cada movimiento de entrada, salida o transferencia. Es el método recomendado para aditivos por las siguientes razones:
- Permite conocer el stock disponible en cualquier momento sin necesidad de conteo físico.
- Facilita la aplicación del principio FEFO (First Expired First Out) al conocer las fechas de vencimiento de cada lote disponible.
- Genera alertas automáticas cuando el stock desciende por debajo del punto de reorden.
- Registra cada movimiento con usuario, fecha y hora, creando un audit trail completo.

### 5.1.2 Principio FEFO

> [!important]+ **Principio FEFO**
> En el almacén de aditivos el principio rector es **FEFO** (First Expired – First Out).
> El WMS propone automáticamente el lote con menor fecha de vencimiento en cada despacho.
> Ante lotes con misma fecha de vencimiento, se aplica FIFO como criterio secundario.


En el almacén de aditivos, el principio rector de despacho es FEFO (First Expired, First Out = Primera en Vencer, Primera en Salir), que se superpone al FIFO (First In, First Out = Primero en Entrar, Primero en Salir) tradicional. Esto porque puede ocurrir que un lote más reciente tenga una fecha de vencimiento más próxima (por almacenamiento prolongado en proveedor), en cuyo caso debe despacharse primero.
El WMS debe configurarse para proponer automáticamente el lote de menor fecha de vencimiento disponible al momento de cada despacho a producción.

## 5.2 KPIs de Inventario de Aditivos

### 5.2.1 Fórmulas de los KPIs Principales

Rotación de Inventario (RI): $$RI = \frac{\text{Consumo en el período}}{\text{Stock promedio}}$$
Ejemplo: Si en el año se consumieron 12.000 kg de sorbato de potasio y el stock promedio fue 1.500 kg → RI = 12.000 / 1.500 = 8 rotaciones/año → 1 rotación cada 45,6 días.

Días de Inventario (DI): DI = (Stock promedio / Consumo diario promedio) = 365 / RI
Ejemplo: DI = 365 / 8 = 45,6 días → Se tiene aproximadamente mes y medio de inventario.

Stock de Seguridad (SS): $$SS = Z \times \sigma_d \times \sqrt{L}$$
Donde: Z = factor de nivel de servicio (Z = 1,65 para 95 % de nivel de servicio); σ_d = desviación estándar de la demanda diaria (kg/día); L = lead time del proveedor en días.
Ejemplo: σ_d = 15 kg/día; L = 14 días; nivel de servicio 95 % → SS = 1,65 × 15 × √14 = 1,65 × 15 × 3,742 = 92,6 kg ≈ 93 kg

Punto de Reorden (PR): PR = (Consumo diario promedio × L) + SS
Ejemplo: Consumo diario = 33 kg; L = 14 días; SS = 93 kg → PR = (33 × 14) + 93 = 462 + 93 = 555 kg
→ Cuando el stock disponible desciende a 555 kg, se genera automáticamente la orden de compra.

Stock Máximo (SM): SM = PR + EOQ (o PR + Lote Mínimo de Compra)
La EOQ (Economic Order Quantity / Cantidad Económica de Pedido) se calcula como:
EOQ = √(2 × D × S / H)
Donde: D = demanda anual en kg; S = costo de colocar una orden ($); H = costo de mantener un kg por año ($).
Ejemplo: D = 12.000 kg/año; S = 150 $; H = 0,80 $/kg·año → EOQ = √(2 × 12.000 × 150 / 0,80) = √(3.600.000 / 0,80) = √4.500.000 = 2.121 kg ≈ 2.100 kg


> [!info]+ `TAB-015`
 – KPIs de Inventario de Aditivos: Valores de Referencia

| KPI | Fórmula | Meta | Alerta Amarilla | Alerta Roja | Frecuencia Revisión |
| --- | --- | --- | --- | --- | --- |
| Rotación de inventario | Consumo período / Stock promedio | ≥ 8/año | 5 – 7/año | < 5/año | Mensual |
| Días de inventario | 365 / Rotación | 30 – 45 días | 46 – 60 días | > 60 días | Mensual |
| Exactitud de inventario | (Stock WMS – Stock físico) / Stock WMS | ≥ 99,5 % | 98 – 99,4 % | < 98 % | Semanal / inventario físico |
| Nivel de servicio | Órdenes sin desabasto / Órdenes totales | ≥ 99 % | 97 – 98,9 % | < 97 % | Semanal |
| % Vencimientos | Kg vencidos / Kg totales consumidos | < 0,1 % | 0,1 – 0,5 % | > 0,5 % | Mensual |
| Costo de almacenamiento | Costo total almacén / Kg totales almacenados | Benchmark sector | +10 % benchmark | +20 % benchmark | Trimestral |
| Cumplimiento FEFO | Despachos FEFO correcto / Despachos totales | 100 % | 98 – 99,9 % | < 98 % | Mensual |

## 5.3 Toma Física de Inventario

- Inventario cíclico (cycle counting): Los aditivos se clasifican en ABC por valor de consumo anual. Los del grupo A (top 20 % de ítems = 80 % del valor) se cuentan semanalmente; grupo B, mensualmente; grupo C, trimestralmente.
- Inventario general: Una vez al año, preferiblemente en coincidencia con cierre fiscal. Se congela el almacén durante 4 – 8 horas.
- Metodología: Conteo ciego (blind count) → El contador no conoce el stock teórico del WMS al momento de contar. Se registra en planilla física. Luego se coteja con WMS.
- Tolerancia de diferencia: ≤ 0,5 % en peso para aditivos en polvo (por pérdidas de manipulación, higroscopicidad, polvo en embolsado). ≤ 0,1 % para aditivos líquidos. Diferencias mayores requieren investigación documentada.
- Conciliación y ajuste: Las diferencias reconciliadas se ajustan en el WMS mediante un movimiento de tipo AJUSTE-INVENTARIO con aprobación del Jefe de Almacén y QC.

# 6. SISTEMA DE TRAZABILIDAD

La trazabilidad (traceability) en la industria alimentaria se define como la capacidad de seguir el rastro, a través de todas las etapas de producción, transformación y distribución, de un alimento, un pienso, un animal destinado a la producción de alimentos o una sustancia destinados a ser incorporados en alimentos o piensos o con probabilidad de serlo (Reglamento CE 178/2002, Art. 3.15). En el contexto de los aditivos alimentarios, esto implica poder responder en < 4 horas a la pregunta: ¿en qué productos finales se usó el lote X del aditivo Y?

## 6.1 Trazabilidad hacia Adelante (Forward Traceability)

Permite rastrear desde el lote del aditivo hacia los productos finales en los que fue incorporado y los clientes que los recibieron. La cadena completa es:

Lote del Proveedor (LOP) → Lote Interno (CLI) → Orden de Producción (OP) → Lote de Producto Terminado (LPT) → Orden de Despacho (OD) → Cliente Final


> [!info]+ `TAB-016`
 – Registros Requeridos para Trazabilidad hacia Adelante

| Documento/Registro | Información Clave | Sistema de Registro | Tiempo Retención |
| --- | --- | --- | --- |
| Registro de Recepción (REG-REC-001) | CLI, LOP, proveedor, cantidad, fecha, estado | WMS + papel (firmado) | 5 años |
| Informe de Resultado QC (IRQ-001) | CLI, análisis realizados, resultados, decisión, responsable | LIMS + papel | 5 años |
| Registro de Liberación (REG-LIB-001) | CLI, fecha liberación, aprobador | WMS + papel | 5 años |
| Solicitud de Aditivo a Producción (SAD-001) | CLI, CAI, cantidad, OP destino, fecha, solicitante | WMS + papel | 5 años |
| Registro de Pesaje/Dosificación (RPD-001) | CLI, CAI, peso real dosificado, OP, fecha, hora, operario | WMS + papel | 5 años |
| Registro de Producción (RP-001) | OP, LPT, línea, cantidad producida, aditivos usados con CLI | ERP + papel | 5 años |
| Registro de Despacho de PT (RD-001) | LPT, cliente, cantidad, fecha, transporte, temperatura | ERP + papel | 5 años |
| Acta de Retiro (AR-001) – si aplica | LPT afectados, CLI origen, alcance del retiro, destino del material | ERP + papel | 10 años |

## 6.2 Trazabilidad hacia Atrás (Backward Traceability)

Permite, a partir de un lote de producto terminado con problema, identificar todos los aditivos incorporados y sus orígenes. La consulta inversa en el WMS/ERP debe poder resolverse en < 4 horas desde la activación de la alerta.

Lote PT (LPT) → OP → CLIs de aditivos usados → LOPs de proveedores → País de Origen → Fecha de Fabricación del aditivo → Lote(s) de PT afectados → Clientes receptores

### 6.2.1 Ejercicios de Simulación de Trazabilidad

Los simulacros de trazabilidad (mock traceability exercises) deben realizarse con la siguiente frecuencia y procedimiento:
- Frecuencia: Mínimo 2 simulacros al año (1 de trazabilidad hacia adelante, 1 hacia atrás).
- Activación: El coordinador de calidad selecciona aleatoriamente un CLI o un LPT sin previo aviso al equipo.
- Meta de tiempo: Respuesta completa (identificación del 100 % de LPTs o CLIs relacionados) en < 4 horas.
- Meta de completitud: 100 % de los lotes relacionados identificados; 0 % de falsos positivos o negativos.
- Informe post-simulacro: Documento IST-### con tiempo real empleado, identificación de brechas, plan de acción correctiva.

## 6.3 Sistema de Registro

### 6.3.1 Sistema Digital – WMS + ERP

- WMS (Warehouse Management System): Gestiona todos los movimientos dentro del almacén (recepciones, transferencias, despachos, ajustes de inventario, bloqueos de calidad). Debe integrarse con el ERP corporativo mediante interfaz en tiempo real.
- ERP: Gestiona órdenes de producción, fórmulas maestras (BOM – Bill of Materials), despacho de producto terminado y relación con clientes. La vinculación CLI → OP → LPT → Cliente es la columna vertebral de la trazabilidad.
- LIMS (Laboratory Information Management System): Gestiona resultados de análisis QC; vincula CLI con resultados analíticos y decisiones de liberación.
- Integración de sistemas: WMS ↔ ERP ↔ LIMS mediante API en tiempo real o mediante intercambio de archivos cada 15 minutos como máximo.

### 6.3.2 Sistema Manual (Respaldo)

En caso de fallo del sistema digital, debe existir un procedimiento de contingencia documentado que permita continuar operaciones con registros en papel, los cuales deben ser digitalizados en el sistema central en las siguientes 24 horas una vez restablecida la conectividad.


> [!info]+ `TAB-017`
 – Arquitectura del Sistema de Trazabilidad Digital

| Capa | Sistema | Función Principal | Integración | Backup |
| --- | --- | --- | --- | --- |
| Almacén | WMS | Gestión de movimientos, stocks, ubicaciones, cuarentena | ↔ ERP (stock) ↔ LIMS (calidad) | Base de datos replicada; respaldo en papel |
| Producción | ERP / MES | Fórmulas, OPs, consumos de ingredientes, LPT | ↔ WMS (solicitudes) ↔ Despacho (ventas) | Servidor espejo; formularios papel |
| Laboratorio | LIMS | Resultados QC, certificados internos, decisiones de liberación | ↔ WMS (bloqueo/liberación) ↔ ERP (calidad PT) | Exportación diaria a NAS |
| Despacho / Ventas | ERP / TMS | Relación LPT – cliente – envío | ↔ ERP (inventario PT) ↔ LIMS (certificados) | Respaldo nube + papel |
| IoT Ambiental | SCADA / Dashboard | Temperatura, HR, alertas en tiempo real | ↔ WMS (condición almacén) ↔ QC (alertas) | Datalogger local autónomo |

# 7. GESTIÓN DE NO CONFORMIDADES

Una no conformidad (non-conformity) en el almacén de aditivos es cualquier desviación de los requisitos especificados, ya sea en las propiedades del aditivo, en las condiciones de almacenamiento, en los procesos documentados o en los parámetros ambientales. La gestión sistemática de no conformidades no solo resuelve el problema puntual, sino que alimenta el ciclo de mejora continua (PDCA).

## 7.1 Categorías de No Conformidades


> [!info]+ `TAB-018`
 – Clasificación de No Conformidades en Almacén de Aditivos

| Categoría | Código NC | Descripción | Impacto Potencial | Acción Inmediata |
| --- | --- | --- | --- | --- |
| Aditivo vencido | NC-VEN | Fecha de vencimiento superada; producto en stock | Uso accidental en producción; no conformidad del PT | Bloqueo WMS inmediato; retiro físico de estantería; etiqueta roja RECHAZADO |
| Aditivo en mal estado | NC-EST | Apelmazamiento, cambio de color, olor atípico, contaminación visible | Pérdida de funcionalidad; contaminación del producto | Bloqueo; muestreo especial; QC decide disposición |
| Desviación de temperatura | NC-TEM | Temperatura fuera del rango especificado por > 2 horas | Degradación de aditivos sensibles al calor/frío | Verificar integridad de los aditivos afectados; QC realiza análisis de estabilidad |
| Desviación de HR | NC-HR | Humedad relativa > límite por > 4 horas | Apelmazamiento, absorción de humedad, crecimiento microbiano | Activar deshumidificadores de emergencia; inspección visual de todos los aditivos |
| Error de ubicación | NC-UBI | Aditivo almacenado en ubicación incorrecta (incompatibilidades) | Contaminación cruzada; deterioro acelerado | Relocalizar inmediatamente; verificar estado del aditivo afectado |
| Error de etiquetado | NC-ETI | Etiqueta incorrecta, ilegible o faltante | Confusión de aditivos en producción; error de dosificación | Bloquear; reverificar identidad por QC antes de re-etiquetar |
| Discrepancia de inventario | NC-INV | Diferencia > tolerancia entre stock WMS y físico | Incertidumbre en disponibilidad; riesgo de desabasto o sobrestock | Investigación de causa raíz; ajuste documentado con aprobación |
| Rechazo en recepción | NC-REC | Aditivo rechazado por QC en análisis o inspección | Potencial uso de material fuera de especificación | Devolución al proveedor o disposición final según procedimiento |
| Plagas en almacén | NC-PLA | Evidencia de roedores, insectos u otras plagas | Contaminación física y microbiológica de aditivos | Activar plan de control de plagas; inspección 100 % de aditivos expuestos |

## 7.2 Procedimiento de Gestión de No Conformidades

### 7.2.1 Diagrama de Flujo: Gestión de NC


> [!info]+ `FIG-004`
 Detección de NC → Registro en sistema (formulario NC-001) → Bloqueo inmediato del lote/área afectada → Notificación a QC y Jefe de Almacén → Investigación de causa raíz (metodología 5 Por qués o Ishikawa) → Evaluación de impacto → ¿Afecta a producto terminado? SÍ → Activar protocolo de retiro preventivo. NO → Disposición del material afectado (reproceso/destrucción/devolución) → Acción correctiva y preventiva (CAPA) → Implementación → Verificación de eficacia → Cierre de NC → Registro en base de datos de NCs → Análisis de tendencias mensual → FIN

## 7.3 Retiros de Mercado (Market Withdrawal / Recall)

> [!example]+ **Clases de Retiro de Mercado (Recall)**
> - 🔴 **Clase I – CRÍTICO**: Riesgo real para la salud → < 24 h + notificación ARCSA
> - 🟠 **Clase II – ALTO**: Incumplimiento normativo → < 48 h
> - 🟡 **Clase III – MODERADO**: Defecto de calidad → < 72 h


Un retiro de mercado (recall) puede activarse cuando se confirma o sospecha que un lote de aditivo con no conformidad fue usado en producción y el producto terminado ya fue distribuido. El procedimiento debe ser ágil y documentado, cumpliendo los requisitos de ISO 22000:2018 (sección 8.9) y regulaciones locales (ARCSA, en el caso de Ecuador).


> [!info]+ `TAB-019`
 – Clasificación de Retiros según Nivel de Riesgo

| Clase | Nivel de Riesgo | Criterio | Tiempo Respuesta | Alcance |
| --- | --- | --- | --- | --- |
| Clase I | CRÍTICO | Riesgo real para la salud (patógeno, alérgeno no declarado, tóxico) | < 24 horas para comunicación pública | Retiro total del mercado + notificación a autoridad sanitaria (ARCSA) |
| Clase II | ALTO | No conformidad con normativa; posible riesgo a largo plazo | < 48 horas | Retiro de distribuidores + comunicación a clientes directos |
| Clase III | MODERADO | Defecto de calidad sin riesgo para la salud | < 72 horas | Retiro voluntario de puntos de venta; no requiere comunicación pública |

### 7.3.1 Fases del Retiro de Mercado

- DETECCIÓN Y ACTIVACIÓN: El equipo de inocuidad alimentaria (Food Safety Team – FST) decide la activación. Se documenta en el formulario RECALL-ACTIVACIÓN-001. Se designa al Coordinador de Retiro.
- INVESTIGACIÓN: El FST analiza el alcance mediante consulta al sistema de trazabilidad (identificación de todos los LPTs que contienen el CLI del aditivo no conforme) y de los clientes que los recibieron.
- IDENTIFICACIÓN DEL ALCANCE: Listado completo de LPTs afectados, cantidades, destinos geográficos, fechas de distribución y stock disponible en almacenes externos.
- COMUNICACIÓN: Notificación escrita a los clientes afectados; según clase, notificación a ARCSA y comunicación pública. Designar portavoz único.
- RECUPERACIÓN Y DISPOSICIÓN: Recuperar el producto del mercado. Cuantificar recuperación real vs. total despachado. Disposición final (destrucción certificada, desnaturalización, reproceso si aplica).
- CIERRE Y LECCIONES APRENDIDAS: Informe final de retiro. Análisis de causa raíz. Plan de mejora para prevenir recurrencia. Comunicación a alta dirección y, si aplica, a organismos certificadores (BRC, FSSC 22000, IFS).

# 8. DESPACHO A PRODUCCIÓN

El proceso de despacho (dispatch / issuing) de aditivos a producción es el último eslabón del ciclo de almacenamiento. Su gestión correcta garantiza que el ingrediente correcto, en la cantidad exacta, del lote adecuado (respetando FEFO) llegue al punto de uso en el momento preciso. Cualquier error en esta etapa puede traducirse directamente en desviaciones de fórmula del producto terminado.

## 8.1 Flujo del Proceso de Despacho


> [!info]+ `FIG-005`
 – Diagrama de Flujo: Despacho de Aditivos a Producción
Inicio → Producción emite Solicitud de Aditivos (SAD-001) con OP, aditivo, cantidad, fecha → Jefe de Producción aprueba SAD → SAD llega a Almacén → Almacenero verifica disponibilidad en WMS → ¿Hay stock suficiente de lote aprobado? NO → Alerta a Planificación y Compras. SÍ → WMS propone lote FEFO → Almacenero ubica físicamente la paleta → Pesa la cantidad solicitada en balanza calibrada → ¿Peso correcto (±0,1 %)? NO → Repesa. SÍ → Imprime etiqueta de despacho con CLI + OP → Lleva aditivo al área de dosificación o entrega a operario de producción → Operario de producción firma recepción en SAD → Almacenero registra salida en WMS → Sistema actualiza stock automáticamente → FIN

## 8.2 Procedimiento de Picking

- El picking (selección física) debe realizarse siguiendo estrictamente el lote propuesto por el WMS (FEFO). Si el operario detecta que el lote sugerido tiene algún problema visible (envase dañado, etiqueta ilegible), debe notificar a QC ANTES de proceder con otro lote.
- Para aditivos de alta potencia (conservantes, edulcorantes de alta intensidad, colorantes), el pesaje debe realizarse en balanza de precisión certificada, con resolución ≤ 1 g, y debe ser verificado por un segundo operario (sistema de doble verificación, double-check).
- Los aditivos en polvo deben despacharse con el mínimo de manipulación para reducir exposición al polvo. Usar recipientes plásticos etiquetados y tapados.
- Los aditivos líquidos se miden en recipientes volumétricos calibrados; confirmar cantidad por pesaje (peso = volumen × densidad del aditivo).

## 8.3 Trazabilidad en el Despacho


> [!info]+ `TAB-020`
 – Registro de Despacho de Aditivo a Producción (SAD-001)

| Campo del Registro | Descripción | Ejemplo |
| --- | --- | --- |
| N° Solicitud | Número correlativo único de la solicitud | SAD-2024-03215 |
| Fecha y Hora Solicitud | Cuándo se emitió la solicitud | 2024-03-15 08:30 |
| Solicitante | Operario / Jefe de producción que solicita | Luis Romero – Jefe Turno A |
| Orden de Producción (OP) | Número de la orden de producción destino | OP-2024-0842 |
| Producto a Elaborar | Nombre del PT para el que se requiere el aditivo | Queso Fundido Rebanable 200 g |
| CAI + Nombre Aditivo | Código y nombre completo del aditivo | SF-FOS-0003 – Fosfato Disódico |
| Cantidad Solicitada (kg) | Cantidad requerida según fórmula maestra | 15,500 kg |
| CLI Propuesto WMS | Lote interno propuesto por FEFO | 24-02-10-SF-FOS-0003-001 |
| LPN Paleta | ID de la paleta de la que se extrae el aditivo | PA-2024-0215 |
| Cantidad Despachada (kg) | Peso real medido en balanza calibrada | 15,498 kg |
| Diferencia (kg / %) | Cantidad despachada – solicitada | −0,002 kg / −0,01 % |
| ¿Dentro de tolerancia? | ±0,1 % para aditivos de alta potencia; ±0,5 % para masivos | SÍ |
| Verificador (2° operario) | Nombre y firma del segundo verificador | María Salinas – Op. Almacén |
| Fecha y Hora Entrega | Momento en que producción recibe el aditivo | 2024-03-15 09:10 |
| Receptor en Producción | Quien recibe el aditivo en el área de producción | Roberto Paz – Op. Dosificación |
| Registro WMS | Confirmación de la salida en el sistema | Movimiento #2024-0000421 |

## 8.4 Devoluciones de Producción a Almacén

Si producción devuelve aditivo no utilizado al almacén, se debe:
- Verificar que el envase esté correctamente cerrado y la etiqueta sea legible con el CLI original.
- Pesar el material devuelto y documentar en el formulario DEV-PROD-001.
- Registrar la devolución como movimiento de entrada en WMS con tipo DEVOLUCIÓN-PROD, vinculada al CLI original.
- QC inspecciona el material devuelto: si el envase fue abierto, se evalúa si puede reutilizarse o si debe someterse a análisis adicionales.
- Almacenar en la misma posición del lote original o en ZQ si hay dudas sobre integridad.

# 9. MANEJO DE DESECHOS Y SEGURIDAD INDUSTRIAL

## 9.1 Gestión de Desechos de Aditivos

Los desechos generados en el almacén de aditivos incluyen: aditivos vencidos o rechazados, envases contaminados (sacos, tambores, frascos), residuos de muestreo y material de limpieza contaminado. Su manejo debe cumplir con la normativa ambiental vigente en Ecuador (TULSMA – Texto Unificado de Legislación Secundaria de Medio Ambiente) y el Acuerdo Ministerial 097-A.


> [!info]+ `TAB-021`
 – Clasificación y Disposición de Desechos del Almacén de Aditivos

| Tipo de Desecho | Clasificación | Gestión Requerida | Responsable | Registro |
| --- | --- | --- | --- | --- |
| Aditivos conservantes vencidos (ácidos/sales) | Desecho especial | Empresa gestora autorizada; inertización o disposición en celda de seguridad | SHE + Jefe Almacén | Manifiesto de desechos + certificado gestora |
| Aditivos antioxidantes vencidos (BHA/BHT) | Desecho especial peligroso | Solo gestoras autorizadas para desechos peligrosos; no incineración doméstica | SHE + QC | Manifiesto + certificado de destrucción |
| Nitratos / nitritos vencidos | Peligroso (oxidante clase 5.1 ADR) | Plan especial de disposición: neutralización química controlada por gestora | SHE | Manifiesto especial + informe neutralización |
| Colorantes vencidos (naturales) | Desecho especial no peligroso | Compostaje (si es orgánico puro) o celda de disposición final | SHE + Almacén | Registro de cantidad y fecha |
| Colorantes vencidos (sintéticos) | Desecho especial | Gestora autorizada; no mezclar con orgánicos | SHE | Manifiesto |
| Envases plásticos (sacos PE/PP) | Desecho reciclable / especial | Limpieza triple → entrega a gestora recicladora certificada | Almacén + SHE | Registro de entrega a reciclador |
| Tambores metálicos | Reciclable | Limpieza triple → venta a chatarrero autorizado o devolución al proveedor | Almacén | Registro de venta o devolución |
| Residuos de muestreo (polvos, líquidos) | Especial | Recolección en contenedor específico; gestora autorizada | QC + SHE | Registro laboratorio |

### 9.1.1 Procedimiento de Limpieza Triple para Envases

- Verter el residuo mínimo remanente en el envase destinado a desechos especiales.
- Enjuagar el envase con agua limpia (10 % del volumen), agitar 30 segundos, verter el enjuague en el mismo contenedor de desechos.
- Repetir el paso 2 tres veces (de ahí el nombre 'limpieza triple').
- Dejar escurrir completamente durante 30 minutos.
- Marcar el envase como VACÍO-LIMPIO y segregar para reciclaje o disposición según tipo de material.

## 9.2 Seguridad Industrial en el Almacén de Aditivos

### 9.2.1 Equipos de Protección Personal (EPP) por Zona


> [!info]+ `TAB-022`
 – EPP Requerido por Tipo de Aditivo / Actividad

| Actividad / Aditivo | Guantes | Mascarilla / Respirador | Gafas / Careta | Ropa | Calzado |
| --- | --- | --- | --- | --- | --- |
| Manipulación general (aditivos no peligrosos) | Nitrilo 0,1 mm | FFP1 (polvo) | Gafas de seguridad claras | Bata blanca + cofia | Calzado cerrado antideslizante |
| Manejo de nitratos/nitritos | Nitrilo grueso + forro | Respirador P100 + filtro OV | Careta completa | Traje Tyvek + delantal | Bota de PVC + puntera de acero |
| Manejo de ácidos concentrados (H₃PO₄, ác. cítrico conc.) | Nitrilo grueso | Respirador A2P3 | Careta + gafas químicas | Mandil PVC + Tyvek | Bota de PVC |
| Apertura de sacos en polvo (conservantes, estabilizantes) | Nitrilo estándar | FFP2 (polvo fino) | Gafas selladas anti-polvo | Bata + cofia | Cerrado antideslizante |
| Trabajo en ZA-R (zona refrigerada) | Nitrilo + térmico externo | Barbijo normal | Sin requisito especial | Ropa térmica + bata | Bota impermeable |
| Limpieza de derrames de colorantes | Nitrilo + cubierta algodón | FFP1 | Gafas selladas | Ropa desechable Tyvek | Cerrado impermeable |
| Emergencias / derrames de aditivos peligrosos | Butilo o neopreno grueso | Respirador de cara completa A2B2E2K2P3 | Integrado en respirador | Traje NFPA 1991 o nivel B | Bota de PVC con puntera acero |

### 9.2.2 Plan de Emergencias

- Derrame de aditivo sólido en polvo: Cubrir con paño húmedo para evitar dispersión; aspirar con sistema HEPA; no barrer. Descartar en contenedor de desechos especiales.
- Derrame de aditivo líquido: Contener con absorbente universal (vermiculita, sepiolita); nunca agua para ácidos concentrados. Recoger y depositar en contenedor de desechos peligrosos. Neutralizar el piso con solución de bicarbonato al 5 % en caso de ácidos.
- Incendio de aditivos oxidantes (nitratos): Evacuar el área; no usar agua en chorro directo; notificar a Cuerpo de Bomberos indicando la presencia de oxidantes; usar agua nebulizada desde distancia segura (mínimo 25 m). Nunca intentar combatir el fuego sin equipo especializado.
- Exposición personal a polvo de conservantes o antioxidantes: Retirar a la persona del área; irrigar ojos con agua limpia 15 minutos si hubo contacto ocular; lavado cutáneo con agua y jabón 15 minutos; acudir a médico con la SDS del producto.
- Fallo de sistema de frío en ZA-R: Activar protocolo de mantenimiento de emergencia (< 2 horas de respuesta); si T° supera 15 °C por > 4 horas, segregar todos los lotes afectados y someter a análisis de estabilidad acelerada.

# 10. SOFTWARE, TECNOLOGÍA Y AUDITORÍAS

## 10.1 WMS (Warehouse Management System)

El WMS es el sistema nervioso central del almacén de aditivos. Sus funcionalidades críticas para el contexto de un almacén de ingredientes alimentarios son:


> [!info]+ `TAB-023`
 – Funcionalidades Requeridas en el WMS para Almacén de Aditivos

| Módulo | Funcionalidad | Criticidad para Trazabilidad | Integración Requerida |
| --- | --- | --- | --- |
| Recepción | Registro de CLI, LOP, proveedor, cantidades; asignación automática a cuarentena; impresión de etiquetas | ALTA | ERP (órdenes de compra) + LIMS (envío de muestras) |
| Cuarentena y Calidad | Bloqueo/liberación de lotes; registro de resultado QC; flujo de aprobación | ALTA | LIMS (resultados) + alertas email/SMS |
| Gestión de Ubicaciones | Asignación automática de ubicación por categoría y compatibilidad; mapa digital del almacén | ALTA | RFID / código de barras |
| Control de Stock (perpetuo) | Actualización en tiempo real de cada movimiento; control de negativos; ajustes documentados | ALTA | ERP (MRP / planning) |
| FEFO Automático | Propuesta de lote más próximo a vencer en cada despacho; alertas de lotes próximos al vencimiento (30, 15, 7 días) | CRÍTICA | ERP (despacho a producción) |
| Inventario Cíclico | Generación automática de listas de conteo por clasificación ABC; reconciliación asistida | MEDIA | Dispositivos móviles (tablets/PDA) |
| Dashboard de KPIs | Exactitud de inventario, rotación, FEFO compliance, temperatura (integrado con IoT), alertas | ALTA | IoT (sensores) + BI tool |
| Gestión de No Conformidades | Registro de NCs; flujo de aprobación; generación de CAPAs; seguimiento | ALTA | QMS (sistema de gestión de calidad) |
| Informes de Trazabilidad | Consulta CLI → LPT o LPT → CLI en < 30 segundos; exportación a PDF/Excel | CRÍTICA | ERP + LIMS |
| Retiro de Mercado | Módulo de recall: identificación instantánea de todos los PT afectados por un CLI | CRÍTICA | ERP (despachos) + CRM (clientes) |

## 10.2 Tecnologías de Identificación Automática

### 10.2.1 Código de Barras vs. RFID – Análisis Comparativo


> [!info]+ `TAB-024`
 – Comparativa Código de Barras vs. RFID en Almacén de Aditivos

| Criterio | Código de Barras (Code-128 / QR) | RFID (Radio Frequency ID) | Recomendación |
| --- | --- | --- | --- |
| Costo por etiqueta | $ 0,01 – 0,05 | $ 0,05 – 1,50 (pasiva) / $ 5 – 25 (activa) | Código de barras para etiquetas de lote |
| Costo de infraestructura | Bajo (lectores ópticos $ 50 – 500) | Alto (antenas, lectores, middleware $ 5.000 – 50.000) | RFID para zonas de alta rotación |
| Lectura simultánea múltiple | No (lectura individual) | Sí (hasta 1.000 tags/s) | RFID para inventarios automáticos |
| Requiere línea de visión | Sí (código debe estar expuesto) | No (lee a través de embalaje) | RFID para paletas cerradas |
| Resistencia a humedad/polvo | Baja (etiqueta puede deteriorarse) | Alta (tags con sellado IP67) | RFID para zonas húmedas o con polvo |
| Trazabilidad en tiempo real | Manual (operario debe escanear) | Automática (portales de control) | RFID para seguimiento de paletas |
| Integración con WMS | Estándar; ampliamente compatible | Requiere middleware especializado | Ambas; código de barras primario |
| Recomendación de uso | Etiquetas de lote, envases individuales, documentos | Paletas (LPN), puertas de acceso, control automático de inventario | Sistema híbrido |

## 10.3 IoT para Monitoreo Ambiental

El monitoreo continuo de condiciones ambientales mediante sensores IoT (Internet of Things) es un componente fundamental del sistema de gestión del almacén moderno. Su implementación permite:
- Alarmas en tiempo real: Notificación automática a responsables (SMS, email, aplicación móvil) cuando temperatura o HR superan los límites establecidos.
- Registro continuo: Datos de T° y HR cada 5 – 15 minutos; conservados por 5 años en servidor seguro.
- Trazabilidad de condiciones: Permite demostrar a auditores que las condiciones de almacenamiento se mantuvieron dentro del rango especificado durante toda la vida de cada lote.
- Integración con WMS: Si la T° supera el límite por > 2 horas, el WMS puede bloquear automáticamente todos los lotes del área afectada hasta revisión de QC.

## 10.4 Auditorías

### 10.4.1 Auditorías Internas


> [!info]+ `TAB-025`
 – Plan Anual de Auditorías Internas del Almacén de Aditivos

| Auditoría | Frecuencia | Alcance | Auditores | Registros |
| --- | --- | --- | --- | --- |
| Auditoría de documentación | Mensual | Completitud y actualidad de todos los registros de recepción, QC, despachos, NCs | Coordinador de Calidad | Lista de verificación AC-INT-001 |
| Auditoría de inventario (cíclico) | Semanal (A) / Mensual (B) / Trimestral (C) | Conteo físico vs. WMS; FEFO compliance | Auditor Interno + Almacenero neutro | Planilla de inventario INV-001 |
| Auditoría de condiciones ambientales | Mensual | Revisión de registros de T° y HR; calibración de sensores; acciones ante desviaciones | SHE + QC | REG-AMB-001 |
| Auditoría de compatibilidades | Semestral | Verificación de que los aditivos incompatibles estén separados según mapa de incompatibilidades | QC + Almacén | MAP-INCOMPAT-001 |
| Auditoría de EPP y seguridad | Semestral | Estado de EPP; conocimiento del personal; plan de emergencias vigente; vencimiento de equipos | SHE | REG-SHE-001 |
| Auditoría de trazabilidad (mock recall) | Semestral | Simulacro completo: activar trazabilidad de un CLI o LPT; medir tiempo y completitud | Equipo FST | IST-### (informe simulacro) |
| Auditoría integral del almacén | Anual | Cobertura total: diseño, condiciones, procesos, documentación, KPIs, gestión de NC, tecnología | Auditor Interno Líder + equipo multidisciplinario | Informe AUD-INT-AAAA |

### 10.4.2 Hallazgos Típicos en Auditorías de Almacenes de Aditivos

- Mayor frecuencia: Lotes en cuarentena sin fecha límite de retención establecida (brechas en el proceso de liberación).
- Etiquetas de lote deterioradas o ilegibles en estanterías (falta de programa de revisión periódica de etiquetas).
- Aditivos sin ficha de seguridad (SDS) actualizada en el almacén (falta de control de actualización de documentos SDS).
- Temperatura del datalogger sin verificación de calibración en más de 12 meses.
- Desviaciones de temperatura no registradas formalmente como NC (ausencia de umbral de alerta automatizado).
- Stock de aditivos vencidos sin disposición ejecutada (acumulación pasiva de material no conforme).
- Sin evidencia de ejercicios de trazabilidad realizados en el año en curso.

### 10.4.3 Mejora Continua

Los hallazgos de auditorías, los resultados de KPIs y los análisis de NCs se incorporan al ciclo PDCA (Plan-Do-Check-Act) del sistema de gestión. La revisión mensual del tablero de KPIs del almacén, realizada por el Jefe de Calidad y el Jefe de Almacén, permite identificar tendencias negativas antes de que se conviertan en hallazgos de auditoría o en no conformidades con impacto en el producto.

# 11. MARCO REGULATORIO Y TABLAS DE REFERENCIA TÉCNICA

## 11.1 Regulación Internacional de Aditivos en Lácteos


> [!info]+ `TAB-026`
 – Principales Organismos y Regulaciones Aplicables

| Organismo / Regulación | Alcance Geográfico | Documento Clave | Actualización |
| --- | --- | --- | --- |
| Codex Alimentarius (FAO/OMS) | Global | CODEX STAN 192-1995 (Norma General de Aditivos Alimentarios – GSFA); CODEX STAN 243, 262, 275, 278, 283 | Continua (cada 2 años) |
| EFSA (European Food Safety Authority) | Unión Europea | Reglamento (CE) N° 1333/2008 (aditivos); Reglamento (UE) N° 231/2012 (especificaciones) | Anual |
| FDA (Food and Drug Administration) | EE.UU. | 21 CFR Partes 170-199 (GRAS, aditivos directos, secundarios) | Continua |
| ARCSA (Ecuador) | Ecuador | Normativa Técnica Sanitaria NTS-001 y registros de notificación sanitaria | Variable |
| INEN (Ecuador) | Ecuador | Normas INEN específicas por producto lácteo (NTE INEN 9, 10, 11, 12, 702, 1528, etc.) | Variable |
| JECFA (FAO/OMS) | Global | Monografías de especificaciones; valores de IDA (Ingesta Diaria Admisible) | Por solicitud |
| Mercosur (GMC) | América del Sur | Resolución GMC N° 11/2006 y complementarias | Variable |

## 11.2 Tabla de IDA (Ingesta Diaria Admisible)

La IDA (Acceptable Daily Intake – ADI) es la cantidad de un aditivo alimentario que puede consumirse diariamente durante toda la vida sin riesgo apreciable para la salud, expresada en mg/kg de peso corporal/día. Es establecida por el JECFA (FAO/OMS) con base en estudios toxicológicos, aplicando un factor de seguridad de 100 (10 para variabilidad interespecies × 10 para variabilidad intraespecie).


> [!info]+ `TAB-027`
 – IDA de Aditivos Más Usados en Industria Láctea

| Aditivo | E-N° | IDA (mg/kg pc/día) | Fuente | Restricción Especial |
| --- | --- | --- | --- | --- |
| Ácido sórbico / Sorbatos | E-200/202/203 | 0 – 25 | JECFA / EFSA | Ninguna especial |
| Ácido benzoico / Benzoatos | E-210/211 | 0 – 5 | JECFA | No recomendado en lactantes |
| Nitrato de sodio / potasio | E-251/252 | 0 – 3,7 (como NO₃⁻) | EFSA 2008 | Uso muy controlado en lácteos |
| Nitrito de sodio / potasio | E-249/250 | 0 – 0,07 (como NO₂⁻) | JECFA | Margen de seguridad estrecho |
| Natamicina | E-235 | 0 – 0,3 | JECFA | Solo uso superficial en quesos |
| Nisina | E-234 | 0 – 33.000 UI/kg pc | JECFA | No establecida en mg (se expresa en UI) |
| Alginatos | E-400 a 405 | No especificada (NS) | JECFA | Sin restricción |
| Carrageninas | E-407 | NS | JECFA | Debate científico sobre degradada (poligeenan); solo carragenina nativa |
| Lecitinas | E-322 | NS | JECFA | Sin restricción |
| Ácido ascórbico | E-300 | 0 – 15 | JECFA | Sin restricción en dosis normales alimentarias |
| BHA | E-320 | 0 – 0,5 | JECFA 2011 | Restringido o prohibido en muchos países |
| BHT | E-321 | 0 – 0,3 | JECFA | Restringido |
| Tartrazina | E-102 | 0 – 7,5 | JECFA | Hiperactividad infantil (adv. UE) |
| Sucralosa | E-955 | 0 – 15 | JECFA 2004 | Sin restricción especial |
| Aspartamo | E-951 | 0 – 40 | JECFA / EFSA | Contraindicado en fenilcetonuria; EFSA 2013 confirmó seguridad |
| Acesulfamo K | E-950 | 0 – 9 | JECFA | Sin restricción especial |
| Esteviósidos | E-960 | 0 – 4 (steviol equiv.) | JECFA 2011 / EFSA 2015 | Sin restricción especial |
| Citratos de sodio | E-331 | NS | JECFA | Sin restricción |
| Fosfatos (como P₂O₅ equiv.) | E-338 a 452 | 70 mg/kg pc/día (total PO₄³⁻) | EFSA 2019 | Revisión en curso por EFSA (impacto renal) |

## 11.3 Tabla de Solubilidades de Aditivos Lácteos


> [!info]+ `TAB-028`
 – Solubilidad de Aditivos en Agua, Aceite y Etanol a 20 °C

| Aditivo | En Agua (g/L) | En Aceite vegetal | En Etanol 96 % | Observaciones |
| --- | --- | --- | --- | --- |
| Sorbato de potasio | 1.390 | Insoluble | Poco soluble | Alta solubilidad → dosificación en solución |
| Benzoato de sodio | 660 | Insoluble | Poco soluble | Solución al 20 % p/v estándar |
| Ácido sórbico | 1,6 | Soluble | 275 g/L | Preferir sorbato de K para uso en agua |
| Nitrato de sodio | 880 | Insoluble | Poco soluble | Alta solubilidad; solución al 1 – 5 % para inyección en salmuera |
| Natamicina | < 0,5 | Muy poco soluble | Poco soluble | Suspensión en agua; o dispersión en propilenglicol |
| Nisina | ~12 (pH 2) | Insoluble | Poco soluble | Mejor solubilidad en soluciones ácidas |
| Kappa-carragenina | Soluble calor | Insoluble | Insoluble | Hidratación ≥ 70 °C |
| Goma xantana | Soluble frío y calor | Insoluble | Insoluble | Alta viscosidad en solución acuosa |
| Pectina LM | Soluble calor | Insoluble | Insoluble | Dispersar en azúcar o agua fría antes de calentar |
| Ácido cítrico | 1.470 | Poco soluble | 762 g/L | Muy soluble; preparar soluciones al 50 % |
| Ácido láctico (80 %) | ∞ (miscible) | Poco soluble | Miscible | Solución concentrada; diluir para uso |
| Ácido ascórbico | 330 | Insoluble | 20 g/L | Sensible a oxidación en solución |
| Lecitina de soya (granul.) | Dispersable | Soluble | Soluble | Anfifílica; forma emulsiones |
| Monoglicérido distilado | Insoluble (< 40 °C) | Soluble calor | Soluble calor | Funde a 55 – 75 °C |
| Sucralosa | 283 | Poco soluble | 250 g/L | Alta estabilidad en solución |
| Aspartamo | 10 | Insoluble | Poco soluble | Baja solubilidad; dispersar en polvo finamente molido |
| Citrato de sodio | 720 | Insoluble | Poco soluble | Muy soluble; solución al 30 – 40 % |
| Fosfato disódico | 770 | Insoluble | Insoluble | Solución al 20 % para quesos fundidos |

## 11.4 Tabla de Compatibilidades e Incompatibilidades


> [!info]+ `TAB-029`
 – Incompatibilidades Críticas entre Aditivos (Almacenamiento y Uso)

| Aditivo A | Incompatible Con | Reacción / Riesgo | Separación Mínima |
| --- | --- | --- | --- |
| Nitratos / Nitritos | Ácidos concentrados | Liberación de NO₂ gaseoso (tóxico) | Zona separada (ZMP) |
| Nitratos / Nitritos | Materiales orgánicos inflamables | Riesgo de incendio / explosión | Zona separada (ZMP) |
| Nitratos / Nitritos | Sales de amonio | Reacción exotérmica; explosión | NUNCA ALMACENAR JUNTOS |
| BHA / BHT | Oxidantes fuertes | Oxidación violenta; incendio | Zona separada (ZMP) |
| Ácido ascórbico | Oxidantes; metales (Cu, Fe) | Oxidación irreversible; pérdida de actividad | Envase opaco / sin contacto metales |
| Fosfatos (polifosfatos) | Sales de calcio / magnesio | Precipitación de fosfatos insolubles | No mezclar en seco; separate bins |
| Pectina LM | Calcio libre (iones Ca²⁺) | Gelificación prematura indeseada | No mezclar en seco con sales de calcio |
| Carragenina kappa | Sales de potasio > 0,1 % | Gelificación prematura a T° ambiente | No mezclar en seco |
| Alginatos | Sales de calcio, bario, estroncio | Gelificación inmediata e irreversible | No mezclar en seco |
| Colorantes naturales (antocianinas) | pH > 7 (alcalino) | Cambio de color; degradación (vira a azul/verde) | No almacenar junto a productos alcalinos |
| Colorantes naturales (carotenoides) | Luz UV + oxígeno | Fotodegradación; isomerización (cis/trans) | Envase opaco + inertización N₂ |
| Ácido sórbico | Nitritos (en productos con pH < 6) | Posible formación de mutágenos (etil nitriol) | No usar simultáneamente en la misma fórmula |

## 11.5 Tabla de Dosis Máximas por Producto Lácteo (Codex Alimentarius)


> [!info]+ `TAB-030`
 – Dosis Máximas de Aditivos en Productos Lácteos Seleccionados (mg/kg, a menos que se indique)

| Aditivo (E-N°) | Leche Pasteurizada | Yogur / Leches Fermentadas | Quesos Frescos | Quesos Madurados | Quesos Procesados | Cremas / Mantequilla | Helados |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Sorbato K (E-202) | --- | 1.000 | 1.000 | 1.000 | 2.000 | 1.000 | 1.000 |
| Benzoato Na (E-211) | --- | --- | --- | --- | --- | --- | 500 |
| NaNO₃ (E-251) | --- | --- | --- | 150 | --- | --- | --- |
| Natamicina (E-235) | --- | --- | 1 mg/dm²* | 1 mg/dm²* | 1 mg/dm²* | --- | --- |
| Nisina (E-234) | --- | --- | --- | --- | 12,5 | --- | --- |
| Kappa-carrag. (E-407) | 150 | 5.000 | --- | --- | 5.000 | 5.000 | GMP |
| Pectina LM (E-440) | --- | GMP | GMP | --- | GMP | --- | GMP |
| Lecitina (E-322) | --- | GMP | GMP | GMP | GMP | GMP | GMP |
| MDG (E-471) | --- | GMP | --- | --- | GMP | GMP | GMP |
| Ácido ascórbico (E-300) | 200 | --- | --- | --- | --- | --- | --- |
| Annato (E-160b) | --- | --- | --- | 600 | 15 | 10 | --- |
| Curcumina (E-100) | --- | --- | --- | --- | 100 | --- | --- |
| Sucralosa (E-955) | --- | 400 | --- | --- | --- | --- | 400 |
| Acesulfamo K (E-950) | --- | 350 | --- | --- | --- | --- | 500 |
| Citrato de sodio (E-331) | --- | GMP | GMP | GMP | 40.000 | GMP | GMP |
| Fosfato disódico (E-339ii) | --- | --- | --- | --- | 20.000 | --- | --- |
| SHMP (E-452i) | --- | --- | --- | --- | 9.000 | --- | --- |

GMP = Good Manufacturing Practice (Buenas Prácticas de Manufactura) = Dosis mínima necesaria para el efecto tecnológico deseado.  * Uso superficial, no se detecta a > 2 mm de profundidad. Fuente: Codex Alimentarius GSFA (CXS 192-1995, enmendado 2023) y normas de producto específicas.

# 12. CÁLCULOS TÉCNICOS APLICADOS

Esta sección presenta ejemplos numéricos resueltos paso a paso para las situaciones más frecuentes en el manejo de aditivos en planta de lácteos. Los cálculos han sido validados con parámetros industriales representativos.

## 12.1 Cálculo de Dosis de Sorbato de Potasio en Yogur

Problema: Se desea agregar sorbato de potasio a un yogur batido en la dosis máxima permitida por el Codex (1.000 mg/kg de producto). El lote de producción es de 5.000 kg de yogur. El sorbato disponible tiene una pureza del 99,2 %. ¿Cuántos kg de sorbato debe pesar el operario?

Paso 1: Calcular la cantidad teórica de sorbato de potasio puro necesario:
m_teórica = Dosis (mg/kg) × masa del lote (kg) / 1.000.000 (mg → kg)
m_teórica = 1.000 mg/kg × 5.000 kg / 1.000.000 = 5,000 kg de sorbato puro

Paso 2: Corregir por pureza del producto comercial:
m_real = m_teórica / (pureza / 100) = 5,000 kg / (99,2 / 100) = 5,000 / 0,992 = 5,040 kg

Resultado: El operario debe pesar 5,040 kg de sorbato de potasio comercial al 99,2 % de pureza para alcanzar exactamente 1.000 mg/kg en el lote de 5.000 kg de yogur.

Paso 3: Verificar que no se supera la IDA:
IDA sorbato = 25 mg/kg de peso corporal/día; consumidor adulto tipo 60 kg: IDA total = 25 × 60 = 1.500 mg/día
Si una porción de yogur es 200 g: m_sorbato en porción = 1.000 mg/kg × 0,200 kg = 200 mg/porción
Porciones para alcanzar IDA: 1.500 mg / 200 mg = 7,5 porciones diarias (altamente improbable). Sin riesgo toxicológico.

## 12.2 Cálculo de Dosis de Natamicina para Queso

Problema: Se desea aplicar natamicina por aspersión sobre la superficie de 500 ruedas de queso Gouda de 4 kg cada una. La superficie promedio de una rueda de 4 kg es 1.800 cm². La dosis máxima regulatoria es 1 mg/cm². La solución de aspersión es al 0,2 % p/v (2 g/L) de natamicina activa. ¿Cuántos mL de solución se necesitan?

Paso 1: Calcular la superficie total a tratar:
S_total = 500 ruedas × 1.800 cm²/rueda = 900.000 cm²

Paso 2: Calcular la cantidad de natamicina activa necesaria (a dosis máxima):
m_natamicina = 1 mg/cm² × 900.000 cm² = 900.000 mg = 900 g de natamicina activa

Paso 3: Calcular el volumen de solución al 0,2 % necesario:
0,2 % p/v = 2 g de natamicina / 1.000 mL de solución
V_solución = 900 g / (2 g/1.000 mL) = 900 g × (1.000 mL/2 g) = 450.000 mL = 450 L

Paso 4: Verificar IDA de natamicina (0,3 mg/kg pc/día):
Asumiendo que la natamicina penetra máximo 2 mm y la corteza no se consume: el consumidor efectivamente ingiere < 0,05 mg/porción. IDA para 60 kg: 18 mg/día. Sin riesgo.

## 12.3 Cálculo de Carragenina en Batido de Chocolate

Problema: Una línea produce 10.000 L/h de leche con chocolate. Se desea agregar carragenina kappa a 0,025 % p/v para prevenir la sedimentación del cacao. ¿Cuántos kg de carragenina se necesitan por hora? ¿Y por turno de 8 horas?

Paso 1: Concentración en kg/L:
0,025 % p/v = 0,025 g / 100 mL = 0,25 g/L = 0,00025 kg/L

Paso 2: Cantidad por hora:
m_hora = 0,00025 kg/L × 10.000 L/h = 2,5 kg/h

Paso 3: Cantidad por turno de 8 horas:
m_turno = 2,5 kg/h × 8 h = 20 kg de carragenina por turno

Verificación Codex: Dosis máxima en leche con saborizantes = 150 mg/kg; 0,025 % = 250 mg/kg → SUPERA el límite Codex. Ajustar a dosis máxima: 0,015 % = 150 mg/kg.
Recalculando: 0,00015 kg/L × 10.000 L/h = 1,5 kg/h → 12 kg/turno

## 12.4 Cálculo de Sales Fundentes para Queso Procesado

Problema: Se elabora un queso procesado rebanable con la siguiente fórmula: 70 % queso natural (mezcla de Gouda y Edam), 15 % agua, 5 % proteína de suero, 1,5 % sal, 0,5 % ácido cítrico, 1 % citrato de sodio tribásico + 1 % DSP (fosfato disódico), 6 % grasa vegetal. Lote de 500 kg de producto terminado.

Cálculo de each ingredient:
Queso natural: 500 kg × 0,70 = 350,0 kg
Agua: 500 × 0,15 = 75,0 kg
Proteína de suero: 500 × 0,05 = 25,0 kg
Sal: 500 × 0,015 = 7,5 kg
Ácido cítrico: 500 × 0,005 = 2,5 kg
Citrato de sodio: 500 × 0,01 = 5,0 kg
DSP: 500 × 0,01 = 5,0 kg
Grasa vegetal: 500 × 0,06 = 30,0 kg
Total sales fundentes (citrato + DSP): 5,0 + 5,0 = 10,0 kg = 2 % sobre PT

Verificación regulatoria: Dosis máxima total de sales fundentes en queso procesado (Codex STAN 283): citrato de sodio hasta 40 g/kg; DSP hasta 20 g/kg.
Citrato: 5.000 g / 500 kg = 10 g/kg → OK (< 40 g/kg)
DSP: 5.000 g / 500 kg = 10 g/kg → OK (< 20 g/kg)
Total fósforo (como P₂O₅): DSP (Na₂HPO₄, PM = 142 g/mol; P₂O₅ = 64/142 × 100 = 45,1 %): 5.000 g × 0,451 = 2.255 g de P₂O₅; en 500 kg PT = 4,51 g/kg = 4.510 mg/kg → dentro del límite de EFSA (70 mg/kg pc/día para adulto de 70 kg = 4.900 mg/día total de dieta; una porción de 30 g de queso aportaría 135 mg de P₂O₅).

## 12.5 Cálculo de Stock de Seguridad y Punto de Reorden

Datos para sorbato de potasio:
- Consumo histórico promedio: 33 kg/día
- Desviación estándar de la demanda diaria (σ_d): 8,5 kg/día
- Lead time del proveedor: 14 días
- Nivel de servicio deseado: 97,5 % → Z = 1,96
Stock de Seguridad:
$$SS = Z \times \sigma_d \times \sqrt{L}$$ = 1,96 × 8,5 × √14 = 1,96 × 8,5 × 3,742 = 62,31 kg ≈ 63 kg

Punto de Reorden:
PR = (d_avg × L) + SS = (33 × 14) + 63 = 462 + 63 = 525 kg

Stock Máximo (con EOQ = 2.100 kg ya calculado en sección 5):
SM = PR + EOQ = 525 + 2.100 = 2.625 kg

Interpretación: Cuando el stock de sorbato de potasio descienda a 525 kg, el WMS genera automáticamente una Solicitud de Cotización / Orden de Compra por 2.100 kg al proveedor. El sistema garantiza el 97,5 % de probabilidad de no tener desabasto durante los 14 días que tarda el proveedor en entregar.

# 13. INDICADORES DE GESTIÓN Y TABLERO DE CONTROL

> [!tip]+ **KPIs Clave – Metas del Almacén**
> | Indicador | Meta | Alerta Roja |
> | --- | --- | --- |
> | Exactitud de inventario | ≥ 99,5 % | < 98 % |
> | Cumplimiento FEFO | 100 % | < 98 % |
> | Rotación de inventario | ≥ 8/año | < 5/año |
> | % Vencimientos | < 0,1 % | > 0,5 % |
> | Tiempo respuesta trazabilidad | < 4 h | > 6 h |
> | Nivel de servicio a producción | ≥ 99 % | < 97 % |


## 13.1 Tablero de KPIs del Almacén de Aditivos

El tablero de control (dashboard) consolida los indicadores críticos del sistema en una vista gerencial que permite identificar áreas de mejora y tomar decisiones basadas en datos. La revisión del tablero debe realizarse mensualmente por el Jefe de Calidad, Jefe de Almacén y Gerencia de Operaciones.


> [!info]+ `TAB-031`
 – Tablero de KPIs del Almacén de Aditivos

| Indicador | Fórmula | Meta | Amarillo | Rojo | Responsable | Frecuencia |
| --- | --- | --- | --- | --- | --- | --- |
| Exactitud de inventario (%) | (Stock WMS – \|Diferencias\|) / Stock WMS × 100 | ≥ 99,5 % | 98 – 99,4 | < 98 | Jefe Almacén | Semanal |
| Cumplimiento FEFO (%) | Despachos FEFO correcto / Total despachos × 100 | 100 % | 98 – 99,9 | < 98 | Almacenero / QC | Mensual |
| Rotación de inventario | Consumo período / Stock promedio | ≥ 8/año | 5 – 7,9 | < 5 | Planificación | Mensual |
| Días de inventario | 365 / Rotación | 30 – 45 | 46 – 60 | > 60 | Planificación / Almacén | Mensual |
| Lotes próximos a vencer (< 30 d) (%) | Lotes con VR < 30 d / Total lotes × 100 | < 2 % | 2 – 5 % | > 5 % | QC / Almacén | Semanal |
| % Vencimientos realizados | Kg vencidos / Kg consumidos × 100 | < 0,1 % | 0,1 – 0,5 | > 0,5 | QC / Almacén | Mensual |
| NCs generadas por período | N° de NCs en el período | ≤ 5/mes | 6 – 10 | > 10 | QC | Mensual |
| Tiempo ciclo recepción → liberación (h) | Tiempo entre ingreso y aprobación QC | ≤ 48 h | 49 – 72 h | > 72 h | QC | Por lote / mensual |
| Tiempo respuesta trazabilidad (h) | Tiempo desde activación hasta respuesta completa | < 4 h | 4 – 6 h | > 6 h | QC / IT | Por simulacro |
| Temperatura fuera de rango (h/mes) | Horas con T° fuera de límite / Mes | 0 h | 1 – 4 h | > 4 h | Mantenimiento / SHE | Mensual |
| Nivel de servicio despacho a producción (%) | Solicitudes cubiertas a tiempo / Total × 100 | ≥ 99 % | 97 – 98,9 | < 97 | Almacén / Planificación | Semanal |
| Costo de almacenamiento ($/kg) | Costo total almacén / Kg totales almacenados | Benchmark | +10 % | +20 % | Finanzas / Almacén | Trimestral |

La visualización del tablero debe incluir semáforos de color (verde / amarillo / rojo) para cada KPI, gráficos de tendencia mensual y un campo de comentarios para explicar desviaciones y planes de acción. Se recomienda implementar en herramienta BI (Power BI, Tableau o equivalente) con actualización automática desde el WMS/ERP.

# 14. TABLA DE ESTABILIDAD DE ADITIVOS LÁCTEOS

La estabilidad de un aditivo alimentario (food additive stability) depende de múltiples factores: temperatura, humedad, luz, oxígeno, pH del entorno, presencia de metales, y compatibilidad con otros ingredientes de la fórmula. La siguiente tabla consolida los parámetros de estabilidad para los aditivos más empleados en la industria láctea, permitiendo al equipo técnico tomar decisiones fundamentadas sobre vida útil remanente, condiciones de almacenamiento y potencial reformulación.


> [!info]+ `TAB-032`
 – Estabilidad de Aditivos Lácteos: Resumen Técnico Integral

| Aditivo | E-N° | Estab. Térmica (°C) | Estab. a Luz | Estab. a O₂ | Estab. pH | Mecanismo de Degradación Principal | Indicador de Deterioro |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Sorbato de K | E-202 | Estable hasta 150 °C | Moderada | Oxidación lenta | 3 – 9 | Oxidación del doble enlace diénico; reacción con aminas | Color amarillento; olor a rancio |
| Ác. sórbico | E-200 | Estable hasta 135 °C | Sensible (UV) | Moderada | Amplio | Isomerización cis/trans; polimerización a altas T° | Amarillamiento; pérdida de solubilidad |
| Benzoato Na | E-211 | Estable hasta 120 °C | Estable | Estable | 2 – 8 | Hidrólisis en pH muy ácido; formación de ácido benzoico libre | Precipitados en productos muy ácidos |
| Natamicina | E-235 | Lábil > 50 °C | MUY sensible | Moderada | 4 – 9 | Hidrólisis del lactol; fotodegradación del polieno | Pérdida de actividad antifúngica; color oscuro |
| Nisina | E-234 | Estable en ácido hasta 121 °C | Estable | Estable | Óptimo 2 – 4 | Hidrólisis alcalina; inactivación por proteasas | Pérdida de actividad antimicrobiana |
| Kappa-carragenina | E-407 | Estable hasta 90 °C | Estable | Estable | 4 – 10 (lábil < 3) | Hidrólisis ácida del enlace glicosídico (> 60 °C + pH < 4) | Pérdida de viscosidad y gelificación |
| Goma xantana | E-415 | Estable hasta 120 °C | Estable | Estable | 2 – 12 | Degradación enzimática (xantanasas); ácidos fuertes en caliente | Pérdida de viscosidad en sol. acuosa |
| Pectina HM | E-440i | Estable hasta 85 °C | Estable | Estable | Óptimo 2,5 – 4 | Desmetoxilación enzimática o alcalina (saponificación); hidrólisis ácida | Pérdida del gel; segregación de agua |
| Pectina LM | E-440ii | Estable hasta 85 °C | Estable | Estable | 3 – 7 | Depolimerización por β-eliminación a pH > 7; hidrólisis ácida caliente | Pérdida de gelificación con Ca²⁺ |
| Almidón modificado E-1422 | E-1422 | Estable hasta 135 °C | Estable | Estable | 3 – 9 | Hidrólisis de enlaces éster a pH extremos; retrogradación lenta | Sinéresis (separación de agua) |
| Lecitina de soya | E-322 | Estable hasta 60 °C (en sol.) | Sensible | MUY sensible | Amplio | Oxidación lipídica (ácidos grasos insaturados); hidrólisis enzimática | Olor a rancio; cambio de color a marrón |
| Monoglicérido destilado | E-471 | Estable hasta 120 °C (seco) | Moderada | Moderada | Amplio | Oxidación lipídica; hidrólisis en ambientes húmedos ácidos | Olor a rancio; eleva índice de acidez |
| Ácido ascórbico | E-300 | Lábil > 40 °C en solución | MUY sensible (UV) | MUY sensible | Mejor 4 – 6 | Oxidación a ácido dehidroascórbico → ácido dicetogulónico (irreversible) | Amarillamiento; pérdida del poder reductor |
| α-tocoferol | E-307 | Estable hasta 150 °C (seco) | MUY sensible | Muy sensible | Neutro a ácido | Oxidación de la cadena fitol; fotooxidación | Pérdida del color amarillo; olor a aceite rancio |
| BHA | E-320 | Estable hasta 100 °C | Sensible | Moderada | Amplio | Oxidación del anillo fenólico; sublimación parcial en calor | Pérdida de actividad antioxidante; olor fenólico |
| Annato (Bixina) | E-160b | Sensible > 80 °C | MUY sensible | Sensible | 4 – 7 | Fotoisomerización cis→trans; oxidación del carotenoide | Decoloración; pérdida del tono naranja |
| Beta-caroteno | E-160a | Sensible > 100 °C | MUY sensible | MUY sensible | 5 – 8 | Oxidación del sistema poliénico; fotoisomerización | Decoloración; olor a violeta/alfalfa |
| Sucralosa | E-955 | MUY estable hasta 200 °C | Estable | Estable | 2 – 9 | Muy resistente; hidrólisis lenta en pH < 2 a temperatura elevada | Pérdida mínima de dulzor |
| Aspartamo | E-951 | Lábil > 60 °C | Moderada | Estable (seco) | Óptimo 4 – 5 | Hidrólisis del enlace peptídico → dicetopiperazina (DKP, amarga) | Amargor; pérdida de dulzor |
| Citrato de sodio | E-331 | MUY estable | Estable | Estable | Amplio | Prácticamente inerte en condiciones normales | Sin indicador relevante; comprobar humedad |
| Fosfato disódico | E-339ii | MUY estable (> 850 °C fusión) | Estable | Estable | Amplio | Higroscopia; transformación en fosfato anhidro o hidratado según HR | Apelmazamiento; cambio en solubilidad |

# 15. TABLA DE APLICACIONES POR PRODUCTO LÁCTEO

La siguiente tabla detalla los aditivos autorizados, sus funciones tecnológicas y rangos de uso para cada categoría de producto lácteo. Es una herramienta de referencia rápida para el equipo de desarrollo de productos y para la validación de fórmulas frente a los requisitos regulatorios del Codex Alimentarius y las normativas regionales.


> [!info]+ `TAB-033`
 – Mapa de Aplicaciones de Aditivos en Productos Lácteos

| Producto Lácteo | Función | Aditivos Permitidos Principales | Dosis Típica (%) | Efecto Tecnológico Buscado | Restricciones Clave |
| --- | --- | --- | --- | --- | --- |
| Leche pasteurizada / UHT | Antioxidante | Ácido ascórbico (E-300) | 0,01 – 0,02 | Prevenir oxidación de vitaminas; retardar pardeamiento | No superar 200 mg/kg Codex |
| Leche pasteurizada / UHT | Estabilizante | Carragenina (E-407) | 0,005 – 0,015 | Prevenir separación de grasa; body en leche reducida en grasa | Máx 150 mg/kg; debate sobre carragenina degradada |
| Yogur firme / batido | Estabilizante-gelificante | Almidón modificado E-1422 + pectina LM E-440 | 0,3 – 1,5 / 0,1 – 0,3 | Textura firme, reducir sinéresis, cremosidad | GMP; combinación debe ser declarada |
| Yogur bebible / Kéfir | Estabilizante proteico | Pectina LM (E-440) | 0,1 – 0,4 | Proteger proteínas en pH ácido; prevenir sedimentación | pH < 4,6 necesario para eficacia |
| Yogur bebible / Kéfir | Conservante | Sorbato de K (E-202) | 0,05 – 0,1 | Extender vida útil; control de mohos y levaduras postproceso | Máx. 1.000 mg/kg; no altera microbiota beneficiosa |
| Leche fermentada sabor | Colorante | Carmín E-120; Annato E-160b; Beta-caroteno E-160a | 0,001 – 0,02 | Uniformidad de color; atractivo visual | Carmín: declaración en etiqueta obligatoria (alérgeno) |
| Leche fermentada sabor | Edulcorante | Sucralosa E-955 + Acesulfamo K E-950 (blend) | 0,005 – 0,02 / 0,015 – 0,04 | Dulzor sin calorías; perfil de dulzor más limpio por sinergia | Máximos individuales; declarar en etiqueta |
| Queso fresco / requesón | Conservante | Natamicina E-235 (superficial) | 1 mg/dm² sup. | Control de mohos en superficie | Solo superficial; penetración ≤ 2 mm |
| Queso fresco / requesón | Estabilizante | Goma xantana E-415 + guar E-412 | 0,1 – 0,3 total | Retención de humedad; evitar sinéresis en queso untable | Combinación GMP |
| Queso madurado (cheddar, gouda) | Colorante | Annato / Bixina (E-160b) | Hasta 600 mg/kg | Color naranja-amarillo característico | No en quesos blancos DOP/IGP que prohíben colorantes |
| Queso madurado | Conservante | Nitrato de Na (E-251) + Natamicina E-235 | 150 mg/kg / 1 mg/dm² | NaNO₃: inhibir Clostridium tyrobutyricum; Natamicina: mohos corteza | Solo en quesos de masa cocida de larga maduración |
| Queso procesado rebanable | Sales fundentes | Citrato Na (E-331) + DSP (E-339ii) + SHMP (E-452i) | 0,5-2 / 0,5-1 / 0,2-0,5 | Quelación de Ca²⁺; emulsificación de la grasa; textura elástica | Total sales fundentes ≤ 40 g/kg; pH final 5,5-6,2 |
| Queso procesado untable | Emulsionante | MDG (E-471) + Lecitina (E-322) | 0,2 – 0,5 / 0,1 – 0,3 | Plasticidad; untabilidad; prevenir separación de fases | Declaración en etiqueta obligatoria |
| Crema de leche / nata | Estabilizante-espesante | Carragenina (E-407) + Goma xantana (E-415) | 0,01-0,05 / 0,05-0,15 | Estabilizar emulsión O/W; evitar separación en reposo | Sinergia reduce dosis total necesaria |
| Mantequilla / butter spreads | Antioxidante | Tocoferoles mixtos (E-306) + Palmitato ascorbilo (E-304) | 0,02 – 0,05 total | Prevenir oxidación lipídica; enranciamiento retardado | No reemplaza buenas condiciones de almacenamiento (T° fría) |
| Helados y sorbetes | Estabilizante-emulsionante | LBG E-410 + Goma guar E-412 + MDG E-471 + Lecitina E-322 | 0,1-0,2 / 0,05-0,15 / 0,1-0,3 / 0,05-0,2 | Cuerpo, control cristales de hielo; aireación; derretimiento lento | Combinación GMP; etiquetado declarativo |
| Helados y sorbetes | Colorante | Carmín E-120; Curcumina E-100; Beta-caroteno E-160a | 0,001 – 0,05 | Colores atractivos según sabor | Carmín → alérgeno declarable; limitaciones en productos infantiles |
| Leche en polvo entera | Antioxidante | Tocoferoles (E-306) + Lecitina (E-322) | 0,02-0,05 / 0,2-0,5 | Retardar oxidación lipídica; mejorar reconstitución (instantaneización) | Lecitina mejora humectabilidad del polvo |
| Dulce de leche / cajeta | Estabilizante | Pectina HM (E-440i) + Almidón modificado E-1422 | 0,1-0,3 / 0,5-1,5 | Control de cristalización de lactosa; textura homogénea | Alta T° de proceso (> 100 °C); usar pectina termoestable |
| Bebidas lácteas fermentadas | Sistema conservante combinado | Sorbato K (E-202) + Nisina (E-234) | 0,05-0,1 / 0,001-0,005 | Acción sinérgica: mohos y bacterias gram positivas | Nisina máx. 12,5 mg/kg; no interfiere con cultivos starters |

# 16. TABLA DE REGULADORES POR PAÍS / REGIÓN

El uso de aditivos alimentarios en productos lácteos está sujeto a marcos regulatorios que varían entre países y regiones. Es fundamental que el equipo de Asuntos Regulatorios de la planta mantenga actualizada esta información para garantizar el cumplimiento de los mercados de destino. La siguiente tabla compara los marcos regulatorios de los principales mercados.


> [!info]+ `TAB-034`
 – Marco Regulatorio de Aditivos Lácteos por País / Región

| País / Región | Organismo Regulador | Legislación Clave | Base de Datos / Consulta | Principio de Aprobación | Actualización |
| --- | --- | --- | --- | --- | --- |
| Unión Europea (27 países) | EFSA + Comisión Europea | Reglamento (CE) 1333/2008; Reglamento (UE) 231/2012 (especificaciones) | https://food.ec.europa.eu/safety/food-additives | Lista positiva; dosis máximas por producto; re-evaluación sistemática | Continua; enmendas anuales |
| Estados Unidos | FDA (Food and Drug Administration) | 21 CFR 170-199; GRAS (Generally Recognized as Safe) | https://www.fda.gov/food/food-additives-petitions | Lista positiva + GRAS; sin límites para muchos GMP | Por petición; continua |
| Codex Alimentarius | CCFA (Comité del Codex sobre Aditivos Alimentarios) | CXS 192-1995 (GSFA – Norma General de Aditivos Alimentarios) | https://www.fao.org/fao-who-codexalimentarius | Lista positiva con categorías de alimentos; IDA JECFA | Cada 1-2 años (sesiones CCFA) |
| Ecuador | ARCSA (Agencia Nacional de Regulación, Control y Vigilancia Sanitaria) | NTS 001 (Norma Técnica Sanitaria); Reglamento Sanitario de Alimentos; normas INEN | https://www.controlsanitario.gob.ec | Notificación sanitaria obligatoria; base en Codex + INEN | Variable; adopta progresivamente estándares Codex |
| Colombia | INVIMA (Instituto Nacional de Vigilancia de Medicamentos y Alimentos) | Resolución 2606/2009 (aditivos); Resolución 1506/2011 y actualizaciones | https://www.invima.gov.co | Lista positiva; adopta Codex; algunos aditivos difieren | Variable; actualización periódica |
| Perú | DIGESA / SANIPES | Norma Sanitaria sobre Aditivos Alimentarios (RM 449-2006 y actualizaciones) | https://www.digesa.minsa.gob.pe | Lista positiva basada en Codex; con especificidades locales | Variable |
| Argentina / Brasil (Mercosur) | ANMAT (Arg) / ANVISA (Brasil) / GMC | Resolución GMC 11/2006; Portaria SVS/MS 540/1997 (Brasil); Código Alimentario Argentino | https://www.anmat.gov.ar / https://www.gov.br/anvisa | Lista positiva armonizada Mercosur; algunos divergentes nacionales | Variable; armonización en proceso |
| China | NMPA / NHFPC / Norma Nacional | GB 2760-2014 (Norma Nacional de Higiene para Aditivos Alimentarios) + actualizaciones | https://www.nhc.gov.cn | Lista positiva muy detallada por alimento; más restrictiva que Codex en algunos aditivos | Por revisiones de GB estándares |
| Japón | MHLW (Ministerio de Salud, Trabajo y Bienestar) | Food Sanitation Act; Positive List (Designated Additives) | https://www.mhlw.go.jp | Lista positiva + materias naturales de uso histórico; algunos aditivos Codex no aprobados | Continua; por petición |
| Reino Unido (post-Brexit) | FSA (Food Standards Agency) | UK Retained Law: UK Food Additives Legislation 2022 | https://www.food.gov.uk | Mantiene legislación UE pre-Brexit con actualizaciones nacionales propias | Anual |
| Canadá | Health Canada | Food and Drug Regulations (Division 16); Lists of Permitted Food Additives | https://www.canada.ca/en/health-canada/services/food-nutrition/food-safety | Lista positiva; basada en seguridad + necesidad tecnológica | Continua; por solicitud |
| Australia / Nueva Zelanda | FSANZ (Food Standards Australia New Zealand) | Food Standards Code – Standard 1.3.1 (Food Additives) | https://www.foodstandards.gov.au | Lista positiva; proceso conjunto AU-NZ; adopta parte del Codex | Continua; por propuestas P-series |

## 16.1 Consideraciones Regulatorias para la Exportación desde Ecuador

- Mercado colombiano: Los productos lácteos ecuatorianos exportados a Colombia deben cumplir la Resolución 2606/2009 de INVIMA. Algunos colorantes aceptados en Ecuador pueden estar sujetos a dosis menores en Colombia.
- Mercado europeo: Para exportar a la UE, los productos deben cumplir el Reglamento 1333/2008. El uso de natamicina está permitido en quesos pero el etiquetado debe indicar 'tratado con natamicina (E-235)'. La tartrazina (E-102) y otros colorantes azo requieren el aviso 'puede tener efectos negativos sobre la actividad y la atención en niños'.
- Mercado estadounidense: Los productos deben declarar todos los aditivos con su nombre específico en inglés. El uso de carmín (carmine/cochineal extract) requiere declaración específica como alérgeno potencial.
- Principio de reconocimiento mutuo: Ecuador, como miembro de la OMC, aplica el principio de que las medidas sanitarias basadas en el Codex Alimentarius son presumiblemente conformes al Acuerdo MSF. Sin embargo, cada mercado de exportación puede tener requisitos adicionales.
- Verificación pre-exportación: El equipo de Asuntos Regulatorios debe validar cada fórmula frente a la regulación del mercado destino ANTES del primer despacho. Esta validación debe documentarse en el expediente de producto.

# 17. CLASIFICACIÓN COMPLETA DE ADITIVOS POR FUNCIÓN TECNOLÓGICA

La siguiente tabla presenta la clasificación exhaustiva de aditivos alimentarios utilizados en la industria láctea, organizados por función tecnológica según la nomenclatura del Codex Alimentarius (GSFA CXS 192-1995). Esta clasificación es la base para el sistema de codificación interno (CAI) y para la organización física del almacén.


> [!info]+ `TAB-035`
 – Clasificación Completa de Aditivos en Lácteos por Función (Codex)

| Función Tecnológica | Código CAI | Definición Codex | Ejemplos Principales (E-N°) | Mecanismo General | Categorías de Producto |
| --- | --- | --- | --- | --- | --- |
| Conservadores | CO- | Sustancias que prolongan la vida útil protegiéndo contra deterioro microbiano | E-200 a 213; E-234, 235, 249-252 | Inhibición enzimática microbiana; alteración de membrana celular | Yogur, quesos, leches fermentadas |
| Antioxidantes | AN- | Sustancias que prolongan la vida útil protegiéndo contra oxidación | E-300 a 321 | Captura de radicales libres; reducción de O₂; quelación de metales | Mantequilla, crema, leche en polvo, helados |
| Reguladores de acidez | AC- | Sustancias que alteran o controlan la acidez o alcalinidad | E-260, 270, 296, 330, 331-333, 338-452 | Ajuste de pH; poder tampón; control de reacciones enzimáticas | Quesos procesados, yogur, leches acidificadas |
| Emulsionantes | EM- | Sustancias que facilitan o mantienen la mezcla homogénea de aceites y agua | E-322, 442, 471-476, 481, 482 | Reducción de tensión interfacial O/W o W/O; formación de micelas | Quesos procesados, helados, margarinas lácteas, cremas |
| Espesantes | ET- | Sustancias que aumentan la viscosidad de un alimento | E-400-415, 440, 1400-1450 | Formación de redes de hidrogeles en fase acuosa; interacción con proteínas | Yogur, leches aromatizadas, salsas lácteas, postres |
| Gelificantes | GL- | Sustancias que dan textura mediante formación de gel | E-400, 401, 406, 407, 440, 1400s | Formación de redes poliméricas tridimensionales (físicas o químicas) | Flanes, postres lácteos gelificados, quesos frescos |
| Estabilizantes | ES- | Sustancias que hacen posible mantener el estado fisicoquímico homogéneo de un alimento | E-331-333, 339-341, 400-412, 440 | Quelación; emulsificación; viscosidad; interacción proteínas-polisacáridos | Leche chocolate, yogur bebible, helados, cremas |
| Colorantes | CL- | Sustancias que añaden o restituyen color en un alimento | E-100 a 163 (naturales y sintéticos) | Absorción de luz visible; refracción; pigmentación | Quesos coloreados, yogures, helados, postres |
| Edulcorantes | ED- | Sustancias no azucaradas que se usan para dar sabor dulce | E-420, 421, 950-968 | Estimulación de receptores de dulzor; sin fermentación por microorganismos bucales | Yogur light, helados sin azúcar, leches saborizadas bajas en calorías |
| Potenciadores del sabor | PS- | Sustancias que realzan el sabor o aroma existente del alimento | E-620 a 635 | Potenciación de la percepción umami y de otros sabores básicos | Quesos fundidos, salsas a base de lácteos, sopas con leche |
| Agentes de recubrimiento | AR- | Sustancias que mejoran el aspecto externo o protegen el alimento | E-901 a 912 | Barrera física frente a humedad, O₂ y luz; brillo superficial | Recubrimiento de quesos madurados; tratamiento de corteza |
| Antiapelmazantes | AA- | Sustancias que reducen la tendencia de partículas individuales a adherirse | E-341, 460, 470-470b, 530, 551 | Absorción de humedad superficial; lubricación entre partículas | Quesos rallados, leches en polvo, aditivos en polvo para quesos procesados |
| Agentes espumantes | AE- | Sustancias que facilitan la formación o mantenimiento de la dispersión uniforme de gas | E-999, 465 | Estabilización de interfase gas-líquido; interacción con proteínas | Cremas batibles, leches espumadas, postres con aireación |
| Almidones modificados | ALM- | Almidones tratados física o químicamente para modificar sus propiedades | E-1400 a 1450 | Gelificación a menor temperatura; resistencia al corte y a ciclos freeze-thaw | Yogur, salsas, quesos untables, postres |
| Enzimas (no aditivos stricto sensu) | ENZ- | No clasificadas como aditivos en todos los sistemas; auxiliares tecnológicos en muchos países | Quimosina, lipasas, transglutaminasa, lactasa | Hidrólisis específica de sustratos; coagulación; modificación de textura y sabor | Quesos (cuajo), helados sin lactosa, quesos texturizados |

# 18. INTEGRACIÓN CON BPM, HACCP E ISO 22000

> [!danger]+ **5 Puntos Críticos de Control (PCCs) del Almacén**
> | PCC | Descripción | Límite Crítico |
> | --- | --- | --- |
> | PCC-1 | Análisis QC en recepción | Pureza, identidad y metales dentro de spec |
> | PCC-2 | Control temperatura almacenamiento | T° dentro del rango especificado (IoT) |
> | PCC-3 | Control FEFO / vencimientos | VR > 0 días al momento del despacho |
> | PCC-4 | Verificación de dosis en pesaje | Peso ± 0,1 % (alta potencia) / ± 0,5 % (masivos) |
> | PCC-5 | Estado del lote antes del despacho | Estado = APROBADO en WMS |


El sistema de almacenamiento y trazabilidad de aditivos no opera de forma aislada, sino que es un componente integral del sistema de gestión de inocuidad alimentaria (Food Safety Management System – FSMS) de la planta. Su correcta implementación requiere articulación con las Buenas Prácticas de Manufactura (BPM / GMP), el sistema de Análisis de Peligros y Puntos Críticos de Control (HACCP) y el estándar ISO 22000:2018.

## 18.1 BPM Aplicadas al Almacén de Aditivos

Las BPM (Good Manufacturing Practices – GMP) para almacenes de aditivos alimentarios se derivan del Codex Alimentarius (CAC/RCP 1-1969, rev. 4-2003 y enmiendas) y se concretan en los siguientes requisitos:


> [!info]+ `TAB-036`
 – Requisitos BPM para Almacén de Aditivos

| Área BPM | Requisito Específico | Evidencia Documental | Frecuencia de Verificación |
| --- | --- | --- | --- |
| Personal | Capacitación en manipulación segura de aditivos; higiene personal; uso de EPP; conocimiento de SDS de cada aditivo manipulado | Registro de capacitación (CAP-###); evaluación de competencias | Inducción + anual + ante cambio de función |
| Instalaciones | Superficies lavables, no porosas; iluminación adecuada; drenajes funcionales; control de plagas activo; separación física de incompatibles | Registros de mantenimiento preventivo; registros de fumigación; reportes de inspección | Mensual: plagas y limpieza; anual: infraestructura |
| Equipos y utensilios | Calibración de balanzas y sensores; material inerte (acero inoxidable o plástico food-grade) para recipientes de dosificación; sin maderas en contacto con aditivos | Certificados de calibración; registros de mantenimiento preventivo de equipos | Semestral: calibración; anual: mantenimiento mayor |
| Recepción y almacenamiento | Solo proveedor aprobado; cuarentena obligatoria; FEFO; condiciones específicas por tipo; separación de incompatibles | REG-REC-001; IRQ-###; REG-LIB-001; mapa de incompatibilidades vigente | Cada recepción; mensual: revisión mapa ubicaciones |
| Control de plagas | Programa IPM (Integrated Pest Management); cebos y trampas en perímetro (no dentro del almacén); malla antiinsectos en ventilaciones; inspección mensual | Registros de control de plagas (PLA-###); informe mensual de empresa certificada | Mensual: empresa externa; semanal: inspección interna |
| Limpieza y desinfección | Procedimiento POES (SSOP) para almacén; limpieza después de cada derrame; limpieza general semanal; desinfección mensual | Registros de limpieza y desinfección (POES-ALM-001) | Diario: áreas de alta actividad; semanal: general; mensual: desinfección |
| Trazabilidad | Registro de cada movimiento (entrada, salida, transferencia, ajuste); vinculación CLI → OP → LPT; tiempo de respuesta < 4 h | WMS + registros físicos; informes de simulacros de trazabilidad (IST-###) | Continua (cada movimiento); semestral: simulacro formal |
| Gestión de alérgenos | Separación física de aditivos derivados de alérgenos (lectina de soya, lactosa, derivados de gluten); limpieza verificada antes de cambio de producto | Mapa de alérgenos del almacén; registros de limpieza post-alérgeno | Por lote; auditoría anual de mapa de alérgenos |

## 18.2 HACCP Aplicado al Almacén de Aditivos

El análisis de peligros del almacén de aditivos identifica los peligros potenciales de naturaleza biológica, química y física que pueden afectar la inocuidad del aditivo o, por extensión, del producto lácteo final en el que se incorpora.


> [!info]+ `TAB-037`
 – Análisis de Peligros: Almacén de Aditivos (extracto)

| Etapa del Proceso | Peligro | Tipo (B/Q/F) | Probabilidad (1-3) | Severidad (1-3) | Significativo (P×S) | Medida de Control | ¿PCC? |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Recepción | Aditivo no conforme (pureza insuficiente) | Q | 2 | 3 | 6 – SÍ | Verificación de COA + análisis de laboratorio QC | PCC-1: Análisis QC en recepción |
| Recepción | Aditivo contaminado con metales pesados | Q | 1 | 3 | 3 – SÍ | Análisis de metales en QC; lista de proveedores aprobados | PCC-1 |
| Recepción | Presencia de cuerpos extraños (vidrio, metal) | F | 1 | 2 | 2 – NO | Inspección visual en recepción; limpieza del área | PC (prerrequisito) |
| Almacenamiento | Crecimiento microbiano en aditivos húmedos | B | 1 | 2 | 2 – NO | Control de HR < 65 %; FEFO; análisis micro en QC | PC (prerrequisito) |
| Almacenamiento | Degradación química por T° / luz | Q | 2 | 2 | 4 – SÍ | Control continuo de T° y luz (IoT + inspección visual) | PCC-2: Control T° almacenamiento |
| Almacenamiento | Contaminación cruzada entre aditivos incompatibles | Q | 1 | 3 | 3 – SÍ | Mapa de incompatibilidades; zonificación física; capacitación | PC (prerrequisito avanzado) |
| Almacenamiento | Uso de aditivo vencido | Q | 1 | 3 | 3 – SÍ | FEFO en WMS; alertas de vencimiento; auditoría mensual | PCC-3: Control FEFO / vencimientos |
| Dosificación / pesaje | Error de dosis (sobredosis) | Q | 2 | 2 | 4 – SÍ | Doble verificación; balanza calibrada; WMS propone dosis | PCC-4: Verificación dosis |
| Dosificación / pesaje | Confusión entre aditivos similares (aspecto físico) | Q | 1 | 3 | 3 – SÍ | Etiquetado claro; sistema de colores por categoría; verificación cruzada | PC (prerrequisito) |
| Despacho a producción | Despacho de lote en cuarentena | Q/B | 1 | 3 | 3 – SÍ | Bloqueo en WMS; confirmación de estado antes del despacho | PCC-5: Verificación estado lote |

### 18.2.1 PCCs Identificados y sus Límites Críticos


> [!info]+ `TAB-038`
 – Puntos Críticos de Control (PCCs) del Almacén de Aditivos

| PCC N° | Descripción | Peligro | Límite Crítico | Monitoreo | Acción Correctiva | Verificación | Registro |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PCC-1 | Análisis QC en recepción | Contaminante químico; pureza insuficiente | Pureza ≥ especificación; metales < LMP; ID = referencia | 100 % de lotes analizados antes de liberar | Rechazar lote; aislar en ZRJ; notificar proveedor | Revisión de IRQ mensual; auditoría semestral | IRQ-###; REG-REC-001 |
| PCC-2 | Control temperatura almacenamiento | Degradación de aditivos termolábiles (natamicina, nisina, colorantes) | T° dentro de rango especificado (2-8 °C ó 15-25 °C según aditivo) | Continuo: sensores IoT cada 5 min; visual 2 veces/turno | Segregar lotes afectados; QC evalúa integridad; reparar equipo HVAC | Calibración semestral sensores; revisión anual registros | REG-AMB-001; alertas IoT |
| PCC-3 | Control FEFO / vencimientos | Uso de aditivo vencido (pérdida de eficacia o formación de compuestos de degradación) | Vida útil remanente > 0 días al momento del despacho | WMS: alerta automática a 30, 15 y 7 días; auditoría mensual física | Bloquear lote vencido; retirar de estantería; proceder a disposición final | Auditoría mensual de vencimientos; revisión trimestral de registros | REG-VEN-001; ajustes WMS |
| PCC-4 | Verificación de dosis en pesaje | Sobredosis de conservante o colorante que supere límite máximo regulatorio | Peso despachado dentro de ±0,5 % de la dosis calculada (±0,1 % en alta potencia) | Pesaje con doble verificación; registro firmado por 2 operarios | Repesar; si ya fue dosificado en PT: evaluación de conformidad o retiro | Calibración trimestral balanzas; auditoría semanal de registros SAD | SAD-###; REG-PES-001 |
| PCC-5 | Verificación estado lote antes del despacho | Despacho de lote en cuarentena o rechazado | Estado = APROBADO en WMS al momento del despacho | Verificación en WMS antes de cada despacho; confirmación visual de etiqueta verde | Si lote en estado diferente: no despachar; alertar a QC; investigar cómo llegó el lote a esa posición | Auditoría mensual de registros de despacho vs. estado en WMS | SAD-###; LOG-ESTADO-WMS |

## 18.3 Requisitos ISO 22000:2018 para el Almacén de Aditivos


> [!info]+ `TAB-039`
 – Mapeo de Requisitos ISO 22000:2018 vs. Sistema de Almacén de Aditivos

| Sección ISO 22000:2018 | Requisito Clave | Implementación en Almacén de Aditivos | Evidencia |
| --- | --- | --- | --- |
| 4.1 Conocimiento de la organización | Identificar factores externos/internos que afectan inocuidad | Incluir almacén de aditivos en análisis FODA del FSMS; riesgos de proveedores internacionales | Informe de contexto organizacional |
| 7.2 Competencia | Personal competente en funciones que afecten inocuidad | Capacitación específica en HACCP, BPM, manejo de aditivos, uso de WMS para personal de almacén | Registros de capacitación y evaluación |
| 7.4 Comunicación | Comunicación interna y externa sobre inocuidad | Protocolo de comunicación de NC, retiros y cambios de fórmula; comunicación con proveedores sobre COA | Registros de comunicación; notificaciones ARCSA |
| 8.1 Control operacional | Planificar, implementar, controlar y mantener los procesos | Procedimientos documentados para recepción, cuarentena, FEFO, despacho, gestión de NC | POE-ALM-001 a POE-ALM-010 |
| 8.5.1 Análisis de peligros | Identificar y evaluar peligros en cada paso | HACCP del almacén: peligros biológicos, químicos y físicos asociados a cada aditivo y proceso | Plan HACCP del almacén |
| 8.5.2 PPRs operacionales | Establecer PPRs para controlar peligros no cubiertos por PCCs | Programa de control de plagas; POES de limpieza y desinfección; control ambiental | Programas PPRo documentados y con registros |
| 8.8 Verificación | Planificar actividades de verificación del FSMS | Auditorías internas del almacén; simulacros de trazabilidad; revisión de KPIs; calibración de instrumentos | Plan de verificación anual; informes de auditoría |
| 8.9 Gestión de NC y retiros | Gestionar productos potencialmente inocuos; retirar si es necesario | Procedimiento de retiro activado cuando un CLI con NC fue a producción y el PT llegó al mercado | Procedimiento RECALL-001; simulacros de retiro |
| 9.1 Seguimiento, medición y análisis | Monitorear y medir para evaluar el desempeño | KPIs del tablero de control; revisión mensual gerencial; análisis de tendencias de NCs | Informes mensuales de KPIs; actas de revisión gerencial |
| 10.1 Mejora continua | Mejorar continuamente el FSMS | Análisis de resultados de auditorías, NCs, KPIs y simulacros para identificar oportunidades de mejora | Plan de acción de mejora continua (CAPA-###) |

# 19. PROCEDIMIENTOS OPERATIVOS ESTANDARIZADOS (POE)

Los Procedimientos Operativos Estandarizados (POE / Standard Operating Procedures – SOPs) documentan paso a paso cómo deben ejecutarse las actividades críticas del almacén de aditivos. Su cumplimiento garantiza la consistencia, trazabilidad y seguridad de las operaciones independientemente del operario que las ejecute.

## 19.1 POE-ALM-001: Recepción de Aditivos


> [!info]+ `TAB-040`
 – POE-ALM-001: Recepción de Aditivos Alimentarios

| N° | Actividad | Responsable | Registro | Criterio de Aceptación | Acción si NC |
| --- | --- | --- | --- | --- | --- |
| 1 | Verificar si el proveedor está en la Lista de Proveedores Aprobados (LPA) | Recepcionista | LPA vigente | Proveedor figura en LPA con estado ACTIVO | Rechazar descarga; notificar a Compras y QC |
| 2 | Verificar condiciones del vehículo de transporte: temperatura, limpieza, ausencia de olores atípicos, precintos intactos | Recepcionista + Chofer | REG-VEH-001 | T° dentro del rango especificado; limpieza visual conforme; precintos sin signos de manipulación | Fotografiar; rechazar si T° fuera de rango; cuarentena si duda |
| 3 | Cotejar documentación: factura, guía de remisión, COA, SDS (si aplica), permisos sanitarios | Recepcionista + QC | Checklist REG-REC-001 | Todos los documentos presentes, legibles y coinciden entre sí | Retener material en cuarentena hasta completar documentación |
| 4 | Inspección visual de envases: integridad, etiquetas, sellos, estado general | Recepcionista + QC | REG-REC-001 | Sin daños visibles; etiquetas legibles con lote y vencimiento; sellos intactos | Separar envases dañados; fotografiar; cuarentena del lote completo si > 10 % dañados |
| 5 | Conteo de envases y verificación de peso por muestreo (10 %, mínimo 3 envases) | Recepcionista | REG-REC-001 | Conteo coincide con guía de remisión ±1 unidad; peso por envase dentro de ±0,5 % del declarado | Registrar diferencia; notificar a proveedor; ajustar cantidad ingresada al WMS |
| 6 | Tomar temperatura superficial de envases refrigerados con termómetro infrarrojo calibrado | Recepcionista | REG-REC-001 | Natamicina / Nisina: ≤ 10 °C al ingreso; colorantes refrigerados: ≤ 8 °C | Si T° supera límite: cuarentena + muestreo especial de estabilidad |
| 7 | Registrar el ingreso en WMS: crear CLI, asignar LOP del proveedor, cantidad, fecha, estado CUARENTENA | Recepcionista / WMS | Movimiento WMS + REG-REC-001 físico firmado | CLI generado correctamente; campo LOP completo con número exacto del COA | Verificar datos antes de confirmar; corregir errores antes del guardado |
| 8 | Imprimir etiqueta de cuarentena (código QR + CLI + estado CUARENTENA + fecha vencimiento) | Recepcionista | Etiqueta pegada en cada envase o paleta | Etiqueta legible; datos correctos; pegada firmemente | Reimprimir si etiqueta errónea; no mover material sin etiqueta |
| 9 | Trasladar material a Zona de Cuarentena (ZQ) con transpaleta; ubicar según instrucción WMS | Almacenero | WMS registra ubicación | Material en ZQ con etiqueta visible; no accesible sin autorización QC | Verificar zonificación; no mezclar con material aprobado |
| 10 | Notificar a QC vía sistema / correo: 'Lote CLI-XXXX disponible para muestreo en ZQ' | Recepcionista | Email / notificación WMS | QC confirma recepción de la notificación en ≤ 4 horas hábiles | Si QC no responde en 4 h: escalar a Jefe de QC |

## 19.2 POE-ALM-002: Muestreo para Análisis QC


> [!info]+ `TAB-041`
 – POE-ALM-002: Muestreo de Aditivos en Cuarentena

| N° | Actividad | Responsable | Detalle Técnico | Registro |
| --- | --- | --- | --- | --- |
| 1 | Verificar en WMS que el lote está en estado CUARENTENA | Analista QC | Consultar WMS; imprimir etiqueta de muestra con CLI | Confirmación WMS impresa |
| 2 | Preparar materiales de muestreo: sonda, espátula, frascos estériles, bolsas Zip, formulario de cadena de custodia | Analista QC | Materiales deben estar limpios y secos; esterilización si es para análisis micro | Checklist de materiales de muestreo |
| 3 | Determinar plan de muestreo según norma: ANSI/ASQ Z1.4 o ISO 2859 para lotes > 100 envases; mínimo 3 envases para lotes pequeños | Analista QC | Nivel II, AQL 1.0 para aditivos críticos (conservantes, antioxidantes); AQL 2.5 para estabilizantes y emulsionantes | Plan de muestreo documentado en IRQ |
| 4 | Acceder a ZQ con EPP completo según el tipo de aditivo; seleccionar envases aleatoriamente (no solo los más accesibles) | Analista QC | Aleatorización: numeración correlativa de envases y uso de tabla de números aleatorios o generador digital | Selección registrada en IRQ |
| 5 | Abrir envase seleccionado; tomar muestra con sonda de profundidad completa (no solo superficie) | Analista QC | Sólidos: ≥ 100 g por envase muestreado; líquidos: ≥ 50 mL con pipeta o jeringa estéril; mezclar submuestras de todos los envases | Formulario de cadena de custodia |
| 6 | Etiquetar cada frasco de muestra: CLI, nombre aditivo, fecha/hora, analista, envase de origen | Analista QC | Etiqueta impermeable; tinta indeleble; 2 etiquetas por frasco (exterior + interior en bolsa si aplica) | Etiqueta de muestra QC |
| 7 | Trasladar muestras al laboratorio en condiciones equivalentes a las de almacenamiento (refrigeración si aplica) | Analista QC | Tiempo máximo entre muestreo y análisis: 24 h para análisis fisicoquímico; 2 h para análisis micro | Registro de temperatura de transporte |
| 8 | Volver a cerrar y resellar los envases abiertos; colocar etiqueta de 'MUESTRA TOMADA – FECHA' | Analista QC | Resellado hermético; si el envase no puede resellar adecuadamente: embalar con film stretch y precinto de seguridad | Registro en IRQ |
| 9 | Mantener muestra de reserva (retención): ≥ 50 g de cada lote muestreado, conservada 2 años o hasta el vencimiento del lote más 6 meses | Analista QC / Jefe QC | Almacenar en frigorífico de retención de muestras (T° = 4 ± 2 °C para todas las categorías por uniformidad) | Registro de muestras de retención (RET-###) |

## 19.3 POE-ALM-003: Liberación de Aditivos

- El Jefe de QC revisa el Informe de Resultado QC (IRQ-###) generado por el laboratorio.
- Si todos los parámetros están conformes: el Jefe de QC firma el IRQ con decisión APROBADO.
- El analista QC actualiza el estado del CLI en WMS de CUARENTENA → APROBADO.
- El WMS genera automáticamente una etiqueta de liberación (color verde) para cada paleta del lote.
- El almacenero reemplaza la etiqueta de cuarentena (roja) por la de liberación (verde) en cada paleta.
- El WMS asigna ubicación en ZA (Zona Aprobados) según tipo de aditivo y compatibilidad.
- El almacenero traslada las paletas de ZQ a ZA según instrucción WMS.
- El WMS registra el stock disponible para consumo en producción.
- El Jefe de QC notifica a Planificación la disponibilidad del lote liberado.

## 19.4 POE-ALM-004: Rechazo y Devolución de Aditivos

- El Jefe de QC firma el IRQ con decisión RECHAZADO, especificando el motivo técnico con datos analíticos.
- El WMS actualiza el estado del CLI a RECHAZADO; el sistema bloquea automáticamente el lote.
- El almacenero coloca etiqueta roja RECHAZADO en todas las paletas del lote.
- El Jefe de Calidad emite la Nota de Rechazo (NR-###) y la notificación formal al proveedor por escrito, especificando los parámetros fuera de especificación y adjuntando los resultados del IRQ.
- Las opciones de disposición son: (a) Devolución al proveedor (más común); (b) Destrucción certificada si el material representa un riesgo o no puede ser devuelto; (c) Reproceso o uso en categoría de inferior calidad si técnicamente es factible y está regulatoriamente permitido.
- Si el proveedor acepta la devolución: se programa el retiro del material. El almacenero prepara el material en ZRJ para carga.
- La cantidad devuelta se registra como movimiento DEVOLUCIÓN-PROVEEDOR en WMS, cerrando el CLI.
- Se conserva el IRQ y la NR durante 5 años en el archivo de calidad.
- El departamento de Compras comunica al proveedor las consecuencias contractuales del rechazo (según contrato de suministro vigente).

# 20. GESTIÓN DE PROVEEDORES Y HOMOLOGACIÓN

La calidad del aditivo en el punto de uso en producción depende en gran medida de la calidad del proveedor que lo suministra. Un programa robusto de homologación y evaluación continua de proveedores (supplier qualification and management) reduce drásticamente el riesgo de recepciones no conformes y garantiza la estabilidad del suministro.

## 20.1 Proceso de Homologación de Nuevos Proveedores


> [!info]+ `TAB-042`
 – Proceso de Homologación de Proveedores de Aditivos

| Fase | Actividad | Responsable | Documento Requerido | Criterio de Aprobación |
| --- | --- | --- | --- | --- |
| 1. Solicitud | Proveedor potencial o área de Compras solicita homologación | Compras | Ficha de datos del proveedor; catálogo de productos | Formulario completo presentado |
| 2. Evaluación documental | QC revisa documentación: especificaciones técnicas, COAs históricos, certificaciones (ISO 9001, FSSC 22000, BRC IFS), SDS, certificado de origen, declaraciones de alérgenos, declaraciones de no OGM si aplica | QC + Regulatorio | Dossier técnico completo del proveedor y del producto | Todos los documentos presentes y conformes; certificaciones vigentes |
| 3. Muestra piloto | Proveedor envía muestra del aditivo + COA; QC realiza análisis completo | QC + Laboratorio | Muestra + COA; IRQ interno de la muestra piloto | 100 % de parámetros dentro de especificación; identidad confirmada |
| 4. Auditoría al proveedor (si aplica) | Para proveedores estratégicos (> $ 50k/año o ingredientes críticos): auditoría in-situ o cuestionario de autoauditoría con evidencias | QC + Compras | Informe de auditoría (AUD-PROV-###) o cuestionario completado con evidencias | Puntuación ≥ 75 / 100 en cuestionario de auditoría estandarizado |
| 5. Lote de calificación | Primer lote comercial: inspección reforzada + análisis extendido (incluyendo parámetros adicionales como perfil de impurezas) | QC + Almacén | REG-REC-001; IRQ extendido; SAD de primer uso en producción | Conformidad total; evaluación sensorial y tecnológica del aditivo en producto piloto |
| 6. Inclusión en LPA | Jefe de QC aprueba inclusión del proveedor y el aditivo en la Lista de Proveedores Aprobados (LPA) | QC | LPA actualizada con firma de Jefe de QC; fecha de próxima reevaluación (anual) | Aprobación formal documentada; código de proveedor asignado (PROV-NNNNN) |

## 20.2 Evaluación Continua de Proveedores


> [!info]+ `TAB-043`
 – Criterios de Evaluación Continua de Proveedores de Aditivos

| Criterio | Ponderación (%) | Indicador Medido | Fuente de Datos | Frecuencia |
| --- | --- | --- | --- | --- |
| Calidad del producto | 40 | % lotes aprobados sin observaciones / total lotes recibidos | WMS + IRQ database | Mensual; acumulado anual |
| Calidad documental | 15 | % recepciones con documentación completa al primer intento | REG-REC-001 | Mensual |
| Cumplimiento de especificaciones | 20 | % parámetros dentro del 95 % del límite especificado (no solo dentro de límite) | IRQ; tendencias analíticas | Trimestral; SPC charts |
| Servicio y lead time | 10 | % órdenes entregadas en fecha acordada ±2 días; lead time real vs. comprometido | ERP; órdenes de compra | Mensual |
| Respuesta a no conformidades | 10 | Tiempo de respuesta a NR (días); calidad del 8D / CAPA presentado | NR database; emails proveedor | Por NC; acumulado anual |
| Sostenibilidad y cumplimiento regulatorio | 5 | Vigencia de certificaciones; cumplimiento de declaraciones (alérgenos, OGM, origen) | Dossier proveedor; declaraciones | Anual |

La puntuación total se calcula: Σ (puntaje obtenido en criterio × ponderación). Resultado ≥ 85: Proveedor A (preferente); 70-84: Proveedor B (condicional); < 70: Proveedor C (en observación, plan de mejora o descalificación). La reevaluación formal se realiza anualmente. La descalificación requiere aprobación del Gerente de Calidad y notificación formal al proveedor.

# 21. PLAN DE CAPACITACIÓN DEL PERSONAL DEL ALMACÉN

La efectividad de todos los sistemas descritos en este manual depende en última instancia de la competencia y el compromiso del personal que opera el almacén de aditivos. El plan de capacitación debe cubrir tanto los conocimientos técnicos (qué son los aditivos, sus propiedades, sus riesgos) como las habilidades operativas (cómo usar el WMS, cómo tomar muestras, cómo aplicar FEFO) y la actitud de seguridad alimentaria (por qué cada procedimiento importa).


> [!info]+ `TAB-044`
 – Plan Anual de Capacitación: Personal de Almacén de Aditivos

| Módulo | Contenido | Duración (h) | Frecuencia | Método | Evaluación | Responsable |
| --- | --- | --- | --- | --- | --- | --- |
| M1: Inducción al Almacén | Misión del almacén; layout; zonificación; reglas básicas de BPM; EPP; mapa de emergencias | 4 | Inducción + anual refresco | Presencial + recorrido guiado | Test escrito ≥ 80 % | Jefe de Almacén + SHE |
| M2: Aditivos Alimentarios – Fundamentos | Qué son los aditivos; categorías (conservantes, estabilizantes, etc.); funciones tecnológicas; regulación básica (Codex, ARCSA); IDA; etiquetado | 6 | Anual | Taller presencial + material impreso | Test + caso práctico ≥ 80 % | QC |
| M3: Propiedades y Riesgos de Aditivos | Condiciones de almacenamiento por tipo; incompatibilidades; vida útil; señales de deterioro; lectura de SDS (secciones clave) | 4 | Anual | Presencial + SDS de los aditivos del almacén | Identificación de riesgos en SDS ≥ 80 % | QC + SHE |
| M4: Uso del WMS | Navegación básica; registro de recepciones; consulta de stock; despacho de aditivos; alerta FEFO; cómo leer el estado de un lote; qué hacer si el sistema cae | 6 | Inducción + semestral refuerzo | Práctica en sistema (modo entrenamiento) | Ejercicio práctico supervisado | IT + Jefe de Almacén |
| M5: FEFO y Control de Vencimientos | Concepto FEFO vs. FIFO; cómo el WMS aplica FEFO; qué hacer si el sistema propone un lote con problema; revisión física mensual de vencimientos; documentación de vencidos | 3 | Semestral | Taller práctico en almacén | Ejercicio de picking FEFO supervisado | Jefe de Almacén + QC |
| M6: Trazabilidad en Práctica | Concepto de trazabilidad; cómo leer el CLI; cómo vincular CLI a OP; ejercicio de trazabilidad hacia adelante y hacia atrás en WMS; importancia del registro correcto | 4 | Anual + post-simulacro | Taller + simulacro guiado | Simulacro individual de trazabilidad | QC + IT |
| M7: Gestión de No Conformidades | Qué es una NC; cómo identificarla; cómo reportarla (sistema WMS + formulario físico); bloqueo de lotes; no tomar decisiones unilaterales; importancia del reporte oportuno | 3 | Anual | Presencial + casos reales anonimizados | Resolución de casos prácticos | QC |
| M8: Seguridad Industrial y Emergencias | Riesgos específicos del almacén (polvo, oxidantes, ácidos); uso correcto del EPP; plan de emergencias; primeros auxilios básicos; derrame de aditivos: qué hacer; uso de extintor | 4 | Semestral + post-incidente | Presencial + simulacro de emergencia | Simulacro de evacuación + derrame | SHE |
| M9: Auditorías y Mejora Continua | Qué busca una auditoría; cómo prepararse; evidencias que se necesitan; hallazgos típicos y cómo evitarlos; cultura de mejora continua | 2 | Anual (previa auditoría) | Presencial + revisión de informes anteriores | Simulacro de auditoría interna | QC + Jefe de Almacén |

El cumplimiento del plan de capacitación se monitorea mensualmente. La asistencia mínima requerida es del 100 % para módulos obligatorios (M1, M3, M8) y del 90 % para los demás. Los registros de capacitación (asistencia, evaluaciones, calificaciones) se conservan en el expediente de cada trabajador durante toda su permanencia en el cargo + 2 años adicionales.

# 22. GLOSARIO TÉCNICO

Los siguientes términos tienen definiciones específicas en el contexto de este manual y del sector de aditivos para industria láctea.


> [!info]+ `TAB-045`
 – Glosario de Términos Técnicos

| Término (Español) | Término (Inglés) | Definición |
| --- | --- | --- |
| Aditivo alimentario | Food additive | Cualquier sustancia que normalmente no se consuma como alimento ni se use normalmente como ingrediente característico del alimento, independientemente de su valor nutritivo, cuya adición intencional al alimento con un propósito tecnológico en la fabricación, elaboración, preparación, tratamiento, envasado, empaquetado, transporte o conservación dé lugar o quepa esperar que dé lugar (directa o indirectamente) a que dicha sustancia o sus subproductos se conviertan en un componente de tales alimentos (Codex GSFA). |
| BPM / GMP | Good Manufacturing Practices | Conjunto de principios, normas y procedimientos operativos estandarizados que tienen como objetivo garantizar que los alimentos se fabriquen en condiciones sanitarias adecuadas y con una calidad uniforme. Son prerrequisitos del HACCP. |
| CLI | Internal Lot Code | Código de Lote Interno: identificador único generado por el WMS de la planta para cada lote de aditivo recibido. Permite rastrear toda la historia del lote dentro del sistema. |
| COA | Certificate of Analysis | Certificado de Análisis: documento emitido por el proveedor (o un laboratorio independiente) que certifica los resultados analíticos de un lote específico de aditivo, confirmando que cumple las especificaciones acordadas. |
| ERP | Enterprise Resource Planning | Sistema de Planificación de Recursos Empresariales: software integrado de gestión que cubre finanzas, compras, producción, inventario, ventas y recursos humanos. Se integra con el WMS para trazabilidad completa. |
| FEFO | First Expired First Out | Primera en Vencer, Primera en Salir: principio de gestión de inventario que dicta que el material con la fecha de vencimiento más próxima debe ser el primero en ser despachado o consumido. |
| GSFA | General Standard for Food Additives | Norma General del Codex Alimentarius para Aditivos Alimentarios (CXS 192-1995): establece las condiciones de uso de los aditivos alimentarios en todos los alimentos, ya sean naturalmente elaborados, semielaborados o preelaborados. |
| HACCP | Hazard Analysis and Critical Control Points | Análisis de Peligros y Puntos Críticos de Control: sistema de gestión de inocuidad alimentaria basado en la identificación, evaluación y control de los peligros significativos para la inocuidad del alimento. |
| HLB | Hydrophilic-Lipophilic Balance | Balance Hidrófilo-Lipófilo: valor numérico (0 – 20) que describe el equilibrio entre la parte hidrófila y lipófila de un emulsionante. Determina si favorece la formación de emulsiones O/W (HLB alto) o W/O (HLB bajo). |
| IDA / ADI | Acceptable Daily Intake | Ingesta Diaria Admisible: cantidad de un aditivo que puede consumirse diariamente durante toda la vida sin riesgo apreciable para la salud. Establecida por el JECFA en mg/kg de peso corporal/día, con factor de seguridad de 100. |
| IoT | Internet of Things | Internet de las Cosas: red de sensores y dispositivos físicos conectados a internet que recopilan y comparten datos en tiempo real. En el almacén: sensores de T° y HR con transmisión continua a dashboard. |
| JECFA | Joint FAO/WHO Expert Committee on Food Additives | Comité Mixto FAO/OMS de Expertos en Aditivos Alimentarios: órgano científico internacional que realiza evaluaciones de seguridad de los aditivos alimentarios y establece los valores de IDA y las especificaciones. |
| KPI | Key Performance Indicator | Indicador Clave de Desempeño: medida cuantitativa usada para evaluar el éxito de una organización o actividad en alcanzar sus objetivos. |
| LBG | Locust Bean Gum | Goma de Algarrobo: galactomanano extraído de las semillas del algarrobo (Ceratonia siliqua); estabilizante y espesante con propiedades gelificantes en sinergia con carragenina kappa y agar. |
| LIMS | Laboratory Information Management System | Sistema de Gestión de Información de Laboratorio: software que gestiona los datos, flujos de trabajo y resultados del laboratorio de control de calidad. |
| LOP | Supplier Lot Code | Lote del Proveedor: número de lote asignado por el fabricante del aditivo al lote de producción específico del ingrediente. Figura en el COA y en la etiqueta del envase original. |
| LPN | License Plate Number | Número de Licencia de Paleta: identificador único asignado a cada paleta (unidad logística) en el sistema WMS. Permite gestionar movimientos a nivel de paleta. |
| NC / NCR | Non-Conformity / Non-Conformity Report | No Conformidad / Informe de No Conformidad: incumplimiento de un requisito especificado (normativa, especificación interna, procedimiento). El NCR documenta la NC, su investigación, disposición y acciones correctivas. |
| NR | Rejection Notice | Nota de Rechazo: documento formal emitido por QC al proveedor comunicando el rechazo de un lote de aditivo, con los resultados analíticos que fundamentan la decisión. |
| PCC | Critical Control Point | Punto Crítico de Control: paso en el proceso donde se puede aplicar un control y que es esencial para prevenir o eliminar un peligro para la inocuidad alimentaria o reducirlo a un nivel aceptable. |
| RFID | Radio Frequency Identification | Identificación por Radiofrecuencia: tecnología de identificación automática mediante ondas de radio. En almacenes, permite leer etiquetas (tags) sin línea de visión directa y de forma simultánea. |
| SDS / MSDS | Safety Data Sheet / Material Safety Data Sheet | Hoja de Datos de Seguridad / Ficha de Seguridad del Material: documento de 16 secciones (según GHS/SGA) que provee información sobre las propiedades peligrosas de una sustancia química, medidas de seguridad y respuesta ante emergencias. |
| WMS | Warehouse Management System | Sistema de Gestión de Almacenes: software que optimiza y controla las operaciones de un almacén, incluyendo recepciones, ubicaciones, movimientos, inventarios y despachos. |

# 23. BIBLIOGRAFÍA Y REFERENCIAS NORMATIVAS

## 23.1 Normas y Regulaciones

- Codex Alimentarius Commission. (2023). General Standard for Food Additives (GSFA) – CXS 192-1995 (amended 2023). FAO/WHO. Rome.
- European Parliament and Council. (2008). Regulation (EC) No 1333/2008 of 16 December 2008 on food additives. Official Journal of the European Union.
- European Commission. (2012). Regulation (EU) No 231/2012 of 9 March 2012 laying down specifications for food additives listed in Annexes II and III to Regulation (EC) No 1333/2008. Official Journal of the European Union.
- U.S. Food and Drug Administration. (2024). Food Additives. 21 CFR Parts 170-199. U.S. Government Publishing Office. Washington, D.C.
- ARCSA. (2022). Normativa Técnica Sanitaria NTS-001 para Alimentos Procesados. Agencia Nacional de Regulación, Control y Vigilancia Sanitaria. Ecuador.
- ISO 22000:2018. Food safety management systems — Requirements for any organization in the food chain. International Organization for Standardization. Geneva.
- ISO 45001:2018. Occupational health and safety management systems — Requirements with guidance for use. International Organization for Standardization. Geneva.
- Codex Alimentarius Commission. (2020). General Principles of Food Hygiene – CXC 1-1969 (Rev. 2020). FAO/WHO. Rome.
- INEN. (2014). NTE INEN 9: Leche cruda. Requisitos. Instituto Ecuatoriano de Normalización. Quito.
- INEN. (2012). NTE INEN 1529-1 a 1529-15: Control microbiológico de los alimentos. Instituto Ecuatoriano de Normalización. Quito.

## 23.2 Bibliografía Científica

- Damodaran, S., Parkin, K.L., & Fennema, O.R. (2017). Fennema's Food Chemistry (5th ed.). CRC Press / Taylor & Francis. Boca Raton.
- Imeson, A. (Ed.). (2010). Food Stabilisers, Thickeners and Gelling Agents. Wiley-Blackwell. Oxford.
- Norn, V. (Ed.). (2015). Emulsifiers in Food Technology (2nd ed.). Wiley Blackwell. Chichester.
- O'Brien, R.D. (2009). Fats and Oils: Formulating and Processing for Applications (3rd ed.). CRC Press. Boca Raton.
- Walstra, P., Wouters, J.T.M., & Geurts, T.J. (2006). Dairy Science and Technology (2nd ed.). CRC Press / Taylor & Francis. Boca Raton.
- Branen, A.L., Davidson, P.M., Salminen, S., & Thorngate, J.H. (Eds.). (2002). Food Additives (2nd ed.). Marcel Dekker. New York.
- EFSA. (2019). Re-evaluation of phosphoric acid – phosphates – di-, tri- and polyphosphates (E 338-341, E 343, E 450-452) as food additives and the safety of proposed extensions of use. EFSA Journal, 17(6), 5765.
- JECFA. (2011). Evaluation of certain food additives (Seventy-fourth report of the Joint FAO/WHO Expert Committee on Food Additives). WHO Technical Report Series, No. 966.
- Saltmarsh, M. (Ed.). (2020). Essential Guide to Food Additives (5th ed.). Royal Society of Chemistry. London.
- Ministerio del Ambiente, Agua y Transición Ecológica. (2015). TULSMA – Texto Unificado de Legislación Secundaria del Ministerio del Ambiente. Acuerdo Ministerial 061. Ecuador.

# 24. ANEXOS

## Anexo A: Formulario REG-REC-001 – Registro de Recepción de Aditivos


> [!info]+ `TAB-046`
 – Formulario REG-REC-001 (Modelo)

| Campo | Valor / Descripción |
| --- | --- |
| N° Registro | REG-REC-__________ |
| Fecha de Recepción | _____ / _____ / _____ Hora: _____ : _____ |
| Proveedor | Nombre: _______________________________ Código: PROV-_______ |
| N° Orden de Compra | OC-__________ |
| Nombre del Aditivo | _______________________________ |
| Código Aditivo Interno (CAI) | ___________________ |
| N° Lote Proveedor (LOP) | _______________________________ |
| CLI Asignado (WMS) | _______________________________ |
| Fecha de Fabricación | _____ / _____ / _____ |
| Fecha de Vencimiento | _____ / _____ / _____ |
| Cantidad Declarada en Guía | _________ kg / unidades |
| Cantidad Recibida (pesaje) | _________ kg Diferencia: _________ kg (%: _________) |
| N° de Envases Recibidos | _________ (Tipo: sacos / tambores / frascos / otro: _________) |
| Temperatura de Recepción (refrigerados) | _________ °C Límite: _________ °C ¿Conforme? SÍ / NO |
| Estado de Envases | Conforme □ No conforme □ Observaciones: _______________________________ |
| Documentación Recibida | Factura □ Guía de remisión □ COA □ SDS □ Certificado origen □ Otros: _____ |
| ¿Documentación Completa? | SÍ □ NO □ (faltan: __________________________________) |
| Decisión de Ingreso | Ingresa a cuarentena □ Rechazado en recepción □ |
| Ubicación en Cuarentena | _______________________________ (código WMS) |
| Firma Recepcionista | Nombre: _______________________________ Firma: _______________ |
| Firma Inspector QC (si estuvo presente) | Nombre: _______________________________ Firma: _______________ |
| Observaciones | _______________________________ |

## Anexo B: Mapa de Incompatibilidades para Almacenamiento


> [!info]+ `FIG-006`
 El siguiente mapa de incompatibilidades debe estar impreso en tamaño A1 y fijado en lugar visible dentro del almacén. Actualizar cuando se incorpore un nuevo aditivo. La matriz indica las combinaciones que DEBEN evitarse en el almacenamiento adyacente.


> [!info]+ `TAB-047`
 – Matriz de Incompatibilidades para Almacenamiento (extracto)

| Aditivo A / B | Nitratos/Nitritos | Ácidos Fuertes | Oxidantes | BHA / BHT | Fosfatos + Calcio | Colorantes Naturales | Alérgenos (soya) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Nitratos/Nitritos | --- | ❌ PELIGROSO (NO₂) | ❌ PELIGROSO | ❌ PELIGROSO | ✓ Compatible | ✓ Compatible | ✓ Compatible |
| Ácidos Fuertes | ❌ PELIGROSO | --- | ⚠️ PRECAUCIÓN | ✓ Compatible | ⚠️ Precipita | ⚠️ Degrada | ✓ Compatible |
| Oxidantes (H₂O₂, etc.) | ❌ PELIGROSO | ⚠️ PRECAUCIÓN | --- | ❌ PELIGROSO | ✓ Compatible | ⚠️ Degrada | ✓ Compatible |
| BHA / BHT | ❌ PELIGROSO | ✓ Compatible | ❌ PELIGROSO | --- | ✓ Compatible | ✓ Compatible | ✓ Compatible |
| Ácido Ascórbico | ⚠️ PRECAUCIÓN | ✓ Compatible | ❌ Se oxida | ✓ Compatible | ✓ Compatible | ⚠️ Interfiere color | ✓ Compatible |
| Colorantes Naturales (carotenoides) | ✓ Compatible | ⚠️ Puede degradar | ❌ Degrada | ✓ Compatible | ✓ Compatible | --- | ✓ Compatible |
| Lecitina de Soya (alérgeno) | ✓ Compatible | ✓ Compatible | ⚠️ Se oxida | ✓ Compatible | ✓ Compatible | ✓ Compatible | --- |

❌ = INCOMPATIBLE: SEPARACIÓN FÍSICA OBLIGATORIA (mínimo 5 m o pared/barrera física)

> [!warning] **ADVERTENCIA**
> = PRECAUCIÓN: Separación recomendada; verificar condiciones específicas

✓ = Compatible en almacenamiento normal

## Anexo C: Lista de Verificación para Auditoría de Almacén de Aditivos


> [!info]+ `TAB-048`
 – Checklist de Auditoría Interna: Almacén de Aditivos

| N° | Ítem a Verificar | Fuente Documental | Conforme | NC Menor | NC Mayor | Observaciones |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | ¿Todos los aditivos en ZA tienen etiqueta de liberación vigente? | Etiquetas + WMS | □ | □ | □ |  |
| 2 | ¿Ningún aditivo vencido permanece en ZA (zona aprobados)? | WMS + conteo físico | □ | □ | □ |  |
| 3 | ¿Se aplica FEFO correctamente? (verificar últimos 10 despachos) | SAD + WMS | □ | □ | □ |  |
| 4 | ¿Los sensores de T° y HR tienen calibración vigente (< 12 meses)? | Certificados calibración | □ | □ | □ |  |
| 5 | ¿La temperatura registrada en las últimas 30 días estuvo dentro del rango? | Datalogger / dashboard IoT | □ | □ | □ |  |
| 6 | ¿Los aditivos incompatibles están separados según mapa de incompatibilidades? | Mapa + verificación física | □ | □ | □ |  |
| 7 | ¿La zona de cuarentena tiene aditivos bloqueados en WMS? | WMS + etiquetas | □ | □ | □ |  |
| 8 | ¿La zona de rechazados tiene solo aditivos con estado RECHAZADO? | WMS + etiquetas | □ | □ | □ |  |
| 9 | ¿El personal usa el EPP adecuado según el aditivo que manipula? | Observación directa | □ | □ | □ |  |
| 10 | ¿Los registros de los últimos 30 días de recepción están completos y firmados? | REG-REC-001 | □ | □ | □ |  |
| 11 | ¿Los resultados QC (IRQ) de los últimos 3 meses están archivados? | IRQ database | □ | □ | □ |  |
| 12 | ¿Los despachos SAD de los últimos 30 días están completos y con doble verificación? | SAD-### archivados | □ | □ | □ |  |
| 13 | ¿Los extintores del almacén tienen revisión vigente (< 12 meses)? | Etiqueta extintor | □ | □ | □ |  |
| 14 | ¿Las salidas de emergencia están despejadas? | Inspección física | □ | □ | □ |  |
| 15 | ¿Se realizó al menos un simulacro de trazabilidad en los últimos 6 meses? | Informe IST-### | □ | □ | □ |  |
| 16 | ¿El inventario físico del último mes tuvo exactitud ≥ 99,5 %? | Planilla INV + WMS | □ | □ | □ |  |
| 17 | ¿Las SDS de todos los aditivos almacenados están disponibles en el almacén? | Carpeta/binder SDS | □ | □ | □ |  |
| 18 | ¿El control de plagas del último mes fue ejecutado y documentado? | REG-PLA-### | □ | □ | □ |  |
| 19 | ¿Los registros de limpieza y desinfección del último mes están completos? | POES-ALM-001 | □ | □ | □ |  |
| 20 | ¿Las capacitaciones del personal están al día (módulos obligatorios)? | Registros CAP-### | □ | □ | □ |  |

Resumen: Total ítems: 20 | Conformes: ___ | NC Menores: ___ | NC Mayores: ___ | Puntuación: ___/100
Criterio: ≥ 90 puntos = CONFORME; 75-89 = OBSERVACIÓN; < 75 = NO CONFORME (requiere CAPA urgente)


> [!success] **FIN DEL DOCUMENTO**
> Versión 1.0 · 2024 · ISO 22000:2018 | HACCP | BPM | Codex Alimentarius | ARCSA

Versión 1.0  ·  2024  ·  Conforme a ISO 22000:2018 | HACCP | BPM | Codex Alimentarius | ARCSA

---

> [!info]- **Metadatos del Documento**
> - **Normas**: ISO 22000:2018 · HACCP · BPM · Codex Alimentarius (GSFA CXS 192-1995) · ARCSA NTS-001 · Reglamento (CE) 1333/2008
> - **Tablas**: TAB-001 a TAB-048 (48 tablas)
> - **Secciones principales**: 24 capítulos + Resumen Ejecutivo
> - **Sub-secciones H2**: 63 · **Sub-secciones H3**: 54
> - **Palabras estimadas**: ~23.300
> - **Versión**: 1.0 · 2024
> - **Estado**: Vigente

---

