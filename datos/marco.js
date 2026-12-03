/*
 * Contenido del marco normativo de la app.
 * Marco: ISO 22301:2019 — Sistemas de gestión de la continuidad del negocio (SGCN).
 *
 * Los textos de "aplica", "evidencias" y "preguntas" son resúmenes propios, redactados con
 * ayuda de IA y revisados a mano. NO reproducen el texto de la norma: para citar requisitos
 * literales hay que consultar la versión oficial (ISO o su adopción nacional).
 *
 * Para cambiar de marco basta con reemplazar este archivo por otro con la misma estructura.
 */
window.MARCO = {
  "codigo": "ISO 22301:2019",
  "nombre": "Seguridad y resiliencia — Sistemas de gestión de la continuidad del negocio — Requisitos",
  "corto": "Continuidad del negocio",
  "descripcion": "Norma internacional que define qué debe tener una organización para prepararse, responder y recuperarse cuando algo interrumpe sus actividades: una caída del sistema, un ciberataque, un incendio, la falla de un proveedor o la ausencia de personal clave. Sigue la estructura común de las normas ISO de sistemas de gestión (capítulos 4 a 10) y es certificable.",
  "aviso": "Resúmenes propios elaborados con ayuda de IA. No sustituyen el texto oficial de la norma.",

  "capitulos": [
    { "id": "3",  "titulo": "Términos y definiciones" },
    { "id": "4",  "titulo": "Contexto de la organización" },
    { "id": "5",  "titulo": "Liderazgo" },
    { "id": "6",  "titulo": "Planificación" },
    { "id": "7",  "titulo": "Apoyo" },
    { "id": "8",  "titulo": "Operación" },
    { "id": "9",  "titulo": "Evaluación del desempeño" },
    { "id": "10", "titulo": "Mejora" }
  ],

  "procesos": [
    { "id": "ti",            "nombre": "TI y centro de datos",            "icono": "🖥️" },
    { "id": "ciber",         "nombre": "Ciberseguridad e incidentes",     "icono": "🛡️" },
    { "id": "compras",       "nombre": "Compras y proveedores",           "icono": "🤝" },
    { "id": "inventarios",   "nombre": "Inventarios y logística",         "icono": "📦" },
    { "id": "produccion",    "nombre": "Producción y operaciones",        "icono": "🏭" },
    { "id": "tesoreria",     "nombre": "Tesorería y pagos",               "icono": "💰" },
    { "id": "nomina",        "nombre": "Nómina y talento humano",         "icono": "👥" },
    { "id": "ventas",        "nombre": "Ventas y atención al cliente",    "icono": "🛒" },
    { "id": "comunicaciones","nombre": "Comunicaciones y crisis",         "icono": "📣" },
    { "id": "instalaciones", "nombre": "Instalaciones y seguridad física","icono": "🏢" },
    { "id": "legal",         "nombre": "Cumplimiento legal",              "icono": "⚖️" },
    { "id": "direccion",     "nombre": "Dirección y gobierno",            "icono": "🧭" }
  ],

  "sinonimos": {
    "backup": ["respaldo", "copia de seguridad", "rpo", "recuperacion"],
    "respaldo": ["backup", "copia de seguridad", "rpo"],
    "copia": ["respaldo", "backup"],
    "caida": ["interrupcion", "incidente", "indisponibilidad"],
    "apagon": ["interrupcion", "energia", "instalaciones"],
    "energia": ["instalaciones", "recursos"],
    "servidor": ["ti", "centro de datos", "infraestructura"],
    "nube": ["ti", "proveedor", "infraestructura"],
    "ransomware": ["ciberataque", "incidente", "malware"],
    "hackeo": ["ciberataque", "incidente"],
    "virus": ["malware", "ciberataque", "incidente"],
    "proveedor": ["tercero", "contratista", "outsourcing", "suministro"],
    "tercero": ["proveedor", "contratista"],
    "outsourcing": ["proveedor", "tercero"],
    "inventario": ["insumos", "materiales", "suministros", "existencias", "bodega"],
    "bodega": ["inventario", "almacen"],
    "almacen": ["inventario", "bodega"],
    "nomina": ["personal", "salarios", "talento humano"],
    "personal": ["personas", "competencia", "talento humano"],
    "empleados": ["personal", "personas"],
    "pagos": ["tesoreria", "bancos", "flujo de caja"],
    "bancos": ["tesoreria", "pagos"],
    "dinero": ["tesoreria", "financieros", "recursos"],
    "clientes": ["partes interesadas", "ventas", "servicio"],
    "ley": ["legal", "reglamentario", "requisitos legales"],
    "normativa": ["legal", "reglamentario"],
    "gerencia": ["direccion", "alta direccion", "liderazgo"],
    "jefe": ["direccion", "roles", "responsabilidades"],
    "simulacro": ["ejercicio", "prueba", "pruebas"],
    "prueba": ["ejercicio", "simulacro"],
    "pruebas": ["ejercicio", "simulacro"],
    "riesgo": ["amenaza", "evaluacion de riesgos", "vulnerabilidad"],
    "amenaza": ["riesgo"],
    "impacto": ["bia", "analisis de impacto"],
    "bia": ["analisis de impacto", "impacto", "rto", "mtpd"],
    "rto": ["tiempo de recuperacion", "bia"],
    "rpo": ["punto de recuperacion", "respaldo", "datos"],
    "documentos": ["informacion documentada", "registros"],
    "registros": ["informacion documentada", "evidencia"],
    "evidencia": ["registros", "informacion documentada"],
    "hallazgo": ["no conformidad", "accion correctiva"],
    "auditoria": ["auditoria interna", "programa de auditoria"],
    "indicadores": ["seguimiento", "medicion", "kpi"],
    "kpi": ["indicadores", "medicion"],
    "crisis": ["comunicacion", "estructura de respuesta", "incidente"],
    "emergencia": ["incidente", "estructura de respuesta", "evacuacion"],
    "incendio": ["instalaciones", "emergencia", "interrupcion"],
    "pandemia": ["personal", "interrupcion", "teletrabajo"],
    "teletrabajo": ["sitio alterno", "estrategias"],
    "sitio": ["sitio alterno", "instalaciones"],
    "plan": ["planes de continuidad", "procedimientos"],
    "drp": ["recuperacion", "ti", "planes de continuidad"]
  },

  "entradas": [
    {
      "numeral": "3",
      "titulo": "Términos y definiciones (glosario de continuidad)",
      "capitulo": "3",
      "aplica": "Fija el vocabulario que el auditor debe usar con precisión en el informe: interrupción, incidente, actividad prioritaria, análisis de impacto (BIA), RTO, RPO, MTPD y MBCO, entre otros. Sirve para unificar criterios con el auditado antes de calificar cualquier hallazgo.",
      "evidencias": ["Glosario o sección de definiciones del manual del SGCN", "Uso coherente de RTO, RPO y MTPD en el BIA y en los planes"],
      "preguntas": ["¿La organización usa las mismas definiciones que la norma o tiene un glosario propio equivalente?", "¿Los valores de RTO y RPO de los planes se calcularon con esas definiciones?"],
      "procesos": ["direccion", "ti"],
      "claves": ["glosario", "definiciones", "rto", "rpo", "mtpd", "mbco", "interrupcion", "incidente", "actividad prioritaria", "bia", "terminos"]
    },
    {
      "numeral": "4.1",
      "titulo": "Comprensión de la organización y de su contexto",
      "capitulo": "4",
      "aplica": "Pide que la organización identifique los factores internos y externos que pueden afectar su capacidad de seguir operando (mercado, tecnología, dependencia de terceros, entorno regulatorio, clima, orden público). Es el punto de partida para justificar por qué el SGCN cubre lo que cubre.",
      "evidencias": ["Análisis de contexto (DOFA, PESTEL o similar) actualizado", "Acta o documento donde la dirección valida las cuestiones internas y externas"],
      "preguntas": ["¿Qué cuestiones externas e internas se identificaron y cuándo se revisaron por última vez?", "¿El análisis de contexto considera la dependencia tecnológica y de proveedores?"],
      "procesos": ["direccion", "legal"],
      "claves": ["contexto", "dofa", "pestel", "entorno", "factores internos", "factores externos", "estrategia", "diagnostico"]
    },
    {
      "numeral": "4.2.1",
      "titulo": "Partes interesadas: generalidades",
      "capitulo": "4",
      "aplica": "Exige identificar a quienes les importa que la organización no se detenga (clientes, accionistas, empleados, reguladores, proveedores, comunidad) y qué esperan de ella. Úsalo cuando el hallazgo sea que el plan no tuvo en cuenta a un actor clave o sus expectativas de servicio.",
      "evidencias": ["Matriz de partes interesadas con necesidades y expectativas", "Acuerdos de nivel de servicio (ANS/SLA) comprometidos con clientes"],
      "preguntas": ["¿Quiénes son las partes interesadas relevantes para la continuidad y qué esperan?", "¿Los compromisos con clientes se reflejan en los tiempos de recuperación?"],
      "procesos": ["direccion", "ventas", "compras"],
      "claves": ["partes interesadas", "stakeholders", "clientes", "accionistas", "expectativas", "sla", "ans", "acuerdos de servicio", "comunidad"]
    },
    {
      "numeral": "4.2.2",
      "titulo": "Requisitos legales y reglamentarios",
      "capitulo": "4",
      "aplica": "Obliga a tener identificados y al día los requisitos legales, regulatorios y contractuales que tocan la continuidad (protección de datos, supervisión financiera, servicios públicos, salud y seguridad en el trabajo) y a tenerlos en cuenta al operar el SGCN. Base para hallazgos de incumplimiento normativo.",
      "evidencias": ["Normograma o matriz de requisitos legales con responsable y fecha de revisión", "Cláusulas contractuales de continuidad con clientes y proveedores"],
      "preguntas": ["¿Existe un procedimiento para identificar y actualizar los requisitos legales aplicables?", "¿Cómo se verifica que el plan cumple con las exigencias del regulador del sector?"],
      "procesos": ["legal", "direccion", "tesoreria"],
      "claves": ["legal", "ley", "reglamentario", "normograma", "regulador", "superintendencia", "contrato", "cumplimiento", "proteccion de datos", "habeas data", "sst"]
    },
    {
      "numeral": "4.3",
      "titulo": "Determinación del alcance del SGCN",
      "capitulo": "4",
      "aplica": "Requiere definir por escrito qué productos, servicios, sedes y procesos entran al sistema de continuidad y justificar las exclusiones. Úsalo para verificar que lo auditado está dentro del alcance o para señalar exclusiones que dejan expuesto un proceso crítico.",
      "evidencias": ["Declaración de alcance documentada", "Justificación escrita de cada exclusión", "Mapa de procesos con los que están dentro y fuera del SGCN"],
      "preguntas": ["¿Qué procesos, sedes y servicios incluye el alcance y cuáles se excluyeron?", "¿Las exclusiones afectan la capacidad de entregar productos clave?"],
      "procesos": ["direccion"],
      "claves": ["alcance", "exclusiones", "limites", "cobertura", "sedes", "mapa de procesos"]
    },
    {
      "numeral": "4.4",
      "titulo": "Sistema de gestión de la continuidad del negocio",
      "capitulo": "4",
      "aplica": "Requisito general: la organización debe establecer, implementar, mantener y mejorar el SGCN con sus procesos y las relaciones entre ellos. Útil como fundamento global cuando el hallazgo es que «no existe un sistema», solo documentos aislados.",
      "evidencias": ["Manual o descripción del SGCN y su interacción con otros sistemas de gestión", "Ciclo PHVA aplicado a la continuidad"],
      "preguntas": ["¿El SGCN funciona como sistema (planificar, hacer, verificar, actuar) o solo hay un plan aislado?"],
      "procesos": ["direccion"],
      "claves": ["sgcn", "sistema de gestion", "phva", "pdca", "manual", "implementacion", "mantenimiento"]
    },
    {
      "numeral": "5.1",
      "titulo": "Liderazgo y compromiso",
      "capitulo": "5",
      "aplica": "La alta dirección debe demostrar compromiso: integrar la continuidad en los procesos del negocio, asignar recursos, comunicar su importancia y asegurar que el sistema logra sus resultados. Sirve para hallazgos del tipo «la gerencia no participa» o «la continuidad es solo tema de TI».",
      "evidencias": ["Actas de comité directivo donde se trata la continuidad", "Presupuesto aprobado para el SGCN", "Comunicados de la gerencia"],
      "preguntas": ["¿Cómo demuestra la alta dirección su compromiso con la continuidad?", "¿Quién en la dirección rinde cuentas por el SGCN?"],
      "procesos": ["direccion"],
      "claves": ["liderazgo", "compromiso", "alta direccion", "gerencia", "junta", "presupuesto", "rendicion de cuentas", "patrocinio"]
    },
    {
      "numeral": "5.2",
      "titulo": "Política de continuidad del negocio",
      "capitulo": "5",
      "aplica": "Pide una política aprobada por la dirección, coherente con el propósito de la organización, que fije el marco de objetivos y el compromiso de cumplir requisitos y mejorar. Debe estar documentada, comunicada y disponible. Base para hallazgos de política inexistente, desactualizada o desconocida.",
      "evidencias": ["Política firmada y con fecha de aprobación", "Evidencia de divulgación (intranet, correos, inducción)"],
      "preguntas": ["¿Existe una política de continuidad aprobada y vigente?", "¿El personal la conoce? ¿Dónde está publicada?"],
      "procesos": ["direccion", "comunicaciones"],
      "claves": ["politica", "aprobacion", "divulgacion", "compromiso", "directriz"]
    },
    {
      "numeral": "5.3",
      "titulo": "Roles, responsabilidades y autoridades",
      "capitulo": "5",
      "aplica": "La dirección debe asignar y comunicar quién responde por el SGCN y quién informa sobre su desempeño. Úsalo cuando no está claro quién activa el plan, quién decide en crisis o cuando las funciones no están por escrito.",
      "evidencias": ["Manual de funciones o matriz RACI de continuidad", "Designación formal del líder del SGCN"],
      "preguntas": ["¿Quién es el responsable del SGCN y qué autoridad tiene?", "¿Las responsabilidades de continuidad están en los perfiles de cargo?"],
      "procesos": ["direccion", "nomina"],
      "claves": ["roles", "responsabilidades", "autoridad", "raci", "lider", "funciones", "designacion", "organigrama"]
    },
    {
      "numeral": "6.1",
      "titulo": "Acciones para abordar riesgos y oportunidades",
      "capitulo": "6",
      "aplica": "Se refiere a los riesgos del propio sistema de gestión (que el SGCN no logre sus resultados), no a los riesgos de interrupción, que van en 8.2.3. Pide identificarlos, planificar acciones y evaluar si funcionaron. Úsalo cuando el sistema no prevé sus propios puntos débiles.",
      "evidencias": ["Registro de riesgos y oportunidades del SGCN", "Plan de acción con responsables y seguimiento"],
      "preguntas": ["¿Qué riesgos podrían impedir que el SGCN funcione y cómo se tratan?"],
      "procesos": ["direccion"],
      "claves": ["riesgos del sistema", "oportunidades", "plan de accion", "planificacion", "acciones"]
    },
    {
      "numeral": "6.2",
      "titulo": "Objetivos de continuidad del negocio y planificación para lograrlos",
      "capitulo": "6",
      "aplica": "Exige objetivos de continuidad medibles, coherentes con la política y con seguimiento, y un plan que diga qué se hará, con qué recursos, quién y para cuándo. Base para hallazgos de objetivos vagos o sin indicadores.",
      "evidencias": ["Objetivos documentados con metas e indicadores", "Plan de trabajo con responsables y fechas"],
      "preguntas": ["¿Los objetivos de continuidad son medibles? ¿Cómo se hace su seguimiento?", "¿Quién responde por cada objetivo y en qué plazo?"],
      "procesos": ["direccion"],
      "claves": ["objetivos", "metas", "indicadores", "kpi", "medibles", "plan de trabajo"]
    },
    {
      "numeral": "6.3",
      "titulo": "Planificación de los cambios al SGCN",
      "capitulo": "6",
      "aplica": "Cuando el sistema cambia (nuevas sedes, nuevo ERP, fusiones, nuevos proveedores críticos) los cambios deben planificarse considerando su propósito, consecuencias y recursos. Úsalo si un cambio tecnológico u organizacional dejó desactualizados los planes.",
      "evidencias": ["Registro de gestión de cambios que mencione el impacto en continuidad", "Actualización del BIA tras cambios relevantes"],
      "preguntas": ["Tras el último cambio importante (sistema, sede, proveedor), ¿se actualizaron el BIA y los planes?"],
      "procesos": ["ti", "direccion"],
      "claves": ["cambios", "gestion del cambio", "migracion", "erp", "nuevo sistema", "fusion", "actualizacion"]
    },
    {
      "numeral": "7.1",
      "titulo": "Recursos",
      "capitulo": "7",
      "aplica": "La organización debe determinar y proporcionar los recursos necesarios para el SGCN (personas, presupuesto, tecnología, instalaciones). Sirve para hallazgos de planes que existen en papel pero no tienen con qué ejecutarse.",
      "evidencias": ["Presupuesto asignado y ejecutado", "Inventario de recursos dedicados (equipos, sitio alterno, personal)"],
      "preguntas": ["¿Qué recursos se asignaron al SGCN este año y se ejecutaron?"],
      "procesos": ["direccion", "tesoreria"],
      "claves": ["recursos", "presupuesto", "inversion", "personal", "infraestructura"]
    },
    {
      "numeral": "7.2",
      "titulo": "Competencia",
      "capitulo": "7",
      "aplica": "Las personas con funciones de continuidad deben ser competentes (formación, experiencia) y la organización debe cerrar las brechas y guardar evidencia. Úsalo cuando los responsables de activar el plan no están capacitados.",
      "evidencias": ["Plan de capacitación en continuidad", "Certificados y registros de asistencia", "Evaluación de competencias de los equipos de respuesta"],
      "preguntas": ["¿Qué formación recibió el equipo de respuesta y cuándo?", "¿Hay suplentes capacitados para cada rol clave?"],
      "procesos": ["nomina", "direccion"],
      "claves": ["competencia", "capacitacion", "formacion", "entrenamiento", "experiencia", "suplentes", "talento humano", "nomina"]
    },
    {
      "numeral": "7.3",
      "titulo": "Toma de conciencia",
      "capitulo": "7",
      "aplica": "Todo el personal debe conocer la política, su aporte al SGCN y su papel durante una interrupción, además de las consecuencias de no cumplir. Úsalo si los empleados no saben qué hacer ni a quién avisar cuando algo falla.",
      "evidencias": ["Campañas de sensibilización", "Inducción que incluya continuidad", "Resultados de encuestas o entrevistas al personal"],
      "preguntas": ["Si se cae el sistema ahora, ¿sabe usted qué hacer y a quién avisar? (entrevista al personal)"],
      "procesos": ["nomina", "comunicaciones"],
      "claves": ["toma de conciencia", "sensibilizacion", "concienciacion", "induccion", "cultura", "personal"]
    },
    {
      "numeral": "7.4",
      "titulo": "Comunicación",
      "capitulo": "7",
      "aplica": "Pide definir qué se comunica sobre continuidad, cuándo, a quién, cómo y quién lo hace, tanto interna como externamente. Complementa a 8.4.3 (avisos durante la crisis). Úsalo para hallazgos de comunicación improvisada o canales no definidos.",
      "evidencias": ["Plan o matriz de comunicaciones (qué, cuándo, a quién, cómo, quién)", "Directorio de contactos actualizado"],
      "preguntas": ["¿Existe una matriz de comunicaciones del SGCN? ¿Cuándo se actualizó el directorio?"],
      "procesos": ["comunicaciones", "direccion"],
      "claves": ["comunicacion", "matriz de comunicaciones", "directorio", "contactos", "canales", "voceros"]
    },
    {
      "numeral": "7.5.1",
      "titulo": "Información documentada: generalidades",
      "capitulo": "7",
      "aplica": "Define que el SGCN debe incluir la información documentada que pide la norma y la que la organización considere necesaria. Úsalo para pedir la lista mínima de documentos y registros del sistema.",
      "evidencias": ["Listado maestro de documentos y registros del SGCN"],
      "preguntas": ["¿Cuál es el listado maestro de documentos del SGCN?"],
      "procesos": ["direccion"],
      "claves": ["informacion documentada", "documentos", "registros", "listado maestro", "evidencia"]
    },
    {
      "numeral": "7.5.2",
      "titulo": "Creación y actualización de la información documentada",
      "capitulo": "7",
      "aplica": "Los documentos deben estar identificados (título, fecha, autor, versión), en un formato adecuado y revisados y aprobados. Útil para hallazgos de planes sin versión, sin fecha o sin aprobación.",
      "evidencias": ["Planes con control de versiones, fecha y firma de aprobación"],
      "preguntas": ["¿Qué versión del plan está vigente y quién la aprobó?"],
      "procesos": ["direccion"],
      "claves": ["versiones", "control de versiones", "aprobacion", "formato", "actualizacion", "documentos"]
    },
    {
      "numeral": "7.5.3",
      "titulo": "Control de la información documentada",
      "capitulo": "7",
      "aplica": "La documentación debe estar disponible donde y cuando se necesite (también durante la interrupción), protegida contra pérdida o uso indebido y con control de distribución, almacenamiento y retención. Clave cuando el plan solo está en el servidor que se cae.",
      "evidencias": ["Copias del plan fuera de sitio o en la nube", "Controles de acceso y retención", "Prueba de acceso al plan sin la red corporativa"],
      "preguntas": ["Si el servidor principal no está disponible, ¿dónde consulta el equipo el plan?", "¿Quién puede modificar los planes?"],
      "procesos": ["ti", "ciber", "direccion"],
      "claves": ["control de documentos", "disponibilidad", "retencion", "acceso", "proteccion", "copia fuera de sitio", "respaldo", "confidencialidad"]
    },
    {
      "numeral": "8.1",
      "titulo": "Planificación y control operacional",
      "capitulo": "8",
      "aplica": "La organización debe planificar, implementar y controlar los procesos de continuidad, incluidos los procesos contratados externamente. Muy útil cuando un servicio tercerizado (nube, nómina, transporte) no está bajo control del SGCN.",
      "evidencias": ["Procedimientos operativos del SGCN", "Controles sobre procesos tercerizados (contratos, informes de proveedor)"],
      "preguntas": ["¿Cómo controla la organización los procesos de continuidad que dependen de terceros?"],
      "procesos": ["compras", "ti", "produccion"],
      "claves": ["control operacional", "procesos contratados", "outsourcing", "tercerizacion", "proveedor", "operacion"]
    },
    {
      "numeral": "8.2.1",
      "titulo": "Análisis de impacto y evaluación de riesgos: generalidades",
      "capitulo": "8",
      "aplica": "Exige un proceso documentado y sistemático para analizar impactos y riesgos de interrupción, que se repita a intervalos planificados y cuando haya cambios. Úsalo cuando el BIA se hizo una vez y nunca se actualizó.",
      "evidencias": ["Metodología documentada de BIA y riesgos", "Fechas de las últimas actualizaciones"],
      "preguntas": ["¿Con qué frecuencia se actualizan el BIA y la evaluación de riesgos?"],
      "procesos": ["direccion", "ti"],
      "claves": ["metodologia", "bia", "riesgos", "actualizacion", "periodicidad", "analisis"]
    },
    {
      "numeral": "8.2.2",
      "titulo": "Análisis de impacto en el negocio (BIA)",
      "capitulo": "8",
      "aplica": "Es el corazón de la norma: identificar las actividades que sostienen productos y servicios clave, valorar el impacto de su interrupción en el tiempo, fijar el tiempo máximo tolerable (MTPD), el objetivo de tiempo de recuperación (RTO) y priorizar, además de los recursos que cada actividad necesita (personas, información, TI, insumos, proveedores). Apoya casi cualquier hallazgo sobre procesos críticos: inventarios, nómina, pagos, sistemas.",
      "evidencias": ["Informe de BIA aprobado con actividades prioritarias, MTPD, RTO y RPO", "Criterios de impacto (financiero, legal, reputacional, operativo)", "Dependencias identificadas: sistemas, proveedores, insumos y personal"],
      "preguntas": ["¿Cuáles son las actividades prioritarias y cuál es su RTO?", "¿El RPO de cada sistema se definió con el dueño del proceso?", "¿El BIA identifica qué insumos e inventario mínimo se necesitan para operar?"],
      "procesos": ["ti", "inventarios", "produccion", "tesoreria", "nomina", "ventas", "compras"],
      "claves": ["bia", "analisis de impacto", "impacto", "actividades prioritarias", "procesos criticos", "mtpd", "rto", "rpo", "mbco", "dependencias", "inventario", "insumos", "priorizacion", "nomina", "pagos", "tesoreria", "ventas"]
    },
    {
      "numeral": "8.2.3",
      "titulo": "Evaluación de riesgos de interrupción",
      "capitulo": "8",
      "aplica": "Pide identificar, analizar y evaluar los riesgos que podrían interrumpir las actividades prioritarias y los recursos que estas necesitan, y decidir cuáles se tratan. Úsalo para hallazgos sobre amenazas no consideradas: ciberataques, fallas eléctricas, desastres naturales, dependencia de un solo proveedor.",
      "evidencias": ["Matriz de riesgos de interrupción con probabilidad, impacto y tratamiento", "Escenarios de amenaza evaluados (ciberataque, incendio, falla de proveedor, pandemia)"],
      "preguntas": ["¿Qué escenarios de interrupción se evaluaron y cuáles se decidió tratar?", "¿Se evaluó el riesgo de depender de un único proveedor o sistema?"],
      "procesos": ["ti", "ciber", "instalaciones", "compras", "inventarios"],
      "claves": ["evaluacion de riesgos", "riesgo", "amenaza", "vulnerabilidad", "matriz de riesgos", "escenarios", "ciberataque", "desastre", "incendio", "inundacion", "falla electrica", "proveedor unico", "punto unico de falla"]
    },
    {
      "numeral": "8.3.1",
      "titulo": "Estrategias y soluciones de continuidad: generalidades",
      "capitulo": "8",
      "aplica": "A partir del BIA y de los riesgos, la organización debe definir estrategias para proteger, estabilizar, continuar, reanudar y recuperar las actividades prioritarias. Úsalo cuando hay BIA pero no se tradujo en estrategias concretas.",
      "evidencias": ["Documento de estrategias vinculado a los resultados del BIA"],
      "preguntas": ["¿Qué estrategia cubre cada actividad prioritaria identificada en el BIA?"],
      "procesos": ["direccion", "ti"],
      "claves": ["estrategias", "soluciones", "recuperacion", "reanudar", "proteger"]
    },
    {
      "numeral": "8.3.2",
      "titulo": "Identificación de estrategias y soluciones",
      "capitulo": "8",
      "aplica": "Las estrategias deben permitir reanudar dentro del RTO y con una capacidad aceptable, y reducir la probabilidad y el impacto de la interrupción. Ejemplos: sitio alterno, teletrabajo, centro de datos de contingencia, proveedor alterno, stock de seguridad.",
      "evidencias": ["Alternativas analizadas para cada actividad prioritaria", "Contrato de sitio alterno o centro de datos de respaldo", "Acuerdos con proveedores alternos"],
      "preguntas": ["¿Qué alternativa existe si falla la sede principal o el proveedor principal?", "¿La estrategia permite recuperar dentro del RTO?"],
      "procesos": ["ti", "compras", "inventarios", "instalaciones", "produccion"],
      "claves": ["sitio alterno", "centro de datos alterno", "contingencia", "teletrabajo", "proveedor alterno", "stock de seguridad", "redundancia", "alta disponibilidad", "drp"]
    },
    {
      "numeral": "8.3.3",
      "titulo": "Selección de estrategias y soluciones",
      "capitulo": "8",
      "aplica": "La elección de estrategias debe basarse en si cumplen los requisitos de continuidad, en el apetito de riesgo y en sus costos y beneficios. Úsalo cuando no hay evidencia de por qué se eligió una solución o si la dirección la aprobó.",
      "evidencias": ["Análisis costo-beneficio de las alternativas", "Aprobación de la dirección"],
      "preguntas": ["¿Por qué se eligió esta solución y quién la aprobó?"],
      "procesos": ["direccion", "tesoreria"],
      "claves": ["seleccion", "costo beneficio", "apetito de riesgo", "aprobacion", "decision"]
    },
    {
      "numeral": "8.3.4",
      "titulo": "Requisitos de recursos",
      "capitulo": "8",
      "aplica": "Debe determinarse qué recursos necesita cada solución: personas, información y datos, infraestructura física (edificios, equipos), tecnología y comunicaciones, transporte y logística, finanzas, y socios y proveedores. Base para hallazgos de inventario mínimo, equipos o personal de respaldo no definidos.",
      "evidencias": ["Listado de recursos mínimos por actividad prioritaria", "Inventario de insumos críticos y stock mínimo", "Personal de reemplazo identificado", "Fondos de contingencia"],
      "preguntas": ["¿Qué recursos mínimos (personas, equipos, insumos, dinero) necesita cada actividad para operar en contingencia?", "¿Hay un stock mínimo de insumos críticos?"],
      "procesos": ["inventarios", "nomina", "tesoreria", "ti", "compras", "produccion"],
      "claves": ["recursos", "inventario", "insumos", "stock minimo", "materiales", "equipos", "logistica", "transporte", "personal", "financieros", "fondo de contingencia", "datos", "nomina"]
    },
    {
      "numeral": "8.3.5",
      "titulo": "Implementación de soluciones",
      "capitulo": "8",
      "aplica": "Las soluciones elegidas deben implementarse y mantenerse para que estén listas cuando se necesiten. Úsalo cuando la solución está aprobada pero no instalada, o cuando se instaló y no se mantiene (licencias vencidas, sitio alterno desactualizado).",
      "evidencias": ["Evidencia de implementación (configuración, contratos vigentes)", "Registros de mantenimiento"],
      "preguntas": ["¿La solución de contingencia está operativa hoy? ¿Cuándo se verificó?"],
      "procesos": ["ti", "instalaciones"],
      "claves": ["implementacion", "mantenimiento", "puesta en marcha", "operativa", "licencias"]
    },
    {
      "numeral": "8.4.1",
      "titulo": "Planes y procedimientos: generalidades",
      "capitulo": "8",
      "aplica": "La organización debe tener procedimientos documentados de respuesta con pasos claros, que funcionen durante la interrupción, que se ocupen de minimizar las consecuencias y que asignen tareas. Base general para hallazgos de «no hay plan» o «el plan no es ejecutable».",
      "evidencias": ["Planes y procedimientos de respuesta documentados", "Asignación de tareas por rol"],
      "preguntas": ["¿Los procedimientos son específicos y ejecutables por alguien que no los escribió?"],
      "procesos": ["direccion", "ti", "produccion"],
      "claves": ["planes", "procedimientos", "respuesta", "bcp", "plan de continuidad", "pasos"]
    },
    {
      "numeral": "8.4.2",
      "titulo": "Estructura de respuesta",
      "capitulo": "8",
      "aplica": "Exige uno o varios equipos con roles y autoridad definidos para responder a la interrupción: evaluar la situación, decidir si se activa el plan, coordinar y comunicar. Úsalo cuando no hay comité de crisis, no se sabe quién activa el plan o no hay suplentes.",
      "evidencias": ["Conformación del comité o equipo de crisis con titulares y suplentes", "Criterios de activación del plan", "Árbol de llamadas"],
      "preguntas": ["¿Quién decide activar el plan y con qué criterios?", "¿Cada miembro del equipo de crisis tiene suplente?"],
      "procesos": ["direccion", "comunicaciones", "ti"],
      "claves": ["estructura de respuesta", "comite de crisis", "equipo de respuesta", "activacion", "escalamiento", "arbol de llamadas", "suplentes", "emergencia", "crisis"]
    },
    {
      "numeral": "8.4.3",
      "titulo": "Advertencia y comunicación",
      "capitulo": "8",
      "aplica": "Pide procedimientos para detectar y vigilar incidentes, comunicarse con las partes interesadas internas y externas (incluidos medios y autoridades), recibir alertas y registrar la información y las decisiones durante la crisis. Útil para hallazgos de comunicación con clientes, autoridades o reguladores durante un incidente.",
      "evidencias": ["Protocolo de comunicación en crisis y voceros designados", "Plantillas de mensajes", "Bitácora de incidentes"],
      "preguntas": ["¿Cómo y en cuánto tiempo se avisa a clientes y reguladores de una interrupción?", "¿Quién habla con los medios?", "¿Se lleva bitácora de decisiones durante el incidente?"],
      "procesos": ["comunicaciones", "ventas", "legal", "ciber"],
      "claves": ["advertencia", "alerta", "comunicacion en crisis", "voceros", "medios", "notificacion", "bitacora", "monitoreo", "deteccion", "clientes", "autoridades"]
    },
    {
      "numeral": "8.4.4",
      "titulo": "Planes de continuidad del negocio",
      "capitulo": "8",
      "aplica": "Los planes deben estar documentados y orientar a los equipos para responder y reanudar las actividades dentro de los tiempos acordados: propósito, alcance, criterios de activación, roles, recursos, flujos de información y pasos detallados. Es el numeral que respalda el contenido mínimo de un BCP o un DRP.",
      "evidencias": ["BCP y DRP vigentes por proceso o sistema", "Procedimientos paso a paso con tiempos", "Lista de recursos y contactos dentro del plan"],
      "preguntas": ["¿El plan dice cómo operar en contingencia el proceso X (nómina, pagos, despachos)?", "¿El DRP de TI cubre los sistemas con RTO más exigente?"],
      "procesos": ["ti", "produccion", "tesoreria", "nomina", "inventarios", "ventas"],
      "claves": ["plan de continuidad", "bcp", "drp", "recuperacion de desastres", "contingencia", "manual operativo", "procedimiento", "pasos", "plan", "nomina", "pagos", "tesoreria", "despachos"]
    },
    {
      "numeral": "8.4.5",
      "titulo": "Recuperación",
      "capitulo": "8",
      "aplica": "La organización debe tener procesos documentados para volver de las medidas temporales a la operación normal después del incidente. Úsalo cuando el plan explica cómo sobrevivir a la falla pero no cómo regresar (restaurar datos, volver a la sede, cuadrar transacciones hechas a mano).",
      "evidencias": ["Procedimiento de retorno a la normalidad", "Conciliación de transacciones hechas en contingencia", "Pruebas de restauración de respaldos"],
      "preguntas": ["¿Cómo se pasan al sistema las operaciones registradas a mano durante la contingencia?", "¿Cuándo fue la última prueba de restauración de respaldos?"],
      "procesos": ["ti", "tesoreria", "inventarios", "produccion"],
      "claves": ["recuperacion", "retorno", "normalidad", "restauracion", "respaldo", "backup", "conciliacion", "rpo", "pagos", "tesoreria"]
    },
    {
      "numeral": "8.5",
      "titulo": "Programa de ejercicios",
      "capitulo": "8",
      "aplica": "Los planes y soluciones deben probarse con un programa de ejercicios planificado, con escenarios realistas y objetivos claros; tras cada ejercicio se deja un informe con resultados y acciones de mejora. Muy citado en auditoría: un plan que nunca se probó no ofrece seguridad razonable.",
      "evidencias": ["Programa anual de ejercicios y pruebas", "Informes posteriores al ejercicio con lecciones aprendidas", "Pruebas de DRP o de conmutación al sitio alterno"],
      "preguntas": ["¿Cuándo fue el último simulacro o prueba del plan y qué resultados dio?", "¿Las acciones de mejora de las pruebas se cerraron?"],
      "procesos": ["ti", "direccion", "instalaciones", "produccion"],
      "claves": ["ejercicios", "simulacro", "pruebas", "prueba de escritorio", "prueba del drp", "lecciones aprendidas", "conmutacion", "failover"]
    },
    {
      "numeral": "8.6",
      "titulo": "Evaluación de la documentación y de las capacidades de continuidad",
      "capitulo": "8",
      "aplica": "Se debe evaluar si el BIA, las estrategias y los planes siguen siendo adecuados, mediante revisiones, análisis, ejercicios y reportes posteriores a incidentes, también para los proveedores y socios importantes. Úsalo para hallazgos sobre capacidades de continuidad de terceros sin verificar.",
      "evidencias": ["Evaluaciones periódicas de los planes", "Evaluación de la capacidad de continuidad de proveedores críticos", "Informes posteriores a incidentes reales"],
      "preguntas": ["¿Se ha verificado que los proveedores críticos tengan su propio plan de continuidad?", "¿Tras el último incidente real se revisaron los planes?"],
      "procesos": ["compras", "ti", "direccion"],
      "claves": ["evaluacion", "capacidades", "proveedores criticos", "terceros", "revision de planes", "post incidente", "debida diligencia"]
    },
    {
      "numeral": "9.1",
      "titulo": "Seguimiento, medición, análisis y evaluación",
      "capitulo": "9",
      "aplica": "La organización debe decidir qué mide del SGCN, con qué métodos, cuándo y quién analiza los resultados, y guardar la evidencia. Base para hallazgos de falta de indicadores de continuidad o de tableros sin análisis.",
      "evidencias": ["Indicadores del SGCN (cumplimiento de pruebas, planes actualizados, RTO logrados)", "Informes periódicos de desempeño"],
      "preguntas": ["¿Qué indicadores mide el SGCN y quién los analiza?"],
      "procesos": ["direccion"],
      "claves": ["seguimiento", "medicion", "indicadores", "kpi", "desempeno", "tablero", "metricas"]
    },
    {
      "numeral": "9.2",
      "titulo": "Auditoría interna",
      "capitulo": "9",
      "aplica": "Exige auditar internamente el SGCN a intervalos planificados con un programa que defina frecuencia, métodos, responsables, criterios y alcance, con auditores objetivos e imparciales, y reportar los resultados a la dirección. Es el numeral que respalda la propia auditoría: se usa para verificar si hubo auditorías previas y si se cerraron sus hallazgos.",
      "evidencias": ["Programa de auditoría interna", "Informes de auditorías anteriores", "Evidencia de independencia de los auditores"],
      "preguntas": ["¿Cuándo fue la última auditoría interna del SGCN y qué hallazgos dejó?", "¿Los auditores son independientes del área auditada?"],
      "procesos": ["direccion"],
      "claves": ["auditoria interna", "programa de auditoria", "auditor", "independencia", "imparcialidad", "hallazgos", "criterios de auditoria"]
    },
    {
      "numeral": "9.3",
      "titulo": "Revisión por la dirección",
      "capitulo": "9",
      "aplica": "La alta dirección debe revisar periódicamente el SGCN considerando, entre otros, resultados de auditorías, pruebas, incidentes, cambios de contexto y del BIA, y decidir mejoras y recursos. Úsalo cuando la gerencia no revisa el sistema o no deja constancia de sus decisiones.",
      "evidencias": ["Actas de revisión por la dirección con entradas y decisiones", "Seguimiento a las decisiones tomadas"],
      "preguntas": ["¿Cuándo fue la última revisión por la dirección y qué se decidió?"],
      "procesos": ["direccion"],
      "claves": ["revision por la direccion", "gerencia", "comite", "actas", "decisiones", "alta direccion"]
    },
    {
      "numeral": "10.1",
      "titulo": "No conformidad y acción correctiva",
      "capitulo": "10",
      "aplica": "Ante una no conformidad la organización debe reaccionar, analizar la causa, aplicar acciones correctivas, verificar su eficacia y dejar registro. Es el numeral para dar seguimiento a los hallazgos del informe de auditoría y exigir planes de acción.",
      "evidencias": ["Registro de no conformidades con análisis de causa raíz", "Planes de acción con responsables y fechas", "Verificación de eficacia"],
      "preguntas": ["¿Qué pasó con las no conformidades de la auditoría o prueba anterior?", "¿Se analizó la causa raíz?"],
      "procesos": ["direccion"],
      "claves": ["no conformidad", "accion correctiva", "causa raiz", "hallazgo", "plan de mejoramiento", "plan de accion", "eficacia"]
    },
    {
      "numeral": "10.2",
      "titulo": "Mejora continua",
      "capitulo": "10",
      "aplica": "La organización debe mejorar continuamente la idoneidad, adecuación y eficacia del SGCN, usando lo aprendido en pruebas, incidentes y auditorías. Útil para recomendaciones del informe orientadas a madurar el sistema.",
      "evidencias": ["Proyectos o iniciativas de mejora", "Lecciones aprendidas incorporadas a los planes"],
      "preguntas": ["¿Qué mejoras se hicieron al SGCN en el último año?"],
      "procesos": ["direccion"],
      "claves": ["mejora continua", "lecciones aprendidas", "madurez", "optimizacion", "mejora"]
    }
  ],

  "glosario": [
    { "termino": "Interrupción", "definicion": "Evento, previsto o no, que provoca una desviación negativa no planificada en la entrega de productos o servicios." },
    { "termino": "Incidente", "definicion": "Evento que puede ser, o llevar a, una interrupción, pérdida, emergencia o crisis." },
    { "termino": "Actividad prioritaria", "definicion": "Actividad a la que se da prioridad tras un incidente para mitigar impactos." },
    { "termino": "BIA (análisis de impacto en el negocio)", "definicion": "Proceso de analizar el impacto de una interrupción en la organización a lo largo del tiempo." },
    { "termino": "MTPD (periodo máximo tolerable de interrupción)", "definicion": "Tiempo tras el cual el impacto de no reanudar una actividad se vuelve inaceptable." },
    { "termino": "RTO (objetivo de tiempo de recuperación)", "definicion": "Plazo en el que debe reanudarse una actividad o recuperarse un recurso; siempre menor que el MTPD." },
    { "termino": "RPO (objetivo de punto de recuperación)", "definicion": "Punto en el tiempo al que deben poder restaurarse los datos; define cuánta información se puede perder." },
    { "termino": "MBCO (objetivo mínimo de continuidad)", "definicion": "Nivel mínimo de servicio o producción aceptable durante una interrupción." },
    { "termino": "SGCN", "definicion": "Sistema de gestión de la continuidad del negocio: la parte del sistema de gestión que establece, opera, revisa y mejora la continuidad." },
    { "termino": "Ejercicio", "definicion": "Actividad para practicar, evaluar o validar planes y capacidades (de escritorio, simulación o prueba completa)." }
  ]
};
