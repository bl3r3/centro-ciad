export type TheoryContent = {
  intro: string;
  keyIdeas: string[];
  vocabulary: Array<{ term: string; definition: string }>;
  sections: Array<{ title: string; body: string }>;
  practiceTips: string[];
};

export type QuizQuestion = {
  question: string;
  options: string[];
  answerIndex: number;
  explanation?: string;
};

export function parseTheory(value: string, fallbackIntro: string, topicText = fallbackIntro): TheoryContent {
  const fallback = buildThemedTheory(topicText, fallbackIntro);

  try {
    const parsed = JSON.parse(value) as Partial<TheoryContent>;
    const keyIdeas = parseStringArray(parsed.keyIdeas);
    const sections = Array.isArray(parsed.sections) ? parsed.sections.filter(isTheorySection) : [];

    if (isGenericTheory(keyIdeas, sections)) {
      return fallback;
    }

    return {
      intro: typeof parsed.intro === "string" && parsed.intro.trim().length > 0 ? parsed.intro : fallback.intro,
      keyIdeas: withFallback(keyIdeas, fallback.keyIdeas),
      vocabulary: Array.isArray(parsed.vocabulary)
        ? withFallback(parsed.vocabulary.filter(isVocabularyItem), fallback.vocabulary)
        : fallback.vocabulary,
      sections: withFallback(sections, fallback.sections),
      practiceTips: withFallback(parseStringArray(parsed.practiceTips), fallback.practiceTips),
    };
  } catch {
    return fallback;
  }
}

function withFallback<T>(items: T[], fallback: T[]): T[] {
  return items.length > 0 ? items : fallback;
}

export function parseQuiz(value: string, topicText = ""): QuizQuestion[] {
  const fallback = buildThemedQuiz(topicText);

  try {
    const parsed = JSON.parse(value) as unknown;

    if (!Array.isArray(parsed)) {
      return fallback;
    }

    const quiz = parsed.filter(isQuizQuestion);

    return isGenericQuiz(quiz) ? fallback : withFallback(quiz, fallback);
  } catch {
    return fallback;
  }
}

function parseStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
}

function isVocabularyItem(value: unknown): value is { term: string; definition: string } {
  if (!value || typeof value !== "object") {
    return false;
  }

  const item = value as Record<string, unknown>;

  return typeof item.term === "string" && typeof item.definition === "string";
}

function isTheorySection(value: unknown): value is { title: string; body: string } {
  if (!value || typeof value !== "object") {
    return false;
  }

  const item = value as Record<string, unknown>;

  return typeof item.title === "string" && typeof item.body === "string";
}

function isQuizQuestion(value: unknown): value is QuizQuestion {
  if (!value || typeof value !== "object") {
    return false;
  }

  const item = value as Record<string, unknown>;

  return (
    typeof item.question === "string" &&
    Array.isArray(item.options) &&
    item.options.every((option) => typeof option === "string") &&
    typeof item.answerIndex === "number" &&
    item.answerIndex >= 0 &&
    item.answerIndex < item.options.length
  );
}

function buildThemedTheory(topicText: string, fallbackIntro: string): TheoryContent {
  const topic = getTopicProfile(topicText);

  return {
    intro: `${fallbackIntro} La idea central es trabajar ${topic.subject}.`,
    keyIdeas: topic.keyIdeas,
    vocabulary: topic.vocabulary,
    sections: [
      { title: `Idea principal: ${topic.subject}`, body: topic.overview },
      { title: "Como practicar", body: topic.practice },
    ],
    practiceTips: topic.practiceTips,
  };
}

function buildThemedQuiz(topicText: string): QuizQuestion[] {
  return getTopicProfile(topicText).quiz;
}

