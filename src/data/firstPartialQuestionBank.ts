import { Question } from "@/src/types/simulator";

export const firstPartialQuestionBank: Question[] = [
  // Q1 - Single
  {
    id: "q1",
    enunciado:
      "Si decimos que toda especificación de requisitos de software (ERS) debe permitir organizarse jerárquicamente, según su relevancia para el negocio respecto de otras ERS, clasificándose en esenciales, condicionales y opcionales, estamos hablando de garantizar la cualidad de ser una especificación:",
    opciones: [
      { label: "A", text: "Completa" },
      { label: "B", text: "Consistente" },
      { label: "C", text: "Inequívoca" },
      { label: "D", text: "Priorizable" },
    ],
    tipo: "single",
    respuestasCorrectas: ["D"],
    tema: "ieee_830",
    dificultad: "media",
    esOficial: true,
    justificación:
      "La priorización permite organizar jerárquicamente los requisitos según su relevancia para el negocio (esenciales, condicionales, opcionales). Las otras opciones se refieren a: Completa (están todos), Consistente (coherencia), Inequívoca (claridad sin ambigüedad).",
  },
  // Q2 - Single
  {
    id: "q2",
    enunciado:
      "Indique qué aseveración es completamente verdadera: 'Sólo el equipo del cliente, tiene la autoridad y la capacidad de certificar que estamos construyendo el sistema correcto, validando cada etapa del ciclo de vida de desarrollo de software'.",
    opciones: [
      { label: "A", text: "Falso, cualquier persona puede validar" },
      { label: "B", text: "Verdadero, solo el cliente valida" },
      { label: "C", text: "Falso, solo el equipo técnico valida" },
      { label: "D", text: "Falso, no existe validación en SDLC" },
    ],
    tipo: "single",
    respuestasCorrectas: ["B"],
    tema: "verificación_validación",
    dificultad: "media",
    esOficial: true,
    justificación:
      "Validación es la actividad externa: 'Estamos construyendo el producto CORRECTO'. Solo el cliente (equipo del cliente: usuario, experto, sponsor) puede certificar que el sistema satisface sus necesidades reales.",
  },
   // Q3 - Multiple
   {
     id: "q3",
     enunciado:
       "Analizando los diferentes modelos de proceso de ingeniería de requisitos estudiados, cuáles NO son subprocesos propios del mismo (seleccione todas las que correspondan):",
     opciones: [
       { label: "A", text: "Obtención y análisis de requerimientos" },
       { label: "B", text: "Elicitación" },
       { label: "C", text: "Entrevista abierta o cerrada" },
       { label: "D", text: "Relevamiento" },
       { label: "E", text: "Especificación" },
       { label: "F", text: "Encuesta" },
     ],
     tipo: "multiple",
     respuestasCorrectas: ["C", "D", "F"],
     tema: "ingeniería_requisitos",
     dificultad: "difícil",
     esOficial: true,
     justificación:
       "NO son subprocesos de IR (sino técnicas o actividades dentro de la elicitación): C) Entrevista, D) Relevamiento, F) Encuesta. Son todas TÉCNICAS DE EDUCCIÓN, no subprocesos. Los subprocesos de IR son: obtención/análisis (A), elicitación (B), especificación (E) y validación.",
   },
  // Q4 - Single
  {
    id: "q4",
    enunciado:
      "Sea el proceso de adquisición de conocimientos. Ordene secuencialmente las fases de ejecución del proceso de elicitación. ¿Cuál es el orden correcto?",
    opciones: [
      {
        label: "A",
        text: "1) Reuniones, 2) Viabilidad, 3) Extracción, 4) Adquisición general, 5) Educción profunda",
      },
      {
        label: "B",
        text: "1) Encuentro con cliente, 2) Viabilidad, 3) Extracción, 4) Adquisición general, 5) Educción profunda",
      },
      {
        label: "C",
        text: "1) Adquisición, 2) Extracción, 3) Educción, 4) Viabilidad, 5) Reuniones",
      },
      {
        label: "D",
        text: "No hay un orden fijo, depende del contexto",
      },
    ],
    tipo: "single",
    respuestasCorrectas: ["B"],
    tema: "adquisición_conocimiento",
    dificultad: "difícil",
    esOficial: true,
    justificación:
      "Fase correcta según el material: 1) Encontrarse con el cliente para interiorizarnos de la necesidad y dominio, 2) Análisis e informe si es operativa/técnica/económicamente posible, 3) Obtener información de fuentes documentales (extracción), 4) Adquirir conocimiento sobre tópicos generales, 5) Educir profundamente y al detalle.",
  },
  // Q5 - Single
  {
    id: "q5",
    enunciado:
      "Indique qué técnicas de extracción de conocimiento puede aplicarse con pertinencia para elicitar conocimientos del supervisor como eventual usuario o experto del dominio:",
    opciones: [
      { label: "A", text: "Solo Coloquio" },
      { label: "B", text: "Entrevista cerrada, Encuesta, Card sorting" },
      {
        label: "C",
        text: "Ninguna técnica de extracción puede aplicarse (es fuente humana)",
      },
      { label: "D", text: "Solo Brainstorming" },
    ],
    tipo: "single",
    respuestasCorrectas: ["C"],
    tema: "extracción_educción",
    dificultad: "media",
    esOficial: true,
    justificación:
      "El supervisor es una PERSONA (fuente humana), por lo que corresponde EDUCCIÓN, no extracción. Extracción = fuentes no humanas (documentos, registros, etc.). Técnicas de educción: entrevista abierta/cerrada, encuesta, observación, brainstorming, card sorting, análisis de protocolos.",
  },
   // Q6 - Multiple
   {
     id: "q6",
     enunciado:
       "¿Cuáles de las siguientes fuentes de información representan al concepto de 'lo que (realmente) es' en la organización del dominio? (seleccione todas las que correspondan)",
     opciones: [
       { label: "A", text: "Los registros internos (asistencia, entradas y salidas, ventas, inventario, etc.)" },
       { label: "B", text: "La documentación formal (manuales de procedimientos, instructivos, etc.)" },
       { label: "C", text: "Los libros de quejas y sugerencias" },
       { label: "D", text: "La observación directa" },
       { label: "E", text: "La documentación informal (mensajes internos, comentarios, etc.)" },
     ],
     tipo: "multiple",
     respuestasCorrectas: ["A", "D", "E"],
     tema: "fuentes_información",
     dificultad: "media",
     esOficial: true,
     justificación:
       "'Lo que IS' (realidad actual/práctica real) se obtiene de: A) registros internos (datos concretos de operación), D) observación directa (lo que sucede en realidad), E) documentación informal (experiencia práctica, notas reales). La documentación formal (B) representa 'lo que DEBE SER' (normativamente).",
   },
   // Q7 - Multiple
   {
     id: "q7",
     enunciado:
       "¿Cuáles de las siguientes fuentes de información representan al concepto de 'los hechos' en la organización del dominio? (seleccione todas las que correspondan)",
     opciones: [
       { label: "A", text: "La documentación informal (mensajes internos, comentarios, etc.)" },
       { label: "B", text: "Los registros internos (asistencia, entradas y salidas, ventas, inventario, etc.)" },
       { label: "C", text: "La documentación formal (manuales de procedimientos, instructivos, etc.)" },
       { label: "D", text: "Las personas (reuniones, entrevistas)" },
       { label: "E", text: "La observación directa" },
     ],
     tipo: "multiple",
     respuestasCorrectas: ["B", "E"],
     tema: "fuentes_información",
     dificultad: "media",
     esOficial: true,
     justificación:
       "'Los hechos' (evidencia concreta, datos reales) se obtienen de: B) registros internos (datos cuantitativos de operación: ventas, asistencia, inventario) y E) observación directa (lo que sucede realmente). La documentación informal es interpretación, las personas son relatos, documentación formal es normativa.",
   },
  // Q8 - Single
  {
    id: "q8",
    enunciado:
      "Según el estándar IEEE 830:1998, ¿cuál de las siguientes es una restricción del tipo:",
    opciones: [
      { label: "A", text: "Políticas de la empresa" },
      { label: "B", text: "Lenguaje(s) de programación" },
      { label: "C", text: "Requisitos de habilidad" },
      { label: "D", text: "Criterialidad de la aplicación" },
    ],
    tipo: "single",
    respuestasCorrectas: ["C"],
    tema: "ieee_830",
    dificultad: "media",
    esOficial: true,
    justificación:
      "Según IEEE 830:1998, son restricciones del tipo: Requisitos de habilidad. Las otras opciones SÍ son restricciones, pero 'Criterialidad' no es un término del estándar. La respuesta correcta es 'Requisitos de habilidad' como restricción explícita.",
  },
  // Q9 - Single
  {
    id: "q9",
    enunciado:
      "¿Cuáles de las siguientes técnicas me permiten educir información de muchas personas que cubren el mismo rol, sobre todo cuando el mismo corresponde al nivel operativo de la organización del dominio?",
    opciones: [
      { label: "A", text: "Entrevista" },
      { label: "B", text: "Priorización de tarjetas (Card Sorting)" },
      { label: "C", text: "Observación directa" },
      { label: "D", text: "Encuesta" },
    ],
    tipo: "single",
    respuestasCorrectas: ["D"],
    tema: "técnicas_educción",
    dificultad: "media",
    esOficial: true,
    justificación:
      "Encuesta es la técnica diseñada para educir información de MUCHAS PERSONAS del mismo rol (nivel operativo). Usa cuestionarios y es eficiente para grandes grupos. Entrevista es 1-a-1 o pequeños grupos.",
  },
  // Q10 - Single
  {
    id: "q10",
    enunciado:
      "¿En qué fases del ciclo de vida de desarrollo y empleo de un sistema informático no se adquiere absolutamente ningún conocimiento relevante?",
    opciones: [
      { label: "A", text: "En ninguna se adquiere" },
      { label: "B", text: "Análisis de viabilidad, Implementación, Mantenimiento" },
      { label: "C", text: "En todas se adquiere conocimiento" },
      { label: "D", text: "Solo en Implementación" },
    ],
    tipo: "single",
    respuestasCorrectas: ["C"],
    tema: "adquisición_conocimiento",
    dificultad: "media",
    esOficial: true,
    justificación:
      "La adquisición de conocimiento es un PROCESO PARALELO A TODAS LAS ETAPAS (identificación, conceptualización, formalización, validación, mantenimiento, etc.). En cada fase se adquiere información relevante, aunque la proporción varía (más en primeras, ~20% en últimas).",
  },
  // Q11 - Single
  {
    id: "q11",
    enunciado:
      "¿Cuál de las siguientes opciones lista la secuencia óptima ideal estudiada para el ciclo de educción?",
    opciones: [
      {
        label: "A",
        text: "Primeras reuniones, extracción, interrogatorio, investigación profunda",
      },
      {
        label: "B",
        text: "Preparación de sesión, ejecución, modelado, análisis, comunicación",
      },
      {
        label: "C",
        text: "Preparación de sesión, sesión, transcripción, análisis, evaluación",
      },
      { label: "D", text: "No hay una secuencia fija" },
    ],
    tipo: "single",
    respuestasCorrectas: ["C"],
    tema: "adquisición_conocimiento",
    dificultad: "media",
    esOficial: true,
    justificación:
      "Ciclo de Educción según el material: 1) Preparación de sesión, 2) Sesión (ejecución), 3) Transcripción, 4) Análisis de sesión, 5) Evaluación. Esta es la secuencia estándar para investigación profunda con expertos.",
  },
  // Q12 - Single
  {
    id: "q12",
    enunciado:
      "¿Cuáles de las siguientes fuentes de información representan al concepto de lo que 'debe ser' en la organización del dominio?",
    opciones: [
      { label: "A", text: "Observación directa" },
      { label: "B", text: "Documentación informal" },
      { label: "C", text: "Registros internos" },
      { label: "D", text: "Documentación formal (manuales, procedimientos, normas)" },
    ],
    tipo: "single",
    respuestasCorrectas: ["D"],
    tema: "fuentes_información",
    dificultad: "media",
    esOficial: true,
    justificación:
      "'Lo que DEBE SER' se obtiene de: documentación formal (políticas, procedimientos, estándares, normas, regulaciones). Representa lo que la organización debería hacer (normativamente).",
  },
  // Q13 - Single
  {
    id: "q13",
    enunciado:
      "¿Cuáles de las siguientes fuentes de información son útiles para ser utilizadas en la validación y evaluación del sistema?",
    opciones: [
      {
        label: "A",
        text: "Registros internos (asistencia, entradas/salidas, ventas, inventario)",
      },
      { label: "B", text: "Documentación formal" },
      { label: "C", text: "Libros de quejas y sugerencias" },
      { label: "D", text: "Observación directa" },
    ],
    tipo: "single",
    respuestasCorrectas: ["A"],
    tema: "fuentes_información",
    dificultad: "media",
    esOficial: true,
    justificación:
      "Los registros internos (datos concretos) son la base para validar y evaluar si el sistema funciona correctamente. Proporcionan evidencia cuantificable de resultados.",
  },
  // Q14 - Single
  {
    id: "q14",
    enunciado:
      "Indique qué técnicas de extracción de conocimiento puede aplicarse con pertinencia para elicitar conocimientos del supervisor:",
    opciones: [
      { label: "A", text: "Coloquio" },
      { label: "B", text: "Entrevista cerrada" },
      { label: "C", text: "Encuesta mediante un formulario de opciones múltiples" },
      { label: "D", text: "Ninguna técnica de extracción puede aplicarse" },
    ],
    tipo: "single",
    respuestasCorrectas: ["C"],
    tema: "técnicas_educción",
    dificultad: "media",
    esOficial: true,
    justificación:
      "La encuesta con cuestionario es una técnica de EDUCCIÓN (para personas). Es pertinente para elicitar del supervisor información estructurada.",
  },
  // Q15 - Single (CORREGIDA q18 de antes)
  {
    id: "q15",
    enunciado:
      "Ordene secuencialmente el proceso de adquisición de conocimiento. ¿Cuál es el orden correcto?",
    opciones: [
      {
        label: "A",
        text: "1) Reuniones preliminares y evaluación de viabilidad, 2) Extracción de información, 3) Educción inicial, 4) Educción profunda y detallada",
      },
      {
        label: "B",
        text: "1) Extracción, 2) Educción, 3) Reuniones, 4) Viabilidad",
      },
      {
        label: "C",
        text: "1) Educción profunda, 2) Extracción, 3) Reuniones, 4) Evaluación",
      },
      { label: "D", text: "No hay un orden establecido" },
    ],
    tipo: "single",
    respuestasCorrectas: ["A"],
    tema: "adquisición_conocimiento",
    dificultad: "difícil",
    esOficial: true,
    justificación:
      "Orden correcto: 1) Reuniones preliminares y evaluación de la viabilidad, 2) Extracción de información (documentos), 3) Educción inicial, 4) Investigación profunda/educción detallada.",
  },
  // Q16 - Single
  {
    id: "q16",
    enunciado:
      "Señale las expresiones que aplican al proceso de ingeniería de requisitos:",
    opciones: [
      {
        label: "A",
        text: "Colabora en evitar errores o minimizar costos de mitigación; emplea métodos/herramientas sistemáticamente",
      },
      {
        label: "B",
        text: "Busca definir arquitecturas y estrategias óptimas de proyección de la solución",
      },
      { label: "C", text: "Solo se aplica en metodologías ágiles" },
      { label: "D", text: "No permite iteraciones" },
    ],
    tipo: "single",
    respuestasCorrectas: ["A"],
    tema: "ingeniería_requisitos",
    dificultad: "media",
    esOficial: true,
    justificación:
      "IR: colabora en evitar/minimizar costos de errores, emplea sistemáticamente métodos/herramientas/técnicas, refina necesidades del cliente obteniendo requisitos, permite iteraciones. El objetivo es especificar, no diseñar la arquitectura (eso es diseño, fase siguiente).",
  },
   // Q17 - Multiple
   {
     id: "q17",
     enunciado:
       "¿Cuáles de las siguientes fuentes de información son útiles para ser utilizadas en la validación y evaluación del sistema? (seleccione todas las que correspondan)",
     opciones: [
       { label: "A", text: "Los registros internos (asistencia, entradas y salidas, ventas, inventario, etc.)" },
       { label: "B", text: "La documentación formal (manuales de procedimientos, instructivos)" },
       { label: "C", text: "Los libros de quejas y sugerencias" },
       { label: "D", text: "La observación directa" },
     ],
     tipo: "multiple",
     respuestasCorrectas: ["A", "D"],
     tema: "fuentes_información",
     dificultad: "media",
     esOficial: true,
     justificación:
       "Para validación y evaluación del sistema son útiles: A) registros internos (datos cuantitativos de resultados), D) observación directa (verificar que el sistema funciona en práctica). Documentación formal y libros de quejas no son directamente útiles para evaluar si el sistema satisface requisitos.",
   },
   // Q18 - Multiple
   {
     id: "q18",
     enunciado:
       "Si indicamos que una estrategia 'consiste en analizar el trabajo del sujeto a través de sus relatos, capturando descripciones en voz alta y su justificación al enfrentar situaciones particulares para descubrir procesos mentales subyacentes', ¿cuáles definiciones aplican? (seleccione todas las que correspondan)",
     opciones: [
       { label: "A", text: "Es una técnica de extracción (fuentes no humanas)" },
       { label: "B", text: "El cliente puede ser sujeto de esta técnica" },
       { label: "C", text: "Es una técnica de educción (fuentes humanas)" },
       { label: "D", text: "Es un enfoque para análisis de viabilidad del proyecto" },
       { label: "E", text: "El experto es sujeto aplicable de esta técnica" },
       { label: "F", text: "Es una técnica de elicitación" },
     ],
     tipo: "multiple",
     respuestasCorrectas: ["C", "E", "F"],
     tema: "técnicas_educción",
     dificultad: "media",
     esOficial: true,
     justificación:
       "Análisis de protocolos: C) es técnica de EDUCCIÓN (personas), E) se aplica con expertos/sujetos (para descubrir procesos mentales), F) es técnica de ELICITACIÓN de conocimiento. NO es extracción (A), NO es para viabilidad (D), puede ser con expertos pero no solo cliente (B está parcial).",
   },
   // Q19 - Multiple
   {
     id: "q19",
     enunciado:
       "Indique qué definiciones aplican al concepto de Verificación (seleccione todas las que correspondan):",
     opciones: [
       { label: "A", text: "Es una actividad externa" },
       {
         label: "B",
         text: "Busca responder: ¿Estamos construyendo el producto correcto?",
       },
       {
         label: "C",
         text: "El análisis de consistencia es una tarea propia de ejecutar en ella",
       },
       {
         label: "D",
         text: "Busca responder: ¿Estamos construyendo correctamente el producto?",
       },
       { label: "E", text: "Comparan modelos entre sí para verificar coherencia" },
       { label: "F", text: "Es una actividad interna" },
       { label: "G", text: "Reviews o Walk-throughs es una técnica aplicable a ella" },
     ],
     tipo: "multiple",
     respuestasCorrectas: ["C", "D", "E", "F"],
     tema: "verificación_validación",
     dificultad: "media",
     esOficial: true,
     justificación:
       "Verificación: INTERNA (F), busca '¿Estamos construyendo correctamente?' (D), analiza consistencia (C) y compara modelos (E). NO es externa (A está mal), NO busca si es el correcto (B). Reviews y Walk-throughs SÍ son técnicas de verificación (no todas son opciones aquí).",
   },
   // Q20 - Multiple
   {
     id: "q20",
     enunciado:
       "Señale las expresiones que aplican al proceso de ingeniería de requisitos (seleccione todas las que correspondan):",
     opciones: [
       { label: "A", text: "Busca definir las arquitecturas y estrategias óptimas para proyectar la solución" },
       { label: "B", text: "Colabora en evitar errores o minimizar costos de mitigación" },
       { label: "C", text: "Emplea sistemáticamente métodos, herramientas y técnicas" },
       { label: "D", text: "Su objetivo es refinar las necesidades del cliente obteniendo requisitos" },
       { label: "E", text: "No permite iteraciones" },
       { label: "F", text: "Puede presentar reiteradas iteraciones sobre sus actividades" },
     ],
     tipo: "multiple",
     respuestasCorrectas: ["B", "C", "D", "F"],
     tema: "ingeniería_requisitos",
     dificultad: "media",
     esOficial: true,
     justificación:
       "IR: B) evita/minimiza errores, C) emplea métodos/herramientas/técnicas sistemáticamente, D) refina necesidades en requisitos, F) permite iteraciones. NO es (A) definir arquitectura (es fase de diseño), NO es (E) sin iteraciones (sí permite). El objetivo de IR es especificar, no diseñar.",
   },
   // Q21 - Single (generada como relleno)
   {
     id: "q21",
     enunciado:
       "¿Cuáles de los siguientes son componentes de una especificación de requisitos de software (ERS)?",
     opciones: [
       { label: "A", text: "Solo requisitos funcionales" },
       {
         label: "B",
         text: "Requisitos funcionales, no funcionales, restricciones y consideraciones",
       },
       { label: "C", text: "Solo especificaciones de diseño" },
       { label: "D", text: "Solo casos de uso" },
     ],
     tipo: "single",
     respuestasCorrectas: ["B"],
     tema: "ieee_830",
     dificultad: "media",
     esOficial: false,
     justificación:
       "Una ERS completa incluye: requisitos funcionales (qué debe hacer), requisitos no funcionales (cómo debe comportarse), restricciones (limitaciones técnicas/negocio) y consideraciones especiales.",
   },
   // Q22 - Single: Lenguaje Natural vs Formal
   {
     id: "q22",
     enunciado:
       "Sea el siguiente enunciado: 'Para el reempadronamiento de socios, se pide ingresar el número de este. Si fuera distinto de 0 (cero), se le solicitará el ingreso de datos filiatorios. Esto se cumplirá hasta ingresar el número de socio igual a 0 (cero). Se deben poder contabilizar la cantidad de socios'. ¿A qué tipo de lenguaje corresponde?",
     opciones: [
       {
         label: "A",
         text: "Lenguaje formal (pseudocódigo), porque usa símbolos y sintaxis predefinida",
       },
       {
         label: "B",
         text: "Lenguaje natural, porque es coloquial, fácil de entender pero ambiguo",
       },
       {
         label: "C",
         text: "Lenguaje de diagramas de flujo, porque describe procesos secuenciales",
       },
       {
         label: "D",
         text: "Lenguaje de especificación UML, porque modela el sistema formalmente",
       },
     ],
     tipo: "single",
     respuestasCorrectas: ["B"],
     tema: "lenguaje_natural_formal",
     dificultad: "media",
     esOficial: true,
     justificación:
       "Es lenguaje natural: coloquial, comprensible por cualquiera, pero con ambigüedad (p.ej., 'datos filiatorios' no está claramente definido). Lenguaje formal usaría símbolos y sintaxis rígida como pseudocódigo.",
   },
   // Q23 - Single: Identificar Lenguaje Formal
   {
     id: "q23",
     enunciado:
       "¿Cuál de los siguientes fragmentos es un ejemplo de lenguaje formal (pseudocódigo)?",
     opciones: [
       {
         label: "A",
         text: "El usuario ingresa el número de socio y si es distinto de cero se cargan datos.",
       },
       {
         label: "B",
         text: "ContSoc=0; Mientras AuxSoc <> 0: Pedir datos filiatorios; ContSoc=ContSoc+1",
       },
       {
         label: "C",
         text: "Se necesita registrar a los socios de la organización en el sistema.",
       },
       {
         label: "D",
         text: "Los datos de los socios son importantes para la gestión operativa.",
       },
     ],
     tipo: "single",
     respuestasCorrectas: ["B"],
     tema: "lenguaje_natural_formal",
     dificultad: "media",
     esOficial: true,
     justificación:
       "Opción B usa símbolos formales (=, <>, Mientras, etc.), convenciones predefinidas y sintaxis rígida de pseudocódigo. Las demás son lenguaje natural: descriptivas, coloquiales, sin reglas formales.",
   },
    // Q24 - Multiple: Características de Lenguaje Natural vs Formal
    {
      id: "q24",
      enunciado:
        "¿Cuáles de las siguientes características corresponden al lenguaje formal en especificaciones de requisitos? (seleccione todas las que correspondan)",
      opciones: [
        { label: "A", text: "Mayor precisión en la expresión" },
        { label: "B", text: "Fácil de entender para cualquier persona" },
        { label: "C", text: "Usa símbolos y convenciones predefinidas" },
        { label: "D", text: "Presenta mucha ambigüedad" },
        { label: "E", text: "Sigue reglas de sintaxis estructuradas" },
        { label: "F", text: "Comprensible por ejecutable por máquinas" },
      ],
      tipo: "multiple",
      respuestasCorrectas: ["A", "C", "E"],
      tema: "lenguaje_natural_formal",
      dificultad: "media",
      esOficial: true,
      justificación:
        "Lenguaje formal: A) mayor precisión (frente a ambigüedad), C) usa símbolos/convenciones (mátemática, pseudocódigo), E) sigue reglas de sintaxis (estructura rígida). NO son: B) fácil para cualquiera (es técnico), D) ambiguo (es justamente lo opuesto), F) ejecutable por máquinas (depende del formalismo, no siempre).",
    },
    // Q25 - Single: Objetivo del profesional de IR
    {
      id: "q25",
      enunciado:
        "Conforme lo estudiado en la presente asignatura ¿Qué objetivo debe guiar su trabajo como profesional de la ingeniería de requisitos?",
      opciones: [
        { label: "A", text: "Asegurar que la aplicación esté bien construida" },
        { label: "B", text: "Garantizar que la aplicación haga estrictamente lo que el CEO de sistema indique y como lo indique" },
        { label: "C", text: "Producir la suficiente cantidad de especificaciones que justifiquen su desempeño como ingeniero de requisitos" },
        { label: "D", text: "Comprender, representar y comunicar lo que el cliente realmente necesita" },
        { label: "E", text: "Establecer las estrategias y arquitecturas que garanticen la satisfacción de la necesidad del cliente" },
        { label: "F", text: "Instrumentar las tecnologías y técnicas que permitan implementar concretamente el producto concebido" },
        { label: "G", text: "Todos los anteriores" },
        { label: "H", text: "Ninguno de los listados" },
      ],
      tipo: "single",
      respuestasCorrectas: ["D"],
      tema: "ingeniería_requisitos",
      dificultad: "media",
      esOficial: true,
      justificación:
        "El objetivo principal del ingeniero de requisitos es comprender, representar y comunicar las necesidades reales del cliente. Las otras opciones pertenecen a fases posteriores (diseño, implementación) o no son responsabilidad central de IR.",
    },
    // Q26 - Single: Errores por especificación errónea
    {
      id: "q26",
      enunciado:
        "Dada una errónea especificación de requisitos, independientemente de la calidad del diseño o de la implementación, al momento de evaluar el sistema desarrollado, se obtendrán:",
      opciones: [
        { label: "A", text: "Funcionalidades correctas" },
        { label: "B", text: "Errores en las funcionalidades, pero corregibles" },
        { label: "C", text: "Errores incorregibles en las funcionalidades, pero evidentes" },
        { label: "D", text: "Errores ocultos" },
      ],
      tipo: "single",
      respuestasCorrectas: ["D"],
      tema: "ingeniería_requisitos",
      dificultad: "media",
      esOficial: true,
      justificación:
        "Una especificación errónea genera errores ocultos que no se detectan en diseño o implementación (que se ejecutan correctamente según la especificación falsa). El sistema satisface requisitos mal definidos, resultando en errores imperceptibles para el usuario hasta que se detecta la discrepancia con la necesidad real.",
    },
];

export function getQuestionBank(): Question[] {
  return firstPartialQuestionBank;
}
