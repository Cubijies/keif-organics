## Capítulo 05: PCC y HACCP

# Análisis de Puntos Críticos de Control (PCC) en el Uso de Aditivos en Productos Lácteos

**Documento técnico HACCP**  
*Inocuidad alimentaria · Productos lácteos*

> Marco teórico, identificación de peligros, árboles de decisión, límites críticos, monitoreo, acciones correctivas, verificación y trazabilidad para 60 PCC en 12 grupos de aditivos lácteos.

**Marco regulatorio integral:** Codex Alimentarius · FDA 21 CFR · Reglamento UE 1333/2008 · Mercosur · INVIMA · SENASA

*Edición 2024 · Versión 1.0*


# Resumen Ejecutivo

El presente documento constituye un análisis técnico integral de los Puntos Críticos de Control (PCC) asociados al uso de aditivos en productos lácteos, desarrollado conforme a los principios del Codex Alimentarius (CAC/RCP 1-1969) y los marcos regulatorios internacionales de la FDA (21 CFR), la Unión Europea (Reglamento 1333/2008) y el Mercosur (Res. GMC 11/06). El alcance cubre 12 grupos de aditivos de uso frecuente en la industria láctea —conservantes, estabilizantes, emulsionantes, cultivos lácticos, colorantes, fosfatos, gomas, edulcorantes, acidulantes, antioxidantes y aromatizantes— totalizando 60 PCC documentados con identificación única de PCC-001 a PCC-060.

La estructura del documento sigue la secuencia canónica del sistema HACCP, partiendo del marco teórico y análisis de peligros (Capítulos 1 y 2), continuando con el árbol de decisiones para cada aditivo (Capítulo 3), y profundizando en límites críticos, monitoreo, acciones correctivas, verificación y registros (Capítulos 4 al 8). Dos casos prácticos basados en incidentes reales de la industria láctea latinoamericana ilustran la aplicación concreta del sistema (Capítulo 9), y cuatro anexos —glosario, cuadro comparativo regulatorio, checklist de auditoría y bibliografía— complementan el material para uso operativo del equipo HACCP.

Los hallazgos principales destacan que los peligros más críticos asociados a aditivos en lácteos son: formación de benceno por interacción benzoato-ácido ascórbico (PCC-007), presencia de alérgenos no declarados en lecitina de soya (PCC-020), contaminación con Salmonella en hidrocoloides naturales (PCC-011, PCC-036), y sobredosis de edulcorantes con ADI restrictivo como aspartamo (PCC-043). Para cada peligro se establecen límites críticos cuantitativos con referencia regulatoria específica, métodos analíticos validados (HPLC, GC-MS, ICP-MS, ELISA), frecuencias de monitoreo calibradas a la severidad del peligro, y protocolos de acción correctiva predefinidos.

Las recomendaciones generales enfatizan: verificación analítica independiente de los Certificados de Análisis de proveedores (especialmente para aditivos de origen natural), doble verificación de pesajes para aditivos con ADI bajo, implementación de sistemas electrónicos de trazabilidad bidireccional con capacidad de respuesta en menos de 4 horas, programa formal de auditoría a proveedores críticos con frecuencia anual, simulacro anual de retiro de mercado, y capacitación HACCP certificable para todo personal que opere PCC con re-certificación periódica. La implementación efectiva del sistema descrito permite a las empresas lácteas operar en mercados globales con un único sistema documentado de control, reducir significativamente el riesgo de incidentes de inocuidad, y fortalecer la confianza del consumidor en la marca.

# Capítulo 1. Marco Teórico HACCP Aplicado a Aditivos en Productos Lácteos

El sistema de Análisis de Peligros y Puntos Críticos de Control (HACCP, por sus siglas en inglés) representa el paradigma internacional de gestión de seguridad alimentaria adoptado por la Comisión del Codex Alimentarius, la Organización Mundial de la Salud (OMS) y la Organización de las Naciones Unidas para la Alimentación y la Agricultura (FAO). En el sector lácteo, donde los aditivos alimentarios cumplen funciones esenciales como conservación, estabilización, coloración y desarrollo de textura, la aplicación sistemática del HACCP resulta indispensable para prevenir peligros químicos, físicos y biológicos asociados al uso inadecuado de estas sustancias.

Este capítulo establece el fundamento conceptual del documento, articulando los siete principios del Codex Alimentarius con los peligros específicos que los aditivos pueden introducir en productos lácteos. La metodología adoptada integra el marco regulatorio internacional (Codex CXS 1-1969, FDA 21 CFR, Reglamento UE 1333/2008, Mercosur GTA 11) para ofrecer una visión integral que permita a las empresas lácteas operar en mercados globales con un único sistema documentado de control.

## 1.1 Fundamentos del Sistema HACCP y Codex Alimentarius

El sistema HACCP fue originalmente desarrollado en la década de 1960 por la compañía Pillsbury en colaboración con la NASA y el Ejército de los Estados Unidos, con el objetivo de garantizar la inocuidad de los alimentos destinados a los astronautas del programa Apollo. Su éxito llevó a su adopción progresiva por la industria alimentaria mundial y, en 1997, la Comisión del Codex Alimentarius lo formalizó como estándar internacional mediante el documento CAC/RCP 1-1969, Rev. 4. Este documento define el HACCP como un sistema que identifica, evalúa y controla peligros significativos para la inocuidad de los alimentos, organizado en torno a siete principios secuenciales.

En el contexto de los aditivos alimentarios, el HACCP adquiere una dimensión particular. A diferencia de los peligros microbiológicos clásicos asociados a materias primas frescas, los aditivos introducen peligros predominantemente químicos (sobredosis, interacciones, contaminantes residuales) que requieren métodos de detección analítica sofisticada como HPLC, GC-MS o ICP-MS. Por esta razón, el sistema HACCP para aditivos exige una infraestructura de laboratorio de calidad y un sistema de gestión de proveedores más robusto que el requerido para peligros exclusivamente biológicos.

### 1.1.1 Los Siete Principios del Codex Alimentarius

Los siete principios del HACCP constituyen la columna vertebral metodológica del sistema. Cada principio establece una actividad específica que debe documentarse, implementarse y verificarse de manera sistemática. La aplicación de estos principios a los aditivos en productos lácteos requiere adaptaciones específicas que se detallan a continuación:

**Tabla 1.1. Los Siete Principios HACCP y su Aplicación a Aditivos en Lácteos**

| **Principio** | **Descripción Codex**                           | **Aplicación específica a aditivos lácteos**                                                                                                                                                                                                          |
|---------------|-------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| P1            | Realizar un análisis de peligros                | Identificar peligros químicos (metales pesados, dosis excesivas, alérgenos), físicos (cristales, partículas metálicas) y biológicos (contaminación microbiana de cultivos, hongos en hidrocoloides) en cada etapa del proceso de adición de aditivos. |
| P2            | Determinar los puntos críticos de control (PCC) | Establecer PCC en recepción de aditivos, pesaje, disolución, dosificación, tratamiento térmico y almacenamiento del producto final. Un PCC se define cuando una medida preventiva es esencial para controlar un peligro significativo.                |
| P3            | Establecer límites críticos                     | Definir valores cuantitativos verificables: dosis máximas regulatorias (Codex CXS 192-1995), pH, temperatura, pureza química, límites microbiológicos. Cada límite debe ser medible y trazable a una norma reconocida.                                |
| P4            | Establecer un sistema de monitoreo              | Implementar frecuencia de muestreo (continuo, por lote, por turno), métodos analíticos validados (AOAC, ISO, IDF) y equipos calibrados con trazabilidad metrológica certificada.                                                                      |
| P5            | Establecer acciones correctivas                 | Definir protocolos específicos para cada desviación: rechazo de lote, reproceso, dilución, destrucción, retiro de mercado clase I/II/III y comunicación a autoridades sanitarias (INVIMA, FDA, EFSA).                                                 |
| P6            | Establecer procedimientos de verificación       | Auditorías internas programadas, validación de métodos analíticos, análisis de tendencias estadísticas (SPC), pruebas de desempeño con muestras de referencia y revisión por la dirección con frecuencia mínima anual.                                |
| P7            | Establecer documentación y registros            | Formatos de monitoreo, registros de desviación, informes de acción correctiva, trazabilidad completa del aditivo (lote, proveedor, uso, producto final) con tiempo de retención documental mínimo de 2 a 5 años según jurisdicción.                   |

### 1.1.2 Secuencia de Aplicación: Los 12 Pasos del Codex

Antes de aplicar los siete principios, el Codex Alimentarius establece cinco pasos preliminares que conforman, junto con los siete principios, una secuencia de doce etapas. Esta secuencia garantiza que el plan HACCP se desarrolle de manera sistemática, con un equipo multidisciplinario capacitado y con un diagrama de flujo validado que refleje fielmente el proceso real de la planta láctea.

Los doce pasos son: (1) conformar el equipo HACCP con perfiles en química de alimentos, microbiología, ingeniería de procesos y calidad; (2) describir el producto incluyendo composición, aditivos utilizados con su función y concentración, forma de presentación y vida útil; (3) identificar el uso previsto considerando poblaciones sensibles como niños, ancianos, inmunocomprometidos y personas con alergias alimentarias; (4) elaborar el diagrama de flujo del proceso completo, desde la recepción de la leche cruda hasta la distribución del producto terminado; (5) confirmar in situ el diagrama de flujo mediante una verificación física de planta; **(6) realizar el análisis de peligros (Principio 1)**; (7) determinar los puntos críticos de control (Principio 2); (8) establecer los límites críticos (Principio 3); (9) establecer el sistema de monitoreo (Principio 4); (10) establecer acciones correctivas (Principio 5); (11) establecer procedimientos de verificación (Principio 6); y (12) establecer documentación y registros (Principio 7).

En el caso específico de los aditivos lácteos, el paso 2 exige particular rigor: cada aditivo debe documentarse con su número E (Codex), función tecnológica, concentración de uso, límite máximo regulatorio aplicable a la categoría de producto lácteo específica, y la población objetivo del producto. Por ejemplo, un yogur bebible destinado a niños no puede contener aspartamo (E951), prohibido para menores de cuatro años según Codex CXS 72-1981 sobre fórmulas infantiles.

## 1.2 Marco Regulatorio Internacional para Aditivos en Lácteos

La regulación de aditivos alimentarios presenta un mosaico de marcos normativos regionales que, aunque comparten principios comunes basados en la evaluación científica del Comité Mixto FAO/OMS de Expertos en Aditivos Alimentarios (JECFA), difieren en aspectos prácticos como las concentraciones máximas permitidas, las categorías de productos autorizados y los requisitos de etiquetado. Para una empresa láctea con vocación exportadora, la comprensión simultánea de los cuatro marcos regulatorios principales resulta indispensable.

### 1.2.1 Codex Alimentarius (CXS 192-1995)

El Codex Alimentarius, administrado conjuntamente por FAO y OMS, constituye la referencia internacional de mayor aceptación. La Norma General del Codex para Aditivos Alimentarios (CXS 192-1995) establece el Sistema Internacional de Numeración (números E) y define las concentraciones máximas permitidas por categoría de producto. Para productos lácteos, las categorías relevantes incluyen 01.0 (productos lácteos y productos análogos), 01.1 (leche y bebidas lácteas), 01.2 (productos lácteos fermentados), 01.3 (leches condensadas y evaporadas), 01.4 (nata/crema), 01.5 (leche en polvo y nata en polvo), 01.6 (queso y productos análogos) y 01.7 (postres lácteos).

La dosis diaria admisible (ADI) establecida por JECFA es la referencia toxicológica clave. Por ejemplo, el sorbato de potasio (E202) tiene un ADI de 25 mg/kg de peso corporal/día, mientras que el benzoato de sodio (E211) tiene un ADI de 5 mg/kg pc/día. Estos valores ADI, junto con los hábitos de consumo de cada categoría de producto, determinan las concentraciones máximas permitidas en el Codex.

### 1.2.2 Estados Unidos — FDA 21 CFR

La Administración de Alimentos y Medicamentos de los Estados Unidos (FDA) regula los aditivos alimentarios a través del Título 21 del Código de Regulaciones Federales (21 CFR). Los aditivos directos se encuentran en 21 CFR Part 172, los aditivos indirectos en Part 174-178, y las sustancias Generalmente Reconocidas como Seguras (GRAS) en Part 182 y 184. Para los lácteos, los aditivos más comunes como sorbato de potasio, carrageninas y lecitina tienen estatus GRAS, lo que simplifica su uso pero exige documentación científica robusta que sustente este reconocimiento.

La FDA aplica un enfoque de monitorización post-mercado diferente al sistema europeo de autorización previa. Esto significa que las empresas pueden usar aditivos GRAS sin notificación previa, pero deben mantener un expediente científico que sustente la seguridad. Adicionalmente, el 21 CFR 101.100 regula el etiquetado de alérgenos, estableciendo ocho grupos de alérgenos mayores (leche, huevos, pescado, crustáceos, frutos secos, trigo, soya, maní) que deben declararse explícitamente, siendo la lecitina de soya un caso particularmente relevante para productos lácteos.

### 1.2.3 Unión Europea — Reglamento (CE) 1333/2008

La Unión Europea aplica uno de los marcos regulatorios más estrictos y detallados del mundo mediante el Reglamento (CE) 1333/2008 sobre aditivos alimentarios, complementado por el Reglamento (CE) 231/2008 que establece especificaciones de pureza. El Anexo II del Reglamento 1333/2008 contiene la lista comunitaria de aditivos autorizados, organizada por categoría de producto (1 a 16) y por función tecnológica. Para productos lácteos, la categoría 01 contiene subcategorías que reflejan la diversidad del sector: 01.1.1 (leche no fermentada), 01.1.2 (bebidas lácteas), 01.2.1 (leches fermentadas), 01.2.2 (cuajada), 01.4.1 (leche condensada), 01.5.1 (leche en polvo), 01.6 (queso), 01.7 (postres lácteos).

Una característica distintiva del sistema europeo es el principio de 'quantum satis' para muchos aditivos, que permite su uso sin límite numérico siempre y cuando se utilice al nivel mínimo necesario para alcanzar el efecto tecnológico deseado y no represente un peligro para la salud del consumidor. Sin embargo, para aditivos con ADI cuantitativo restrictivo como los colorantes artificiales (tartrazina E102, sunset yellow E110), el reglamento establece límites numéricos estrictos y exige advertencias obligatorias en la etiqueta sobre posibles efectos en la actividad y atención de los niños.

### 1.2.4 Mercosur y Latinoamérica

El Mercado Común del Sur (Mercosur) armoniza la regulación de aditivos a través del Grupo Técnico Aditivos (GTA) del Subgrupo de Trabajo No. 3, cuyas recomendaciones se materializan en las Resoluciones GMC. El Reglamento Técnico Mercosur sobre Lista de Aditivos Autorizados (Res. GMC No. 11/06) establece las concentraciones máximas para productos lácteos en Argentina, Brasil, Paraguay y Uruguay. Aunque el sistema Mercosur sigue la estructura del Codex, las concentraciones pueden diferir y en algunos casos son más restrictivas, especialmente para colorantes artificiales en productos infantiles.

Otros países latinoamericanos aplican normativas nacionales alineadas con el Codex: Colombia mediante la Resolución 4142 de 2014 del INVIMA, México con la NOM-119-SSA1-1994 y la NOM-243-SSA1-2010, Chile con el Reglamento Sanitario de los Alimentos (DTO 977/96), Perú con el Reglamento sobre Vigilancia y Control Sanitario de Alimentos y Bebidas (DS 007-98-SA), Ecuador con el Acuerdo Ministerial 4232, y Centroamérica mediante el Reglamento Técnico Centroamericano RTCA 67.04.50:10. La convergencia con Codex es alta, pero persisten diferencias en plazos de implementación, requisitos documentales y concentraciones específicas para ciertos aditivos.

## 1.3 Concepto de Punto Crítico de Control (PCC) en Aditivos Lácteos

Un Punto Crítico de Control se define, según el Codex Alimentarius, como una etapa en la cual se puede aplicar un control esencial para prevenir o eliminar un peligro relacionado con la inocuidad de los alimentos o para reducirlo a un nivel aceptable. En el contexto de los aditivos en productos lácteos, los PCC se concentran típicamente en cinco etapas del proceso: recepción de materias primas (verificación de pureza e identidad), pesaje y dosificación (control de cantidades), disolución y mezcla (aseguramiento de homogeneidad), tratamiento térmico del producto final (destrucción de contaminantes y preservación de funcionalidad), y almacenamiento del producto terminado (mantenimiento de condiciones durante vida útil).

La distinción entre un Punto Crítico de Control (PCC) y un Punto de Control (PC) es fundamental. Un PC es una etapa donde se controla un peligro pero no esencial para la inocuidad, mientras que un PCC es una etapa cuyo fallo resultaría en un producto no inocuo. Por ejemplo, en la recepción del sorbato de potasio, la verificación del certificado de análisis (CoA) es un PCC porque un fallo aquí podría introducir metales pesados en el producto final. En cambio, la inspección visual del embalaje es un PC porque su fallo no compromete directamente la inocuidad.

> [!danger] Criterios para Determinar un PCC 1. Existe un peligro significativo en esta etapa (severidad alta o media combinada con probabilidad razonable). 2. Esta etapa tiene una medida preventiva que puede aplicarse para controlar el peligro. 3. La medida preventiva es esencial: sin ella, el peligro no se controlaría en etapas posteriores. 4. La etapa permite monitoreo continuo o frecuente con resultados verificables. 5. El límite crítico es medible en tiempo real (pH, temperatura, peso) o en plazo corto (análisis de laboratorio por lote).


## 1.4 Análisis de Peligros Específicos para Aditivos en Lácteos

El análisis de peligros para aditivos en productos lácteos debe abordar tres categorías complementarias: peligros físicos, químicos y biológicos. Cada categoría presenta características particulares en el contexto lácteo, ya que la matriz rica en proteínas, grasas y carbohidratos puede interactuar con los aditivos generando nuevos peligros o modificando su biodisponibilidad. El capítulo 2 de este documento desarrolla en detalle cada categoría de peligro; aquí se establece el marco conceptual.

Los peligros físicos asociados a aditivos incluyen partículas metálicas procedentes de equipos de molienda (típicamente en aditivos en polvo como carrageninas y lecitinas), cristales formados por interacciones entre aditivos y componentes de la leche (cristales de lactosa en productos concentrados, cristales de tartrato en leches saborizadas con frutas), y partículas extrañas procedentes de envases deteriorados. La detección requiere equipos como detectores metálicos, rayos X y tamizado.

Los peligros químicos constituyen la categoría más amplia y compleja. Incluyen dosis excesivas por errores de pesaje, interacciones químicas entre aditivos (formación de benceno entre benzoato de sodio y ácido ascórbico), contaminantes residuales del proceso de síntesis del aditivo (hexano en lecitinas, aminas aromáticas en colorantes sintéticos), metales pesados procedentes de materias primas de origen natural (plomo en fosfatos, cadmio en carrageninas de origen marino), y alérgenos no declarados (proteínas residuales de soya en lecitina).

Los peligros biológicos, aunque menos frecuentes que en materias primas frescas, son críticos en ciertos aditivos. Los cultivos lácticos starter pueden contaminarse con bacteriófagos que detienen la fermentación; los hidrocoloides naturales (gomas, carrageninas) pueden contener esporas de Bacillus cereus o Salmonella procedentes del ambiente de cosecha; las lecitinas vegetales pueden contener aflatoxinas producidas por Aspergillus en cultivos de soya contaminados; y los colorantes naturales como cúrcuma y annatto pueden contener micotoxinas si el cultivo original presentó contaminación fúngica.

## 1.5 Diagrama de Flujo del Sistema HACCP para Aditivos

El diagrama de flujo del sistema HACCP para aditivos en productos lácteos integra las etapas desde la recepción de la materia prima hasta la distribución del producto terminado. Cada etapa debe documentarse con sus entradas (materias primas, parámetros de proceso), salidas (productos intermedios, parámetros resultantes), peligros potenciales, medidas preventivas, y designación como PCC o PC. La siguiente tabla resume las etapas típicas y su clasificación:

**Tabla 1.2. Etapas del Proceso y Clasificación HACCP para Aditivos Lácteos**

| **Etapa** | **Actividad**                                  | **Peligros potenciales**                                            | **Clasificación** |
|-----------|------------------------------------------------|---------------------------------------------------------------------|-------------------|
| 1         | Recepción de aditivos (CoA, identidad, pureza) | Químico: metales pesados, impurezas; Biológico: Salmonella en gomas | PCC               |
| 2         | Almacenamiento de aditivos (T, HR, luz)        | Químico: oxidación, degradación térmica                             | PC                |
| 3         | Pesaje y dosificación                          | Químico: dosis excesiva o insuficiente                              | PCC               |
| 4         | Disolución/hidratación del aditivo             | Físico: grumos, cristales; Químico: heterogéneo                     | PCC               |
| 5         | Adición al producto lácteo                     | Químico: distribución heterogénea, interacciones                    | PCC               |
| 6         | Tratamiento térmico (pasteurización/UHT)       | Químico: degradación térmica del aditivo                            | PCC               |
| 7         | Fermentación (cuando aplica)                   | Biológico: fagos, contaminación cruzada                             | PCC               |
| 8         | Enfriamiento y envasado                        | Químico: migración de envase; Biológico: post-contaminación         | PC                |
| 9         | Almacenamiento producto terminado              | Biológico: desarrollo microbiano; Químico: oxidación                | PCC               |
| 10        | Distribución y exhibición                      | Biológico: ruptura cadena frío                                      | PC                |
| 11        | Etiquetado y declaración alérgenos             | Regulatorio: alérgenos no declarados                                | PCC               |

La designación de PCC versus PC puede variar según el tipo de aditivo y producto. Por ejemplo, la etapa 7 (fermentación) es PCC en yogures y quesos pero no aplica en leches UHT. La etapa 8 (envasado) puede elevarse a PCC cuando se utilizan envases activos con migración potencial de compuestos al producto. Cada empresa debe realizar su propio análisis basado en el diagrama de flujo específico de su proceso y línea de producto.