function getTopicProfile(topicText: string) {
  const text = normalizeTopic(topicText);
  const profiles = [
    {
      match: ["etiquetas", "html", "semantica"],
      subject: "HTML semantico y estructura de contenido",
      overview: "HTML describe que es cada parte de una pagina: titulos, parrafos, listas, tarjetas y secciones. Una buena estructura ayuda a leer, mantener y hacer accesible el contenido.",
      practice: "Elegir la etiqueta por su significado, revisar el orden del HTML y comprobar que el resultado coincide exactamente con el esperado.",
      keyIdeas: ["HTML describe significado antes que apariencia.", "Los titulos organizan la informacion por niveles.", "Las listas y secciones agrupan contenido relacionado."],
      vocabulary: [
        { term: "Etiqueta", definition: "Marca HTML que define una pieza de contenido, como h1, p, ul o article." },
        { term: "Semantica", definition: "Uso de etiquetas que explican el significado del contenido." },
        { term: "Jerarquia", definition: "Orden logico de titulos, textos y secciones." },
      ],
      practiceTips: ["Elegir etiquetas por significado.", "Mantener el orden exacto pedido.", "Revisar cierres y texto dentro de cada etiqueta."],
      quiz: [
        quizItem("Para que sirve HTML?", ["Para describir la estructura y significado del contenido.", "Para guardar contrasenas.", "Para ejecutar consultas de base de datos."], 0, "HTML organiza el contenido que luego CSS y JavaScript pueden mejorar."),
        quizItem("Que etiqueta representa mejor un titulo principal?", ["h1", "p", "button"], 0, "h1 comunica el titulo principal."),
        quizItem("Que significa usar HTML semantico?", ["Usar etiquetas segun el significado del contenido.", "Usar solo div para todo.", "Cambiar colores desde JavaScript."], 0, "La semantica mejora accesibilidad y claridad."),
      ],
    },
    {
      match: ["css", "layout", "grid", "estilos", "visual"],
      subject: "CSS, clases y layout visual",
      overview: "CSS controla apariencia, espaciado, cajas, colores, grillas y estados visuales. Las clases permiten reutilizar estilos.",
      practice: "Separar selector, propiedad y valor; crear reglas pequeñas y probar que el estilo generado tenga la forma esperada.",
      keyIdeas: ["Una clase conecta HTML con reglas visuales reutilizables.", "El modelo de caja explica padding, borde, margen y tamaño.", "Grid organiza elementos en filas y columnas."],
      vocabulary: [
        { term: "Selector", definition: "Parte de CSS que indica que elementos reciben una regla." },
        { term: "Clase", definition: "Nombre reutilizable para aplicar estilos." },
        { term: "Grid", definition: "Sistema para organizar contenido en columnas y filas." },
      ],
      practiceTips: ["Identificar selector, propiedad y valor.", "Usar nombres de clase claros.", "Probar una regla antes de combinar varias."],
      quiz: [
        quizItem("Que hace CSS?", ["Define la apariencia visual de la pagina.", "Crea tablas SQL.", "Reemplaza todas las etiquetas HTML."], 0, "CSS se encarga de estilos y layout."),
        quizItem("Para que sirve una clase CSS?", ["Para reutilizar estilos en elementos.", "Para crear usuarios.", "Para ejecutar una API."], 0, "Las clases aplican reglas por nombre."),
        quizItem("Que propiedad define columnas en CSS Grid?", ["grid-template-columns", "font-family", "passwordHash"], 0, "grid-template-columns describe columnas."),
      ],
    },
    {
      match: ["react", "componentes", "props", "estado", "eventos", "formularios", "render"],
      subject: "React, componentes, props y estado",
      overview: "React divide una interfaz en componentes. Las props entregan datos desde afuera y el estado representa datos que cambian con eventos.",
      practice: "Separar datos recibidos por props de datos que cambian, y actualizar listas u objetos creando copias nuevas.",
      keyIdeas: ["Un componente representa una pieza de interfaz.", "Las props son datos que recibe un componente.", "El estado cambia cuando ocurre una accion del usuario."],
      vocabulary: [
        { term: "Componente", definition: "Pieza reutilizable de una interfaz React." },
        { term: "Props", definition: "Datos que un componente recibe desde su padre." },
        { term: "Estado", definition: "Datos internos que pueden cambiar durante la interaccion." },
      ],
      practiceTips: ["Separar props de estado.", "Actualizar creando copias.", "Pensar que evento dispara cada cambio."],
      quiz: [
        quizItem("Que es un componente en React?", ["Una pieza reutilizable de interfaz.", "Una tabla SQL.", "Un archivo de contrasenas."], 0, "React construye interfaces con componentes."),
        quizItem("Que son las props?", ["Datos que recibe un componente.", "Errores del servidor.", "Columnas de CSS Grid."], 0, "Las props comunican datos."),
        quizItem("Como debe actualizarse una lista en estado?", ["Creando una copia nueva.", "Mutandola sin control.", "Borrando el componente."], 0, "La inmutabilidad ayuda a detectar cambios."),
      ],
    },
    {
      match: ["arrays", "listas", "filtra", "recorre", "colecciones"],
      subject: "listas, arrays y recorrido de colecciones",
      overview: "Las listas y arrays guardan varios datos en orden. Podemos recorrerlos para contar, filtrar, transformar o sumar informacion.",
      practice: "Probar con varios elementos y con lista vacia, y decidir si el reto pide contar, filtrar, transformar o sumar.",
      keyIdeas: ["Un array/lista agrupa varios valores.", "Filtrar conserva elementos que cumplen una regla.", "Transformar crea nuevos valores desde los existentes."],
      vocabulary: [
        { term: "Array", definition: "Coleccion ordenada de valores en JavaScript." },
        { term: "Lista", definition: "Coleccion ordenada de valores en Python." },
        { term: "Filtro", definition: "Operacion que conserva elementos que cumplen una condicion." },
      ],
      practiceTips: ["Probar lista vacia.", "Mantener el orden original.", "Elegir contar, filtrar, transformar o sumar."],
      quiz: [
        quizItem("Que representa un array o lista?", ["Varios valores guardados en orden.", "Una sola regla CSS.", "Una respuesta HTTP."], 0, "Las colecciones trabajan con muchos datos."),
        quizItem("Que hace filtrar?", ["Conserva elementos que cumplen una regla.", "Cambia etiquetas a h1.", "Cierra el servidor."], 0, "Filtrar reduce la coleccion."),
        quizItem("Que caso borde conviene probar?", ["Lista vacia.", "Solo pantalla completa.", "Un logo grande."], 0, "Las listas vacias revelan errores."),
      ],
    },
    {
      match: ["http", "backend", "api", "servidor", "rutas", "contratos"],
      subject: "backend, APIs y respuestas HTTP",
      overview: "El backend recibe solicitudes, valida datos, aplica reglas y devuelve respuestas claras. Una API necesita contratos estables para frontend.",
      practice: "Definir entrada y respuesta, separar exito de error con status claros y mantener estructuras consistentes.",
      keyIdeas: ["Una API define como se comunican frontend y servidor.", "HTTP usa codigos de estado para comunicar resultado.", "Un contrato estable evita confusiones."],
      vocabulary: [
        { term: "Ruta", definition: "Direccion de una accion o recurso en una API." },
        { term: "Status", definition: "Codigo HTTP que indica si una solicitud fue exitosa o fallo." },
        { term: "Body", definition: "Contenido de la respuesta enviada por el servidor." },
      ],
      practiceTips: ["Definir que entra y que responde.", "Usar status claros.", "Mantener la misma forma de respuesta."],
      quiz: [
        quizItem("Que comunica un status HTTP?", ["El resultado de una solicitud.", "El color de marca.", "La fuente del titulo."], 0, "Los status ayudan a interpretar respuestas."),
        quizItem("Que es una API?", ["Una forma acordada de comunicarse con un sistema.", "Una clase CSS.", "Una imagen del logo."], 0, "La API define entradas y salidas."),
        quizItem("Por que importa el contrato de una API?", ["Frontend necesita saber que estructura recibira.", "Elimina la base de datos.", "Cambia el navegador."], 0, "Los contratos evitan respuestas ambiguas."),
      ],
    },
    {
      match: ["base de datos", "modelos", "consultas", "agregaciones", "dashboard"],
      subject: "base de datos, modelos y consultas",
      overview: "Una base de datos guarda informacion para usarla despues. Los modelos describen entidades y las consultas buscan, filtran, ordenan y resumen datos.",
      practice: "Identificar la entidad principal, usar id para registros especificos y revisar que filtros y conteos coincidan con lo pedido.",
      keyIdeas: ["Un modelo describe una entidad y sus campos.", "Una relacion conecta entidades.", "Una agregacion resume datos para reportes."],
      vocabulary: [
        { term: "Modelo", definition: "Definicion de una entidad con sus campos." },
        { term: "Consulta", definition: "Pedido de datos a una base de datos o coleccion." },
        { term: "Agregacion", definition: "Calculo resumido, como contar o sumar por categoria." },
      ],
      practiceTips: ["Identificar la entidad.", "Usar filtros claros.", "Revisar conteos y resultados."],
      quiz: [
        quizItem("Que describe un modelo de datos?", ["Una entidad y sus campos.", "Una fuente tipografica.", "Un color hexadecimal."], 0, "Los modelos ordenan informacion."),
        quizItem("Para que sirve una consulta?", ["Para obtener datos segun una condicion.", "Para cambiar una imagen.", "Para reemplazar HTML."], 0, "Las consultas buscan y filtran."),
        quizItem("Que es una agregacion?", ["Un resumen como contar o sumar datos.", "Un boton de login.", "Una etiqueta h1."], 0, "Las agregaciones alimentan metricas."),
      ],
    },
  ];

  return profiles.find((profile) => profile.match.some((keyword) => text.includes(keyword))) ?? {
    subject: "pensamiento computacional aplicado",
    overview: "El tema se trabaja con problemas pequenos para entender una idea, practicarla y aplicarla en proyectos reales.",
    practice: "Leer el enunciado, resolver el caso simple y comparar esperado contra obtenido.",
    keyIdeas: ["Identificar entradas, proceso y salida.", "Dividir el problema en pasos pequenos.", "Probar y corregir con ayuda de los tests."],
    vocabulary: [
      { term: "Entrada", definition: "Dato inicial que recibe el problema." },
      { term: "Proceso", definition: "Pasos para transformar la entrada." },
      { term: "Salida", definition: "Resultado final esperado." },
    ],
    practiceTips: ["Leer el enunciado.", "Resolver el caso simple primero.", "Comparar esperado contra obtenido."],
    quiz: buildFallbackQuiz(),
  };
}

