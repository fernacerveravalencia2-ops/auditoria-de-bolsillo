/*
 * Contenido del marco normativo de la app (tema 8 de la guía del examen final):
 * Continuidad del Negocio — ISO 22301:2019 e ISO/IEC 27031:2025.
 *
 * Cada entrada es una ficha de auditoría con los 5 campos de la guía (3.3):
 *   norma + numeral (+ título) · objetivo de control · evidencia esperada · prueba/técnica · riesgo asociado.
 * Numerales y títulos verificados contra el índice oficial de cada norma (vistas previas públicas).
 * Los textos son resúmenes propios elaborados con ayuda de IA y revisados a mano: NO reproducen la norma.
 */
window.MARCO = {
  "codigo": "ISO 22301 · ISO/IEC 27031",
  "nombre": "Continuidad del negocio: ISO 22301:2019 (requisitos del SGCN) e ISO/IEC 27031:2025 (preparación de las TIC para la continuidad, IRBC)",
  "corto": "Continuidad del negocio",
  "descripcion": "La ISO 22301 define qué debe tener una organización para prepararse, responder y recuperarse de una interrupción (caída del sistema, ciberataque, incendio, falla de un proveedor). La ISO/IEC 27031 baja esos requisitos al área de TI: cómo deben prepararse los servicios tecnológicos para recuperarse dentro del RTO y el RPO que el negocio necesita.",
  "aviso": "Resúmenes propios elaborados con ayuda de IA. No sustituyen el texto oficial de las normas.",

  "normas": [
    { "id": "22301", "codigo": "ISO 22301:2019", "titulo": "Sistemas de gestión de la continuidad del negocio — Requisitos" },
    { "id": "27031", "codigo": "ISO/IEC 27031:2025", "titulo": "Preparación de las TIC para la continuidad del negocio (IRBC)" }
  ],

  "capitulos": [
    { "id": "22301-3",  "norma": "22301", "num": "3",  "titulo": "Términos y definiciones" },
    { "id": "22301-4",  "norma": "22301", "num": "4",  "titulo": "Contexto de la organización" },
    { "id": "22301-5",  "norma": "22301", "num": "5",  "titulo": "Liderazgo" },
    { "id": "22301-6",  "norma": "22301", "num": "6",  "titulo": "Planificación" },
    { "id": "22301-7",  "norma": "22301", "num": "7",  "titulo": "Apoyo" },
    { "id": "22301-8",  "norma": "22301", "num": "8",  "titulo": "Operación" },
    { "id": "22301-9",  "norma": "22301", "num": "9",  "titulo": "Evaluación del desempeño" },
    { "id": "22301-10", "norma": "22301", "num": "10", "titulo": "Mejora" },
    { "id": "27031-6",  "norma": "27031", "num": "6",  "titulo": "Integración de la IRBC en la gestión de continuidad" },
    { "id": "27031-7",  "norma": "27031", "num": "7",  "titulo": "Expectativas del negocio sobre la IRBC" },
    { "id": "27031-8",  "norma": "27031", "num": "8",  "titulo": "Prerrequisitos de la IRBC" },
    { "id": "27031-9",  "norma": "27031", "num": "9",  "titulo": "Estrategias de IRBC" },
    { "id": "27031-10", "norma": "27031", "num": "10", "titulo": "Plan de continuidad de TIC" },
    { "id": "27031-11", "norma": "27031", "num": "11", "titulo": "Pruebas, ejercicios y auditoría" },
    { "id": "27031-13", "norma": "27031", "num": "13", "titulo": "Responsabilidades de la alta dirección" }
  ],

  "procesos": [
    { "id": "ti",            "nombre": "TI y centro de datos",             "icono": "🖥️" },
    { "id": "ciber",         "nombre": "Ciberseguridad e incidentes",      "icono": "🛡️" },
    { "id": "compras",       "nombre": "Compras y proveedores",            "icono": "🤝" },
    { "id": "inventarios",   "nombre": "Inventarios y logística",          "icono": "📦" },
    { "id": "produccion",    "nombre": "Producción y operaciones",         "icono": "🏭" },
    { "id": "tesoreria",     "nombre": "Tesorería y pagos",                "icono": "💰" },
    { "id": "nomina",        "nombre": "Nómina y talento humano",          "icono": "👥" },
    { "id": "ventas",        "nombre": "Ventas y atención al cliente",     "icono": "🛒" },
    { "id": "comunicaciones","nombre": "Comunicaciones y crisis",          "icono": "📣" },
    { "id": "instalaciones", "nombre": "Instalaciones y seguridad física", "icono": "🏢" },
    { "id": "legal",         "nombre": "Cumplimiento legal",               "icono": "⚖️" },
    { "id": "direccion",     "nombre": "Dirección y gobierno",             "icono": "🧭" }
  ],

  "palabrasClave": [
    "BIA", "RTO", "RPO", "MTPD", "MBCO", "Actividades prioritarias", "Evaluación de riesgos", "Amenazas",
    "Estrategias de continuidad", "Sitio alterno", "Redundancia", "Respaldos", "Restauración", "Proveedores",
    "Nube", "Contratos y SLA", "Inventario", "Nómina", "Pagos", "Plan de continuidad (BCP)", "DRP", "Comité de crisis",
    "Escalamiento", "Comunicación en crisis", "Procedimientos manuales", "Simulacro", "Pruebas del DRP",
    "Lecciones aprendidas", "Auditoría interna", "No conformidad", "Revisión por la dirección", "Política",
    "Roles y responsabilidades", "Competencia", "Alcance", "Requisitos legales", "Control de documentos",
    "Indicadores", "Ciberataque", "Ransomware", "Servicios TIC críticos", "Dependencias", "Recursos"
  ],

  "sinonimos": {
    "backup": ["respaldo", "copia de seguridad", "rpo"],
    "respaldo": ["backup", "copia de seguridad", "rpo", "datos"],
    "respaldos": ["backup", "respaldo", "datos"],
    "copia": ["respaldo", "backup"],
    "caida": ["interrupcion", "incidente", "indisponibilidad"],
    "apagon": ["interrupcion", "energia", "instalaciones"],
    "servidor": ["ti", "tecnologia", "infraestructura"],
    "nube": ["proveedor", "cloud", "servicios tic"],
    "cloud": ["nube", "proveedor"],
    "ransomware": ["ciberataque", "malware", "incidente"],
    "hackeo": ["ciberataque", "incidente"],
    "virus": ["malware", "ciberataque"],
    "ciberataque": ["incidente", "amenaza", "malware"],
    "proveedor": ["tercero", "contratista", "outsourcing", "suministro"],
    "proveedores": ["tercero", "contratista", "outsourcing"],
    "tercero": ["proveedor", "contratista"],
    "inventario": ["insumos", "materiales", "existencias", "bodega"],
    "bodega": ["inventario", "almacen"],
    "nomina": ["personal", "talento humano", "salarios"],
    "personal": ["personas", "competencia"],
    "pagos": ["tesoreria", "bancos"],
    "bancos": ["tesoreria", "pagos"],
    "clientes": ["partes interesadas", "ventas"],
    "ley": ["legal", "reglamentario"],
    "gerencia": ["direccion", "alta direccion"],
    "simulacro": ["ejercicio", "prueba", "pruebas"],
    "prueba": ["ejercicio", "simulacro"],
    "pruebas": ["ejercicio", "simulacro"],
    "riesgo": ["amenaza", "evaluacion de riesgos"],
    "riesgos": ["amenaza", "evaluacion de riesgos"],
    "amenaza": ["riesgo"],
    "amenazas": ["riesgo", "amenaza"],
    "impacto": ["bia"],
    "bia": ["analisis de impacto", "rto", "mtpd"],
    "documentos": ["informacion documentada", "registros"],
    "hallazgo": ["no conformidad", "accion correctiva"],
    "indicadores": ["medicion", "kpi", "desempeno"],
    "crisis": ["comite de crisis", "estructura de respuesta", "escalamiento"],
    "emergencia": ["incidente", "estructura de respuesta"],
    "incendio": ["instalaciones", "interrupcion"],
    "drp": ["recuperacion", "plan de recuperacion", "tic"],
    "sla": ["contratos", "acuerdos de servicio"],
    "contratos": ["sla", "proveedor", "contractual"],
    "manual": ["procedimientos manuales", "solucion temporal"],
    "manuales": ["procedimientos manuales", "solucion temporal"]
  },

  "entradas": [
    /* ======================= ISO 22301:2019 ======================= */
    {
      "norma": "22301", "numeral": "3", "capitulo": "22301-3",
      "titulo": "Términos y definiciones",
      "objetivo": "Asegurar que auditor y auditado usen el mismo vocabulario: interrupción, actividad prioritaria, BIA, RTO, RPO, MTPD y MBCO.",
      "evidencias": ["Glosario del manual del SGCN", "Uso coherente de RTO, RPO y MTPD en BIA y planes"],
      "prueba": "Inspección documental: contrastar las definiciones del BIA y los planes con las de la norma.",
      "riesgo": "Tiempos de recuperación mal calculados por confundir RTO con MTPD o RPO con RTO.",
      "procesos": ["direccion", "ti"],
      "claves": ["glosario", "definiciones", "rto", "rpo", "mtpd", "mbco", "interrupcion", "actividad prioritaria"]
    },
    {
      "norma": "22301", "numeral": "4.1", "capitulo": "22301-4",
      "titulo": "Comprensión de la organización y de su contexto",
      "objetivo": "Identificar los factores internos y externos que pueden afectar la capacidad de seguir operando.",
      "evidencias": ["Análisis de contexto (DOFA/PESTEL) actualizado", "Acta donde la dirección lo valida"],
      "prueba": "Inspección documental del análisis de contexto e indagación con la dirección sobre su última revisión.",
      "riesgo": "Un SGCN diseñado sin considerar amenazas reales del entorno (dependencia tecnológica, clima, orden público).",
      "procesos": ["direccion", "legal"],
      "claves": ["contexto", "dofa", "pestel", "entorno", "factores externos", "factores internos"]
    },
    {
      "norma": "22301", "numeral": "4.2.1", "capitulo": "22301-4",
      "titulo": "Partes interesadas: generalidades",
      "objetivo": "Saber a quién le importa la continuidad (clientes, reguladores, empleados, proveedores) y qué espera.",
      "evidencias": ["Matriz de partes interesadas con expectativas", "Acuerdos de nivel de servicio con clientes"],
      "prueba": "Inspección de la matriz y comparación de los ANS comprometidos con los RTO del BIA.",
      "riesgo": "Promesas de servicio a clientes que el plan de continuidad no puede cumplir.",
      "procesos": ["direccion", "ventas", "compras"],
      "claves": ["partes interesadas", "stakeholders", "clientes", "expectativas", "sla", "ans"]
    },
    {
      "norma": "22301", "numeral": "4.2.2", "capitulo": "22301-4",
      "titulo": "Requisitos legales y reglamentarios",
      "objetivo": "Tener identificados y al día los requisitos legales, regulatorios y contractuales que tocan la continuidad.",
      "evidencias": ["Normograma con responsable y fecha de revisión", "Cláusulas de continuidad en contratos"],
      "prueba": "Inspección del normograma y muestreo de 3 requisitos para verificar que el plan los atiende.",
      "riesgo": "Sanciones del regulador o incumplimiento contractual durante una interrupción.",
      "procesos": ["legal", "direccion", "tesoreria"],
      "claves": ["requisitos legales", "legal", "reglamentario", "normograma", "regulador", "superintendencia", "contrato", "cumplimiento"]
    },
    {
      "norma": "22301", "numeral": "4.3", "capitulo": "22301-4",
      "titulo": "Determinación del alcance del SGCN",
      "objetivo": "Definir qué productos, sedes y procesos cubre el sistema y justificar las exclusiones.",
      "evidencias": ["Declaración de alcance documentada", "Justificación de cada exclusión", "Mapa de procesos"],
      "prueba": "Inspección documental y comparación del alcance con el mapa de procesos críticos.",
      "riesgo": "Un proceso crítico queda fuera del alcance y sin plan cuando ocurre la interrupción.",
      "procesos": ["direccion"],
      "claves": ["alcance", "exclusiones", "limites", "cobertura", "sedes"]
    },
    {
      "norma": "22301", "numeral": "4.4", "capitulo": "22301-4",
      "titulo": "Sistema de gestión de la continuidad del negocio",
      "objetivo": "Que la continuidad funcione como sistema (planificar, hacer, verificar, actuar), no como un plan aislado.",
      "evidencias": ["Manual del SGCN", "Evidencia de ciclo PHVA (planes, pruebas, revisiones, mejoras)"],
      "prueba": "Indagación con el responsable del SGCN y rastreo de un ciclo completo de mejora.",
      "riesgo": "Planes que existen en papel pero nadie mantiene ni mejora.",
      "procesos": ["direccion"],
      "claves": ["sgcn", "sistema de gestion", "phva", "manual"]
    },
    {
      "norma": "22301", "numeral": "5.1", "capitulo": "22301-5",
      "titulo": "Liderazgo y compromiso",
      "objetivo": "Que la alta dirección asuma la continuidad, asigne recursos y rinda cuentas por ella.",
      "evidencias": ["Actas de comité directivo sobre continuidad", "Presupuesto aprobado"],
      "prueba": "Inspección de actas e indagación con la gerencia sobre decisiones de continuidad.",
      "riesgo": "La continuidad queda como tema exclusivo de TI, sin recursos ni prioridad.",
      "procesos": ["direccion"],
      "claves": ["liderazgo", "compromiso", "alta direccion", "gerencia", "presupuesto"]
    },
    {
      "norma": "22301", "numeral": "5.2", "capitulo": "22301-5",
      "titulo": "Política",
      "objetivo": "Contar con una política de continuidad aprobada, comunicada y disponible.",
      "evidencias": ["Política firmada y vigente", "Evidencia de divulgación"],
      "prueba": "Inspección de la política y entrevistas a empleados para verificar que la conocen.",
      "riesgo": "Sin directriz formal, cada área improvisa su respuesta.",
      "procesos": ["direccion", "comunicaciones"],
      "claves": ["politica", "aprobacion", "divulgacion", "directriz"]
    },
    {
      "norma": "22301", "numeral": "5.3", "capitulo": "22301-5",
      "titulo": "Roles, responsabilidades y autoridades",
      "objetivo": "Definir y comunicar quién responde por el SGCN y quién decide durante una crisis.",
      "evidencias": ["Matriz RACI de continuidad", "Designación formal del líder del SGCN"],
      "prueba": "Inspección de designaciones e indagación: «¿quién activa el plan?» a varios cargos.",
      "riesgo": "Nadie activa el plan a tiempo por no estar claro quién tiene la autoridad.",
      "procesos": ["direccion", "nomina"],
      "claves": ["roles y responsabilidades", "roles", "responsabilidades", "autoridad", "raci", "lider"]
    },
    {
      "norma": "22301", "numeral": "6.1", "capitulo": "22301-6",
      "titulo": "Acciones para abordar riesgos y oportunidades",
      "objetivo": "Tratar los riesgos de que el propio SGCN no logre sus resultados (no los de interrupción, que van en 8.2.3).",
      "evidencias": ["Registro de riesgos y oportunidades del SGCN", "Plan de acción con seguimiento"],
      "prueba": "Inspección del registro y verificación del avance de las acciones.",
      "riesgo": "El sistema falla por debilidades propias que nadie identificó.",
      "procesos": ["direccion"],
      "claves": ["riesgos del sistema", "oportunidades", "plan de accion"]
    },
    {
      "norma": "22301", "numeral": "6.2", "capitulo": "22301-6",
      "titulo": "Objetivos de continuidad y planificación para lograrlos",
      "objetivo": "Fijar objetivos de continuidad medibles, con responsable, recursos y plazo.",
      "evidencias": ["Objetivos con metas e indicadores", "Plan de trabajo con fechas"],
      "prueba": "Inspección de objetivos y re-cálculo de uno de sus indicadores con los datos fuente.",
      "riesgo": "Objetivos vagos que no permiten saber si el SGCN funciona.",
      "procesos": ["direccion"],
      "claves": ["objetivos", "metas", "indicadores", "kpi"]
    },
    {
      "norma": "22301", "numeral": "6.3", "capitulo": "22301-6",
      "titulo": "Planificación de los cambios al SGCN",
      "objetivo": "Que los cambios (nuevo ERP, nueva sede, nuevo proveedor) se planifiquen considerando la continuidad.",
      "evidencias": ["Registros de gestión de cambios con impacto en continuidad", "BIA actualizado tras cambios"],
      "prueba": "Rastreo de un cambio reciente hasta la actualización del BIA y del plan.",
      "riesgo": "Planes desactualizados tras una migración que ya no sirven en una crisis.",
      "procesos": ["ti", "direccion"],
      "claves": ["cambios", "gestion del cambio", "migracion", "erp"]
    },
    {
      "norma": "22301", "numeral": "7.1", "capitulo": "22301-7",
      "titulo": "Recursos",
      "objetivo": "Proveer las personas, el presupuesto y la tecnología que el SGCN necesita.",
      "evidencias": ["Presupuesto asignado y ejecutado", "Inventario de recursos de contingencia"],
      "prueba": "Inspección presupuestal y comparación de lo asignado con lo ejecutado.",
      "riesgo": "Planes aprobados que no tienen con qué ejecutarse.",
      "procesos": ["direccion", "tesoreria"],
      "claves": ["recursos", "presupuesto", "inversion"]
    },
    {
      "norma": "22301", "numeral": "7.2", "capitulo": "22301-7",
      "titulo": "Competencia",
      "objetivo": "Que quienes tienen funciones de continuidad estén formados y tengan suplentes capacitados.",
      "evidencias": ["Plan de capacitación en continuidad", "Registros de asistencia y evaluación"],
      "prueba": "Inspección de registros de formación del equipo de respuesta y sus suplentes.",
      "riesgo": "En la crisis, el equipo no sabe ejecutar el plan o el titular no está.",
      "procesos": ["nomina", "direccion"],
      "claves": ["competencia", "capacitacion", "formacion", "suplentes", "nomina"]
    },
    {
      "norma": "22301", "numeral": "7.3", "capitulo": "22301-7",
      "titulo": "Toma de conciencia",
      "objetivo": "Que todo el personal sepa su papel y a quién avisar cuando algo se interrumpe.",
      "evidencias": ["Campañas de sensibilización", "Inducción con contenido de continuidad"],
      "prueba": "Indagación aleatoria a empleados: «si se cae el sistema, ¿qué hace?».",
      "riesgo": "Reacción tardía o desordenada del personal ante el incidente.",
      "procesos": ["nomina", "comunicaciones"],
      "claves": ["toma de conciencia", "sensibilizacion", "induccion", "cultura"]
    },
    {
      "norma": "22301", "numeral": "7.4", "capitulo": "22301-7",
      "titulo": "Comunicación",
      "objetivo": "Definir qué se comunica sobre continuidad, a quién, cuándo, cómo y quién lo hace.",
      "evidencias": ["Matriz de comunicaciones", "Directorio de contactos actualizado"],
      "prueba": "Inspección de la matriz y re-ejecución: llamar a 3 contactos del directorio.",
      "riesgo": "Mensajes contradictorios o contactos desactualizados durante la crisis.",
      "procesos": ["comunicaciones", "direccion"],
      "claves": ["comunicacion", "matriz de comunicaciones", "directorio", "contactos"]
    },
    {
      "norma": "22301", "numeral": "7.5.2", "capitulo": "22301-7",
      "titulo": "Creación y actualización (información documentada)",
      "objetivo": "Que planes y registros estén identificados, versionados, revisados y aprobados.",
      "evidencias": ["Planes con versión, fecha y aprobación"],
      "prueba": "Inspección del control de versiones de los planes vigentes.",
      "riesgo": "Se ejecuta una versión obsoleta del plan.",
      "procesos": ["direccion"],
      "claves": ["control de versiones", "versiones", "aprobacion", "documentos"]
    },
    {
      "norma": "22301", "numeral": "7.5.3", "capitulo": "22301-7",
      "titulo": "Control de la información documentada",
      "objetivo": "Que los planes estén disponibles durante la interrupción y protegidos contra pérdida o cambios indebidos.",
      "evidencias": ["Copias del plan fuera de sitio o en la nube", "Permisos de acceso a los planes"],
      "prueba": "Observación: pedir el plan sin acceso a la red corporativa.",
      "riesgo": "El plan solo está en el servidor que se cayó.",
      "procesos": ["ti", "ciber", "direccion"],
      "claves": ["control de documentos", "disponibilidad", "retencion", "acceso", "copia fuera de sitio"]
    },
    {
      "norma": "22301", "numeral": "8.1", "capitulo": "22301-8",
      "titulo": "Planificación y control operacional",
      "objetivo": "Controlar los procesos de continuidad, incluidos los que están tercerizados.",
      "evidencias": ["Procedimientos operativos del SGCN", "Controles sobre servicios tercerizados"],
      "prueba": "Inspección de contratos e informes de un proveedor de servicio crítico.",
      "riesgo": "Un servicio tercerizado (nube, nómina) queda fuera de control de la continuidad.",
      "procesos": ["compras", "ti", "produccion"],
      "claves": ["control operacional", "tercerizacion", "outsourcing", "proveedor"]
    },
    {
      "norma": "22301", "numeral": "8.2.2", "capitulo": "22301-8",
      "titulo": "Análisis de impacto en el negocio (BIA)",
      "objetivo": "Identificar actividades prioritarias, su impacto en el tiempo, el MTPD, el RTO y los recursos de los que dependen.",
      "evidencias": ["BIA aprobado con MTPD, RTO y RPO por actividad", "Criterios de impacto", "Dependencias: sistemas, insumos, personas"],
      "prueba": "Inspección del BIA e indagación con dueños de proceso (inventario, nómina, pagos) para validar sus RTO.",
      "riesgo": "Se protege lo que no es crítico y se descuida lo que detiene el negocio.",
      "procesos": ["ti", "inventarios", "produccion", "tesoreria", "nomina", "ventas", "compras"],
      "claves": ["bia", "analisis de impacto", "impacto", "actividades prioritarias", "procesos criticos", "mtpd", "rto", "rpo", "dependencias", "inventario", "nomina", "pagos"]
    },
    {
      "norma": "22301", "numeral": "8.2.3", "capitulo": "22301-8",
      "titulo": "Evaluación de riesgos",
      "objetivo": "Identificar, analizar y evaluar los riesgos de interrupción de las actividades prioritarias y decidir su tratamiento.",
      "evidencias": ["Matriz de riesgos de interrupción", "Escenarios evaluados (ciberataque, incendio, falla de proveedor)"],
      "prueba": "Inspección de la matriz y comparación con incidentes reales de los últimos 2 años.",
      "riesgo": "Amenazas no consideradas (proveedor único, ransomware) que paralizan la operación.",
      "procesos": ["ti", "ciber", "instalaciones", "compras", "inventarios"],
      "claves": ["evaluacion de riesgos", "riesgo", "amenaza", "amenazas", "matriz de riesgos", "escenarios", "ciberataque", "ransomware", "incendio", "punto unico de falla"]
    },
    {
      "norma": "22301", "numeral": "8.3.2", "capitulo": "22301-8",
      "titulo": "Identificación de estrategias y soluciones",
      "objetivo": "Definir alternativas que permitan reanudar dentro del RTO: sitio alterno, teletrabajo, proveedor alterno, stock de seguridad.",
      "evidencias": ["Alternativas analizadas por actividad prioritaria", "Contratos de sitio alterno o proveedor alterno"],
      "prueba": "Inspección de las estrategias y verificación de que cada actividad prioritaria tiene una.",
      "riesgo": "Sin alternativa, la interrupción dura más que el máximo tolerable.",
      "procesos": ["ti", "compras", "inventarios", "instalaciones", "produccion"],
      "claves": ["estrategias de continuidad", "estrategias", "sitio alterno", "teletrabajo", "proveedor alterno", "stock de seguridad", "contingencia"]
    },
    {
      "norma": "22301", "numeral": "8.3.3", "capitulo": "22301-8",
      "titulo": "Selección de estrategias y soluciones",
      "objetivo": "Elegir estrategias según su capacidad de cumplir el RTO, el apetito de riesgo y el costo-beneficio.",
      "evidencias": ["Análisis costo-beneficio", "Aprobación de la dirección"],
      "prueba": "Inspección del análisis e indagación sobre los criterios de selección.",
      "riesgo": "Se elige la solución más barata aunque no cumpla los tiempos requeridos.",
      "procesos": ["direccion", "tesoreria"],
      "claves": ["seleccion", "costo beneficio", "apetito de riesgo"]
    },
    {
      "norma": "22301", "numeral": "8.3.4", "capitulo": "22301-8",
      "titulo": "Requisitos de recursos",
      "objetivo": "Determinar los recursos mínimos de cada solución: personas, datos, equipos, insumos, transporte, dinero y proveedores.",
      "evidencias": ["Recursos mínimos por actividad", "Stock mínimo de insumos críticos", "Personal de reemplazo identificado"],
      "prueba": "Inspección del listado y observación física del stock mínimo en bodega.",
      "riesgo": "La contingencia se activa pero faltan insumos, equipos o personas para operar.",
      "procesos": ["inventarios", "nomina", "tesoreria", "ti", "compras", "produccion"],
      "claves": ["recursos", "inventario", "insumos", "stock minimo", "equipos", "logistica", "personal", "fondo de contingencia", "nomina"]
    },
    {
      "norma": "22301", "numeral": "8.3.5", "capitulo": "22301-8",
      "titulo": "Implementación de soluciones",
      "objetivo": "Que las soluciones elegidas estén instaladas, vigentes y mantenidas.",
      "evidencias": ["Contratos y licencias vigentes", "Registros de mantenimiento"],
      "prueba": "Observación de la solución en funcionamiento (sitio alterno, equipos de respaldo).",
      "riesgo": "La solución aprobada no existe o está vencida cuando se necesita.",
      "procesos": ["ti", "instalaciones"],
      "claves": ["implementacion", "mantenimiento", "licencias"]
    },
    {
      "norma": "22301", "numeral": "8.4.2", "capitulo": "22301-8",
      "titulo": "Estructura de respuesta",
      "objetivo": "Contar con equipos de respuesta con roles, autoridad, criterios de activación y suplentes.",
      "evidencias": ["Conformación del comité de crisis", "Criterios de activación", "Árbol de llamadas"],
      "prueba": "Inspección documental y re-ejecución del árbol de llamadas.",
      "riesgo": "Nadie decide en las primeras horas del incidente y el daño crece.",
      "procesos": ["direccion", "comunicaciones", "ti"],
      "claves": ["estructura de respuesta", "comite de crisis", "equipo de respuesta", "activacion", "escalamiento", "arbol de llamadas", "crisis"]
    },
    {
      "norma": "22301", "numeral": "8.4.3", "capitulo": "22301-8",
      "titulo": "Advertencia y comunicación",
      "objetivo": "Detectar incidentes, avisar a partes internas y externas (clientes, autoridades, medios) y registrar las decisiones.",
      "evidencias": ["Protocolo de comunicación en crisis", "Plantillas de mensajes", "Bitácora de incidentes"],
      "prueba": "Inspección del protocolo y de la bitácora del último incidente.",
      "riesgo": "Clientes y reguladores se enteran tarde o por terceros; daño reputacional.",
      "procesos": ["comunicaciones", "ventas", "legal", "ciber"],
      "claves": ["comunicacion en crisis", "advertencia", "alerta", "voceros", "medios", "notificacion", "bitacora"]
    },
    {
      "norma": "22301", "numeral": "8.4.4", "capitulo": "22301-8",
      "titulo": "Planes de continuidad del negocio",
      "objetivo": "Tener planes documentados que guíen a los equipos para responder y reanudar dentro de los tiempos acordados.",
      "evidencias": ["BCP vigentes por proceso", "Pasos detallados, recursos y contactos en cada plan"],
      "prueba": "Inspección de un BCP y prueba de escritorio con el dueño del proceso.",
      "riesgo": "Planes genéricos que no se pueden ejecutar en una interrupción real.",
      "procesos": ["ti", "produccion", "tesoreria", "nomina", "inventarios", "ventas"],
      "claves": ["plan de continuidad (bcp)", "plan de continuidad", "bcp", "contingencia", "procedimiento", "nomina", "pagos"]
    },
    {
      "norma": "22301", "numeral": "8.4.5", "capitulo": "22301-8",
      "titulo": "Recuperación",
      "objetivo": "Definir cómo volver de las medidas temporales a la operación normal después del incidente.",
      "evidencias": ["Procedimiento de retorno a la normalidad", "Conciliación de transacciones hechas en contingencia"],
      "prueba": "Rastreo de operaciones registradas a mano en contingencia hasta su ingreso al sistema.",
      "riesgo": "Datos perdidos o duplicados al volver a la normalidad (pagos, inventario).",
      "procesos": ["ti", "tesoreria", "inventarios", "produccion"],
      "claves": ["recuperacion", "retorno", "normalidad", "restauracion", "conciliacion"]
    },
    {
      "norma": "22301", "numeral": "8.5", "capitulo": "22301-8",
      "titulo": "Programa de ejercicios",
      "objetivo": "Probar planes y soluciones con ejercicios planificados y dejar informe con mejoras.",
      "evidencias": ["Programa anual de ejercicios", "Informes post-ejercicio con lecciones aprendidas"],
      "prueba": "Inspección de informes y observación de un simulacro si coincide con la auditoría.",
      "riesgo": "Un plan nunca probado falla justo cuando se necesita.",
      "procesos": ["ti", "direccion", "instalaciones", "produccion"],
      "claves": ["simulacro", "ejercicio", "ejercicios", "pruebas", "prueba de escritorio", "lecciones aprendidas"]
    },
    {
      "norma": "22301", "numeral": "8.6", "capitulo": "22301-8",
      "titulo": "Evaluación de la documentación y capacidades de continuidad",
      "objetivo": "Evaluar periódicamente si BIA, estrategias y planes siguen siendo adecuados, incluidos los de proveedores críticos.",
      "evidencias": ["Evaluaciones periódicas", "Evaluación de continuidad de proveedores críticos"],
      "prueba": "Inspección de la evaluación del plan de continuidad de un proveedor crítico.",
      "riesgo": "Dependencia de un proveedor sin plan propio de continuidad.",
      "procesos": ["compras", "ti", "direccion"],
      "claves": ["evaluacion", "capacidades", "proveedores criticos", "proveedores", "terceros"]
    },
    {
      "norma": "22301", "numeral": "9.1", "capitulo": "22301-9",
      "titulo": "Seguimiento, medición, análisis y evaluación",
      "objetivo": "Decidir qué se mide del SGCN, cómo, cuándo y quién analiza los resultados.",
      "evidencias": ["Indicadores del SGCN", "Informes periódicos de desempeño"],
      "prueba": "Re-ejecución del cálculo de un indicador con los datos fuente.",
      "riesgo": "No se detecta el deterioro del sistema hasta que falla.",
      "procesos": ["direccion"],
      "claves": ["indicadores", "seguimiento", "medicion", "kpi", "desempeno"]
    },
    {
      "norma": "22301", "numeral": "9.2", "capitulo": "22301-9",
      "titulo": "Auditoría interna",
      "objetivo": "Auditar el SGCN a intervalos planificados con auditores imparciales y reportar a la dirección.",
      "evidencias": ["Programa de auditoría", "Informes previos y seguimiento de hallazgos"],
      "prueba": "Inspección de informes anteriores y verificación del cierre de sus hallazgos.",
      "riesgo": "Fallas repetidas que nadie verifica de forma independiente.",
      "procesos": ["direccion"],
      "claves": ["auditoria interna", "programa de auditoria", "auditor", "independencia", "hallazgos"]
    },
    {
      "norma": "22301", "numeral": "9.3", "capitulo": "22301-9",
      "titulo": "Revisión por la dirección",
      "objetivo": "Que la alta dirección revise el SGCN (auditorías, pruebas, incidentes) y decida mejoras y recursos.",
      "evidencias": ["Actas de revisión con entradas y decisiones", "Seguimiento a lo decidido"],
      "prueba": "Inspección del acta más reciente y rastreo de una decisión hasta su ejecución.",
      "riesgo": "La dirección desconoce el estado real de la continuidad.",
      "procesos": ["direccion"],
      "claves": ["revision por la direccion", "gerencia", "actas", "decisiones"]
    },
    {
      "norma": "22301", "numeral": "10.1", "capitulo": "22301-10",
      "titulo": "No conformidad y acción correctiva",
      "objetivo": "Corregir las no conformidades atacando su causa raíz y verificar que la acción funcionó.",
      "evidencias": ["Registro de no conformidades con causa raíz", "Planes de acción y verificación de eficacia"],
      "prueba": "Muestreo de no conformidades cerradas y verificación de su eficacia.",
      "riesgo": "Los mismos hallazgos reaparecen auditoría tras auditoría.",
      "procesos": ["direccion"],
      "claves": ["no conformidad", "accion correctiva", "causa raiz", "hallazgo", "plan de mejoramiento"]
    },
    {
      "norma": "22301", "numeral": "10.2", "capitulo": "22301-10",
      "titulo": "Mejora continua",
      "objetivo": "Mejorar el SGCN con lo aprendido en pruebas, incidentes y auditorías.",
      "evidencias": ["Iniciativas de mejora", "Lecciones aprendidas incorporadas a los planes"],
      "prueba": "Rastreo de una lección aprendida hasta el cambio en el plan.",
      "riesgo": "El sistema se estanca y pierde vigencia frente a nuevas amenazas.",
      "procesos": ["direccion"],
      "claves": ["mejora continua", "lecciones aprendidas", "mejora"]
    },

    /* ======================= ISO/IEC 27031:2025 ======================= */
    {
      "norma": "27031", "numeral": "6.2", "capitulo": "27031-6",
      "titulo": "Gobierno habilitante",
      "objetivo": "Que la preparación de TI para la continuidad tenga respaldo de la dirección y esté alineada con el SGCN.",
      "evidencias": ["Política o mandato de IRBC aprobado", "Responsable de IRBC designado en TI"],
      "prueba": "Inspección documental e indagación con el director de TI.",
      "riesgo": "TI prepara su recuperación sin conocer las prioridades del negocio.",
      "procesos": ["ti", "direccion"],
      "claves": ["gobierno", "irbc", "gobierno de ti", "alineacion"]
    },
    {
      "norma": "27031", "numeral": "6.4", "capitulo": "27031-6",
      "titulo": "Gestión de riesgos y controles aplicables a la IRBC",
      "objetivo": "Aplicar la gestión de riesgos de seguridad de la información a los servicios TIC que soportan la continuidad.",
      "evidencias": ["Riesgos TIC vinculados a servicios críticos", "Controles de continuidad seleccionados"],
      "prueba": "Inspección de la matriz de riesgos TIC y de los controles asociados.",
      "riesgo": "Riesgos tecnológicos sin control que provocan caídas prolongadas.",
      "procesos": ["ti", "ciber"],
      "claves": ["riesgos tic", "controles", "riesgo", "seguridad de la informacion"]
    },
    {
      "norma": "27031", "numeral": "6.5", "capitulo": "27031-6",
      "titulo": "Gestión de incidentes y su relación con la IRBC",
      "objetivo": "Conectar la gestión de incidentes de seguridad con la activación de la continuidad de TI.",
      "evidencias": ["Procedimiento de incidentes con criterio para escalar a continuidad", "Registro de incidentes"],
      "prueba": "Rastreo de un incidente grave hasta la decisión de activar (o no) el plan.",
      "riesgo": "Un ciberataque se maneja como incidente menor y el plan se activa tarde.",
      "procesos": ["ciber", "ti"],
      "claves": ["incidentes", "gestion de incidentes", "ciberataque", "ransomware", "malware"]
    },
    {
      "norma": "27031", "numeral": "7.1.2", "capitulo": "27031-7",
      "titulo": "Monitoreo, detección y análisis de amenazas y eventos",
      "objetivo": "Vigilar los servicios TIC para detectar a tiempo amenazas y eventos que puedan interrumpirlos.",
      "evidencias": ["Herramientas de monitoreo y alertas", "Reportes del SOC o de la mesa de servicio"],
      "prueba": "Observación de la consola de monitoreo y CAAT: análisis de logs de alertas del último mes.",
      "riesgo": "La falla se detecta cuando los usuarios ya están afectados.",
      "procesos": ["ti", "ciber"],
      "claves": ["monitoreo", "deteccion", "alertas", "logs", "soc", "amenazas", "eventos"]
    },
    {
      "norma": "27031", "numeral": "7.2.2", "capitulo": "27031-7",
      "titulo": "Comprensión de los servicios TIC críticos",
      "objetivo": "Identificar qué servicios TIC soportan las actividades prioritarias definidas en el BIA.",
      "evidencias": ["Catálogo de servicios TIC críticos ligado al BIA", "Mapa de aplicaciones por proceso"],
      "prueba": "Inspección del catálogo y comparación con las actividades prioritarias del BIA.",
      "riesgo": "Se recupera primero un sistema secundario mientras el crítico sigue caído.",
      "procesos": ["ti", "produccion", "tesoreria", "nomina", "inventarios"],
      "claves": ["servicios tic criticos", "servicios criticos", "catalogo de servicios", "aplicaciones", "bia"]
    },
    {
      "norma": "27031", "numeral": "7.2.3", "capitulo": "27031-7",
      "titulo": "Evaluación de la preparación TIC frente a los requisitos de continuidad",
      "objetivo": "Comparar la capacidad real de recuperación de TI con lo que el negocio exige (brecha de RTO/RPO).",
      "evidencias": ["Análisis de brechas RTO/RPO requerido vs. alcanzable", "Plan para cerrar brechas"],
      "prueba": "Re-ejecución: comparar tiempos reales de la última restauración con el RTO exigido.",
      "riesgo": "TI promete tiempos de recuperación que técnicamente no puede cumplir.",
      "procesos": ["ti"],
      "claves": ["brechas", "gap", "rto", "rpo", "capacidad de recuperacion"]
    },
    {
      "norma": "27031", "numeral": "7.3.2", "capitulo": "27031-7",
      "titulo": "Dependencias TIC dentro del alcance",
      "objetivo": "Identificar de qué depende cada servicio crítico: redes, bases de datos, energía, nube, otros sistemas.",
      "evidencias": ["Mapa de dependencias por servicio", "CMDB o inventario de configuración"],
      "prueba": "Inspección del mapa y CAAT: cruce con la CMDB para detectar componentes omitidos.",
      "riesgo": "Un componente olvidado (DNS, licencia, enlace) impide la recuperación.",
      "procesos": ["ti"],
      "claves": ["dependencias", "cmdb", "infraestructura", "redes", "punto unico de falla"]
    },
    {
      "norma": "27031", "numeral": "7.3.3", "capitulo": "27031-7",
      "titulo": "Aspectos contractuales de las dependencias",
      "objetivo": "Que los contratos con proveedores TIC (nube, enlaces, soporte) cubran tiempos de recuperación y continuidad.",
      "evidencias": ["Contratos y SLA con cláusulas de continuidad", "Informes de cumplimiento del proveedor"],
      "prueba": "Inspección de contratos y comparación del SLA del proveedor con el RTO interno.",
      "riesgo": "El proveedor tarda más en recuperarse de lo que el negocio tolera, sin penalidad.",
      "procesos": ["compras", "ti", "legal"],
      "claves": ["contratos y sla", "contratos", "sla", "proveedor", "proveedores", "nube", "contractual"]
    },
    {
      "norma": "27031", "numeral": "8.1.6", "capitulo": "27031-8",
      "titulo": "Planificación de redundancia de equipos",
      "objetivo": "Prever equipos y componentes redundantes para los servicios críticos.",
      "evidencias": ["Diseño de alta disponibilidad", "Inventario de equipos de respaldo"],
      "prueba": "Observación de la infraestructura redundante y revisión de su última conmutación.",
      "riesgo": "Un solo equipo dañado detiene un servicio crítico.",
      "procesos": ["ti", "instalaciones"],
      "claves": ["redundancia", "alta disponibilidad", "failover", "equipos", "punto unico de falla"]
    },
    {
      "norma": "27031", "numeral": "8.2", "capitulo": "27031-8",
      "titulo": "Determinación del RTO y RPO objetivo de las TIC",
      "objetivo": "Fijar para cada servicio TIC el tiempo máximo de recuperación y la pérdida de datos aceptable, derivados del BIA.",
      "evidencias": ["Tabla de RTO/RPO por servicio TIC", "Trazabilidad con el BIA"],
      "prueba": "Inspección de la tabla y comparación de la frecuencia real de respaldo con el RPO.",
      "riesgo": "Pérdida de datos mayor a la tolerable por respaldos poco frecuentes.",
      "procesos": ["ti", "tesoreria", "inventarios"],
      "claves": ["rto", "rpo", "tiempo de recuperacion", "punto de recuperacion", "respaldos", "frecuencia de respaldo"]
    },
    {
      "norma": "27031", "numeral": "9.2.4", "capitulo": "27031-9",
      "titulo": "Estrategias de IRBC: tecnología",
      "objetivo": "Definir opciones técnicas de recuperación: centro de datos alterno, nube, virtualización, equipos de reemplazo.",
      "evidencias": ["Arquitectura de recuperación documentada", "Contrato de centro de datos alterno o nube"],
      "prueba": "Inspección de la arquitectura e indagación con infraestructura sobre su vigencia.",
      "riesgo": "No hay dónde levantar los sistemas si se pierde el centro de datos principal.",
      "procesos": ["ti"],
      "claves": ["tecnologia", "centro de datos alterno", "sitio alterno", "nube", "virtualizacion", "drp"]
    },
    {
      "norma": "27031", "numeral": "9.2.5", "capitulo": "27031-9",
      "titulo": "Estrategias de IRBC: datos",
      "objetivo": "Proteger los datos críticos con respaldos, replicación y copias fuera de sitio coherentes con el RPO.",
      "evidencias": ["Política de respaldos", "Bitácoras de respaldo", "Copias fuera de sitio o inmutables"],
      "prueba": "CAAT: análisis de bitácoras de respaldo del último mes; re-ejecución de una restauración.",
      "riesgo": "Respaldos fallidos o cifrados por ransomware que impiden recuperar la información.",
      "procesos": ["ti", "ciber", "tesoreria", "nomina"],
      "claves": ["respaldos", "respaldo", "backup", "datos", "replicacion", "copias fuera de sitio", "ransomware", "restauracion"]
    },
    {
      "norma": "27031", "numeral": "9.2.7", "capitulo": "27031-9",
      "titulo": "Estrategias de IRBC: proveedores",
      "objetivo": "Asegurar alternativas y compromisos de proveedores TIC críticos para la recuperación.",
      "evidencias": ["Lista de proveedores TIC críticos", "Proveedores alternos o acuerdos de contingencia"],
      "prueba": "Inspección de la lista e indagación sobre el plan si el proveedor principal falla.",
      "riesgo": "Dependencia de un único proveedor de nube o comunicaciones.",
      "procesos": ["compras", "ti"],
      "claves": ["proveedores", "proveedor", "nube", "outsourcing", "proveedor alterno"]
    },
    {
      "norma": "27031", "numeral": "10.2.2", "capitulo": "27031-10",
      "titulo": "Escalamiento",
      "objetivo": "Definir cuándo y a quién se escala un incidente TIC hasta activar el plan de continuidad.",
      "evidencias": ["Matriz de escalamiento con tiempos", "Registros de incidentes escalados"],
      "prueba": "Rastreo de un incidente mayor para verificar que se escaló en los tiempos definidos.",
      "riesgo": "El incidente no llega a quien decide y la recuperación empieza tarde.",
      "procesos": ["ti", "ciber", "direccion"],
      "claves": ["escalamiento", "activacion", "comite de crisis", "crisis", "incidentes"]
    },
    {
      "norma": "27031", "numeral": "10.3.1", "capitulo": "27031-10",
      "titulo": "Planes de RPO y RTO para las TIC (plan de recuperación)",
      "objetivo": "Documentar cómo recuperar cada servicio TIC dentro de su RTO y RPO (DRP).",
      "evidencias": ["DRP por servicio crítico", "Pasos técnicos de recuperación con responsables"],
      "prueba": "Inspección del DRP y prueba de escritorio con el equipo de infraestructura.",
      "riesgo": "Recuperación improvisada que excede el tiempo tolerable.",
      "procesos": ["ti"],
      "claves": ["drp", "plan de recuperacion", "recuperacion de desastres", "rto", "rpo"]
    },
    {
      "norma": "27031", "numeral": "10.3.5", "capitulo": "27031-10",
      "titulo": "Procedimientos de respuesta y recuperación",
      "objetivo": "Contar con procedimientos técnicos paso a paso para restaurar servicios, datos y accesos.",
      "evidencias": ["Runbooks de restauración", "Registros de restauraciones realizadas"],
      "prueba": "Re-ejecución: restaurar una base de datos de prueba siguiendo el procedimiento.",
      "riesgo": "Solo una persona sabe restaurar el sistema y no está disponible.",
      "procesos": ["ti"],
      "claves": ["restauracion", "procedimientos", "runbook", "recuperacion"]
    },
    {
      "norma": "27031", "numeral": "10.4", "capitulo": "27031-10",
      "titulo": "Planes de solución temporal",
      "objetivo": "Definir cómo seguir operando mientras TI no está disponible (procedimientos manuales, formatos en papel).",
      "evidencias": ["Procedimientos manuales por proceso crítico", "Formatos de contingencia"],
      "prueba": "Indagación y observación: pedir a facturación o despachos que muestren su procedimiento manual.",
      "riesgo": "La operación se detiene por completo mientras se recupera el sistema.",
      "procesos": ["ventas", "inventarios", "tesoreria", "produccion", "nomina"],
      "claves": ["procedimientos manuales", "solucion temporal", "contingencia", "manual", "formatos", "inventario", "pagos", "nomina"]
    },
    {
      "norma": "27031", "numeral": "10.5", "capitulo": "27031-10",
      "titulo": "Contactos y procedimientos externos",
      "objetivo": "Tener a mano los contactos y procedimientos de proveedores, soporte y autoridades para la recuperación.",
      "evidencias": ["Directorio de contactos externos actualizado", "Procedimientos de soporte de proveedores"],
      "prueba": "Re-ejecución: verificar 3 contactos de soporte del directorio.",
      "riesgo": "No se logra contactar al proveedor durante la caída.",
      "procesos": ["compras", "ti", "comunicaciones"],
      "claves": ["contactos externos", "directorio", "soporte", "proveedores"]
    },
    {
      "norma": "27031", "numeral": "11.2.2", "capitulo": "27031-11",
      "titulo": "Programa de pruebas y ejercicios",
      "objetivo": "Planificar pruebas periódicas de la recuperación TIC, de lo simple (escritorio) a lo completo (conmutación).",
      "evidencias": ["Programa anual de pruebas del DRP", "Resultados de la última prueba"],
      "prueba": "Inspección de resultados: comparar tiempos logrados en la prueba con el RTO.",
      "riesgo": "El DRP falla en la primera ejecución real.",
      "procesos": ["ti"],
      "claves": ["pruebas del drp", "pruebas", "simulacro", "ejercicio", "conmutacion", "failover"]
    },
    {
      "norma": "27031", "numeral": "11.3", "capitulo": "27031-11",
      "titulo": "Aprendizaje de las pruebas",
      "objetivo": "Convertir los fallos encontrados en pruebas en mejoras concretas del plan TIC.",
      "evidencias": ["Informes con lecciones aprendidas", "Cambios al DRP derivados de pruebas"],
      "prueba": "Rastreo de una lección aprendida hasta el cambio en el DRP.",
      "riesgo": "Los mismos errores se repiten en cada prueba.",
      "procesos": ["ti"],
      "claves": ["lecciones aprendidas", "mejora", "pruebas"]
    },
    {
      "norma": "27031", "numeral": "11.4", "capitulo": "27031-11",
      "titulo": "Auditoría de la IRBC",
      "objetivo": "Auditar periódicamente la preparación de TI para la continuidad y reportar a la dirección.",
      "evidencias": ["Informes de auditoría de IRBC", "Seguimiento de hallazgos"],
      "prueba": "Inspección de informes previos y del estado de sus hallazgos.",
      "riesgo": "Debilidades técnicas de recuperación que nadie verifica.",
      "procesos": ["ti", "direccion"],
      "claves": ["auditoria interna", "auditoria", "hallazgos", "irbc"]
    },
    {
      "norma": "27031", "numeral": "13.2", "capitulo": "27031-13",
      "titulo": "Responsabilidades de la dirección",
      "objetivo": "Que la alta dirección evalúe la preparación TIC, apruebe recursos y acepte los riesgos residuales.",
      "evidencias": ["Actas donde la dirección revisa la IRBC", "Aceptación formal de riesgos residuales"],
      "prueba": "Inspección de actas e indagación con la gerencia sobre la última revisión.",
      "riesgo": "La dirección desconoce que TI no puede recuperarse en los tiempos esperados.",
      "procesos": ["direccion", "ti"],
      "claves": ["revision por la direccion", "alta direccion", "riesgo residual", "responsabilidades"]
    }
  ],

  "glosario": [
    { "termino": "Interrupción", "definicion": "Evento, previsto o no, que reduce de forma no planificada la entrega de productos o servicios." },
    { "termino": "Actividad prioritaria", "definicion": "Actividad que se debe reanudar primero tras un incidente para limitar el impacto." },
    { "termino": "BIA", "definicion": "Análisis de impacto en el negocio: cómo crece el daño de una interrupción con el paso del tiempo." },
    { "termino": "MTPD", "definicion": "Periodo máximo tolerable de interrupción: después de ese tiempo el impacto es inaceptable." },
    { "termino": "RTO", "definicion": "Objetivo de tiempo de recuperación: plazo para reanudar una actividad o un servicio TIC; menor que el MTPD." },
    { "termino": "RPO", "definicion": "Objetivo de punto de recuperación: hasta qué momento deben poder restaurarse los datos (cuánta información se puede perder)." },
    { "termino": "MBCO", "definicion": "Objetivo mínimo de continuidad: nivel mínimo de servicio aceptable durante la interrupción." },
    { "termino": "SGCN", "definicion": "Sistema de gestión de la continuidad del negocio (ISO 22301)." },
    { "termino": "IRBC", "definicion": "Preparación de las TIC para la continuidad del negocio (ISO/IEC 27031)." },
    { "termino": "DRP", "definicion": "Plan de recuperación ante desastres: cómo restaurar los servicios TIC." },
    { "termino": "Ejercicio", "definicion": "Práctica para validar planes: de escritorio, simulación o prueba completa." }
  ]
};