# Capítulo 2. Peligros Asociados a Aditivos en Productos Lácteos

El análisis sistemático de peligros constituye el primer principio del HACCP y representa la base técnica sobre la cual se construye todo el sistema de control. En el contexto de los aditivos alimentarios aplicados a productos lácteos, los peligros se clasifican en tres categorías según su naturaleza: físicos, químicos y biológicos. Cada categoría presenta mecanismos de generación, vías de entrada al producto y métodos de control específicos que deben ser comprendidos en detalle por el equipo HACCP para diseñar estrategias preventivas efectivas.

Este capítulo desarrolla cada categoría de peligro con un enfoque integrador que combina la base científica toxicológica, la evidencia epidemiológica disponible, y las especificaciones de los principales marcos regulatorios internacionales. Para cada peligro se incluyen referencias a valores guía como la Dosis Diaria Admisible (ADI), la Dosis Sin Efecto Adverso Observado (NOAEL), la Dosis Letal Media (LD50) y los Límites Máximos de Residuos (LMR), proporcionando al lector una herramienta cuantitativa para evaluar la significancia de cada peligro en su contexto específico.

## 2.1 Introducción al Análisis de Peligros

El análisis de peligros es un proceso sistemático que consta de cuatro etapas secuenciales: identificación del peligro, caracterización del peligro, evaluación de la exposición y caracterización del riesgo. Esta metodología, conocida como análisis de riesgo estructurado en cuatro pasos, fue formalizada por la FAO y la OMS y constituye la base científica sobre la cual se establecen los límites críticos y las medidas preventivas en el sistema HACCP.

La identificación del peligro consiste en reconocer qué agentes físicos, químicos o biológicos podrían estar presentes en el producto y causar daño al consumidor. La caracterización evalúa la relación dosis-respuesta y establece la severidad del efecto adverso. La evaluación de la exposición estima la ingesta diaria probable del consumidor promedio y de los grupos sensibles. Finalmente, la caracterización del riesgo integra los tres pasos anteriores para emitir un juicio sobre la probabilidad y severidad del efecto adverso en la población expuesta.

Para aditivos en productos lácteos, la evaluación de la exposición debe considerar no solo el aporte directo del aditivo en el producto específico, sino también la exposición acumulada a través de otros alimentos. Por ejemplo, un consumidor promedio puede recibir sorbato de potasio a través de yogur, queso, pan, jugos y embutidos; el total debe mantenerse por debajo del ADI de 25 mg/kg pc/día. Esta perspectiva multi-fuente es especialmente relevante para aditivos como los colorantes artificiales, conservantes y edulcorantes que se utilizan ampliamente en la industria alimentaria.

## 2.2 Peligros Físicos

Los peligros físicos en aditivos para productos lácteos son aquellos cuerpos extraños que pueden causar daño físico al consumidor, incluyendo lesiones dentales, asfixia, cortes o perforaciones del tracto gastrointestinal. A diferencia de los peligros químicos y biológicos, los peligros físicos son típicamente detectables por métodos instrumentales sensibles como detectores metálicos, rayos X y análisis por tamizado. Su control se basa en la prevención (buenas prácticas de manufactura) y la detección (equipos de inspección en línea).

### 2.2.1 Contaminación Metálica

La contaminación metálica en aditivos alimentarios proviene principalmente de los equipos de molienda, tamizado y envasado utilizados durante la producción del aditivo. Los metales más frecuentemente encontrados son hierro, acero inoxidable, cobre y aluminio, en forma de partículas finas (polvo metálico), virutas, limaduras o fragmentos más grandes. Los aditivos en polvo como carrageninas, lecitinas en polvo, fosfatos y colorantes en polvo presentan mayor riesgo debido a la manipulación mecánica intensiva durante su procesamiento.

Los efectos sobre el consumidor varían según el tamaño y naturaleza del fragmento metálico. Partículas menores a 1 mm pueden ser ingeridas sin causar daño significativo en la mayoría de los casos, aunque en personas con úlceras o diverticulitis pueden causar inflamación local. Fragmentos entre 1 y 7 mm representan riesgo de lesiones dentales, cortes en la mucosa oral y esofágica, y perforación intestinal. Fragmentos mayores a 7 mm pueden causar obstrucción intestinal y requieren intervención médica. La FDA establece que fragmentos metálicos entre 7 y 25 mm son objeto de retiro de mercado clase II.

El control de contaminación metálica se realiza mediante detectores metálicos de banda con sensibilidad mínima de 1.5 mm para hierro, 2.0 mm para acero inoxidable no magnético y 2.5 mm para aluminio. En productos envasados en envases metálicos (latas) o con películas aluminizadas, se utilizan sistemas de rayos X con sensibilidad equivalente. La verificación del equipo se realiza con varillas patrón de acero, hierro y latón al inicio de cada turno y cada cuatro horas de operación. Los hallazgos positivos deben registrarse y el lote afectado debe segregarse para investigación.

**Tabla 2.1. Contaminación Metálica en Aditivos: Origen, Detección y Control**

| **Tipo de metal** | **Origen típico en aditivos**             | **Sensibilidad detección**       | **Acción si se detecta**                                      |
|-------------------|-------------------------------------------|----------------------------------|---------------------------------------------------------------|
| Hierro            | Molinos martillo, transportadores sin fin | ≥1.5 mm detector banda           | Rechazo lote; inspección equipo; auditoría proveedor          |
| Acero inoxidable  | Tamizadoras, tuberías, válvulas           | ≥2.0 mm detector banda o rayos X | Rechazo lote; inspección equipo; reemplazo piezas desgastadas |
| Cobre/bronce      | Válvulas antiguas, conexiones             | ≥1.8 mm detector banda           | Reemplazo de equipo por acero inoxidable 316L                 |
| Aluminio          | Envases primarios, films aluminizados     | ≥2.5 mm detector banda           | Cambio de envase proveedor; inspección material entrada       |
| Plomo             | Soldaduras antiguas, pigmentos            | Análisis ICP-MS (ppm)            | Rechazo inmediato; notificación autoridad                     |

### 2.2.2 Partículas Extrañas

Las partículas extrañas en aditivos alimentarios incluyen una amplia variedad de materiales no metálicos: plástico, goma, vidrio, cerámica, madera, papel, fibras textiles, pelos, insectos y sus fragmentos. Estos contaminantes pueden provenir del proceso de fabricación del aditivo (fragmentos de envases, gomas de juntas, fibras de filtros), del transporte y almacenamiento (astillas de pallets, fragmentos de envases dañados), o del ambiente de la planta láctea durante la manipulación del aditivo.

El control de partículas extrañas requiere un enfoque multi-barrea. La primera barrera es la inspección visual y tamizado en la recepción del aditivo, utilizando tamices calibrados según el tipo de aditivo (típicamente 20 a 80 mesh). La segunda barrera es el uso de equipos de inspección en línea como rayos X para detectar materiales densos (vidrio, cerámica, plástico denso) y detectores ópticos para partículas superficiales en polvos. La tercera barrera es la verificación final del producto envasado mediante inspección visual o cámaras de alta velocidad.

Las buenas prácticas de manufactura (BPM) constituyen la base del control preventivo. Esto incluye el uso exclusivo de utensilios y envases de grado alimentario, prohibición de objetos personales en áreas de proceso, programas de control de plagas eficaces, mantenimiento preventivo de equipos para evitar desgaste que genere partículas, y protocolos de vestimenta e higiene del personal. Un programa de auditoría de proveedores con visitas anuales y revisión de sus propios sistemas de control de partículas completa el enfoque preventivo.

### 2.2.3 Cristales

Los cristales en productos lácteos con aditivos constituyen un peligro físico particularmente difícil de controlar porque se forman durante el procesamiento o almacenamiento del producto, no provienen de contaminación externa. Los tipos principales son cristales de lactosa en leches concentradas y en polvo, cristales de tartrato en leches saborizadas con frutas, cristales de citrato en productos con adición de ácido cítrico, y cristales de azúcar en leches condensadas.