function buildFallbackQuiz(): QuizQuestion[] {
  return [
    {
      question: "Que es lo primero que debes hacer antes de resolver una actividad?",
      options: ["Leer el enunciado y ubicar entradas y salida.", "Escribir codigo al azar.", "Ignorar los ejemplos."],
      answerIndex: 0,
      explanation: "Entender el problema evita errores simples y ayuda a elegir mejor los pasos.",
    },
    {
      question: "Para que sirven los tests visibles?",
      options: ["Para decorar la pagina.", "Para comparar tu respuesta con un resultado esperado.", "Para reemplazar la teoria."],
      answerIndex: 1,
      explanation: "Los tests muestran si tu solucion cumple con un caso concreto.",
    },
    {
      question: "Que conviene hacer si una respuesta falla?",
      options: ["Comparar esperado contra obtenido.", "Cerrar la actividad.", "Cambiar todos los nombres sin revisar."],
      answerIndex: 0,
      explanation: "La comparacion muestra exactamente que parte debes corregir.",
    },
  ];
}

function isGenericTheory(keyIdeas: string[], sections: Array<{ title: string; body: string }>) {
  return (
    keyIdeas[0]?.startsWith("Identificar que informacion entra") ||
    sections.some((section) => section.body.startsWith("La clase combina una explicacion corta"))
  );
}

function isGenericQuiz(quiz: QuizQuestion[]) {
  return quiz[0]?.question === "Que es lo primero que debes hacer antes de resolver una actividad?";
}

function normalizeTopic(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function quizItem(question: string, options: string[], answerIndex: number, explanation: string): QuizQuestion {
  return { question, options, answerIndex, explanation };
}