Los cristales de lactosa se forman cuando la concentración de lactosa excede su solubilidad, típicamente en leches evaporadas, condensadas y en polvo reconstituida. El control se logra mediante la pre-cristalización controlada de la lactosa durante el procesamiento, donde se inducen cristales pequeños (

## 2.3 Peligros Químicos
Los peligros químicos constituyen la categoría más amplia y compleja en el control HACCP de aditivos en productos lácteos. A diferencia de los peligros físicos, los químicos no son detectables sensorialmente en la mayoría de los casos y requieren métodos analíticos instrumentales para su cuantificación. Esta característica impone un sistema de control basado en prevención rigurosa (verificación de proveedores, control de dosificación) y verificación analítica periódica (HPLC, GC-MS, ICP-MS) en lugar de detección continua en línea.

### 2.3.1 Dosis Excesivas

La dosis excesiva de un aditivo es probablemente el peligro químico más común y resulta típicamente de errores de pesaje, fallas en balanzas, errores de cálculo de formulación, o confusiones entre aditivos con apariencia similar. Las consecuencias de una dosis excesiva varían ampliamente según el aditivo: desde efectos sensoriales desagradables (sabor amargo por exceso de sacarina, textura gomosa por exceso de goma xantana) hasta toxicidad aguda (sobredosis de nitritos en productos cárnicos, aunque no aplica a lácteos) o crónica (exposición repetida a dosis sobre el ADI).

El control de dosis excesivas se realiza mediante multiple redundancia: doble pesaje por dos operarios diferentes, balanzas calibradas con trazabilidad metrológica certificada (ISO 17025), verificación periódica de la dosis aplicada mediante análisis HPLC del producto final, y sistemas de dosificación automatizada con alarmas de desviación. La calibración de balanzas debe realizarse diariamente con pesas patrón certificadas y verificarse con pesas de control cada cuatro horas durante la operación.

Los límites críticos de dosis están establecidos por los marcos regulatorios. Por ejemplo, el sorbato de potasio tiene un límite máximo de 3000 mg/kg en producto final según Codex para la mayoría de lácteos, 1000 mg/kg según UE para algunos quesos, y 2000 mg/kg según FDA para quesos procesados. La empresa debe documentar el límite aplicable a su mercado destino y asegurar que la dosis nominal más la variabilidad del proceso no exceda el 80% del límite regulatorio, dejando un margen de seguridad operacional.

**Tabla 2.2. ADI, NOAEL y LD50 de Aditivos Comunes en Lácteos**

| **Aditivo**            | **Número E** | **ADI (mg/kg pc/día)** | **NOAEL (mg/kg pc/día)** | **LD50 oral (mg/kg, ratón)** |
|------------------------|--------------|------------------------|--------------------------|------------------------------|
| Sorbato de potasio     | E202         | 25 (JECFA)             | 2500                     | 4340                         |
| Benzoato de sodio      | E211         | 5 (JECFA)              | 1000                     | 4070                         |
| Carrageninas (nativas) | E407         | No especificado\*      | 75000                    | >5000                       |
| Lecitina               | E322         | No especificado\*      | —                        | >10000                      |
| Tartrazina             | E102         | 7.5 (UE 0-7.5)         | 750                      | >2000                       |
| Ácido cítrico          | E330         | No especificado\*      | —                        | 5040-11700                   |
| Vainillina             | —            | 0-10 (JECFA)           | 100                      | 1580                         |
| Aspartamo              | E951         | 40 (JECFA), 20 (UE)    | 4000                     | 10000                        |
| Sucralosa              | E955         | 15 (JECFA)             | 1500                     | 16000                        |
| BHA                    | E320         | 0-0.5 (JECFA)          | 125                      | 4100                         |
| BHT                    | E321         | 0-0.3 (JECFA)          | 100                      | 890                          |

*\* 'No especificado' indica que JECFA considera el aditivo de tan baja toxicidad que no se requiere límite numérico; el uso debe ser bajo principio quantum satis (UE) o GMP (FDA).*

### 2.3.2 Interacciones Tóxicas entre Aditivos

Las interacciones químicas entre aditivos constituyen un peligro emergente que ha recibido atención creciente por parte de autoridades regulatorias en las últimas dos décadas. El caso más documentado es la formación de benceno a partir de la reacción entre benzoato de sodio (E211) y ácido ascórbico (vitamina C, E300) en presencia de calor y luz, catalizada por iones metálicos de transición como hierro y cobre. El benceno es un carcinógeno humano clase 1 según IARC, y su límite en agua potable es de 5-10 μg/L; en bebidas y productos lácteos la UE establece el límite de 5 μg/kg.

Otra interacción relevante es la formación de nitrosaminas a partir de nitritos y aminas secundarias. Aunque los nitritos no son aditivos autorizados en productos lácteos, pueden estar presentes como contaminantes de agua o de otros ingredientes, y las aminas pueden formarse durante la fermentación de quesos madurados. La formación de nitrosaminas es particularmente preocupante en quesos curados con cultivos que producen aminas biógenas (histamina, tiramina).

Las interacciones entre antioxidantes sintéticos (BHA/BHT) y otros lípidos pueden generar productos de oxidación con actividad biológica. La combinación de BHA y BHT en proporción 1:1 presenta efecto sinérgico beneficioso para la estabilidad oxidativa, pero el exceso de BHT puede generar quinonas con actividad pro-oxidante. El control se basa en respetar las dosis máximas y las proporciones establecidas en la literatura técnica.

| CRÍTICO — Interacción Benzoato + Ácido Ascórbico → Benceno Mecanismo: el ácido ascórbico reduce el benzoato generando benceno vía radicales libres, catalizado por iones Cu²⁺/Fe³⁺ y luz UV. Condiciones críticas: T >30°C, pH ácido (2-4), presencia de oxígeno, tiempo prolongado. Productos lácteos en riesgo: leches saborizadas con frutas ácidas, yogures con frutas, postres que combinen benzoato y vitamina C. Medida preventiva: NO combinar benzoato de sodio con ácido ascórbico en productos lácteos. Usar sorbato de potasio como conservante alternativo. Verificación: GC-MS para benceno en producto final, con límite **2.3.3 Contaminantes Químicos Residuales**

Los contaminantes químicos residuales en aditivos alimentarios provienen del proceso de síntesis o extracción del aditivo. En aditivos sintéticos como colorantes artificiales, edulcorantes y conservantes, los contaminantes típicos incluyen subproductos de síntesis (aminas aromáticas en colorantes azo, cloruros en sucralosa, diketopiperazina en aspartamo), solventes residuales (hexano, etanol, acetona, propilenglicol), y metales pesados procedentes de catalizadores. En aditivos naturales como colorantes vegetales, lecitinas y gomas, los contaminantes incluyen residuos de pesticidas, aflatoxinas, metales pesados del suelo y microotoxinas fúngicas.

El control de contaminantes residuales se realiza mediante la verificación del Certificado de Análisis (CoA) del proveedor para cada lote recibido, complementado con verificaciones analíticas internas con frecuencia trimestral o semestral. Para aditivos de proveedores nuevos o con historial inconsistente, se recomienda análisis de cada lote durante el primer año hasta establecer confianza. La selección de proveedores debe priorizar aquellos con certificación ISO 22000, FSSC 22000 o BRC, que garantizan sistemas de gestión de seguridad alimentaria robustos.

Los límites para contaminantes residuales están establecidos en especificaciones de pureza como el Reglamento UE 231/2008, la Food Chemicals Codex (FCC) y las Especificaciones JECFA. Por ejemplo, para ácido cítrico E330: contenido ≥99.5%, oxalato ≤0.01%, sulfato ≤0.05%, Pb ≤2 mg/kg, As ≤3 mg/kg. Para lecitina E322: acetona insoluble ≤0.3%, hexano residual ≤5 mg/kg, Pb ≤2 mg/kg. El incumplimiento de cualquier especificación debe resultar en rechazo del lote y notificación al proveedor.

### 2.3.4 Alérgenos No Declarados

Los alérgenos alimentarios constituyen un peligro químico particular porque, aunque no son tóxicos en sí mismos, pueden causar reacciones alérgicas severas e incluso fatales en personas sensibilizadas. La lecitina de soya (E322) es el caso más relevante en aditivos para productos lácteos, ya que puede contener proteínas residuales de soya capaces de desencadenar reacciones alérgicas en personas con alergia a la soya. Aunque la lecitina altamente purificada contiene menos de 100 ppm de proteínas residuales y generalmente se considera segura, la lecitina de calidad industrial puede contener niveles significativamente mayores.

Otros aditivos con potencial alergénico incluyen la goma guar (E412) y la goma de algarrobo (E410) que pueden causar reacciones alérgicas cruzadas en personas alérgicas a leguminosas, los cultivos lácticos cultivados en medios que contienen leche pueden no ser aptos para personas con alergia a la proteína de leche de vaca (APLV), y los aromatizantes naturales que pueden contener proteínas residuales del material de origen (almendra, avellana, etc.).

El control de alérgenos en aditivos requiere un enfoque de cadena de suministro. La empresa láctea debe obtener información completa de alérgenos de cada proveedor de aditivos, mantener una matriz actualizada de alérgenos por SKU de producto final, asegurar el etiquetado correcto según el reglamento aplicable (UE 1169/2011 anexo II enumera 14 alérgenos obligatorios; FDA 21 CFR 101.9 enumera 8 mayores), y establecer procedimientos de validación de etiquetado alérgenos en cada cambio de empaque o formulación. Un error de etiquetado alérgeno resulta típicamente en retiro de mercado clase I con notificación inmediata a autoridades.

### 2.3.5 Metales Pesados

Los metales pesados son contaminantes inorgánicos que pueden estar presentes en aditivos alimentarios procedentes de materias primas naturales o del proceso industrial. Los cuatro metales de mayor preocupación toxicológica son plomo (Pb), cadmio (Cd), arsénico (As) y mercurio (Hg), todos ellos con efectos tóxicos crónicos que incluyen neurotoxicidad, nefrotoxicidad, carcinogénesis y teratogénesis. La JECFA ha establecido Provisional Tolerable Weekly Intake (PTWI) para estos metales, y los marcos regulatorios fijan límites máximos en aditivos según la fuente.

El plomo en aditivos proviene principalmente de suelos contaminados (en aditivos de origen vegetal como gomas y lecitinas), pigmentos industriales (en colorantes), y procesos antiguos con soldaduras de plomo. El límite típico en aditivos es de 2-4 mg/kg. El cadmio se encuentra en fosfatos naturales (roca fosfática) y en carrageninas de origen marino (algas), con límites típicos de 0.5-3 mg/kg. El arsénico es particularmente preocupante en aditivos de origen marino (carrageninas, alginatos) donde puede estar presente como arsénico orgánico (menos tóxico) o inorgánico (altamente tóxico), con límites totales de 3 mg/kg.

El control analítico de metales pesados se realiza mediante Espectrometría de Masas con Plasma Acoplado Inductivamente (ICP-MS), técnica con límites de detección en ppb (μg/kg) que permite verificar el cumplimiento de los límites regulatorios con margen amplio. La frecuencia de análisis recomendada es cada lote para aditivos de origen marino o de proveedores nuevos, y trimestral para aditivos de proveedores consolidados con historial consistente. Los resultados deben registrarse y mantenerse por el período de retención documental aplicable (mínimo 2 años según FDA, 5 años según UE).

**Tabla 2.3. Límites Máximos de Metales Pesados en Aditivos (Codex/JECFA)**

| **Aditivo**                    | **Pb (mg/kg)** | **Cd (mg/kg)** | **As (mg/kg)**     | **Hg (mg/kg)** |
|--------------------------------|----------------|----------------|--------------------|----------------|
| Sorbato de potasio             | ≤2             | ≤1             | ≤3                 | ≤1             |
| Benzoato de sodio              | ≤2             | ≤1             | ≤3                 | ≤1             |
| Carrageninas                   | ≤2             | ≤0.5           | ≤3 (inorgánico ≤1) | ≤1             |
| Lecitina                       | ≤2             | ≤1             | ≤3                 | ≤0.5           |
| Fosfatos                       | ≤4             | ≤1             | ≤3                 | ≤1             |
| Goma xantana                   | ≤2             | ≤1             | ≤3                 | ≤1             |
| Goma guar                      | ≤2             | ≤1             | ≤3                 | ≤1             |
| Ácido cítrico                  | ≤2             | ≤1             | ≤3                 | ≤1             |
| Colorantes naturales (annatto) | ≤2             | ≤1             | ≤3                 | ≤1             |
| Colorantes sintéticos          | ≤10            | ≤1             | ≤3                 | ≤1             |

## 2.4 Peligros Biológicos

Los peligros biológicos en aditivos para productos lácteos incluyen microorganismos patógenos (bacterias, virus, parásitos), toxinas microbianas (aflatoxinas, micotoxinas, toxinas marinas), y organismos de deterioro que pueden comprometer la calidad y seguridad del producto final. Aunque los aditivos son típicamente procesados para reducir su carga microbiana, ciertos aditivos naturales y cultivos lácticos presentan riesgos específicos que deben controlarse.

### 2.4.1 Contaminación Microbiana de Aditivos

La contaminación microbiana de aditivos alimentarios depende del origen y proceso del aditivo. Los aditivos sintéticos (sorbato, benzoato, colorantes artificiales, edulcorantes) son típicamente de baja carga microbiana debido a los procesos químicos de síntesis que involucran temperaturas elevadas, pH extremos o solventes. Sin embargo, pueden contaminarse durante el envasado o almacenamiento si las condiciones de humedad y temperatura son inadecuadas.

Los aditivos de origen natural presentan mayor riesgo microbiológico. Las gomas naturales (guar, algarrobo, tragacanto) son cosechadas de plantas y pueden contener Salmonella spp., Escherichia coli, y esporas de Bacillus cereus procedentes del suelo. Las carrageninas y alginatos de origen marino pueden contener Vibrio spp. y esporas de Clostridium. Las lecitinas de soya pueden contener Salmonella si el proceso de extracción no incluye un paso letal adecuado. Los cultivos lácticos starter son cultivos puros pero pueden contaminarse con bacteriófagos durante la propagación.

El control microbiológico se basa en: (1) verificación de CoA con resultados microbiológicos para cada lote; (2) análisis interno de Salmonella (ISO 6579), E. coli (ISO 16649), recuento total (ISO 4833) y levaduras/mohos (ISO 21527) según el tipo de aditivo; (3) almacenamiento en condiciones secas (HR 

### 2.4.2 Toxinas en Aditivos Naturales
Las micotoxinas son metabolitos secundarios tóxicos producidos por hongos de los géneros Aspergillus, Penicillium y Fusarium. En aditivos de origen vegetal, las micotoxinas de mayor preocupación son las aflatoxinas (B1, B2, G1, G2) producidas por Aspergillus flavus y A. parasiticus, que pueden estar presentes en lecitinas de soya, gomas de origen vegetal y colorantes naturales como cúrcuma y paprika. La aflatoxina B1 es uno de los carcinógenos hepáticos más potentes conocidos y está clasificada por IARC como carcinógeno humano clase 1.

Los límites de aflatoxinas en aditivos son extremadamente restrictivos. La UE establece límites máximos de 2 μg/kg para aflatoxina B1 y 4 μg/kg para aflatoxinas totales (B1+B2+G1+G2) en aditivos alimentarios. La FDA establece un límite de acción de 20 μg/kg para aflatoxinas totales en alimentos. El control se realiza mediante HPLC con detección de fluorescencia (AOAC 991.31) o ELISA para screening, con verificación confirmatoria por HPLC-MS/MS de cualquier muestra positiva.

Otras micotoxinas relevantes incluyen ocratoxina A (en colorantes de uva, higos), deoxinivalenol (en aditivos de cereales como salvado de trigo usado en algunos lácteos), y fumonisinas (en aditivos de maíz). Los colorantes naturales como rojo de remolacha (betanina) y carotenoides pueden contener residuos de pesticidas y metales pesados del suelo, requiriendo análisis específicos.

### 2.4.3 Hongos en Hidrocoloides

Los hidrocoloides (carrageninas, alginatos, gomas, agar) son particularmente susceptibles a la contaminación fúngica debido a su origen natural (algas, semillas, exudados vegetales) y a su estructura química (polisacáridos) que sirve de sustrato nutritivo para hongos. La contaminación puede ocurrir en cualquiera de las etapas: cosecha, procesamiento, envasado, almacenamiento. Los géneros más frecuentemente aislados son Aspergillus, Penicillium, Rhizopus y Mucor.

Además del peligro directo de micotoxinas, la contaminación fúngica de hidrocoloides puede afectar la funcionalidad tecnológica del aditivo. Los hongos producen enzimas (celulasas, pectinasas, proteasas) que degradan los polisacáridos, reduciendo la viscosidad funcional de gomas y carrageninas. Un lote de goma xantana con recuento de mohos >1000 UFC/g puede presentar viscosidad significativamente menor a la especificada, comprometiendo la textura del producto final.

El control de hongos en hidrocoloides requiere: (1) recuento de mohos y levaduras según ISO 21527-1 (límite típico 

## 2.5 Matriz de Severidad vs Probabilidad
La evaluación de peligros requiere una matriz cuantitativa o semi-cuantitativa que combine la severidad del efecto adverso con la probabilidad de ocurrencia. Esta matriz permite priorizar peligros y asignar recursos de control de manera proporcional al riesgo real. La metodología recomendada utiliza una escala de 1 a 5 para cada dimensión, con cuatro categorías de riesgo resultantes: bajo, medio, alto y crítico.

**Tabla 2.4. Matriz de Riesgo para Peligros en Aditivos Lácteos**

| **Severidad**    | **1 (Insignificante)** | **2 (Menor)** | **3 (Moderado)** | **4 (Mayor)** | **5 (Catastrófico)** |
|------------------|------------------------|---------------|------------------|---------------|----------------------|
| 5 (Muy probable) | Medio                  | Alto          | Crítico          | Crítico       | Crítico              |
| 4 (Probable)     | Bajo                   | Medio         | Alto             | Crítico       | Crítico              |
| 3 (Posible)      | Bajo                   | Medio         | Medio            | Alto          | Crítico              |
| 2 (Improbable)   | Bajo                   | Bajo          | Medio            | Alto          | Alto                 |
| 1 (Raro)         | Bajo                   | Bajo          | Bajo             | Medio         | Medio                |

*Figura 2.1. Matriz de riesgo 5×5. Severidad: 1=ningún daño, 5=muerte. Probabilidad: 1=<1/día.*

La aplicación de esta matriz a los peligros típicos de aditivos en lácteos muestra que los peligros críticos incluyen: sobredosis de aditivos con ADI bajo (aspartamo, BHA/BHT), formación de benceno por interacción benzoato-ácido ascórbico, presencia de alérgenos no declarados (soya en lecitina), y contaminación con Salmonella en gomas naturales. Estos peligros requieren PCC específicos con monitoreo continuo y acción correctiva inmediata. Los peligros de riesgo medio o bajo pueden controlarse mediante PC (puntos de control) sin requerir la categoría de PCC.

# Capítulo 3. Árbol de Decisiones HACCP para cada Aditivo

El árbol de decisiones del Codex Alimentarius es la herramienta metodológica que permite determinar de manera sistemática si una etapa del proceso constituye o no un Punto Crítico de Control (PCC). Aplicado a cada aditivo utilizado en productos lácteos, este árbol garantiza consistencia en la asignación de PCC y proporciona documentación trazable de las decisiones tomadas. Este capítulo desarrolla los 60 PCC identificados para los 12 grupos de aditivos más utilizados en la industria láctea.

## 3.1 Metodología del Árbol de Decisión Codex

El árbol de decisión del Codex Alimentarius, tal como se presenta en el Anexo del documento CAC/RCP 1-1969, consta de cuatro preguntas secuenciales. Cada etapa del proceso donde se ha identificado un peligro significativo debe ser sometida a este árbol de decisión para determinar su clasificación como PCC. Las cuatro preguntas son:

**Tabla 3.1. Árbol de Decisión Codex (Cuatro Preguntas)**

| **Pregunta** | **Texto**                                                                                                                               | **Si**       | **No**                                                                                         |
|--------------|-----------------------------------------------------------------------------------------------------------------------------------------|--------------|------------------------------------------------------------------------------------------------|
| Q1           | ¿Existen medidas preventivas de control para el peligro identificado?                                                                   | Avanzar a Q2 | ¿Es el control necesario para la inocuidad? Sí → Modificar proceso y crear PCC; No → No es PCC |
| Q2           | ¿La etapa elimina o reduce el peligro probablemente a un nivel aceptable?                                                               | Es PCC       | Avanzar a Q3                                                                                   |
| Q3           | ¿Could contamination with identified hazard(s) occur in excess of acceptable level(s) or could these increase to unacceptable level(s)? | Avanzar a Q4 | No es PCC                                                                                      |
| Q4           | ¿Will a subsequent step eliminate identified hazard(s) or reduce likely occurrence to an acceptable level?                              | No es PCC    | Es PCC                                                                                         |

La aplicación del árbol de decisión requiere juicio técnico fundamentado. Para cada pregunta, el equipo HACCP debe documentar la justificación de la respuesta con base en evidencia científica, datos de proceso, o resultados analíticos. Cuando existan dudas razonables, la etapa debe clasificarse como PCC por principio de precaución. El árbol debe aplicarse a cada peligro identificado en cada etapa del proceso, lo que puede resultar en una misma etapa clasificada como PCC para un peligro y como PC para otro.

## 3.2 Árboles de Decisión y PCC por Aditivo

Para cada uno de los 12 grupos de aditivos analizados en este documento, se identifican cinco Puntos Críticos de Control que cubren las etapas principales del flujo de proceso: recepción, dosificación, disolución/adición, control de parámetros críticos (pH, temperatura, compatibilidad), y almacenamiento/etiquetado del producto final. Cada PCC se documenta con su identificador único (PCC-001 a PCC-060), etapa del proceso, peligro específico, límite crítico, procedimiento de monitoreo y acción correctiva.

La numeración secuencial PCC-001 a PCC-060 facilita la trazabilidad documental y la referencia cruzada entre capítulos. Por ejemplo, el PCC-007 (control de compatibilidad benzoato-ácido ascórbico para evitar formación de benceno) es referenciado en el capítulo 6 sobre acciones correctivas con un protocolo detallado de manejo de desviaciones. La empresa puede adoptar esta numeración o adaptarla a su propio sistema de codificación manteniendo la consistencia interna.

**3.2. Sorbato de Potasio (E202)**

Función tecnológica: Conservante antimicrobiano. Aplicaciones en productos lácteos: Quesos, yogur, postres lácteos, leches saborizadas. A continuación se detallan los 5 Puntos Críticos de Control identificados para este aditivo mediante aplicación del árbol de decisión Codex.

**Tabla 3.2. Matriz HACCP para Sorbato de Potasio (E202)**

| **ID PCC** | **Etapa**                            | **Peligro**                                                                  | **Límite Crítico**                                                                              | **Monitoreo**                                                                           | **Acción Correctiva**                                                                                  |
|------------|--------------------------------------|------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------|
| PCC-001    | Recepción de materia prima (sorbato) | Químico: pureza insuficiente, metales pesados (Pb>2ppm)                     | Pureza ≥99%; Pb ≤2 mg/kg; As ≤3 mg/kg; Hg ≤1 mg/kg                                              | Certificado de análisis (CoA) por lote; verificación analítica trimestral ICP-MS        | Rechazo del lote; cuarentena; comunicación al proveedor; búsqueda de proveedor alternativo             |
| PCC-002    | Pesaje y dosificación                | Químico: dosis excesiva (>3000 mg/kg producto final)                        | Dosis objetivo: 1000-1500 mg/kg; máximo regulatorio Codex: 3000 mg/kg; ADI OMS: 25 mg/kg pc/día | Balanza calibrada ±0.1g; registro de peso por lote; verificación analítica HPLC mensual | Detener proceso; evaluar lote por HPLC; si excede límite regulatorio: reproceso dilución o destrucción |
| PCC-003    | Disolución y adición al producto     | Físico: cristales no disueltos; Químico: distribución heterogénea            | Disolución completa a 40-50°C; agitación ≥15 min; homogeneidad ±5%                              | inspección visual; medición temperatura; verificación homogeneidad por muestreo         | Re-disolver; extender agitación; filtrar solución; verificar con muestreo antes de continuar           |
| PCC-004    | Control de pH del producto final     | Químico: pH >6.5 reduce eficacia antimicrobiana del sorbato                 | pH 4.0-6.0 para actividad óptima; en yogur pH 4.0-4.5; en queso pH 5.0-5.5                      | pH-metro calibrado con buffers 4.00/7.00; medición por lote                             | Ajuste con ácido láctico/cítrico; si desviación persiste: revisar fermentación y reproceso             |
| PCC-005    | Almacenamiento producto terminado    | Biológico: desarrollo de mohos resistentes; Químico: degradación del sorbato | Temperatura ≤4°C para lácteos refrigerados; ≤25°C para UHT; vida útil validada                  | Termógrafos continuos; recuento de mohos/levaduras ISO 21527-1 semanal                  | Si T>límite: acelerar consumo, recategorizar vida útil; si mohos>100 UFC/g: retiro de lote           |

El monitoreo de cada PCC debe registrarse en formato específico con identificación de lote, fecha, operario, valor medido, y firma de supervisión. Las desviaciones detectadas deben activar inmediatamente el protocolo de acción correctiva correspondiente descrito en el capítulo 6. La verificación periódica del cumplimiento de los PCC se realiza mediante auditorías internas programadas (capítulo 7).

**3.3. Benzoato de Sodio (E211)**

Función tecnológica: Conservante antimicrobiano (especialmente contra levaduras y bacterias). Aplicaciones en productos lácteos: Leches saborizadas ácidas, postres con frutas, bebidas lácteas. A continuación se detallan los 5 Puntos Críticos de Control identificados para este aditivo mediante aplicación del árbol de decisión Codex.

**Tabla 3.3. Matriz HACCP para Benzoato de Sodio (E211)**

| **ID PCC** | **Etapa**                                        | **Peligro**                                                                    | **Límite Crítico**                                                                       | **Monitoreo**                                                    | **Acción Correctiva**                                                                                       |
|------------|--------------------------------------------------|--------------------------------------------------------------------------------|------------------------------------------------------------------------------------------|------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------|
| PCC-006    | Recepción y verificación de identidad            | Químico: adulteración, pureza <5 μg/kg: retiro clase II |
| PCC-008    | Pesaje y dosificación                            | Químico: dosis excesiva (LD50 oral ratón 4070 mg/kg)                           | Máximo Codex: 1000 mg/kg (producto final); ADI OMS: 5 mg/kg pc/día                       | Balanza calibrada; registro de dosis; verificación HPLC mensual  | Si excede límite: dilución si proceso permite; si no: destrucción; investigación de causa                   |
| PCC-009    | Control de pH crítico                            | Químico: pH>4.5 inactiva acción antimicrobiana del benzoato                   | pH óptimo 2.5-4.0; pH crítico máximo 4.5 (en leche fermentada con fruta)                 | pH-metro calibrado; medición por lote                            | Ajuste ácido; si no se logra pH objetivo: aumentar dosis dentro de límites o cambiar conservante            |
| PCC-010    | Etiquetado y declaración de alérgenos            | Químico: alérgeno no declarado (sulfitos concurrentes); declaración incompleta | Etiqueta declara E211; declaración de conservante según Codex STAN 1-1985                | Revisión de arte final; auditoría de etiquetado por SKU          | Retiro de etiquetas; reimprimir; si producto en mercado con etiqueta incorrecta: retiro clase II            |

El monitoreo de cada PCC debe registrarse en formato específico con identificación de lote, fecha, operario, valor medido, y firma de supervisión. Las desviaciones detectadas deben activar inmediatamente el protocolo de acción correctiva correspondiente descrito en el capítulo 6. La verificación periódica del cumplimiento de los PCC se realiza mediante auditorías internas programadas (capítulo 7).

**3.4. Carrageninas (E407, E407a)**

Función tecnológica: Estabilizante, espesante, gelificante. Aplicaciones en productos lácteos: Postres lácteos, flanes, leches evaporadas, helados. A continuación se detallan los 5 Puntos Críticos de Control identificados para este aditivo mediante aplicación del árbol de decisión Codex.

**Tabla 3.4. Matriz HACCP para Carrageninas (E407, E407a)**

| **ID PCC** | **Etapa**                                            | **Peligro**                                                                    | **Límite Crítico**                                                | **Monitoreo**                                            | **Acción Correctiva**                                                                             |
|------------|------------------------------------------------------|--------------------------------------------------------------------------------|-------------------------------------------------------------------|----------------------------------------------------------|---------------------------------------------------------------------------------------------------|
| PCC-011    | Recepción de carragenina                             | Biología: contaminación con Salmonella spp.; Químico: Pb, Cd por origen marino | Ausencia Salmonella/25g (ISO 6579); Pb ≤2 mg/kg; Cd ≤0.5 mg/kg    | CoA por lote; análisis microbiológico interno trimestral | Rechazo lote; cuarentena; notificación a proveedor; búsqueda de fuente alternativa certificada    |
| PCC-012    | Verificación de peso molecular (degradada vs nativa) | Químico: carragenina degradada (poligeenan) es proinflamatoria y tumorigénica  | Peso molecular >100 kDa; viscosidad ≥5 cP al 1.5% en agua a 75°C | Viscosimetría rotational; validación annual por GPC      | Rechazo lote; auditoría al proveedor; reformulación temporal con alternativa                      |
| PCC-013    | Hidratación y disolución (60-80°C)                   | Físico: grumos; Químico: hidratación incompleta reduce funcionalidad           | Temperatura 65-80°C; agitación 20-30 min; concentración 0.5-2%    | Termómetro; visor de proceso; inspección visual          | Re-acondicionar temperatura; extender agitación; filtrar si grumos persistentes                   |
| PCC-014    | Adición al producto lácteo                           | Químico: interacción con caseína a pH <4.0           | Balanza de proceso; pH-metro; verificación textura       | Ajustar dosis; corregir pH; si sinéresis severa: reproceso con estabilizante complementario       |
| PCC-015    | Tratamiento térmico del producto final               | Químico: degradación térmica excesiva (>90°C prolongado)                      | Pasteurización 72°C/15s o UHT 138°C/4s máximo                     | Registrador de temperatura continuo; F-value calculado   | Si T excede límite: evaluar textura/viscosidad; si degradación funcional: reproceso o degradación |

El monitoreo de cada PCC debe registrarse en formato específico con identificación de lote, fecha, operario, valor medido, y firma de supervisión. Las desviaciones detectadas deben activar inmediatamente el protocolo de acción correctiva correspondiente descrito en el capítulo 6. La verificación periódica del cumplimiento de los PCC se realiza mediante auditorías internas programadas (capítulo 7).

**3.5. Lecitina (E322)**

Función tecnológica: Emulsionante, antioxidante. Aplicaciones en productos lácteos: Leches en polvo instantáneas, chocolates lácteos, productos UHT. A continuación se detallan los 5 Puntos Críticos de Control identificados para este aditivo mediante aplicación del árbol de decisión Codex.

**Tabla 3.5. Matriz HACCP para Lecitina (E322)**

| **ID PCC** | **Etapa**                              | **Peligro**                                                                             | **Límite Crítico**                                                                | **Monitoreo**                                                                 | **Acción Correctiva**                                                                               |
|------------|----------------------------------------|-----------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------|-------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------|
| PCC-016    | Recepción de lecitina (soya/girasol)   | Químico: alérgenos no declarados (proteínas residuales de soya); residuos de pesticidas | Proteínas residuales <100 ppm: no usar en productos sin declaración alérgenos |
| PCC-017    | Control de peróxidos (oxidación)       | Químico: rancidez oxidativa; valor de peróxido elevado                                  | Índice de peróxido ≤10 meq O2/kg; índice de acidez ≤30 mg KOH/g                   | Titulación iodométrica por lote                                               | Si PV>10: rechazo lote; si PV entre 8-10: uso prioritario con antioxidante complementario          |
| PCC-018    | Almacenamiento de lecitina             | Químico: oxidación acelerada por luz/oxígeno/calor                                      | Temperatura 15-20°C; oscuridad; atmósfera N2; humedad <10: destrucción                                      |
| PCC-019    | Dosificación en leches en polvo        | Físico: distribución heterogénea; Químico: dosis excesiva afecta reconstitución         | Dosis 0.1-0.5% en leches en polvo instantáneas; humedad final |

Función tecnológica: Fermentación, bioconservación, desarrollo de textura. Aplicaciones en productos lácteos: Yogur, quesos, leches fermentadas, kéfir. A continuación se detallan los 5 Puntos Críticos de Control identificados para este aditivo mediante aplicación del árbol de decisión Codex.

**Tabla 3.6. Matriz HACCP para Cultivos Lácticos (LAB - Starters)**

| **ID PCC** | **Etapa**                                                          | **Peligro**                                                                              | **Límite Crítico**                                                                  | **Monitoreo**                                                  | **Acción Correctiva**                                                                                                                 |
|------------|--------------------------------------------------------------------|------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------|----------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------|
| PCC-021    | Recepción de cultivos liofilizados/congelados                      | Biología: viabilidad reducida; contaminación con fagos; bacteriófagos                    | Título ≥1×10^10 UFC/g; fagos lácticos <límite >30 min: evaluar viabilidad; si pérdida >1 log: descartar                                                              |
| PCC-023    | Inoculación en leche (4-45°C según proceso)                        | Biología: contaminación cruzada; competidores adventicios                                | Dosis 1-3% v/v; asépsia rigorosa; equipo sanitizado CIP                             | Recuento mesófilos previos ISO 4833-1; auditoría sanitaria CIP | Si contaminación>10 UFC/mL: parar; sanitizar; reprocesar leche; investigar causa                                                     |
| PCC-024    | Control de fermentación (acidez, pH, tiempo)                       | Biología: fermentación incompleta o sobre-fermentación; Químico: pH final fuera de rango | Yogur: pH 4.4-4.6, acidez 80-100°D; queso: pH según variedad; tiempo 4-6h a 42-43°C | pH-metro continuo; titulación ácido láctico; termógrafo        | Si fermentación lenta: extender tiempo, ajustar dosis; si sobre-fermentación: enfriar inmediatamente, neutralizar si producto permite |
| PCC-025    | Control de fagos lácticos (programa rotational)                    | Biología: infección fágica detiene fermentación; pérdida total de batch                  | Densidad fágica |

Función tecnológica: Mejora de atributos visuales. Aplicaciones en productos lácteos: Leches saborizadas, postres, yogur con frutas, quesos. A continuación se detallan los 5 Puntos Críticos de Control identificados para este aditivo mediante aplicación del árbol de decisión Codex.

**Tabla 3.7. Matriz HACCP para Colorantes (Naturales y Sintéticos)**

| **ID PCC** | **Etapa**                                                      | **Peligro**                                                                                             | **Límite Crítico**                                                                     | **Monitoreo**                                               | **Acción Correctiva**                                                                                    |
|------------|----------------------------------------------------------------|---------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------|-------------------------------------------------------------|----------------------------------------------------------------------------------------------------------|
| PCC-026    | Recepción colorantes naturales (annatto, caroteno, cúrcuma)    | Químico: residuos de pesticidas, metales pesados, solventes residuales (hexano)                         | Hexano residual <3: revisar empaque barrera UV; considerar adición de antioxidante (tocoferoles)                   |

El monitoreo de cada PCC debe registrarse en formato específico con identificación de lote, fecha, operario, valor medido, y firma de supervisión. Las desviaciones detectadas deben activar inmediatamente el protocolo de acción correctiva correspondiente descrito en el capítulo 6. La verificación periódica del cumplimiento de los PCC se realiza mediante auditorías internas programadas (capítulo 7).

**3.8. Fosfatos y Citratos (E339-E343, E331-E333)**

Función tecnológica: Estabilizantes, secuestrantes, emulsionantes. Aplicaciones en productos lácteos: Quesos fundidos, leches UHT, postres lácteos, leches evaporadas. A continuación se detallan los 5 Puntos Críticos de Control identificados para este aditivo mediante aplicación del árbol de decisión Codex.

**Tabla 3.8. Matriz HACCP para Fosfatos y Citratos (E339-E343, E331-E333)**

| **ID PCC** | **Etapa**                                         | **Peligro**                                                                  | **Límite Crítico**                                                             | **Monitoreo**                                                      | **Acción Correctiva**                                                                        |
|------------|---------------------------------------------------|------------------------------------------------------------------------------|--------------------------------------------------------------------------------|--------------------------------------------------------------------|----------------------------------------------------------------------------------------------|
| PCC-031    | Recepción de fosfatos/citratos                    | Químico: metales pesados (Pb, As, F); fluor en fosfatos naturales            | F ≤50 mg/kg; Pb ≤4 mg/kg; As ≤3 mg/kg (Codex CXS 192-1995)                     | CoA por lote; ICP-MS trimestral                                    | Rechazo lote; cuarentena; auditoría proveedor                                                |
| PCC-032    | Control de compatibilidad con calcio (leches UHT) | Químico: formación de fosfato tricálcico precipitable (caseína-fosfato)      | Relación Ca:P 1:1.5 a 1:2.5; pH producto final 6.6-6.8                         | Cálculo de balance iónico; pH-metro; test estabilidad etanol 75%   | Ajustar relación fosfato/citrato; si precipitación: filtrar y reprocesar con ajuste iónico   |
| PCC-033    | Dosificación (límite regulatorio estricto)        | Químico: exceso de fósforo problema nutricional (renal); dosis excesiva      | Fósforo total lácteo+aditivo ≤1000 mg/L en producto final; citrato ≤3000 mg/kg | Balanza; espectrofotometría vanadomolibdato semanal                | Si excede límite: dilución; si producto en mercado: retiro clase III                         |
| PCC-034    | Disolución y mezcla con producto                  | Físico: grumos, cristalización (citratos son de difícil solubilidad en frío) | Disolución a 60-70°C; agitación ≥10 min; sin grumos visibles                   | inspección visual; filtro tamiz 80 mesh                            | Re-disolver con calor; filtrar; si persiste: destrucción del preparado                       |
| PCC-035    | Tratamiento térmico producto (estabilidad UHT)    | Químico: precipitación de fosfatos en UHT por desequilibrio iónico           | Estabilidad alcohólica 75% v/v; sin precipitación a 140°C/4s test laboratorio  | Test alcohol pre-UHT; visor de proceso; análisis de incrustaciones | Si precipitación: ajustar balance fosfato/citrato/calcio; si incrustación: parar y CIP ácido |

El monitoreo de cada PCC debe registrarse en formato específico con identificación de lote, fecha, operario, valor medido, y firma de supervisión. Las desviaciones detectadas deben activar inmediatamente el protocolo de acción correctiva correspondiente descrito en el capítulo 6. La verificación periódica del cumplimiento de los PCC se realiza mediante auditorías internas programadas (capítulo 7).

**3.9. Gomas (Xantana E415, Guar E412, Algarrobo E410)**

Función tecnológica: Espesantes, estabilizantes, suspensiones. Aplicaciones en productos lácteos: Helados, postres lácteos, leches saborizadas, productos dietéticos. A continuación se detallan los 5 Puntos Críticos de Control identificados para este aditivo mediante aplicación del árbol de decisión Codex.

**Tabla 3.9. Matriz HACCP para Gomas (Xantana E415, Guar E412, Algarrobo E410)**

| **ID PCC** | **Etapa**                            | **Peligro**                                                                        | **Límite Crítico**                                                                   | **Monitoreo**                                         | **Acción Correctiva**                                                              |
|------------|--------------------------------------|------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------|-------------------------------------------------------|------------------------------------------------------------------------------------|
| PCC-036    | Recepción de gomas (polisacáridos)   | Biología: contaminación microbiana (E. coli, Salmonella); Químico: metales pesados | E. coli ausente/10g; Salmonella ausente/25g; Pb ≤2 mg/kg                             | CoA; verificación microbiológica ISO 16649 / ISO 6579 | Rechazo lote; cuarentena; búsqueda de fuente alternativa                           |
| PCC-037    | Verificación de viscosidad funcional | Físico: pérdida de funcionalidad (viscosidad <30%: rechazo lote       |
| PCC-038    | Hidratación (sin grumos)             | Físico: formación de grumos 'fish-eyes' que no se hidratan                         | Hidratación con agitación intensa 1500-2000 rpm; agua 25-50°C; premix con azúcar 1:5 | Inspección visual; test de tamizado                   | Re-agitar con alta velocidad; filtrar; si grumos persistentes: descartar preparado |
| PCC-039    | Dosificación en producto final       | Químico: dosis excesiva afecta textura/palatabilidad; sobredosis regulatoria       | Xantana ≤0.5%; guar ≤1.0%; algarrobo ≤0.6% según Codex CXS 192-1995                  | Balanza; reología texturómetro                        | Si exceso: dilución; si textura inadecuada: reproceso con ajuste                   |
| PCC-040    | Estabilidad durante almacenamiento   | Físico: sinéresis en postres; separación de fases en helados                       | Sinéresis <5%: ajustar mezcla de gomas (xantana+guar sinérgicos); reformular    |

El monitoreo de cada PCC debe registrarse en formato específico con identificación de lote, fecha, operario, valor medido, y firma de supervisión. Las desviaciones detectadas deben activar inmediatamente el protocolo de acción correctiva correspondiente descrito en el capítulo 6. La verificación periódica del cumplimiento de los PCC se realiza mediante auditorías internas programadas (capítulo 7).

**3.10. Edulcorantes (Sucralosa E955, Aspartamo E951, Stevia E960)**

Función tecnológica: Sustitutos de azúcar (reducción calórica). Aplicaciones en productos lácteos: Yogures light, leches saborizadas diet, postres bajos en calorías. A continuación se detallan los 5 Puntos Críticos de Control identificados para este aditivo mediante aplicación del árbol de decisión Codex.

**Tabla 3.10. Matriz HACCP para Edulcorantes (Sucralosa E955, Aspartamo E951, Stevia E960)**

| **ID PCC** | **Etapa**                                              | **Peligro**                                                                                   | **Límite Crítico**                                                                                     | **Monitoreo**                                              | **Acción Correctiva**                                                                   |
|------------|--------------------------------------------------------|-----------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------|------------------------------------------------------------|-----------------------------------------------------------------------------------------|
| PCC-041    | Recepción de edulcorantes                              | Químico: impurezas de síntesis (cloruros en sucralosa); diketopiperazina en aspartamo         | Sucralosa pureza ≥98%; cloruros totales <100°C; pérdida de dulzor                       | Aspartamo solo en productos pasteurizados/frescos; sucralosa/stevia en UHT                             | Diagrama de proceso; HPLC residual post-proceso            | Si aspartamo en proceso UHT: cambiar a sucralosa/stevia; evaluar pérdida de dulzor      |
| PCC-045    | Etiquetado nutricional (declaración de azúcares)       | Regulatorio: declaración incorrecta de azúcares y edulcorantes                                | Etiqueta: 'sin azúcares añadidos' si |

Función tecnológica: Ajuste de pH, sabor, conservación. Aplicaciones en productos lácteos: Leches fermentadas, postres ácidos, bebidas lácteas. A continuación se detallan los 5 Puntos Críticos de Control identificados para este aditivo mediante aplicación del árbol de decisión Codex.

**Tabla 3.11. Matriz HACCP para Acidulantes (Ácido Cítrico E330, Láctico E270, Fosfórico E338)**

| **ID PCC** | **Etapa**                                       | **Peligro**                                                                     | **Límite Crítico**                                                                            | **Monitoreo**                                           | **Acción Correctiva**                                                                      |
|------------|-------------------------------------------------|---------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------|---------------------------------------------------------|--------------------------------------------------------------------------------------------|
| PCC-046    | Recepción de ácidos orgánicos                   | Químico: pureza insuficiente, ácidos grasos volátiles extraños, metales pesados | Pureza ≥99.5% (anhidro); Pb ≤2 mg/kg; oxalato <0.3: investigar contaminación post-pasteurización; posible retiro lote             |

El monitoreo de cada PCC debe registrarse en formato específico con identificación de lote, fecha, operario, valor medido, y firma de supervisión. Las desviaciones detectadas deben activar inmediatamente el protocolo de acción correctiva correspondiente descrito en el capítulo 6. La verificación periódica del cumplimiento de los PCC se realiza mediante auditorías internas programadas (capítulo 7).

**3.12. Antioxidantes (Tocoferoles E306, BHA E320, BHT E321)**

Función tecnológica: Prevención de oxidación lipídica. Aplicaciones en productos lácteos: Leches enriquecidas con omega-3, mantequilla, leches en polvo. A continuación se detallan los 5 Puntos Críticos de Control identificados para este aditivo mediante aplicación del árbol de decisión Codex.

**Tabla 3.12. Matriz HACCP para Antioxidantes (Tocoferoles E306, BHA E320, BHT E321)**

| **ID PCC** | **Etapa**                                                 | **Peligro**                                                                              | **Límite Crítico**                                                                          | **Monitoreo**                           | **Acción Correctiva**                                                                                        |
|------------|-----------------------------------------------------------|------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------|-----------------------------------------|--------------------------------------------------------------------------------------------------------------|
| PCC-051    | Recepción de antioxidantes                                | Químico: pureza, impurezas de síntesis (BHA puede contener cresoles); OMG en tocoferoles | Pureza ≥99%; cresoles totales <10: revisar cadena frío; reformular con dosis antioxidante superior; si deterioro severo: retiro lote |

El monitoreo de cada PCC debe registrarse en formato específico con identificación de lote, fecha, operario, valor medido, y firma de supervisión. Las desviaciones detectadas deben activar inmediatamente el protocolo de acción correctiva correspondiente descrito en el capítulo 6. La verificación periódica del cumplimiento de los PCC se realiza mediante auditorías internas programadas (capítulo 7).

**3.13. Aromatizantes (Vainillina, Esencias Naturales, Lactato de Etilo)**

Función tecnológica: Aporte de sabor y aroma. Aplicaciones en productos lácteos: Leches saborizadas, yogures, postres lácteos. A continuación se detallan los 5 Puntos Críticos de Control identificados para este aditivo mediante aplicación del árbol de decisión Codex.

**Tabla 3.13. Matriz HACCP para Aromatizantes (Vainillina, Esencias Naturales, Lactato de Etilo)**

| **ID PCC** | **Etapa**                                                 | **Peligro**                                                                                   | **Límite Crítico**                                                                  | **Monitoreo**                                                     | **Acción Correctiva**                                                                                                |
|------------|-----------------------------------------------------------|-----------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------|-------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------|
| PCC-056    | Recepción aromatizantes naturales/sintéticos              | Químico: solventes residuales (etanol, propilenglicol); metales pesados en esencias naturales | Etanol <60°C; pérdida organoléptica                            | Adición post-pasteurización/UHT en T<20% aroma: evaluar retiro de lote por calidad |
| PCC-059    | Dosificación (potencia aromática)                         | Químico: dosis excesiva sensorialmente rechazable; baja ineficaz                              | Vainillina 30-80 mg/kg; esencias naturales 0.05-0.2% v/v; lactato etilo 10-50 mg/kg | Balanza; panel sensorial entrenado                                | Ajustar dosis según panel; si exceso: dilución o reasignación SKU                                                    |
| PCC-060    | Estabilidad durante vida útil (volatilización, oxidación) | Químico: degradación aromática por luz/oxígeno; aldehídos a ácidos                            | Pérdida aroma |

# Capítulo 4. Límites Críticos Establecidos
Los límites críticos constituyen el tercer principio del HACCP y representan los valores cuantitativos o cualitativos que distinguen una operación controlada de una operación fuera de control. Un límite crítico correctamente establecido debe ser medible en tiempo real o en plazo corto, estar basado en evidencia científica o regulatoria, y ser verificable mediante métodos analíticos reconocidos. Este capítulo establece los límites críticos para cada uno de los 60 PCC identificados en el capítulo 3, organizados en cuatro categorías: dosis regulatorias, concentraciones tóxicas, parámetros de pH y parámetros de temperatura.

## 4.1 Concepto y Tipos de Límites Críticos

El Codex Alimentarius define el límite crítico como 'un criterio que separa la aceptabilidad de la inaceptabilidad del funcionamiento de un PCC, el cual debe estar basado en evidencia científica'. Los límites críticos pueden clasificarse en tres tipos según su origen y naturaleza. Los límites regulatorios son aquellos establecidos por marcos normativos (Codex, FDA, UE, Mercosur) y no pueden ser excedidos bajo ninguna circunstancia, su violación constituye una infracción legal. Los límites operacionales son establecidos por la empresa con un margen de seguridad por debajo del límite regulatorio, su violación requiere acción correctiva interna pero no necesariamente implica incumplimiento legal. Los límites de calidad son parámetros adicionales que la empresa se autoimpone para garantizar la calidad sensorial o funcional del producto.

La distinción entre estos tres tipos de límites es importante para el diseño del sistema de acción correctiva. Una desviación del límite de calidad genera una alerta interna para ajuste del proceso. Una desviación del límite operativo requiere investigación y corrección. Una desviación del límite regulatorio exige detención del proceso, evaluación del impacto en la inocuidad, posible retiro de producto y notificación a autoridades. Esta diferenciación permite a la empresa responder proporcionalmente a cada situación sin sobrecargar el sistema con acciones innecesarias.

## 4.2 Dosis Mínimas y Máximas Regulatorias

Las dosis máximas de aditivos en productos lácteos están establecidas por los marcos regulatorios internacionales y varían según la categoría específica del producto. Para un mismo aditivo, las dosis pueden diferir entre Codex, FDA, UE y Mercosur, lo que obliga a las empresas exportadoras a cumplir el estándar más restrictivo o a producir formulaciones específicas por mercado. La tabla siguiente presenta las dosis máximas para los principales aditivos en categorías representativas de productos lácteos.

**Tabla 4.1. Dosis Máximas Regulatorias Comparativas (mg/kg producto final)**

| **Aditivo**               | **Codex CXS 192-1995**               | **FDA 21 CFR**               | **UE 1333/2008**                              | **Mercosur RTC 11/06**            |
|---------------------------|--------------------------------------|------------------------------|-----------------------------------------------|-----------------------------------|
| Sorbato de potasio (E202) | 1000-3000 según categoría            | GRAS (GMP)                   | 300-2000 según categoría                      | 1000-2000 según categoría         |
| Benzoato de sodio (E211)  | 150-1000 según categoría             | GRAS (GMP)                   | 150-500 (categorías limitadas)                | 300-1000                          |
| Carrageninas (E407)       | GMP (quantum satis)                  | GRAS ≤0.8% en producto final | Quantum satis                                 | GMP                               |
| Lecitina (E322)           | GMP                                  | GRAS                         | Quantum satis                                 | GMP                               |
| Goma xantana (E415)       | GMP                                  | GRAS                         | Quantum satis (algunas categorías con límite) | GMP                               |
| Goma guar (E412)          | GMP                                  | GRAS ≤1% en producto final   | Quantum satis                                 | GMP                               |
| Tartrazina (E102)         | No autorizada en algunos lácteos     | Permitida hasta 100 mg/kg    | No autorizada en lácteos                      | Prohibida en productos infantiles |
| Annatto (E160b)           | 100-600 según categoría              | Permitido 30-80 mg/kg        | 10-50 mg/kg según categoría                   | 100-200 mg/kg                     |
| Ácido cítrico (E330)      | GMP                                  | GRAS                         | Quantum satis                                 | GMP                               |
| Sucralosa (E955)          | 100-400 según categoría              | Permitida 100-400 mg/kg      | 200-580 mg/kg según categoría                 | 100-300 mg/kg                     |
| Aspartamo (E951)          | Prohibido en fórmulas infantiles     | Permitido 200-1000 mg/kg     | Prohibido en fórmulas infantiles              | Prohibido en productos infantiles |
| BHA (E320)                | No autorizado en fórmulas infantiles | GRAS ≤200 mg/kg sobre grasa  | No autorizado en productos infantiles         | Prohibido en productos infantiles |
| BHT (E321)                | No autorizado en fórmulas infantiles | GRAS ≤200 mg/kg sobre grasa  | No autorizado en productos infantiles         | Prohibido en productos infantiles |
| Tocoferoles (E306)        | GMP                                  | GRAS                         | Quantum satis                                 | GMP                               |
| Vainillina                | 70-200 según categoría               | GRAS                         | 50-100 mg/kg según categoría                  | 70-200 mg/kg                      |

La dosis mínima efectiva, aunque no está típicamente regulada, es igualmente importante para asegurar la funcionalidad del aditivo. Dosis por debajo de la mínima efectiva resultan en productos con funcionalidad reducida (textura inadecuada, conservación insuficiente, color pálido). Las dosis mínimas recomendadas se basan en la literatura técnica y en la experiencia operativa, y deben validarse para cada formulación específica.

**Tabla 4.2. Dosis Mínimas Efectivas Recomendadas**

| **Aditivo**        | **Dosis mínima efectiva** | **Función garantizada**                                   |
|--------------------|---------------------------|-----------------------------------------------------------|
| Sorbato de potasio | 300 mg/kg                 | Inhibición mohos y levaduras en yogur (vida útil 21 días) |
| Benzoato de sodio  | 150 mg/kg                 | Inhibición bacteriana en leches saborizadas ácidas        |
| Carrageninas (κ)   | 0.02% (200 mg/kg)         | Gelificación en flanes lácteos                            |
| Lecitina           | 0.1% (1000 mg/kg)         | Emulsión en leches en polvo instantáneas                  |
| Goma xantana       | 0.05% (500 mg/kg)         | Suspensión en leches saborizadas                          |
| Annatto            | 20 mg/kg                  | Coloración amarilla perceptible en queso                  |
| Ácido cítrico      | 0.1% (1000 mg/kg)         | Ajuste pH ácido en leches fermentadas                     |
| Sucralosa          | 50 mg/kg                  | Equivalencia dulzor con 5% azúcar                         |
| BHA+BHT 1:1        | 50 mg/kg sobre grasa      | Estabilidad oxidativa 6 meses                             |
| Vainillina         | 30 mg/kg                  | Aroma vainilla perceptible                                |

## 4.3 Concentraciones Tóxicas de Referencia

Las concentraciones tóxicas de referencia constituyen la base científica para el establecimiento de los ADI y los límites máximos regulatorios. Las tres referencias principales son: la Dosis Letal Media (LD50) que indica la dosis que causa la muerte al 50% de la población animal de prueba, utilizada como indicador de toxicidad aguda; la Dosis Sin Efecto Adverso Observado (NOAEL) que es la dosis más alta que no causa efecto adverso en estudios subcrónicos o crónicos; y la Dosis Diaria Admisible (ADI) que es la dosis que puede ser ingerida diariamente durante toda la vida sin riesgo apreciable, calculada como NOAEL dividido por un factor de seguridad (típicamente 100).

La interpretación de estos valores requiere conocimiento toxicológico. La LD50 no es directamente extrapolable a humanos pero permite comparar la toxicidad relativa entre sustancias. El NOAEL depende del modelo animal, la duración del estudio y los parámetros monitoreados, pudiendo variar entre estudios. El ADI, al incorporar factores de seguridad, es el valor más robusto para gestión de riesgo y constituye la base de los límites regulatorios. Una empresa láctea debe asegurar que la exposición diaria esperada del consumidor promedio (considerando todos los productos que contienen el aditivo) no exceda el ADI.

> [!info] Cálculo de Margen de Seguridad ADI Fórmula: %ADI = (Ingesta diaria aditivo en producto × 100) / (ADI × peso corporal consumidor) Ejemplo práctico: Yogur con 1500 mg/kg de sorbato de potasio; consumo diario 200g = 300 mg sorbato. ADI sorbato = 25 mg/kg pc/día. Para consumidor 60kg: ADI = 1500 mg/día. %ADI = (300 × 100) / 1500 = 20%. Margen restante: 80% para otras fuentes (queso, jugos, etc.). Acción: Si %ADI >80%, reformular reduciendo dosis o diversificar aditivos. Verificación: Análisis de consumo nacional + dosis producto + cálculo %ADI por categoría consumidor.


## 4.4 pH Críticos por Producto y Aditivo

El pH es uno de los parámetros críticos más importantes en productos lácteos porque afecta tanto la funcionalidad de los aditivos como la seguridad microbiológica del producto. Para conservantes como sorbato de potasio y benzoato de sodio, el pH determina la proporción entre la forma activa (ácido no disociado) y la forma inactiva (anión). El sorbato requiere pH por debajo de 6.5 para mantener eficacia antimicrobiana, con actividad óptima entre pH 4.0 y 5.5. El benzoato es aún más sensible, requiriendo pH por debajo de 4.5 para actividad significativa, con óptimo en pH 2.5-4.0.

Para estabilizantes como carrageninas, el pH afecta la interacción con las caseínas de la leche. A pH por debajo de 4.0 (cercano al punto isoeléctrico de la caseína a pH 4.6), las carrageninas pueden provocar coagulación o sinéresis, mientras que a pH entre 6.5 y 7.0 mantienen su funcionalidad estabilizante óptima. Los fosfatos y citratos son sensibles a pH bajo, pudiendo precipitar como sales cálcicas insolubles en medios ácidos. Las gomas como xantana y guar son estables en un amplio rango de pH (2-12), lo que las hace versátiles para diferentes categorías de producto.

**Tabla 4.3. pH Críticos por Tipo de Producto Lácteo y Aditivo**

| **Producto lácteo**      | **pH objetivo** | **pH crítico mínimo** | **pH crítico máximo** | **Aditivos sensibles**                 |
|--------------------------|-----------------|-----------------------|-----------------------|----------------------------------------|
| Leche UHT                | 6.6-6.8         | 6.4                   | 6.9                   | Fosfatos (precipitación), Carrageninas |
| Yogur                    | 4.0-4.5         | 3.8                   | 4.6                   | Carrageninas (sinéresis), Lecitina     |
| Queso fresco             | 5.0-5.4         | 4.8                   | 5.6                   | Benzoato (ineficaz si >4.5)           |
| Queso madurado           | 5.2-5.6         | 5.0                   | 5.8                   | Sorbato (reducción actividad si >6.5) |
| Leche condensada         | 6.0-6.4         | 5.8                   | 6.5                   | Carrageninas, Fosfatos                 |
| Postres lácteos          | 6.4-6.8         | 6.2                   | 7.0                   | Carrageninas, Gomas                    |
| Helados                  | 6.5-6.8         | 6.3                   | 7.0                   | Lecitina, Gomas                        |
| Leches saborizadas       | 6.5-6.8         | 6.3                   | 7.0                   | Carrageninas, Colorantes               |
| Leche fermentada (kéfir) | 4.2-4.5         | 4.0                   | 4.6                   | Carrageninas, Fosfatos                 |
| Fórmula infantil         | 6.7-7.0         | 6.5                   | 7.2                   | Lecitina, Tocoferoles                  |

## 4.5 Temperaturas Críticas de Adición y Procesamiento

La temperatura afecta la funcionalidad y estabilidad de los aditivos en todas las etapas del proceso lácteo. Durante la disolución e hidratación, ciertos aditivos requieren temperaturas elevadas para alcanzar disolución completa: carrageninas entre 60-80°C, lecitinas entre 40-60°C (líquidas) o 50-70°C (en polvo), fosfatos y citratos a 50-70°C. Por el contrario, los aromatizantes y cultivos lácticos son termosensibles y deben añadirse a temperaturas por debajo de 40°C y 45°C respectivamente.

Durante el tratamiento térmico del producto final, las temperaturas elevadas pueden degradar aditivos termolábiles. El aspartamo se descompone a temperaturas superiores a 100°C, perdiendo dulzor, por lo que no es apto para productos UHT. Los colorantes naturales como carotenoides y antocianinas se degradan con calor, perdiendo color. Los cultivos lácticos se inactivan completamente a pasteurización HTST, por lo que se añaden después del tratamiento térmico en productos fermentados. Los antioxidantes BHA y BHT son estables hasta 200°C, manteniendo su funcionalidad incluso en procesos UHT.

**Tabla 4.4. Temperaturas Críticas de Aditivos en Lácteos**

| **Aditivo**        | **T disolución/hidratación** | **T máxima proceso (estabilidad)** | **T almacenamiento**             | **Observaciones**                        |
|--------------------|------------------------------|------------------------------------|----------------------------------|------------------------------------------|
| Sorbato de potasio | 20-50°C                      | ≤120°C (estable UHT)               | ≤25°C seco                       | Sin restricciones térmicas críticas      |
| Benzoato de sodio  | 20-50°C                      | ≤100°C (evitar formación benceno)  | ≤25°C seco                       | No combinar con ácido ascórbico en UHT   |
| Carrageninas       | 65-80°C (20-30 min)          | ≤140°C UHT corto                   | ≤25°C seco HR<30°C prolongado          |
| Lecitina en polvo  | 50-70°C                      | ≤138°C UHT                         | ≤25°C HR<80°C)          | ≤25°C HR<100°C, no UHT              |
| BHA/BHT            | 40-60°C (en grasa)           | ≤200°C                             | ≤25°C oscuro                     | Estables incluso en fritura              |
| Vainillina         | Adición ≤40°C                | Adición post-pasteurización        | ≤25°C oscuro                     | Volatilización si T>60°C                |

## 4.6 Límites Operacionales vs Regulatorios

La distinción entre límites operacionales y regulatorios es fundamental para el diseño eficiente del sistema HACCP. Los límites regulatorios son intocables y su violación tiene consecuencias legales; los límites operacionales son más estrictos y permiten a la empresa actuar antes de llegar al límite regulatorio. Por ejemplo, si el límite regulatorio para sorbato de potasio es 3000 mg/kg, la empresa puede establecer un límite operacional de 2500 mg/kg (83% del regulatorio), de manera que una desviación del proceso que lleve la dosis a 2600 mg/kg activaría una acción correctiva interna (alerta amarilla) sin que se haya violado el límite regulatorio.

Esta aproximación de tres niveles (calidad, operativo, regulatorio) crea una zona de amortiguación que permite al sistema HACCP funcionar de manera preventiva en lugar de reactiva. La tabla siguiente muestra los tres niveles para los principales aditivos en productos lácteos.

**Tabla 4.5. Niveles de Límites para Aditivos en Lácteos**

| **Aditivo**                    | **Límite Calidad (mg/kg)** | **Límite Operacional (mg/kg)** | **Límite Regulatorio (mg/kg)** |
|--------------------------------|----------------------------|--------------------------------|--------------------------------|
| Sorbato en yogur               | 1000-1200                  | ≤1500                          | ≤2000 (UE) / ≤3000 (Codex)     |
| Benzoato en leche saborizada   | 200-300                    | ≤500                           | ≤1000                          |
| Carragenina en postres         | 1500-2000                  | ≤2500                          | GMP (sin límite numérico)      |
| Lecitina en leche en polvo     | 2000-3000                  | ≤4000                          | GMP                            |
| Sucralosa en yogur light       | 100-150                    | ≤200                           | ≤400 (UE)                      |
| Vainillina en leche saborizada | 50-60                      | ≤70                            | ≤100                           |
| Annatto en queso               | 40-50                      | ≤60                            | ≤80                            |
| BHA+BHT en mantequilla         | 100-150                    | ≤180                           | ≤200 (sobre grasa)             |

# Capítulo 5. Procedimientos de Monitoreo

El monitoreo constituye el cuarto principio del HACCP y representa la actividad operativa de verificación continua del cumplimiento de los límites críticos. Un sistema de monitoreo efectivo debe responder cuatro preguntas fundamentales para cada PCC: qué se monitorea, cómo se monitorea, con qué frecuencia se monitorea, y quién es responsable del monitoreo. Este capítulo desarrolla cada uno de estos aspectos para los 60 PCC identificados en el capítulo 3, estableciendo frecuencias de muestreo, métodos analíticos, equipos de medición y formatos de registro estandarizados.

## 5.1 Principios del Monitoreo HACCP

El monitoreo HACCP tiene como objetivo primario detectar desviaciones de los límites críticos en tiempo real o en el menor plazo posible, permitiendo acciones correctivas inmediatas antes de que el producto no conforme llegue al consumidor. Adicionalmente, el monitoreo proporciona documentación trazable del control del proceso, esencial para auditorías regulatorias y para la defensa en caso de litigios por inocuidad alimentaria. El sistema debe diseñarse de manera que el tiempo entre la desviación y su detección sea menor al tiempo de retención del producto en planta, permitiendo la segregación antes de la distribución.

Un principio fundamental del monitoreo es la 'preferencia por métodos continuos sobre discontinuos'. Siempre que sea técnicamente posible, el monitoreo continuo (registradores de temperatura, pH-metros en línea, detectores metálicos en banda) es preferible al muestreo por lotes o por turno, porque reduce el riesgo de no detectar desviaciones intermitentes. Cuando el monitoreo continuo no es factible (por ejemplo, análisis de pureza de aditivo por HPLC), la frecuencia de muestreo debe calcularse estadísticamente con base en la variabilidad histórica del proceso y la severidad del peligro controlado.

## 5.2 Frecuencia de Muestreo por PCC

La frecuencia de muestreo debe calibrarse según tres factores: la criticidad del PCC (severidad del peligro controlado), la variabilidad histórica del parámetro, y la viabilidad operativa del muestreo. Para PCC de alta criticidad (dosis de aditivos con ADI bajo, control de alérgenos, presencia de patógenos), se requiere monitoreo continuo o por lote. Para PCC de criticidad media (pH, temperatura de proceso), se admite monitoreo por turno o cada cuatro horas. Para PCC de criticidad baja (parámetros de calidad funcional), puede ser suficiente monitoreo diario o semanal.

**Tabla 5.1. Frecuencia de Muestreo Recomendada por Tipo de PCC**

| **Tipo de PCC**       | **Parámetro**                    | **Frecuencia mínima**                                     | **Método**                                    | **Responsable**       |
|-----------------------|----------------------------------|-----------------------------------------------------------|-----------------------------------------------|-----------------------|
| Recepción de aditivos | CoA pureza, identidad, alérgenos | Cada lote recibido                                        | Verificación documental + análisis trimestral | Jefe de Calidad       |
| Recepción de aditivos | Metales pesados                  | Cada lote (nuevos proveedores); trimestral (consolidados) | ICP-MS (laboratorio externo)                  | Laboratorio           |
| Dosificación          | Peso de aditivo                  | Cada batch (continuo si automatizado)                     | Balanza calibrada ±0.1g                       | Operario producción   |
| Disolución            | Temperatura                      | Continuo (registrador)                                    | Termógrafo calibrado                          | Operario producción   |
| Disolución            | Tiempo de agitación              | Cada preparación                                          | Cronómetro + bitácora                         | Operario producción   |
| Adición al producto   | pH                               | Cada batch (continuo si en línea)                         | pH-metro calibrado buffers 4/7                | Operario producción   |
| Tratamiento térmico   | Temperatura/tiempo               | Continuo                                                  | Registrador con alarma                        | Supervisor proceso    |
| Producto final        | Dosis aditivo                    | Mensual + cambio formulación                              | HPLC según AOAC                               | Laboratorio           |
| Producto final        | Microbiología                    | Cada lote                                                 | ISO 4833, ISO 6579, ISO 16649                 | Laboratorio           |
| Almacenamiento        | Temperatura cámara               | Continuo + alarma                                         | Termógrafo + sensor remoto                    | Supervisor almacén    |
| Almacenamiento        | HR cámara                        | Continuo                                                  | Higrómetro                                    | Supervisor almacén    |
| Etiquetado            | Declaración alérgenos            | Cada cambio arte final + anual                            | Revisión documental                           | Aseguramiento calidad |
| Distribución          | T vehículo refrigerado           | Continuo GPS+sensor                                       | Data logger                                   | Logística             |

## 5.3 Métodos Analíticos para Aditivos

La verificación analítica de la concentración de aditivos en productos lácteos requiere métodos instrumentales validados que ofrezcan precisión, exactitud y reproducibilidad adecuadas. Los principales métodos utilizados son cromatografía líquida de alta resolución (HPLC), cromatografía de gases acoplada a espectrometría de masas (GC-MS), espectrofotometría UV-Visible, y técnicas más especializadas como ICP-MS para metales y ELISA para proteínas alergénicas. Cada método tiene ventajas y limitaciones que deben considerarse al seleccionar la técnica óptima para cada aditivo.

### 5.3.1 HPLC para Conservantes y Edulcorantes

La cromatografía líquida de alta resolución (HPLC) es el método de elección para conservantes (sorbato, benzoato), edulcorantes (sacarina, aspartamo, sucralosa, acesulfamo K) y colorantes sintéticos. El método AOAC 994.10 para sorbato y benzoato en alimentos utiliza columna C18, fase móvil buffer fosfato pH 6.5 acetonitrilo 60:40, detección UV a 254 nm, con límite de detección de 5 mg/kg y recuperación de 95-105%. Para edulcorantes, el método IDF 231:2008 utiliza columna C18, fase móvil gradiente buffer fosfato-acetonitrilo, detección UV 220 nm, LOD 1 mg/kg.

La validación del método HPLC debe incluir los parámetros establecidos en la guía ICH Q2(R1): especificidad, linealidad, exactitud, precisión (repetibilidad y reproducibilidad), límite de detección, límite de cuantificación y rango. La validación interna debe realizarse al implementar el método y revalidarse tras cualquier cambio en el equipo, columna o reactivos. La participación en pruebas de proficiency (ring tests) con laboratorios de referencia al menos anualmente es indispensable para verificar la confiabilidad de los resultados.

### 5.3.2 GC-MS para Aromatizantes y Contaminantes Orgánicos

La cromatografía de gases acoplada a espectrometría de masas (GC-MS) se utiliza para análisis de aromatizantes (vainillina, lactato de etilo, esencias), solventes residuales (hexano, etanol, propilenglicol), y contaminantes orgánicos específicos como benceno (por interacción benzoato-ascórbico). El método EPA 8260B adaptado para matrices alimentarias permite detección en ppb de una amplia gama de compuestos volátiles. Para benceno en bebidas y lácteos, el método AOAC 997.25 utiliza headspace-SPME con detección GC-MS, LOD 0.5 μg/kg.

La preparación de muestra es crítica en GC-MS. Para productos lácteos, la matriz rica en grasas y proteínas requiere extracción con solventes orgánicos (diclorometano, hexano) seguida de limpieza por silica gel o SPE C18. La utilización de headspace (HS-GC-MS) permite análisis directo de volátiles sin extracción, con menor manipulación y mayor reproducibilidad. La verificación periódica con materiales de referencia certificados (CRM) garantiza la exactitud de los resultados.

### 5.3.3 Espectrofotometría UV-Vis para Colorantes

La espectrofotometría UV-Visible es el método más simple y económico para colorantes sintéticos (tartrazina E102, sunset yellow E110, azorrubina E122). Cada colorante tiene un λmax característico (tartrazina 426 nm, sunset 480 nm, azorrubina 515 nm) que permite cuantificación directa por absorbancia. La limitación es la interferencia por colorantes naturales presentes en la matriz láctea y por productos de degradación. Para análisis confirmatorio o de mezclas de colorantes, se recomienda HPLC-DAD (detector de arreglo de diodos) que permite separación cromatográfica y detección espectral simultánea.

### 5.3.4 ICP-MS para Metales Pesados

La Espectrometría de Masas con Plasma Acoplado Inductivamente (ICP-MS) es la técnica gold standard para cuantificación de metales pesados en aditivos y productos lácteos. Ofrece límites de detección en ppb (μg/kg), amplio rango dinámico lineal (hasta 9 órdenes de magnitud), y capacidad multi-elemento simultánea. El método AOAC 993.14 adaptado permite cuantificación simultánea de Pb, Cd, As, Hg, Cr, Ni en una sola corrida. La preparación de muestra requiere digestión ácida con HNO₃ y H₂O₂ en horno microondas cerrado para mineralización completa de la matriz orgánica.

### 5.3.5 ELISA para Proteínas Alérgenas

El ensayo por inmunoensayo enzimático (ELISA) es el método de elección para detección cuantitativa de proteínas alergénicas residuales en aditivos. Existen kits comerciales validados (RIDASCREEN, BioKits, Veratox) para detección de proteína de soya, caseína, gluten, huevo, frutos secos, con LOD típicos de 1-5 ppm. La validación del kit debe verificar especificidad cruzada con otras proteínas de la matriz láctea, y la recuperación en la matriz específica del producto (leche, yogur, queso, postre).

**Tabla 5.2. Métodos Analíticos Recomendados por Aditivo**

| **Aditivo**                      | **Método principal**               | **Norma**              | **LOD / LOQ**  | **Frecuencia**                 |
|----------------------------------|------------------------------------|------------------------|----------------|--------------------------------|
| Sorbato de potasio               | HPLC-UV                            | AOAC 994.10            | 5 / 15 mg/kg   | Mensual + cambio lote          |
| Benzoato de sodio                | HPLC-UV                            | AOAC 994.10            | 5 / 15 mg/kg   | Mensual + cambio lote          |
| Carrageninas                     | Espectrofotometría metilénico      | FAO JECFA Monographs 4 | 0.01% / 0.05%  | Validación lote                |
| Lecitina                         | Cromatografía TLC + ácido acetil   | AOCS Ja 4-46           | 0.01% / 0.05%  | Cada lote                      |
| Proteína soya (alérgeno)         | ELISA                              | AOAC OMA 2016.05       | 1 / 5 ppm      | Cada lote lecitina soya        |
| Goma xantana                     | Viscosimetría rotational           | FAO JECFA              | —              | Cada lote (viscosidad)         |
| Fosfatos (P total)               | Espectrofotometría vanadomolibdato | ISO 13730              | 10 mg/kg       | Mensual                        |
| Tartrazina                       | HPLC-DAD                           | ISO/TS 11816-2         | 1 mg/kg        | Cada lote colorante            |
| Annatto (bixina)                 | HPLC-DAD                           | AOAC 2005.05           | 1 mg/kg        | Mensual                        |
| Sucralosa                        | HPLC-ELSD o HPLC-MS                | AOAC 2005.07           | 10 mg/kg       | Mensual                        |
| Aspartamo                        | HPLC-UV                            | IDF 231:2008           | 5 mg/kg        | Mensual                        |
| BHA, BHT                         | GC-FID                             | ISO 6465               | 5 mg/kg        | Trimestral                     |
| Vainillina                       | GC-MS o HPLC-UV                    | AOAC 966.22            | 5 mg/kg        | Trimestral                     |
| Metales pesados (Pb, Cd, As, Hg) | ICP-MS                             | AOAC 993.14            | 0.01-0.1 mg/kg | Trimestral + lote nuevo        |
| Benceno (control benzoato)       | HS-GC-MS                           | AOAC 997.25            | 0.5 μg/kg      | Validación + control semestral |
| Salmonella                       | PCR o cultivo                      | ISO 6579               | Ausencia/25g   | Cada lote aditivo natural      |
| Mohos y levaduras                | Recuento en placa                  | ISO 21527-1            | 10 UFC/g       | Cada lote hidrocoloide         |

## 5.4 Equipos de Medición y Calibración

La confiabilidad de los datos de monitoreo depende directamente de la calibración y el mantenimiento de los equipos de medición. Todo equipo utilizado para monitoreo HACCP debe tener un programa documentado de calibración con trazabilidad metrológica a patrones nacionales o internacionales (ISO 17025). La calibración debe realizarse con frecuencia definida según el tipo de equipo y las condiciones de uso, y los registros de calibración deben conservarse durante el período de retención documental aplicable.

**Tabla 5.3. Equipos de Medición y Calibración**

| **Equipo**               | **Aplicación HACCP**       | **Calibración**               | **Verificación diaria**           | **Mantenimiento**       |
|--------------------------|----------------------------|-------------------------------|-----------------------------------|-------------------------|
| Balanza analítica ±0.01g | Pesaje aditivos            | Anual (ISO 17025)             | Pesas patrón certificadas         | Limpieza semanal        |
| Balanza plataforma ±1g   | Pesaje batch >1kg         | Anual                         | Pesas 1kg, 5kg, 10kg              | Limpieza diaria         |
| pH-metro                 | pH producto y disoluciones | Semestral                     | Buffers 4.00, 7.00, 10.00         | Electrodo mensual       |
| Termómetro digital       | Temperatura proceso        | Semestral (termómetro patrón) | Punto de hielo 0°C                | Cambio sonda anual      |
| Termógrafo continuo      | Cámaras, proceso UHT       | Semestral                     | Comparación con termómetro patrón | Calibración anual       |
| Detector metálico        | Línea envasado             | Semestral                     | Varillas Fe, AcInox, latón        | Inspección semanal      |
| Viscosímetro Brookfield  | Aditivos hidrocoloides     | Anual + aceite patrón         | Aceite patrón 5000 cP             | Limpieza diaria         |
| Espectrofotómetro UV-Vis | Colorantes, fosfatos       | Anual + filtros didimio       | Solución K₂Cr₂O₇                  | Limpieza cubetas diaria |
| Cromatógrafo HPLC        | Conservantes, edulcorantes | Anual (servicio técnico)      | Mezcla patrón certificado         | Mantenimiento semanal   |
| Cromatógrafo GC-MS       | Aromatizantes, benceno     | Anual                         | Estándar interno deuterado        | Mantenimiento semanal   |
| ICP-MS                   | Metales pesados            | Anual                         | Solución multi-elemento           | Limpieza semanal        |
| Higrómetro               | HR almacenamiento          | Anual                         | Solución salina saturada          | Cambio sensor 2 años    |
| Cronómetro               | Tiempos de proceso         | Anual (patrón atómico)        | Comparación reloj atómico         | —                       |
| Data logger T/HR         | Transporte, cámaras        | Anual                         | Comparación con patrón            | Cambio batería 2 años   |

## 5.5 Registros Requeridos y Formatos Tipo

Los registros de monitoreo constituyen la evidencia documental del control del proceso y deben diseñarse para capturar toda la información necesaria para la trazabilidad y la verificación. Un registro HACCP efectivo debe incluir como mínimo: identificación del PCC, fecha y hora de monitoreo, producto y lote procesado, parámetro medido y valor encontrado, límite crítico aplicable, firma del operador que realizó el monitoreo, firma del supervisor que verificó, y espacio para registro de acciones correctivas si aplicó.

La transición hacia sistemas electrónicos de registro (e-records) requiere cumplimiento del 21 CFR Part 11 (FDA) que establece requisitos para firmas electrónicas, auditoría de cambios, y seguridad de datos. La utilización de LIMS (Laboratory Information Management Systems) y MES (Manufacturing Execution Systems) permite captura automática de datos de equipos en línea, reduciendo errores de transcripción y facilitando análisis de tendencias. Los sistemas electrónicos deben validarse según GAMP 5 y mantener backups redundantes con recuperación verificada.

> [!danger] Formato de Registro HACCP — Elementos Obligatorios Encabezado: Identificación empresa, planta, línea, producto, lote, fecha, turno. Datos del PCC: Código PCC, descripción etapa, peligro controlado. Parámetros de monitoreo: Variable, valor esperado, valor medido, unidad, método de medición. Límite crítico: Valor numérico, referencia normativa (Codex/FDA/UE). Acción correctiva: Aplicada (sí/no), descripción, identificación producto segregado. Verificación: Firma operador, firma supervisor, fecha verificación. Observaciones: Cualquier evento anormal, mantenimiento, cambio de operador. Archivo: Número de registro, tiempo retención (mínimo 2 años FDA, 5 años UE).


# Capítulo 6. Acciones Correctivas

Las acciones correctivas constituyen el quinto principio del HACCP y representan el conjunto de actividades planificadas que se ejecutan cuando el monitoreo detecta una desviación del límite crítico. Un sistema efectivo de acciones correctivas debe responder cuatro preguntas fundamentales: qué hacer con el producto afectado, qué hacer para corregir la causa de la desviación, quién es responsable de cada acción, y cómo documentar todo el proceso. Este capítulo desarrolla protocolos específicos para cada PCC, establece criterios para disposición de producto fuera de especificación, y define los procedimientos de retiro de mercado y comunicación a autoridades sanitarias.

## 6.1 Principios de Acción Correctiva HACCP

Una acción correctiva tiene dos objetivos complementarios. Primero, controlar el producto no conforme, identificándolo, segregándolo y disponiendo su destino final (reproceso, reprocesamiento, degradación, destrucción) de manera que nunca llegue al consumidor en condiciones que comprometan la inocuidad. Segundo, corregir la causa raíz de la desviación para prevenir su repetición, lo que requiere un análisis profundo del proceso, los equipos, los procedimientos y el personal involucrado.

El principio de 'acción correctiva predefinida' establece que cada PCC debe tener documentadas las acciones correctivas específicas antes de que ocurra la desviación. Esto permite una respuesta rápida, consistente y basada en criterios técnicos, en lugar de decisiones improvisadas bajo presión. Las acciones correctivas predefinidas deben ser claras, ejecutables por personal capacitado, y proporcionar instrucciones paso a paso. Cuando una desviación real ocurra, el protocolo se activa inmediatamente, acelerando la respuesta y reduciendo el riesgo de errores.

## 6.2 Protocolos Específicos por PCC

Cada PCC tiene desviaciones típicas que pueden ocurrir, y para cada una debe existir un protocolo específico de respuesta. A continuación se presentan los protocolos para las desviaciones más frecuentes en los PCC de aditivos en productos lácteos. Estos protocolos deben adaptarse a las condiciones específicas de cada planta y validarse mediante simulacros periódicos.

### 6.2.1 Protocolo: Dosis Excesiva de Aditivo

La detección de una dosis excesiva de aditivo (peso verificado mayor al límite operacional) requiere las siguientes acciones inmediatas: (1) detener la dosificación y el proceso inmediatamente; (2) segregar el lote afectado con identificación clara 'PRODUCTO NO CONFORME - CUARENTENA'; (3) notificar al supervisor de calidad y al jefe de planta; (4) realizar análisis cuantitativo por HPLC del contenido real del aditivo en el producto; (5) evaluar el resultado contra el límite regulatorio aplicable; (6) disponer el producto según el resultado: si excede límite regulatorio, destrucción documentada; si está entre límite operacional y regulatorio, evaluar uso alternativo (reproceso con dilución o reasignación a SKU compatible); (7) investigar causa raíz: calibración balanza, error operativo, falla en instructivo; (8) implementar acción preventiva y verificar efectividad.

### 6.2.2 Protocolo: Desviación de pH del Producto

La detección de pH fuera del rango crítico requiere: (1) detener el proceso; (2) segregar producto afectado; (3) evaluar severidad: si pH crítico excedido compromete funcionalidad del aditivo (ej. benzoato ineficaz a pH>4.5), evaluar re-proceso con ajuste de pH usando ácido orgánico permitido; si pH crítico provoca precipitación (carrageninas a pH

### 6.2.3 Protocolo: Falla de Temperatura en Tratamiento Térmico
La desviación de temperatura en tratamiento térmico (pasteurización o UHT) representa una de las situaciones más críticas porque compromete la seguridad microbiológica del producto. Acciones: (1) desvío automático a tanque de retención (no avanza a envasado); (2) verificación inmediata del sensor de temperatura y comparación con termómetro patrón; (3) si la desviación es real: reproceso térmico completo del lote (si el producto lo permite, ej. leche UHT puede re-procesarse una vez); si no permite reproceso: destrucción documentada; (4) análisis microbiológico del producto antes y después del reproceso; (5) investigación técnica: fallo de vapor, válvula, sensor, programación; (6) registro completo del incidente con duración, causas, acciones tomadas, volumen afectado, disposition final.

### 6.2.4 Protocolo: Detección de Patógenos en Aditivo Natural

La detección de Salmonella, E. coli O157:H7 u otro patógeno en un aditivo natural (goma, carragenina, lecitina) requiere: (1) cuarentena inmediata del lote del aditivo; (2) cuarentena de todos los productos lácteos fabricados con ese lote en los últimos 30 días; (3) análisis confirmatorio del patógeno por método PCR o ISO 6579 con serotipificación; (4) notificación a la autoridad sanitaria competente (INVIMA, FDA, EFSA) en plazo de 24 horas si el producto ha sido distribuido; (5) retiro de mercado de los productos afectados (clase I si el patógeno es Salmonella en producto listo para consumo); (6) investigación de causa: auditoría al proveedor, transporte, condiciones de almacenamiento; (7) acciones correctivas: cambio de proveedor, refuerzo de análisis de entrada, ajuste de tratamiento térmico si necesario.

## 6.3 Disposición de Producto Fuera de Especificación

La disposición de producto no conforme debe seguir una jerarquía de opciones basada en la inocuidad, la viabilidad técnica y el impacto económico. La decisión debe documentarse con justificación técnica y aprobación del comité de calidad. Las opciones disponibles, en orden de preferencia, son: liberación condicionada, reproceso, reasignación a SKU compatible, degradación a producto de menor categoría, uso como alimento animal, y destrucción. Cada opción tiene criterios técnicos específicos que deben cumplirse.

**Tabla 6.1. Matriz de Disposición de Producto No Conforme**

| **Tipo desviación**             | **Liberación condicional** | **Reproceso**           | **Reasignación SKU** | **Degradación** | **Destrucción**               |
|---------------------------------|----------------------------|-------------------------|----------------------|-----------------|-------------------------------|
| Dosis excesiva <límite reg.    | No                         | No (si supera ADI)      | No                   | No              | Sí (obligatoria)              |
| pH fuera de rango               | No                         | Sí (ajuste ácido)       | No                   | No              | Sí (si coagulación)           |
| Precipitación carragenina       | No                         | Sí (con filtración)     | No                   | Sí (postres)    | Sí (si textura inaceptable)   |
| Fall térmico (pasteurización)   | No                         | Sí (re-pasteurización)  | No                   | No              | Sí (si degradado)             |
| Presencia alérgeno no declarado | No                         | No                      | No                   | No              | Sí (si etiquetado incorrecto) |
| Benceno >5 μg/kg               | No                         | No                      | No                   | No              | Sí (clase II retiro)          |
| Salmonella positiva             | No                         | Sí (re-proceso térmico) | No                   | No              | Sí (si listo para consumo)    |
| Mohos >límite (calidad)        | Sí (con justificación)     | No                      | Sí (en postres)      | Sí              | Sí (si >1000 UFC/g)          |
| Aflatoxina >límite             | No                         | No                      | No                   | No              | Sí (obligatoria)              |

## 6.4 Retiros de Mercado (Recall)

El retiro de mercado es la acción más grave en el sistema HACCP y se ejecuta cuando un producto que no cumple con los estándares de inocuidad ha sido distribuido al mercado. La FDA clasifica los retiros en tres clases según la severidad del peligro: clase I para situaciones con probabilidad razonable de causar efectos adversos graves para la salud o la muerte (ej. presencia de Salmonella, alérgenos no declarados, benceno >5 μg/kg); clase II para situaciones con probabilidad remota de efectos adversos temporales o reversible (ej. dosis excesiva que no supera ADI crónicamente); clase III para situaciones sin probabilidad de efectos adversos pero que violan regulaciones (ej. errores de etiquetado no alergénicos).

El procedimiento de retiro de mercado debe estar documentado en un plan de recall que se actualice anualmente. El plan debe incluir: equipo de recall (CEO, director calidad, director logística, director comercial, asesor legal); base de datos de trazabilidad que permita identificar en menos de 4 horas todos los lotes afectados y su ubicación; lista de contactos de autoridades sanitarias; lista de contactos de distribuidores y clientes; procedimientos de comunicación al consumidor (web, redes sociales, prensa); procedimientos logísticos de recuperación del producto; procedimientos de disposición final del producto recuperado; y simulacro anual de recall para verificar la efectividad del sistema.

**Tabla 6.2. Clasificación de Retiros de Mercado (FDA)**

| **Clase** | **Criterio**                                    | **Ejemplos en lácteos**                                                | **Plazo notificación FDA** | **Acción producto**              |
|-----------|-------------------------------------------------|------------------------------------------------------------------------|----------------------------|----------------------------------|
| I         | Peligro grave para la salud o muerte            | Salmonella, alérgeno no declarado, benceno>5μg/kg, aflatoxina>límite | 24 horas                   | Destrucción                      |
| II        | Efectos adversos temporales o reversibles       | Dosis excesiva sin superar ADI, mohos >límite                         | 72 horas                   | Retiro + disposición caso a caso |
| III       | Sin riesgo para la salud, violación regulatoria | Errores etiquetado no alergénico, defecto calidad                      | 7 días                     | Retiro + posible reproceso       |

## 6.5 Comunicación a Autoridades Sanitarias

La comunicación a autoridades sanitarias es un componente crítico del manejo de incidentes de inocuidad alimentaria. Cada jurisdicción tiene requisitos específicos de notificación que deben conocerse y documentarse antes de que ocurra un incidente. En Colombia, el INVIMA debe ser notificado en 24 horas para retiros clase I. En Estados Unidos, la FDA exige notificación en 24 horas para peligros clase I mediante el Reportable Food Registry (RFR). En la Unión Europea, el Sistema de Alerta Rápida para Alimentos y Piensos (RASFF) requiere notificación inmediata por la autoridad nacional competente.

La notificación debe incluir como mínimo: identificación del producto (nombre, marca, lote, fecha de producción, fecha de vencimiento), descripción del peligro y su origen, volumen de producto afectado y distribución geográfica, acciones tomadas por la empresa (retiro, cuarentena, destrucción), y contacto del responsable de calidad. La comunicación debe realizarse por escrito y mantenerse evidencia documental. Las autoridades pueden requerir información adicional o realizar inspecciones in situ, para lo cual la empresa debe estar preparada con todos los registros HACCP, análisis de laboratorio y documentación de trazabilidad disponibles.

## 6.6 Análisis de Causa Raíz

El análisis de causa raíz (Root Cause Analysis, RCA) es el proceso sistemático para identificar la causa fundamental de una desviación, no solo los síntomas visibles. Un RCA efectivo previene la repetición del incidente al dirigir las acciones correctivas al origen real del problema. Las herramientas más utilizadas en HACCP son el método de los 5 Porqués, el diagrama de Ishikawa (espina de pescado), y el Análisis de Modos de Falla y Efectos (FMEA).

El método de los 5 Porqués consiste en preguntar iterativamente '¿por qué?' hasta llegar a la causa fundamental. Por ejemplo: ¿por qué se adicionó 50% más sorbato del necesario? Porque el operario leyó mal la fórmula. ¿Por qué leyó mal? Porque el formato de fórmula tenía tipografía pequeña. ¿Por qué tenía tipografía pequeña? Porque el formato no fue diseñado para fácil lectura. ¿Por qué no fue diseñado para fácil lectura? Porque no existe estándar de diseño de formatos de fórmula. ¿Por qué no existe estándar? Porque no se incluye en el sistema de gestión documental. La causa raíz identificada conduce a una acción preventiva robusta: implementar un estándar de diseño de formatos que sea parte del sistema documental.

El diagrama de Ishikawa clasifica las causas potenciales en seis categorías (las 6M): Método (procedimientos, instrucciones), Máquina (equipos, calibración), Material (aditivos, materias primas), Mano de obra (personal, capacitación), Medición (instrumentos, métodos), y Medio ambiente (condiciones de planta). Para cada categoría se listan las causas potenciales y se evalúa su contribución al incidente. Este enfoque estructurado asegura que no se omitan categorías importantes de causas.

# Capítulo 7. Sistemas de Verificación

La verificación constituye el sexto principio del HACCP y representa el conjunto de actividades, distintas del monitoreo, que confirman que el plan HACCP está funcionando según lo diseñado y que los peligros significativos están siendo efectivamente controlados. Mientras el monitoreo responde a la pregunta 'estamos cumpliendo el límite crítico ahora?', la verificación responde a 'está el sistema HACCP funcionando correctamente en su conjunto?'. Esta distinción conceptual es fundamental para entender la complementariedad de ambas actividades en el aseguramiento de la inocuidad.

Las actividades de verificación incluyen auditorías internas, validación de métodos analíticos, análisis de tendencias estadísticas, calibración de equipos, pruebas de desempeño con muestras de referencia, y la revisión por la dirección. Cada actividad tiene una frecuencia, metodología y responsables definidos. La documentación de los resultados de verificación es esencial para demostrar a auditores externos y autoridades regulatorias que el sistema HACCP está siendo mantenido activamente y mejorado continuamente.

## 7.1 Concepto de Verificación vs Monitoreo

La diferencia fundamental entre monitoreo y verificación radica en su propósito, frecuencia y ejecutor. El monitoreo es realizado por el personal de operación como parte de su rutina diaria, con frecuencia alta (continua o por lote), y tiene como objetivo detectar desviaciones inmediatas. La verificación es realizada por personal independiente (calidad, auditoría interna, terceros) con frecuencia menor (mensual, trimestral, anual) y tiene como objetivo evaluar la efectividad y consistencia del sistema completo.

Ejemplo ilustrativo: el monitoreo del PCC-001 (recepción de sorbato) consiste en verificar el CoA de cada lote recibido. La verificación de este PCC, en cambio, incluye: revisión anual de que todos los CoA estén siendo verificados efectivamente, análisis independiente de muestras en laboratorio externo para confirmar la confiabilidad de los CoA, auditoría al proveedor para verificar su sistema de calidad, y revisión de los registros de rechazos y no conformidades para identificar tendencias. Sin verificación, un PCC puede estar siendo monitoreado en el papel pero no en la práctica, generando una falsa sensación de control.

## 7.2 Auditorías Internas

Las auditorías internas constituyen la herramienta principal de verificación del sistema HACCP. Deben realizarse con frecuencia mínima anual para cada PCC y cada principio HACCP, y deben ser ejecutadas por personal independiente de las áreas auditadas. El auditor interno debe estar capacitado en normas HACCP (curso certificable de mínimo 24 horas según Codex) y preferiblemente contar con certificación de auditor líder (ISO 19011). La independencia del auditor es un principio fundamental: el auditor no debe auditar su propio trabajo ni áreas donde tenga responsabilidad operativa.

El plan anual de auditorías debe incluir: alcance (qué PCC, procesos y áreas se auditarán), criterios (qué normas y documentos se usarán como referencia), metodología (revisión documental, observación de planta, entrevistas), equipo auditor (auditor líder y auditores técnicos), fechas programadas, y formato de informe. Las auditorías deben cubrir tanto el cumplimiento documental (¿existen los procedimientos, registros, instrucciones?) como el cumplimiento operativo (¿se siguen efectivamente los procedimientos en planta?).

**Tabla 7.1. Plan Anual de Auditorías Internas HACCP**

| **Actividad**                              | **Frecuencia**            | **Auditor**                                   | **Alcance**                                                    | **Entregable**                |
|--------------------------------------------|---------------------------|-----------------------------------------------|----------------------------------------------------------------|-------------------------------|
| Auditoría documental plan HACCP            | Anual                     | Auditor líder externo o interno independiente | Todos los 7 principios, 12 pasos                               | Informe + plan acción         |
| Auditoría operativa PCC recepción          | Semestral                 | Auditor interno calidad                       | PCC-001, 006, 011, 016, 021, 026, 031, 036, 041, 046, 051, 056 | Informe + no conformidades    |
| Auditoría operativa PCC dosificación       | Semestral                 | Auditor interno calidad                       | PCC-002, 007, 012, 017, 022, 027, 032, 037, 042, 047, 052, 057 | Informe + no conformidades    |
| Auditoría operativa PCC proceso térmico    | Trimestral                | Auditor interno + ingeniero proceso           | PCC-005, 015, 035, 049                                         | Informe + acciones            |
| Auditoría trazabilidad alérgenos           | Anual                     | Auditor interno calidad + I&D                 | Toda la cadena aditivo-producto                                | Matriz alérgenos actualizada  |
| Auditoría proveedores aditivos             | Anual por proveedor clave | Auditor líder + técnico compras               | Instalaciones y sistema calidad proveedor                      | Informe auditoría + scorecard |
| Auditoría etiquetado y rotulado            | Semestral                 | Auditor interno calidad + regulador           | Todos los SKU activos                                          | Checklist + no conformidades  |
| Auditoría registros y retención documental | Anual                     | Auditor interno calidad + documentalista      | Archivo físico y electrónico                                   | Informe cumplimiento          |
| Simulacro de retiro de mercado             | Anual                     | Equipo recall completo                        | Trazabilidad completa un SKU                                   | Reporte tiempo + mejoras      |

El informe de auditoría debe documentar: alcance y criterios, equipo auditor y auditados, fecha y lugar, hallazgos (fortalezas, no conformidades mayores y menores, observaciones), evidencia objetiva (registros revisados, observaciones, entrevistas), y plan de acción con responsables y plazos. Las no conformidades mayores (incumplimientos que comprometen la inocuidad) requieren acción correctiva inmediata y verificación de eficacia. Las no conformidades menores (desviaciones que no comprometen directamente la inocuidad) requieren acción correctiva en plazo razonable (30-90 días). Las observaciones son oportunidades de mejora sin plazo obligatorio.

## 7.3 Validación de Métodos Analíticos

La validación de métodos analíticos es la verificación de que un método es adecuado para su propósito específico, considerando la matriz de aplicación, el rango de concentración esperado, y los requisitos de precisión y exactitud. Los métodos oficiales (AOAC, ISO, IDF) ya vienen validados en matrices estándar, pero su aplicación a matrices específicas de productos lácteos requiere validación interna para demostrar que la matriz particular no interfiere con el resultado.

La validación sigue los lineamientos de la guía ICH Q2(R1) para métodos químicos y ISO 17025 para métodos de ensayo en general. Los parámetros a validar son: especificidad/selectividad (capacidad de medir el analito sin interferencia de otros componentes), linealidad (respuesta proporcional en el rango de trabajo), exactitud (cercanía al valor verdadero), precisión (repetibilidad y reproducibilidad), límite de detección (LOD), límite de cuantificación (LOQ), y robustez (resistencia a pequeñas variaciones del método).

**Tabla 7.2. Parámetros de Validación por Tipo de Método**

| **Parámetro**            | **HPLC conservantes**    | **GC-MS volátiles**         | **ICP-MS metales**             | **ELISA alérgenos**           | **Microbiológico**         |
|--------------------------|--------------------------|-----------------------------|--------------------------------|-------------------------------|----------------------------|
| Especificidad            | Sí (estándar + matriz)   | Sí (espectro masa)          | Sí (masa isótopo)              | Sí (especificidad cruzada)    | Sí (selectivo)             |
| Linealidad rango         | r² ≥0.999, 80-120% dosis | r² ≥0.995, 1-100 μg/kg      | r² ≥0.999, 0.1-100 ppb         | r² ≥0.98, 1-100 ppm           | N/A (recuento)             |
| Exactitud (recuperación) | 95-105%                  | 85-115%                     | 90-110%                        | 80-120%                       | 70-110%                    |
| Repetibilidad (RSD)      | ≤2%                      | ≤5%                         | ≤5%                            | ≤10%                          | ≤15% (ISO 16140)           |
| Reproducibilidad (RSD)   | ≤5%                      | ≤10%                        | ≤10%                           | ≤15%                          | ≤25%                       |
| LOD                      | 5 mg/kg                  | 0.5 μg/kg                   | 0.01-0.1 ppb                   | 0.5-1 ppm                     | 1 UFC (presencia/ausencia) |
| LOQ                      | 15 mg/kg                 | 1.5 μg/kg                   | 0.05-0.3 ppb                   | 2-5 ppm                       | 10 UFC/g                   |
| Robustez                 | Variar columna, flujo    | Variar columna, temperatura | Variar gas plasma, nebulizador | Variar temperatura incubación | Variar medio, incubación   |

La revalidación debe realizarse tras cambios en el método (cambio de columna, modificación de fase móvil, nuevo equipo), cambios en la matriz (nuevo producto, nueva formulación), o resultados inconsistentes en pruebas de proficiency. La participación en programas de proficiency testing (ring tests) con laboratorios de referencia al menos anualmente es requisito para mantener la acreditación ISO 17025 y proporciona evidencia externa de la confiabilidad del método.

## 7.4 Análisis de Tendencias y Control Estadístico de Procesos (SPC)

El análisis de tendencias utiliza datos históricos de monitoreo para identificar patrones y desviaciones antes de que se conviertan en no conformidades. El Control Estadístico de Procesos (SPC, Statistical Process Control) aplica herramientas estadísticas como gráficos de control, análisis de capacidad, y diagramas de Pareto para monitorear la estabilidad del proceso y predecir desviaciones. La aplicación de SPC a los PCC de aditivos permite detectar deriva gradual del proceso (por ejemplo, aumento progresivo de la dosis medida de sorbato en producto final, sugiriendo descalibración de balanza) antes de que se alcance el límite crítico.

Las herramientas SPC más utilizadas en HACCP de aditivos son: gráfico de control X-barra-R (para variables continuas como dosis, pH, temperatura), gráfico de control p (para atributos como proporción de muestras no conformes), análisis de capacidad de proceso (Cp, Cpk) para evaluar si el proceso es capaz de cumplir especificaciones consistentemente, y diagrama de Pareto para priorizar los pocos tipos de no conformidades que generan la mayoría de los problemas.

Un Cpk ≥1.33 indica proceso capaz y bien centrrado, un Cpk entre 1.0 y 1.33 indica proceso marginal que requiere mejora, y un Cpk 

## 7.5 Revisión por la Dirección
La revisión por la dirección es la actividad de verificación más alta en la jerarquía del sistema HACCP. Debe realizarse con frecuencia mínima anual y su objetivo es evaluar la adecuación, eficacia y eficiencia del sistema HACCP, identificando oportunidades de mejora y asegurando el compromiso de la alta dirección con la inocuidad alimentaria. La revisión debe ser documentada con acta formal que incluya los temas tratados, las decisiones tomadas, los responsables y los plazos.

Las entradas (inputs) de la revisión por la dirección incluyen: resultados de auditorías internas y externas, resultados de verificación, análisis de tendencias y no conformidades, resultados de participación en pruebas de proficiency, quejas de clientes y devoluciones, incidentes de inocuidad y retiros de mercado, cambios en la estructura organizacional, cambios en productos o procesos, cambios regulatorios aplicables, resultados de acciones correctivas previas, y desempeño de proveedores. Las salidas (outputs) incluyen: decisiones sobre mejora del sistema, asignación de recursos, prioridades para el próximo año, y cambios en la política de inocuidad alimentaria.

## 7.6 Verificación Externa: Auditorías de Terceros y Pruebas de Desempeño

La verificación externa complementa la verificación interna con la perspectiva independiente de organismos acreditados. Las certificaciones más reconocidas en la industria láctea incluyen: FSSC 22000 (Food Safety System Certification, esquema reconocido por GFSI), BRC Global Standard for Food Safety, IFS Food, SQF (Safe Quality Food), y la propia certificación ISO 22000. Cada esquema tiene requisitos específicos pero comparten el principio de auditoría independiente por organismos de certificación acreditados según ISO 17065.

Las pruebas de desempeño (proficiency testing) son ensayos de comparación interlaboratorio donde se analiza una muestra idéntica en múltiples laboratorios y se comparan los resultados. Los esquemas más reconocidos son FAPAS (Food Analysis Performance Assessment Scheme, Reino Unido), DLA (Alemania), y AILDI (Asociación Interamericana de Laboratorios de Diagnóstico e Inocuidad). La participación en al menos un ciclo anual de proficiency testing por cada método analítico utilizado es requisito para mantener la acreditación y proporciona evidencia objetiva de la confiabilidad de los resultados.

# Capítulo 8. Registros Obligatorios y Trazabilidad

La documentación y los registros constituyen el séptimo principio del HACCP y representan la evidencia objetiva del funcionamiento del sistema. Un sistema HACCP sin registros adecuados es un sistema sin valor demostrativo: ante una auditoría regulatoria o un incidente de inocuidad, la empresa debe ser capaz de demostrar con evidencia documental que cada PCC fue controlado efectivamente. Este capítulo desarrolla los tipos de registros obligatorios, los formatos tipo, el sistema de trazabilidad de aditivos, los tiempos de retención documental por jurisdicción, y los requisitos para gestión electrónica de registros conforme a 21 CFR Part 11.

## 8.1 Sistema de Gestión Documental HACCP

El sistema de gestión documental HACCP organiza los documentos en cuatro niveles jerárquicos. El nivel 1 incluye el Manual HACCP que describe el alcance, política, organización, y referencia a procedimientos. El nivel 2 contiene los procedimientos operativos estandarizados (POE) que describen cómo se realizan las actividades HACCP. El nivel 3 incluye las instrucciones de trabajo (IT) y especificaciones técnicas detalladas para cada PCC y actividad específica. El nivel 4 contiene los registros y formatos donde se documentan los datos de monitoreo, verificación y acciones correctivas.

Cada documento debe tener identificación única (código, versión, fecha emisión, fecha revisión), aprobación por persona autorizada, distribución controlada (lista de distribución con responsables), y control de cambios (registro de modificaciones con justificación). Los documentos obsoletos deben retirarse de los puntos de uso pero conservarse archivados para referencia histórica. El sistema documental debe ser revisado integralmente al menos anualmente, y tras cualquier cambio significativo en producto, proceso, o requisitos regulatorios.

**Tabla 8.1. Estructura del Sistema Documental HACCP**

| **Nivel** | **Tipo documento**               | **Ejemplos**                                                                         | **Aprobación**      | **Revisión**                        |
|-----------|----------------------------------|--------------------------------------------------------------------------------------|---------------------|-------------------------------------|
| 1         | Manual                           | Manual HACCP, Política inocuidad, Organigrama                                        | Dirección General   | Anual                               |
| 2         | Procedimientos (POE)             | POE recepción aditivos, POE monitoreo PCC, POE acciones correctivas                  | Director Calidad    | Anual + cambio                      |
| 3         | Instrucciones y especificaciones | IT pesaje sorbato, IT calibración pH-metro, Especificación sorbato grado alimentario | Jefe Calidad        | Cambio producto/proceso             |
| 4         | Registros y formatos             | Registro PCC-001, Formato no conformidad, Bitácora producción                        | Operación + Calidad | Permanente (sin revisión, solo uso) |

## 8.2 Formatos de Control Tipo

Los formatos de control deben diseñarse para capturar toda la información necesaria de manera eficiente, evitando captura redundante o innecesaria. Un formato bien diseñado tiene campos claros con etiquetas descriptivas, espacio suficiente para escribir observaciones, y diseño ergonómico para uso en planta. La numeración de formatos debe correlacionar con la numeración de PCC para facilitar la trazabilidad.

### 8.2.1 Formato de Monitoreo de PCC

El formato de monitoreo de PCC es el registro operativo más frecuente y debe capturar: identificación del PCC, fecha y hora de monitoreo, identificación del lote procesado, parámetros medidos con valores esperados y reales, identificación del operador, firma del supervisor que verificó, y espacio para acciones correctivas si aplicó. Para PCC monitoreados continuamente (temperatura, pH en línea), el registro automático del equipo complementa el formato manual con observaciones del operador.

> [!success] Formato PCC-001 — Monitoreo Recepción de Aditivos (Ejemplo) Encabezado: Empresa: ___________ Planta: ___________ Fecha: ____/____/____ Turno: ____ Identificación PCC: PCC-001 Recepción Sorbato de Potasio (E202) Proveedor: ___________ Lote aditivo: ___________ CoA No.: ___________ Cantidad recibida: ______ kg Verificación CoA: Pureza ≥99%: ☐ Cumple ☐ No cumple (valor: ____%) Metales pesados: Pb ≤2 mg/kg ☐ Cumple ☐ No cumple (valor: ____); As ≤3 mg/kg ☐ Cumple ☐ No cumple (valor: ____) Identidad (FTIR/HPLC): ☐ Conforme ☐ No conforme Inspección visual: Embalaje íntegro: ☐ Sí ☐ No; Sin signos humedad: ☐ Sí ☐ No; Sin partículas extrañas: ☐ Sí ☐ No Decisión: ☐ Aceptar ☐ Rechazar (causa: ____________________) Acción correctiva (si rechazo): ☐ Notificación proveedor ☐ Devolución ☐ Búsqueda proveedor alternativo Operario recepción: ___________ Supervisor calidad: ___________ Fecha verificación: ____/____/____


### 8.2.2 Formato de No Conformidad y Acción Correctiva

El formato de no conformidad documenta las desviaciones detectadas y las acciones tomadas. Debe permitir el seguimiento completo desde la detección hasta el cierre. Incluye: identificación de la no conformidad (fecha, PCC afectado, descripción de la desviación), evaluación (severidad, impacto en inocuidad, producto afectado), acción inmediata (segregación, detención de proceso), análisis de causa raíz (método utilizado, causas identificadas), acción correctiva (qué se hará, quién, cuándo), verificación de eficacia (cómo se verifica, resultado), y cierre formal con firmas.

### 8.2.3 Formato de Trazabilidad de Aditivos

El formato de trazabilidad conecta cada lote de aditivo recibido con los lotes de producto final donde fue utilizado. Permite, ante un incidente con un lote específico de aditivo, identificar rápidamente todos los productos terminados afectados para su retiro del mercado. La trazabilidad debe ser bidireccional: hacia adelante (de aditivo a producto final) y hacia atrás (de producto final a aditivo y proveedor).

| INFORMACIÓN — Formato TRZ-01 — Trazabilidad Aditivo Lácteo Aditivo: Sorbato de Potasio (E202) \| Lote: SOR-2024-0312 \| Proveedor: [Nombre] \| Fecha recepción: 12/03/2024 Cantidad: 500 kg \| CoA No.: CA-2024-456 \| Almacén: A-3 P-2 \| Caducidad: 12/03/2026 USOS DEL LOTE (hacia adelante): • 15/03/2024 - Yogur bebible fresa lote YB-0315 - Cantidad usada: 8.5 kg - Producción: 8500 L • 18/03/2024 - Queso fresco lote QF-0318 - Cantidad usada: 3.2 kg - Producción: 1600 kg • 22/03/2024 - Postres lácteos lote PL-0322 - Cantidad usada: 5.1 kg - Producción: 2550 unidades • 28/03/2024 - Leche saborizada chocolate lote LC-0328 - Cantidad usada: 4.2 kg - Producción: 4200 L Saldo actual: 479 kg \| Disponible para uso hasta: 12/03/2026 |
| --- |


## 8.3 Trazabilidad de Aditivos

La trazabilidad de aditivos es un componente crítico del sistema HACCP porque permite la respuesta rápida ante incidentes. El Codex Alimentarius define trazabilidad como 'la capacidad de seguir el rastro de un alimento a través de todas las etapas de la producción, transformación y distribución'. Para aditivos, esto significa poder responder en menos de 4 horas a las preguntas: ¿qué productos contienen este lote de aditivo? ¿dónde están esos productos ahora? ¿qué lotes de aditivo contiene este producto específico?

Un sistema efectivo de trazabilidad requiere identificación única de cada lote de aditivo recibido (código interno correlacionado con lote proveedor), registro de ubicación en almacén, registro de uso en cada batch de producción (con cantidad exacta y código de lote interno del producto), y mantenimiento de la información durante el período de retención documental. Los sistemas ERP (Enterprise Resource Planning) y MES (Manufacturing Execution Systems) facilitan la captura electrónica de datos y permiten consultas rápidas, pero requieren validación y procedimientos de respaldo en caso de falla del sistema.

## 8.4 Tiempo de Retención Documental

El tiempo de retención documental varía según la jurisdicción regulatoria y el tipo de registro. La FDA requiere retención mínima de 2 años para registros HACCP de productos no cubiertos por regulaciones específicas de jugos o mariscos, pero recomienda 3-5 años para productos lácteos. La UE requiere retención mínima de 5 años para registros de seguridad alimentaria. Las normativas ISO 22000 y FSSC 22000 establecen mínimo 3 años. La práctica recomendada es retener registros por el tiempo de vida útil del producto más 2 años adicionales, con mínimo de 5 años para todos los registros HACCP.

**Tabla 8.2. Tiempo de Retención Documental por Jurisdicción**

| **Jurisdicción**   | **Registros HACCP** | **Análisis laboratorio** | **Trazabilidad**   | **Quejas clientes** | **Auditorías**     |
|--------------------|---------------------|--------------------------|--------------------|---------------------|--------------------|
| FDA (EE.UU.)       | 2 años              | 2 años                   | 2 años             | 3 años              | 3 años             |
| UE (Reg. 178/2002) | 5 años              | 5 años                   | 5 años             | 5 años              | 5 años             |
| Codex              | Recomendado 2 años  | Recomendado 3 años       | Recomendado 2 años | Recomendado 3 años  | Recomendado 3 años |
| Mercosur           | 2-5 años según país | 2-5 años                 | 2-5 años           | 5 años              | 5 años             |
| ISO 22000          | 3 años              | 3 años                   | 3 años             | 3 años              | 3 años             |
| FSSC 22000         | 3 años              | 3 años                   | 3 años             | 3 años              | 3 años             |
| Colombia (INVIMA)  | 5 años              | 5 años                   | 5 años             | 5 años              | 5 años             |
| México (NOM-243)   | 2 años              | 2 años                   | 2 años             | 3 años              | 3 años             |
| Brasil (ANVISA)    | 5 años              | 5 años                   | 5 años             | 5 años              | 5 años             |
| Argentina (SENASA) | 5 años              | 5 años                   | 5 años             | 5 años              | 5 años             |

## 8.5 Gestión Electrónica de Registros (21 CFR Part 11)

La transición de registros en papel a sistemas electrónicos ofrece ventajas significativas en eficiencia, accesibilidad y análisis de datos, pero requiere cumplimiento de regulaciones específicas. Para productos exportados a Estados Unidos, el 21 CFR Part 11 establece requisitos para registros electrónicos y firmas electrónicas, considerándolos equivalentes a los registros en papel con condiciones técnicas específicas.

Los requisitos principales del 21 CFR Part 11 incluyen: validación del sistema (documentación de que el sistema funciona como se espera), capacidad de generar copias precisas y completas de registros en formato electrónico y papel, protección de registros (acceso restringido, backup, recuperación), sistema de auditoría de cambios (registro de quién, cuándo, qué se cambió, por qué), secuencia de registros (fecha/hora precisa), y firmas electrónicas con identificación única del firmante y autenticación (combinación ID + contraseña).

La implementación de LIMS (Laboratory Information Management System) para gestión de resultados analíticos y MES (Manufacturing Execution System) para gestión de datos de producción permite captura automática desde equipos, reducción de errores de transcripción, análisis estadístico en tiempo real, y trazabilidad completa. Sin embargo, estos sistemas requieren validación según GAMP 5 (Good Automated Manufacturing Practice), con documentación de requisitos, diseño, construcción, prueba, y operación. La validación es un proyecto significativo que requiere meses de trabajo y personal especializado, pero los beneficios a largo plazo superan ampliamente la inversión.

# Capítulo 9. Casos Prácticos y Lecciones Aprendidas

La teoría HACCP aplicada a aditivos cobra verdadero significado cuando se examina en el contexto de incidentes reales. Este capítulo presenta dos casos representativos basados en situaciones documentadas en la industria láctea latinoamericana, analizando la cadena de eventos, las causas raíz identificadas, las acciones correctivas implementadas y las lecciones aprendidas que pueden aplicarse para prevenir incidentes similares. Los casos se presentan con detalle técnico suficiente para servir como material de capacitación del equipo HACCP.

## 9.1 Caso 1: Sobredosis de Sorbato de Potasio en Yogur Bebible

### 9.1.1 Descripción del Incidente

En marzo de 2023, una planta láctea de tamaño medio en la región andina detectó durante un análisis de rutina mensual (HPLC según AOAC 994.10) que un lote de yogur bebible sabor fresa contenía 4200 mg/kg de sorbato de potasio, excediendo el límite regulatorio de 3000 mg/kg establecido por Codex Alimentarius (CXS 192-1995) para la categoría 01.2.2 (bebidas lácteas fermentadas). El lote afectado, identificado como YB-2023-0345, constaba de 12,000 unidades de 200 ml distribuidas en tres ciudades principales, con 8,500 unidades ya en puntos de venta al momento de la detección.

La detección ocurrió en el análisis mensual de control de aditivos, no en el monitoreo continuo del PCC-002 (dosificación). El análisis de laboratorio se realizó el día 12 después de la producción, mientras que el producto tenía vida útil de 21 días refrigerado. Esto significó que el producto había estado en el mercado durante 12 días antes de la detección, complication significativamente el retiro y aumentando el riesgo de exposición del consumidor.

### 9.1.2 Investigación y Análisis de Causa Raíz

El equipo HACCP activó inmediatamente el protocolo de investigación. Se aplicó el método de los 5 Porqués para identificar la causa raíz. La cadena de preguntas fue: ¿por qué el yogur contenía 4200 mg/kg en lugar de los 1200 mg/kg especificados en la fórmula? Porque se adicionaron 8.4 kg de sorbato en lugar de los 2.4 kg correctos. ¿Por qué se adicionaron 8.4 kg? Porque el operario leyó la fórmula como '8.4 kg' en lugar de '2.4 kg'. ¿Por qué leyó mal? Porque el formato de fórmula tenía el número '2' con tipografía que se confundía con '8' bajo condiciones de iluminación de planta. ¿Por qué tenía esa tipografía? Porque el formato fue creado en Excel sin estándar de fuente y tamaño. ¿Por qué no había estándar? Porque el sistema de gestión documental no incluía especificación de formatos de fórmulas de producción.

La causa raíz identificada fue la ausencia de un estándar documental para formatos de fórmulas de producción. Adicionalmente, se identificaron causas contribuyentes: el pesaje se realizó con un solo operario sin verificación por un segundo operario o supervisor; la balanza no tenía sistema de alarma que alertara si el peso excedía significativamente lo esperado para el batch; y el monitoreo del PCC-002 (pesaje) era exclusivamente documental sin verificación analítica inmediata del producto en proceso.

### 9.1.3 Acciones Inmediatas

Las acciones inmediatas incluyeron: (1) activación del protocolo de retiro de mercado clase II según clasificación FDA (dosis excesiva que no supera ADI crónicamente pero viola límite regulatorio); (2) notificación a la autoridad sanitaria nacional dentro de las 72 horas; (3) comunicación a distribuidores y clientes para retiro del producto del mercado; (4) disposición del producto recuperado (8,200 unidades) y del producto en planta (3,500 unidades) mediante destrucción documentada en relleno sanitario autorizado con presencia de notario público; (5) cuarentena de todos los lotes producidos en el mes anterior para análisis de verificación.

El costo directo del incidente incluyó: valor del producto destruido (USD 4,400), costos logísticos de retiro (USD 8,200), análisis de laboratorio adicional (USD 2,800), horas-hombre de investigación (USD 5,600), totalizando aproximadamente USD 21,000. El costo indirecto por daño reputacional no fue cuantificado pero fue considerado significativo.

### 9.1.4 Acciones Preventivas Implementadas

Las acciones preventivas implementadas para evitar recurrencia incluyeron: (1) desarrollo e implementación de un estándar de formato de fórmulas de producción con tipografía Arial 14pt mínimo, alta contrastación, y campo de doble verificación por segundo operario; (2) implementación de sistema de dosificación automatizada con balanza conectada al MES que verifica peso dentro de ±5% del esperado antes de permitir avance del proceso; (3) implementación de análisis rápido de sorbato por HPLC en línea o por método ELISA en planta con resultados en 2 horas, aplicable a cada batch antes de liberación; (4) capacitación obligatoria de todos los operarios en lectura de fórmulas con prueba de competencia; (5) modificación del PCC-002 para requerir doble verificación por supervisor antes de adición del aditivo.

Las acciones se verificaron mediante: simulacro de incidente similar 3 meses después (pasó exitosamente), análisis de 100% de lotes producidos durante 6 meses post-implementación (todos dentro de especificación), y auditoría externa del sistema actualizado (sin no conformidades mayores). El caso fue documentado como training material para nuevos operarios y se incorporó al programa anual de capacitación HACCP.

> [!success] Lecciones Aprendidas del Caso 1 1. Los formatos documentales son PCC operacionales: la tipografía, contraste y claridad de los documentos de planta deben ser objeto de control formal. 2. El monitoreo 100% documental sin verificación analítica periódica es insuficiente: debe combinarse con análisis rápidos en planta. 3. La doble verificación por operario independiente es esencial para PCC de dosificación de aditivos con ADI bajo. 4. La automatización de dosificación con verificación en línea reduce dramáticamente el riesgo de error humano. 5. El tiempo entre producción y análisis de verificación debe minimizarse para reducir exposición del consumidor en caso de incidente. 6. Los costos de incidentes HACCP superan ampliamente los costos de prevención: la inversión en controles redundantes es justificable.


## 9.2 Caso 2: Contaminación con Metales Pesados en Lecitina de Soya

### 9.2.1 Descripción del Incidente

En agosto de 2022, una empresa láctea que produce leches en polvo instantáneas para exportación detectó, durante un análisis de verificación trimestral de metales pesados por ICP-MS en aditivos, que un lote de lecitina de soya (E322) contenía 6.8 mg/kg de plomo (Pb), excediendo el límite Codex de 2 mg/kg. El lote, identificado como LEC-2022-Q3-018, había sido recibido dos meses antes y ya había sido utilizado en la producción de 8 lotes de leche en polvo instantánea exportados a mercados de Centroamérica y el Caribe, con valor aproximado de USD 180,000.

La detección ocurrió porque el laboratorio había implementado recientemente ICP-MS con mayor sensibilidad que el método anterior (espectrofotometría de absorción atómica), permitiendo detectar concentraciones que previamente pasaban desapercibidas. Esto evidenció que el proveedor había estado entregando lecitina con niveles de plomo cercanos o sobre el límite durante un período indeterminado, generando un problema sistémico de calidad.

### 9.2.2 Investigación y Análisis de Causa Raíz

La investigación incluyó auditoría in situ al proveedor de lecitina, ubicado en un país vecino. Se identificó que el proveedor había cambiado la fuente de soya 6 meses antes, pasando de cultivos en regiones tradicionales a cultivos en una zona con historial de contaminación ambiental por actividades mineras cercanas. El proveedor no había informado del cambio de fuente, y su sistema de calidad no incluía análisis sistemático de metales pesados en la materia prima entrante, confiando en los CoA de sus propios proveedores de soya.

El análisis de causa raíz mediante diagrama de Ishikawa identificó causas en cinco de las seis categorías 6M. Método: el procedimiento de verificación de CoA no incluía análisis independiente de metales pesados en cada lote. Máquina: el laboratorio de la empresa láctea utilizaba método de absorción atómica con LOD insuficiente. Material: el proveedor había cambiado fuente de soya sin notificación. Medición: el CoA del proveedor reportaba Pb 

### 9.2.3 Acciones Inmediatas
Las acciones inmediatas incluyeron: (1) cuarentena inmediata del lote de lecitina restante y de los 8 lotes de producto terminado fabricados con esa lecitina; (2) análisis ICP-MS de plomo en los 8 lotes de producto terminado (4 resultaron con Pb entre 0.5 y 1.8 mg/kg, dentro de límites Codex para producto final pero cerca del límite); (3) activación de retiro de mercado clase II para los 4 lotes con Pb detectable, coordinado con autoridades sanitarias de los países destino; (4) notificación al proveedor con exigencia de investigación formal; (5) búsqueda y calificación de proveedor alternativo con auditoría previa de calidad.

### 9.2.4 Acciones Preventivas y Mejora del Sistema

Las acciones preventivas implementadas incluyeron: (1) actualización del PCC-016 (recepción de lecitina) para incluir análisis ICP-MS de metales pesados en cada lote, con frecuencia mínima mensual para proveedores consolidados y cada lote para nuevos proveedores; (2) actualización del sistema de calificación de proveedores con requisito obligatorio de certificación ISO 22000 o FSSC 22000; (3) inclusión de cláusula contractual obligando al proveedor a notificar cualquier cambio de fuente de materia prima con 90 días de anticipación; (4) auditoría anual obligatoria a cada proveedor de aditivos críticos; (5) implementación de programa de monitoreo de metales pesados en todos los aditivos de origen natural (lecitinas, gomas, colorantes naturales, carrageninas); (6) upgrade del laboratorio interno con equipo ICP-MS propio en lugar de enviar a laboratorio externo.

Como resultado de las acciones, en los 18 meses posteriores al incidente no se detectaron nuevos casos de exceso de metales pesados en aditivos. La empresa logró mantener sus mercados de exportación y fortaleció su reputación de calidad. El costo total del incidente fue estimado en USD 215,000 (incluyendo retiro, destrucción, análisis, auditorías y upgrades de laboratorio), pero la inversión en sistema mejorado de control de proveedores se consideró rentable por el riesgo evitado de incidentes futuros.

> [!danger] Lecciones Aprendidas del Caso 2 1. La confianza en CoA del proveedor debe verificarse analíticamente, especialmente para aditivos de origen natural con variabilidad inherente. 2. Los cambios de fuente de materia prima en proveedores de aditivos son eventos críticos que requieren revalidación. 3. La sensibilidad analítica del laboratorio es determinante: LOD insuficiente puede ocultar problemas reales. 4. Los aditivos de origen natural (vegetal, marino) presentan mayor riesgo de contaminantes ambientales que los sintéticos. 5. La auditoría regular a proveedores críticos es inversión necesaria, no costo opcional. 6. La trazabilidad bidireccional (aditivo hacia producto y producto hacia aditivo) es indispensable para respuesta efectiva.


## 9.3 Síntesis de Mejores Prácticas

Los dos casos analizados, junto con la experiencia general de la industria láctea, permiten identificar un conjunto de mejores prácticas que deben incorporarse al sistema HACCP de cualquier planta que utilice aditivos. Estas prácticas no son opcionales sino requisitos mínimos para asegurar la inocuidad y la conformidad regulatoria sostenible:

- Verificación analítica independiente de CoA de proveedores, con frecuencia calibrada al riesgo del aditivo y al historial del proveedor.

- Doble verificación de pesajes de aditivos por operario independiente para aditivos con ADI |

# Capítulo 10. Anexos
Este capítulo final consolida material de referencia organizado en cuatro anexos: glosario técnico de términos HACCP y aditivos, cuadro comparativo regulatorio de límites máximos por jurisdicción, checklist de auditoría interna HACCP para aditivos en lácteos, y bibliografía de normas y referencias consultadas. Los anexos están diseñados para uso operativo del equipo HACCP en consulta diaria durante auditorías, evaluación de proveedores, desarrollo de nuevos productos y revisión del sistema.

## Anexo A. Glosario Técnico

El glosario reúne definiciones de los términos técnicos más utilizados en el documento, organizados alfabéticamente para facilitar la consulta. Las definiciones se basan en el Codex Alimentarius (CAC/RCP 1-1969), la NOM-120-SSA1-1994 y la literatura técnica internacional. Cuando existen diferencias regionales en el uso de un término, se incluyen las variantes con su origen geográfico.

**Tabla A.1. Glosario HACCP y Aditivos**

| **Término**                           | **Definición**                                                                                                                                              |
|---------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------|
| ADI (Dosis Diaria Admisible)          | Cantidad de sustancia que puede ser ingerida diariamente durante toda la vida sin riesgo apreciable para la salud. Establecida por JECFA en mg/kg pc/día.   |
| Aditivo alimentario                   | Cualquier sustancia que normalmente no se consume como alimento por sí misma y que se añade intencionalmente con propósito tecnológico. Codex CXS 192-1995. |
| AOAC International                    | Asociación oficial de analistas químicos, editora de métodos analíticos validados (Official Methods of Analysis).                                           |
| BPM (Buenas Prácticas de Manufactura) | Conjunto de prácticas obligatorias para la industria alimentaria que establecen condiciones higiénico-sanitarias mínimas.                                   |
| CoA (Certificado de Análisis)         | Documento emitido por el fabricante del aditivo que certifica las especificaciones de calidad del lote específico.                                          |
| Codex Alimentarius                    | Programa conjunto FAO/OMS que desarrolla normas internacionales para alimentos. Referencia para comercio internacional.                                     |
| Control estadístico de procesos (SPC) | Aplicación de métodos estadísticos para monitorear y controlar la variabilidad de un proceso.                                                               |
| Cpk (Índice de capacidad de proceso)  | Medida estadística que indica qué tan bien un proceso cumple especificaciones considerando su centrado. Cpk≥1.33 = capaz.                                   |
| EFSA (European Food Safety Authority) | Agencia europea que evalúa riesgos en seguridad alimentaria. Base científica para regulaciones UE.                                                          |
| FSSC 22000                            | Esquema de certificación de seguridad alimentaria reconocido por GFSI, basado en ISO 22000 + requisitos sectoriales.                                        |
| GFSI (Global Food Safety Initiative)  | Iniciativa de la Fundación Consumidor que reconoce esquemas de certificación de seguridad alimentaria.                                                      |
| GRAS (Generally Recognized as Safe)   | Categoría FDA para sustancias consideradas seguras para uso alimentario por consenso científico.                                                            |
| HACCP                                 | Análisis de Peligros y Puntos Críticos de Control. Sistema de gestión de inocuidad alimentaria basado en 7 principios.                                      |
| ICP-MS                                | Espectrometría de Masas con Plasma Acoplado Inductivamente. Técnica para análisis de metales a nivel ppb.                                                   |
| IDF (International Dairy Federation)  | Organización internacional que desarrolla normas específicas para la industria láctea.                                                                      |
| JECFA                                 | Comité Mixto FAO/OMS de Expertos en Aditivos Alimentarios. Realiza evaluaciones toxicológicas que sirven de base a regulaciones.                            |
| LD50 (Dosis Letal Media)              | Dosis que causa la muerte al 50% de la población animal de prueba. Indicador de toxicidad aguda.                                                            |
| Límite crítico                        | Criterio que separa aceptabilidad de inaceptabilidad en un PCC. Debe ser medible y basado en evidencia científica.                                          |
| Límite operativo                      | Valor más estricto que el límite crítico, establecido por la empresa para actuar antes de desviación regulatoria.                                           |
| LMR (Límite Máximo de Residuos)       | Concentración máxima permitida de una sustancia específica en un producto, establecida por regulación.                                                      |
| NOAEL                                 | Dosis Sin Efecto Adverso Observado. Mayor dosis que no causa efecto adverso en estudios toxicológicos.                                                      |
| Número E                              | Sistema de numeración europeo para aditivos alimentarios autorizados. Ejemplo: E202 sorbato de potasio.                                                     |
| PC (Punto de Control)                 | Etapa donde se controla un peligro pero que no es esencial para la inocuidad (no es PCC).                                                                   |
| PCC (Punto Crítico de Control)        | Etapa donde se aplica control esencial para prevenir o eliminar un peligro o reducirlo a nivel aceptable.                                                   |
| PTWI                                  | Ingesta Semanal Tolerable Provisional. Análogo al ADI para sustancias que se acumulan (metales pesados).                                                    |
| Quantum satis                         | Principio de uso de aditivos sin límite numérico específico, al nivel mínimo necesario para efecto tecnológico.                                             |
| RASFF                                 | Sistema de Alerta Rápida para Alimentos y Piensos de la Unión Europea.                                                                                      |
| RCA (Análisis de Causa Raíz)          | Proceso sistemático para identificar la causa fundamental de una desviación. Herramientas: 5 Porqués, Ishikawa.                                             |
| SPME                                  | Microextracción en fase sólida. Técnica de preparación de muestra para GC-MS de volátiles.                                                                  |
| Trazabilidad                          | Capacidad de seguir el rastro de un alimento a través de todas las etapas de producción, transformación y distribución.                                     |
| UHT (Ultra High Temperature)          | Tratamiento térmico a temperatura ultra alta, típicamente 138-145°C por 2-6 segundos. Esteriliza el producto.                                               |

## Anexo B. Cuadro Comparativo Regulatorio de Límites Máximos

El cuadro comparativo siguiente sintetiza los límites máximos de los principales aditivos en cuatro jurisdicciones regulatorias, facilitando la identificación del estándar más restrictivo aplicable a productos con vocación de exportación multi-mercado. Los valores están expresados en mg/kg de producto final y corresponden a las categorías de productos lácteos más comunes.

**Tabla B.1. Límites Máximos Comparativos por Aditivo y Jurisdicción**

| **Aditivo (E)**                        | **Codex (mg/kg)** | **FDA (mg/kg)**   | **UE (mg/kg)**               | **Mercosur (mg/kg)** | **Más restrictivo**  |
|----------------------------------------|-------------------|-------------------|------------------------------|----------------------|----------------------|
| Sorbato K (E202) en yogur              | 300               | GMP               | 300                          | 300                  | Codex/UE/Mercosur    |
| Sorbato K (E202) en queso              | 2000-3000         | GRAS              | 2000                         | 2000                 | UE/Mercosur          |
| Benzoato Na (E211) en leche saborizada | 150               | GRAS              | 150                          | 150                  | Todos igual          |
| Carrageninas (E407) en postres         | GMP               | ≤8000             | QS                           | GMP                  | FDA                  |
| Lecitina (E322) en leche en polvo      | GMP               | GRAS              | QS                           | GMP                  | GMP/QS               |
| Goma xantana (E415) en helados         | GMP               | GRAS              | QS                           | GMP                  | GMP/QS               |
| Goma guar (E412) en postres            | GMP               | ≤10000            | QS                           | GMP                  | FDA                  |
| Tartrazina (E102) en lácteos           | No aut. (algunos) | 100               | No aut. lácteos              | Prohibido infant.    | UE (prohibida)       |
| Annatto (E160b) en queso               | 600               | 80                | 50 (algunos)                 | 200                  | UE                   |
| Ácido cítrico (E330)                   | GMP               | GRAS              | QS                           | GMP                  | GMP/QS               |
| Sucralosa (E955) en yogur              | 400               | 400               | 580                          | 300                  | Mercosur             |
| Aspartamo (E951) en yogur              | 1000 (no infant)  | 1000              | 1000 (no infant)             | 1000 (no infant)     | Prohibido infantiles |
| BHA (E320) en mantequilla              | 200 (sobre grasa) | 200 (sobre grasa) | 200 (sobre grasa, no infant) | Prohibido infant.    | Mercosur             |
| BHT (E321) en mantequilla              | 200 (sobre grasa) | 200 (sobre grasa) | 100 (sobre grasa, no infant) | Prohibido infant.    | UE/Mercosur          |
| Tocoferoles (E306)                     | GMP               | GRAS              | QS                           | GMP                  | GMP/QS               |
| Vainillina en leche saborizada         | 70                | GMP               | 100                          | 70                   | Codex/Mercosur       |
| Benceno (contaminante) en producto     | 10 (agua potable) | 5 ( bebidas)      | 5 (bebidas)                  | 5                    | UE/FDA/Mercosur      |
| Aflatoxina M1 en leche                 | 0.5               | 0.5               | 0.05                         | 0.5                  | UE                   |
| Pb total en leche                      | 20                | —                 | 20                           | 20                   | Todos igual          |
| Cd total en leche                      | —                 | —                 | —                            | —                    | Pendiente regulación |

## Anexo C. Checklist de Auditoría Interna HACCP-Aditivos

El checklist de auditoría siguiente proporciona una herramienta práctica para la realización de auditorías internas HACCP con foco en aditivos en productos lácteos. El checklist cubre los siete principios HACCP y debe ser completado por el auditor con base en observación de planta, revisión documental, y entrevistas con personal. Cada ítem se califica como Conforme (C), No Conforme (NC), o No Aplica (NA), con espacio para observaciones.

**Tabla C.1. Checklist Auditoría HACCP-Aditivos (Extracto)**

| **Sección**          | **Ítem a verificar**                                                           | **C** | **NC** | **NA** | **Observación**      |
|----------------------|--------------------------------------------------------------------------------|-------|--------|--------|----------------------|
| P1 Análisis peligros | ¿Existe análisis de peligros documentado para cada aditivo?                    | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| P1                   | ¿El análisis cubre peligros físicos, químicos y biológicos?                    | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| P1                   | ¿Se revisa el análisis al menos anualmente o tras cambios?                     | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| P2 PCC               | ¿Cada aditivo tiene PCC identificados y justificados con árbol decisión?       | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| P2                   | ¿Los PCC están señalizados en planta y diagrama de flujo?                      | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| P3 Límites           | ¿Cada PCC tiene límite crítico documentado con referencia regulatoria?         | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| P3                   | ¿Existen límites operacionales más estrictos que los regulatorios?             | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| P4 Monitoreo         | ¿Cada PCC tiene procedimiento de monitoreo con qué, cómo, frecuencia, quién?   | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| P4                   | ¿Los registros de monitoreo están completos y firmados?                        | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| P4                   | ¿Los equipos de medición están calibrados y con trazabilidad?                  | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| P5 Acciones          | ¿Existen protocolos de acción correctiva predefinidos para cada PCC?           | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| P5                   | ¿Las no conformidades se cierran con análisis de causa raíz?                   | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| P5                   | ¿Existe plan de retiro de mercado actualizado y se realiza simulacro anual?    | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| P6 Verificación      | ¿Existe plan anual de auditorías internas que se cumple?                       | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| P6                   | ¿Los métodos analíticos están validados con parámetros ICH Q2(R1)?             | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| P6                   | ¿Se participa en proficiency testing al menos anualmente por método?           | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| P6                   | ¿Se realiza análisis de tendencias (SPC) mensual de datos de PCC?              | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| P6                   | ¿La revisión por la dirección se realiza al menos anualmente con acta?         | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| P7 Registros         | ¿Los registros se retienen por el tiempo mínimo aplicable (2-5 años)?          | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| P7                   | ¿La trazabilidad permite identificar producto en menos de 4 horas?             | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| P7                   | ¿Los sistemas electrónicos cumplen 21 CFR Part 11 (si export USA)?             | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| Aditivos específicos | ¿Se verifica CoA de cada lote de aditivo recibido?                             | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| Aditivos             | ¿Se realizan análisis independientes de metales pesados en aditivos naturales? | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| Aditivos             | ¿Existe matriz actualizada de alérgenos por SKU?                               | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| Aditivos             | ¿El etiquetado declara correctamente todos los aditivos usados?                | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| Aditivos             | ¿Se audita anualmente a proveedores de aditivos críticos?                      | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| Capacitación         | ¿Todo el personal de PCC está capacitado y certificado en HACCP?               | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |
| Capacitación         | ¿Existe programa de re-certificación anual?                                    | ☐     | ☐      | ☐      | \_\_\_\_\_\_\_\_\_\_ |

## Anexo D. Bibliografía y Referencias Normativas

La bibliografía reúne las normas, regulaciones y publicaciones técnicas consultadas en la elaboración de este documento, organizadas por categoría para facilitar la consulta. Las referencias se consideran vigentes a la fecha de publicación del documento; se recomienda verificar actualizaciones periódicas, especialmente para regulaciones que pueden modificarse.

**D.1 Normas y Regulaciones Internacionales**

- Codex Alimentarius. CAC/RCP 1-1969, Rev. 4 (2003). Recommended International Code of Practice — General Principles of Food Hygiene. Including Hazard Analysis and Critical Control Point (HACCP) System and Guidelines for its Application. FAO/WHO.

- Codex Alimentarius. CXS 192-1995 (última revisión 2023). General Standard for Food Additives. FAO/WHO.

- Codex Alimentarius. CXS 1-1985. General Standard for the Labelling of Prepackaged Foods. FAO/WHO.

- Codex Alimentarius. CXS 72-1981. Standard for Infant Formula and Formulas for Special Medical Purposes Intended for Infants. FAO/WHO.

- FAO/WHO. JECFA Monographs on the Evaluation of Food Additives. Various issues.

**D.2 Regulaciones por Jurisdicción**

- FDA (USA). 21 CFR Part 110 — Current Good Manufacturing Practice in Manufacturing, Packing, or Holding Human Food.

- FDA (USA). 21 CFR Part 172 — Food Additives Permitted for Direct Addition to Food for Human Consumption.

- FDA (USA). 21 CFR Part 184 — Direct Food Substances Affirmed as Generally Recognized as Safe.

- FDA (USA). 21 CFR Part 11 — Electronic Records; Electronic Signatures.

- FDA (USA). 21 CFR Part 101 — Food Labelling.

- UE. Reglamento (CE) No 1333/2008 del Parlamento Europeo y del Consejo sobre aditivos alimentarios.

- UE. Reglamento (CE) No 231/2008 de la Comisión por el que se establecen unas especificaciones de pureza para los aditivos alimentarios.

- UE. Reglamento (UE) No 1169/2011 sobre la información alimentaria facilitada al consumidor.

- UE. Reglamento (CE) No 178/2002 por el que se establecen los principios y los requisitos generales de la legislación alimentaria.

- UE. Reglamento (CE) No 396/2005 sobre los límites máximos de residuos de plaguicidas.

- Mercosur. GMC Res. No 11/06. Reglamento Técnico Mercosur sobre Lista de Aditivos Autorizados para Productos Lácteos.

- Colombia. Decreto 3075 de 1997. Reglamento sobre condiciones sanitarias en plantas de alimentos.

- Colombia. Resolución 4142 de 2014 del INVIMA. Reglamento sobre aditivos alimentarios.

- México. NOM-120-SSA1-1994. Prácticas de higiene y sanidad para el proceso de alimentos.

- México. NOM-243-SSA1-2010. Productos y servicios. Leche, fórmula láctea, producto lácteo y derivados lácteos.

- Chile. DTO 977/96. Reglamento Sanitario de los Alimentos.

- Argentina. CAA Capítulo IX. Código Alimentario Argentino.

- Centroamérica. RTCA 67.04.50:10. Reglamento Técnico Centroamericano de Aditivos Alimentarios.

**D.3 Métodos Analíticos**

- AOAC International. Official Methods of Analysis of AOAC International (22nd Edition, 2023).

- ISO 4833-1:2013. Microbiology of the food chain — Horizontal method for the enumeration of microorganisms.

- ISO 6579-1:2017. Microbiology of the food chain — Horizontal method for the detection of Salmonella spp.

- ISO 16649-1:2018. Microbiology of the food chain — Horizontal method for the enumeration of beta-glucuronidase-positive Escherichia coli.

- ISO 21527-1:2008. Microbiology of food and animal feeding stuffs — Horizontal method for the enumeration of yeasts and moulds.

- IDF 231:2008. Milk products — Determination of sweeteners in milk products by HPLC.

- ICH Q2(R1). Validation of Analytical Procedures: Text and Methodology.

- EPA Method 8260B. Volatile Organic Compounds by Gas Chromatography/Mass Spectrometry (GC-MS).

**D.4 Esquemas de Certificación y Gestión**

- ISO 22000:2018. Food safety management systems — Requirements for any organization in the food chain.

- FSSC 22000 Version 6 (2023). Food Safety System Certification.

- BRC Global Standard for Food Safety Issue 9 (2022).

- IFS Food Version 8 (2023).

- SQF Code Edition 9 (2021). Safe Quality Food Institute.

- ISO/TS 22002-1:2009. Prerequisite programmes on food safety — Part 1: Food manufacturing.

- ISO 19011:2018. Guidelines for auditing management systems.

- GAMP 5:2008. A Risk-Based Approach to Compliant GxP Computerized Systems Compliance.

**D.5 Referencias Técnicas y Publicaciones Científicas**

- FAO/WHO. 2019. Understanding the Codex Alimentarius. Rome.

- FAO/WHO. 2020. Safety evaluation of certain food additives. WHO Food Additives Series 75.

- Branen, A.L. et al. (eds). 2001. Food Additives. 2nd Edition. Marcel Dekker.

- Smith, J. & Hong-Shum, L. 2011. Food Additives Data Book. 2nd Edition. Wiley-Blackwell.

- Watson, D.H. (ed). 2017. Food Chemical Safety. Volume 2: Additives. Woodhead Publishing.

- IDF Bulletin 488/2018. Safety Demonstration of Cultures of Lactic Acid Bacteria.

- IDF Bulletin 455/2012. Intolerance and allergies to cows' milk proteins.

- Walstra, P. et al. 2005. Dairy Science and Technology. 2nd Edition. CRC Press.

- Fox, P.F. et al. 2015. Dairy Chemistry and Biochemistry. Springer.

- IARC Monographs on the Evaluation of Carcinogenic Risks to Humans. Various volumes.

Este documento constituye una guía técnica integral para la implementación del sistema HACCP aplicado a aditivos en productos lácteos. La aplicación efectiva requiere compromiso organizacional, capacitación continua del personal, inversión en infraestructura analítica y de medición, y mantenimiento de la documentación con rigor. La actualización periódica del sistema, ante cambios regulatorios o de proceso, es indispensable para asegurar su continua eficacia.

---

