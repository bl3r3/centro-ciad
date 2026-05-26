import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const passwordHash = await bcrypt.hash("Python123!", 12);
const teacherPasswordHash = await bcrypt.hash("Teacher123!", 12);

const program = [
  {
    id: "seed-module-0",
    title: "Mes 1 - HTML y CSS desde cero",
    description: "Estructura paginas, crea contenido semantico y aprende estilos reutilizables antes de programar interfaces.",
    lessons: [
      lesson("seed-lesson-0-0", "Semana 1 - Etiquetas y contenido", "Construye piezas HTML simples y bien formadas.", [
        html("html-titulo", "Titulo HTML", "Escribe un encabezado h1 con el texto Mi pagina.", "<h1></h1>", "Marcado HTML", "<h1>Mi pagina</h1>"),
        html("html-parrafo", "Parrafo HTML", "Escribe un parrafo p con el texto Hola web.", "<p></p>", "Marcado HTML", "<p>Hola web</p>"),
      ]),
      lesson("seed-lesson-0-1", "Semana 2 - Semantica y listas", "Usa etiquetas que describen mejor el contenido.", [
        html("tarjeta-articulo", "Tarjeta de articulo", "Escribe un article que contenga un h2 con JS y un p con Logica web.", "<article>\n  \n</article>", "Marcado HTML", "<article><h2>JS</h2><p>Logica web</p></article>"),
        html("lista-html", "Lista HTML", "Escribe una lista ul con dos elementos: HTML y CSS.", "<ul>\n  <li></li>\n</ul>", "Marcado HTML", "<ul><li>HTML</li><li>CSS</li></ul>"),
      ]),
      lesson("seed-lesson-0-2", "Semana 3 - Clases y estilos CSS", "Relaciona clases con reglas visuales.", [
        css("clase-boton", "Boton primario", "Escribe una regla .btn-primary con fondo purple y texto white.", ".btn-primary {\n  \n}", "Reglas CSS", ".btn-primary{background:purple;color:white;}"),
        css("regla-color", "Regla de color", "Escribe una regla .title que pinte el texto de color red.", ".title {\n  \n}", "Reglas CSS", ".title{color:red;}"),
      ]),
      lesson("seed-lesson-0-3", "Semana 4 - Layout basico", "Genera estilos de caja, espaciado y grilla.", [
        css("espaciado-css", "Espaciado CSS", "Escribe una regla .panel con padding de 16px y gap de 8px.", ".panel {\n  \n}", "Reglas CSS", ".panel{padding:16px;gap:8px;}"),
        css("grid-columnas", "Grid de columnas", "Escribe una regla .grid con display grid y tres columnas iguales.", ".grid {\n  \n}", "Reglas CSS", ".grid{display:grid;grid-template-columns:repeat(3,1fr);}"),
      ]),
    ],
  },
  {
    id: "seed-module-1",
    title: "Mes 2 - JavaScript y logica de programacion",
    description: "Funciones, condiciones, arrays, objetos y validaciones para dar comportamiento a la web.",
    lessons: [
      lesson("seed-lesson-1-0", "Semana 5 - Variables y funciones", "Resuelve problemas pequenos con funciones puras.", [
        js("saludo-js", "Saludo JS", "Crea saludar(nombre), que retorne Hola, seguido del nombre recibido.", "function saludar(nombre) {\n  return '';\n}", "saludar('Ana')", "Hola, Ana", "saludar('Luis')", "Hola, Luis"),
        js("doble-js", "El doble", "Crea doble(numero), que retorne el numero multiplicado por 2.", "function doble(numero) {\n  return 0;\n}", "doble(6)", "12", "doble(21)", "42"),
      ]),
      lesson("seed-lesson-1-1", "Semana 6 - Condicionales", "Toma decisiones con if, else y comparaciones.", [
        js("nivel-energia-js", "Nivel de energia", "Crea nivelEnergia(puntos), que retorne 'baja', 'media' o 'alta'. Baja es menor que 40, media menor que 80 y alta el resto.", "function nivelEnergia(puntos) {\n  return '';\n}", "nivelEnergia(55)", "media", "nivelEnergia(90)", "alta"),
        js("email-valido", "Email valido", "Crea emailValido(email), que retorne true si incluye @ y termina en .com.", "function emailValido(email) {\n  return false;\n}", "emailValido('ana@test.com')", "true", "emailValido('ana@test.org')", "false"),
      ]),
      lesson("seed-lesson-1-2", "Semana 7 - Arrays", "Recorre listas, filtra datos y acumula resultados.", [
        js("total-carrito", "Total del carrito", "Crea totalCarrito(items), que retorne la suma de precio * cantidad de cada item.", "function totalCarrito(items) {\n  return 0;\n}", "totalCarrito([{ precio: 5, cantidad: 2 }, { precio: 3, cantidad: 4 }])", "22", "totalCarrito([{ precio: 10, cantidad: 1 }, { precio: 2, cantidad: 5 }])", "20"),
        js("nombres-activos", "Nombres activos", "Crea nombresActivos(usuarios), que retorne un array con los nombres de usuarios activos.", "function nombresActivos(usuarios) {\n  return [];\n}", "nombresActivos([{ nombre: 'Ana', activo: true }, { nombre: 'Luis', activo: false }])", "[\"Ana\"]", "nombresActivos([{ nombre: 'Mia', activo: true }, { nombre: 'Noa', activo: true }])", "[\"Mia\",\"Noa\"]"),
      ]),
      lesson("seed-lesson-1-3", "Semana 8 - Objetos y errores controlados", "Modela informacion y responde cuando faltan datos.", [
        js("crear-usuario", "Crear usuario", "Crea crearUsuario(nombre, email), que retorne { nombre, email, rol: 'student' } con nombre sin espacios externos.", "function crearUsuario(nombre, email) {\n  return {};\n}", "crearUsuario(' Ana ', 'ana@test.com')", "{\"nombre\":\"Ana\",\"email\":\"ana@test.com\",\"rol\":\"student\"}", "crearUsuario('Luis', 'luis@test.com')", "{\"nombre\":\"Luis\",\"email\":\"luis@test.com\",\"rol\":\"student\"}"),
        js("leer-configuracion", "Leer configuracion", "Crea leerConfiguracion(config, clave), que retorne el valor si existe o 'NO_CONFIG' si falta.", "function leerConfiguracion(config, clave) {\n  return '';\n}", "leerConfiguracion({ tema: 'dark' }, 'tema')", "dark", "leerConfiguracion({}, 'tema')", "NO_CONFIG"),
      ]),
    ],
  },
  {
    id: "seed-module-2",
    title: "Mes 3 - React para interfaces",
    description: "Componentes, props, listas, estado y eventos usando funciones testeables antes de pasar a JSX real.",
    lessons: [
      lesson("seed-lesson-2-0", "Semana 9 - Componentes y props", "Representa componentes como datos y HTML generado.", [
        js("react-card", "Card de React", "Crea ReactCard(props), que retorne { type: 'article', props: { className: 'card', children: props.title } }.", "function ReactCard(props) {\n  return {};\n}", "ReactCard({ title: 'Curso React' })", "{\"type\":\"article\",\"props\":{\"className\":\"card\",\"children\":\"Curso React\"}}", "ReactCard({ title: 'Props' })", "{\"type\":\"article\",\"props\":{\"className\":\"card\",\"children\":\"Props\"}}"),
        js("prop-bienvenida", "Prop bienvenida", "Crea bienvenida(props), que retorne 'Hola, Nombre' usando props.name.", "function bienvenida(props) {\n  return '';\n}", "bienvenida({ name: 'Ana' })", "Hola, Ana", "bienvenida({ name: 'Leo' })", "Hola, Leo"),
      ]),
      lesson("seed-lesson-2-1", "Semana 10 - Render de listas", "Prepara arrays para pintarlos como componentes.", [
        js("react-list-items", "Items de lista", "Crea listItems(items), que retorne un array de objetos { key, text } usando el indice como key.", "function listItems(items) {\n  return [];\n}", "listItems(['HTML', 'React'])", "[{\"key\":0,\"text\":\"HTML\"},{\"key\":1,\"text\":\"React\"}]", "listItems(['JS'])", "[{\"key\":0,\"text\":\"JS\"}]"),
        js("react-empty-state", "Estado vacio", "Crea emptyState(items), que retorne 'Sin datos' si la lista esta vacia y 'N elementos' si tiene datos.", "function emptyState(items) {\n  return '';\n}", "emptyState([])", "Sin datos", "emptyState(['a', 'b'])", "2 elementos"),
      ]),
      lesson("seed-lesson-2-2", "Semana 11 - Estado y eventos", "Actualiza estado sin mutar datos originales.", [
        js("toggle-favorito", "Toggle favorito", "Crea toggleFavorito(ids, id), que quite el id si existe o lo agregue si no existe.", "function toggleFavorito(ids, id) {\n  return [];\n}", "toggleFavorito([1, 2], 2)", "[1]", "toggleFavorito([1, 2], 3)", "[1,2,3]"),
        js("contador-reducer", "Reducer contador", "Crea contadorReducer(state, action), que sume 1 con type 'inc', reste 1 con 'dec' y deje igual en otros casos.", "function contadorReducer(state, action) {\n  return state;\n}", "contadorReducer(2, { type: 'inc' })", "3", "contadorReducer(2, { type: 'dec' })", "1"),
      ]),
      lesson("seed-lesson-2-3", "Semana 12 - Formularios en React", "Valida entradas y calcula progreso de formularios.", [
        js("validar-registro-react", "Validar registro", "Crea validarRegistro(data), que retorne [] si nombre y email existen; si faltan, retorna mensajes 'nombre requerido' y/o 'email requerido'.", "function validarRegistro(data) {\n  return [];\n}", "validarRegistro({ nombre: 'Ana', email: 'a@test.com' })", "[]", "validarRegistro({ nombre: '', email: '' })", "[\"nombre requerido\",\"email requerido\"]"),
        js("progreso-formulario", "Progreso de formulario", "Crea progresoFormulario(data), que retorne el porcentaje de campos completos entre nombre, email, edad y ciudad.", "function progresoFormulario(data) {\n  return 0;\n}", "progresoFormulario({ nombre: 'A', email: 'a@test.com', edad: '', ciudad: '' })", "50", "progresoFormulario({ nombre: 'A', email: 'a@test.com', edad: 12, ciudad: 'Valencia' })", "100"),
      ]),
    ],
  },
  {
    id: "seed-module-3",
    title: "Mes 4 - Python para resolver problemas",
    description: "Variables, listas, diccionarios, funciones y algoritmos para fortalecer la logica.",
    lessons: [
      lesson("seed-lesson-3-0", "Semana 13 - Datos y decisiones", "Practica funciones y condicionales en Python.", [
        py("saludo-python", "Saludo Python", "Crea saludar(nombre), que retorne Hola, seguido del nombre recibido.", "def saludar(nombre):\n    return \"\"", "result = saludar('Ana')", "Hola, Ana", "result = saludar('Luis')", "Hola, Luis"),
        py("estado-reserva", "Estado de reserva", "Crea estado_reserva(cupos), que retorne 'agotado' si cupos es 0, 'pocos' si es menor que 5 y 'disponible' si no.", "def estado_reserva(cupos):\n    return \"\"", "result = estado_reserva(3)", "pocos", "result = estado_reserva(8)", "disponible"),
      ]),
      lesson("seed-lesson-3-1", "Semana 14 - Listas", "Filtra, suma y transforma colecciones.", [
        py("sumar-puntos", "Sumar puntos", "Crea sumar_puntos(puntos), que retorne la suma total de una lista de numeros.", "def sumar_puntos(puntos):\n    return 0", "result = sumar_puntos([10, 5, 8])", "23", "result = sumar_puntos([3, 3, 4, 10])", "20"),
        py("filtrar-aprobados", "Filtrar aprobados", "Crea aprobados(notas), que retorne una lista con las notas mayores o iguales a 70.", "def aprobados(notas):\n    return []", "result = aprobados([60, 70, 95])", "[70, 95]", "result = aprobados([100, 40, 72, 69])", "[100, 72]"),
      ]),
      lesson("seed-lesson-3-2", "Semana 15 - Diccionarios", "Modela registros y cuenta datos.", [
        py("perfil-estudiante", "Perfil de estudiante", "Crea perfil(nombre, edad), que retorne un diccionario con las claves nombre, edad y activo=True.", "def perfil(nombre, edad):\n    return {}", "result = perfil('Mia', 12)", "{'nombre': 'Mia', 'edad': 12, 'activo': True}", "result = perfil('Leo', 10)", "{'nombre': 'Leo', 'edad': 10, 'activo': True}"),
        py("contar-etiquetas", "Contar etiquetas", "Crea contar_etiquetas(etiquetas), que retorne un diccionario con cuantas veces aparece cada etiqueta.", "def contar_etiquetas(etiquetas):\n    return {}", "result = contar_etiquetas(['js', 'py', 'js'])", "{'js': 2, 'py': 1}", "result = contar_etiquetas(['css', 'css', 'py'])", "{'css': 2, 'py': 1}"),
      ]),
      lesson("seed-lesson-3-3", "Semana 16 - Algoritmos", "Divide problemas en pasos verificables.", [
        py("buscar-mayor", "Buscar mayor", "Crea mayor(numeros), que retorne el numero mas grande de una lista.", "def mayor(numeros):\n    return None", "result = mayor([4, 9, 2])", "9", "result = mayor([-5, -2, -8])", "-2"),
        py("crear-slug", "Crear slug", "Crea crear_slug(texto), que pase a minusculas, quite espacios externos y cambie espacios por guiones.", "def crear_slug(texto):\n    return \"\"", "result = crear_slug(' Curso Full Stack ')", "curso-full-stack", "result = crear_slug('Python Backend')", "python-backend"),
      ]),
    ],
  },
  {
    id: "seed-module-4",
    title: "Mes 5 - Backend y APIs",
    description: "Rutas, respuestas HTTP, validacion, permisos y reglas de negocio del servidor.",
    lessons: [
      lesson("seed-lesson-4-0", "Semana 17 - Respuestas HTTP", "Modela respuestas como objetos claros y testeables.", [
        js("respuesta-ok", "Respuesta OK", "Crea respuestaOk(data), que retorne { status: 200, body: data }.", "function respuestaOk(data) {\n  return {};\n}", "respuestaOk({ ok: true })", "{\"status\":200,\"body\":{\"ok\":true}}", "respuestaOk({ id: 1 })", "{\"status\":200,\"body\":{\"id\":1}}"),
        js("respuesta-error", "Respuesta de error", "Crea respuestaError(mensaje, status), que retorne { status, body: { error: mensaje } }.", "function respuestaError(mensaje, status) {\n  return {};\n}", "respuestaError('No autorizado', 401)", "{\"status\":401,\"body\":{\"error\":\"No autorizado\"}}", "respuestaError('No existe', 404)", "{\"status\":404,\"body\":{\"error\":\"No existe\"}}"),
      ]),
      lesson("seed-lesson-4-1", "Semana 18 - Validacion y seguridad", "Limpia entradas y protege acciones.", [
        js("puede-editar", "Puede editar", "Crea puedeEditar(usuario, recurso), que retorne true si usuario.role es admin o si usuario.id coincide con recurso.ownerId.", "function puedeEditar(usuario, recurso) {\n  return false;\n}", "puedeEditar({ id: 1, role: 'student' }, { ownerId: 1 })", "true", "puedeEditar({ id: 2, role: 'student' }, { ownerId: 1 })", "false"),
        js("limpiar-payload", "Limpiar payload", "Crea limpiarPayload(data), que retorne un objeto solo con title y content, ignorando campos extra.", "function limpiarPayload(data) {\n  return {};\n}", "limpiarPayload({ title: 'A', content: 'B', role: 'admin' })", "{\"title\":\"A\",\"content\":\"B\"}", "limpiarPayload({ title: 'X', content: 'Y', id: 99 })", "{\"title\":\"X\",\"content\":\"Y\"}"),
      ]),
      lesson("seed-lesson-4-2", "Semana 19 - Contratos de API", "Prepara estructuras que frontend pueda consumir sin ambiguedad.", [
        js("paginar", "Paginar resultados", "Crea paginar(items, page, size), que retorne los items de esa pagina empezando en page 1.", "function paginar(items, page, size) {\n  return [];\n}", "paginar([1, 2, 3, 4, 5], 2, 2)", "[3,4]", "paginar(['a', 'b', 'c'], 1, 2)", "[\"a\",\"b\"]"),
        js("envolver-lista", "Envolver lista", "Crea envolverLista(items), que retorne { count: cantidad, results: items }.", "function envolverLista(items) {\n  return {};\n}", "envolverLista(['a', 'b'])", "{\"count\":2,\"results\":[\"a\",\"b\"]}", "envolverLista([])", "{\"count\":0,\"results\":[]}"),
      ]),
      lesson("seed-lesson-4-3", "Semana 20 - Reglas del servidor", "Implementa logica de negocio reutilizable.", [
        py("calcular-descuento", "Calcular descuento", "Crea calcular_descuento(total, cupon), que aplique 20% si cupon es 'CIAD20'; si no, retorna total.", "def calcular_descuento(total, cupon):\n    return total", "result = calcular_descuento(100, 'CIAD20')", "80.0", "result = calcular_descuento(50, 'NOPE')", "50"),
        js("validar-tarea", "Validar tarea", "Crea validarTarea(data), que retorne true si title tiene al menos 3 caracteres y ownerId existe.", "function validarTarea(data) {\n  return false;\n}", "validarTarea({ title: 'Leer', ownerId: 1 })", "true", "validarTarea({ title: 'Ir', ownerId: 1 })", "false"),
      ]),
    ],
  },
  {
    id: "seed-module-5",
    title: "Mes 6 - Base de datos y proyecto full stack",
    description: "Persistencia, consultas, metricas y piezas finales de una app completa.",
    lessons: [
      lesson("seed-lesson-5-0", "Semana 21 - Modelos de datos", "Disena entidades con identificadores y relaciones.", [
        js("crear-registro-curso", "Registro de curso", "Crea crearRegistroCurso(id, title), que retorne { id, title, lessons: [] }.", "function crearRegistroCurso(id, title) {\n  return {};\n}", "crearRegistroCurso(1, 'Full Stack')", "{\"id\":1,\"title\":\"Full Stack\",\"lessons\":[]}", "crearRegistroCurso(2, 'Python')", "{\"id\":2,\"title\":\"Python\",\"lessons\":[]}"),
        js("relacionar-leccion", "Relacionar leccion", "Crea relacionarLeccion(lesson, moduleId), que retorne una copia de lesson con moduleId.", "function relacionarLeccion(lesson, moduleId) {\n  return {};\n}", "relacionarLeccion({ id: 10, title: 'APIs' }, 3)", "{\"id\":10,\"title\":\"APIs\",\"moduleId\":3}", "relacionarLeccion({ id: 7, title: 'CSS' }, 2)", "{\"id\":7,\"title\":\"CSS\",\"moduleId\":2}"),
      ]),
      lesson("seed-lesson-5-1", "Semana 22 - Consultas y agregaciones", "Filtra, ordena y calcula datos para dashboards.", [
        js("buscar-por-id", "Buscar por id", "Crea buscarPorId(items, id), que retorne el objeto con ese id o null.", "function buscarPorId(items, id) {\n  return null;\n}", "buscarPorId([{ id: 1 }, { id: 2 }], 2)", "{\"id\":2}", "buscarPorId([{ id: 1 }], 99)", "null"),
        js("contar-por-estado", "Contar por estado", "Crea contarPorEstado(rows), que retorne un objeto con la cantidad por status.", "function contarPorEstado(rows) {\n  return {};\n}", "contarPorEstado([{ status: 'PASSED' }, { status: 'FAILED' }, { status: 'PASSED' }])", "{\"PASSED\":2,\"FAILED\":1}", "contarPorEstado([{ status: 'ERROR' }])", "{\"ERROR\":1}"),
      ]),
      lesson("seed-lesson-5-2", "Semana 23 - Proyecto integrador", "Une frontend, API y datos en reglas de producto.", [
        js("crear-tarea", "Crear tarea", "Crea crearTarea(title, ownerId), que retorne una tarea nueva con done=false y priority='normal'.", "function crearTarea(title, ownerId) {\n  return {};\n}", "crearTarea('Estudiar', 7)", "{\"title\":\"Estudiar\",\"ownerId\":7,\"done\":false,\"priority\":\"normal\"}", "crearTarea('Practicar JS', 2)", "{\"title\":\"Practicar JS\",\"ownerId\":2,\"done\":false,\"priority\":\"normal\"}"),
        js("kanban-columnas", "Columnas Kanban", "Crea kanbanColumnas(tareas), que retorne { todo, done } con tareas separadas por done.", "function kanbanColumnas(tareas) {\n  return {};\n}", "kanbanColumnas([{ title: 'A', done: false }, { title: 'B', done: true }])", "{\"todo\":[{\"title\":\"A\",\"done\":false}],\"done\":[{\"title\":\"B\",\"done\":true}]}", "kanbanColumnas([{ title: 'X', done: false }])", "{\"todo\":[{\"title\":\"X\",\"done\":false}],\"done\":[]}"),
      ]),
      lesson("seed-lesson-5-3", "Semana 24 - Presentacion final", "Calcula metricas y prepara el resumen final.", [
        js("metricas-proyecto", "Metricas del proyecto", "Crea metricasProyecto(tareas), que retorne { total, completadas, pendientes }.", "function metricasProyecto(tareas) {\n  return {};\n}", "metricasProyecto([{ done: true }, { done: false }, { done: true }])", "{\"total\":3,\"completadas\":2,\"pendientes\":1}", "metricasProyecto([])", "{\"total\":0,\"completadas\":0,\"pendientes\":0}"),
        js("resumen-final", "Resumen final", "Crea resumenFinal(usuario, metricas), que retorne 'Nombre completo X de Y tareas'.", "function resumenFinal(usuario, metricas) {\n  return '';\n}", "resumenFinal({ name: 'Ana' }, { completadas: 3, total: 5 })", "Ana completo 3 de 5 tareas", "resumenFinal({ name: 'Luis' }, { completadas: 8, total: 8 })", "Luis completo 8 de 8 tareas"),
      ]),
    ],
  },
];

await prisma.user.upsert({
  where: { email: "admin@ciad.local" },
  update: {},
  create: {
    name: "Admin CIAD",
    email: "admin@ciad.local",
    passwordHash,
    role: "ADMIN",
  },
});

await prisma.user.upsert({
  where: { email: "profesor@ciad.local" },
  update: {
    name: "Profesor Demo CIAD",
    passwordHash: teacherPasswordHash,
    role: "TEACHER",
  },
  create: {
    name: "Profesor Demo CIAD",
    email: "profesor@ciad.local",
    passwordHash: teacherPasswordHash,
    role: "TEACHER",
  },
});

const fullStackCourse = await prisma.course.upsert({
  where: { slug: "full-stack" },
  update: {
    title: "Full Stack JavaScript, React, Python y base de datos",
    description: "Ruta completa para construir aplicaciones web de punta a punta con lógica, interfaz, backend y datos.",
    audience: "Niños y adolescentes",
    duration: "6 meses",
    order: 0,
  },
  create: {
    id: "seed-course-full-stack",
    slug: "full-stack",
    title: "Full Stack JavaScript, React, Python y base de datos",
    description: "Ruta completa para construir aplicaciones web de punta a punta con lógica, interfaz, backend y datos.",
    audience: "Niños y adolescentes",
    duration: "6 meses",
    order: 0,
  },
});

for (const [moduleIndex, moduleData] of program.entries()) {
  const moduleTheory = moduleData.theory ?? buildModuleTheory(moduleData.title, moduleData.description, moduleData.lessons);
  const moduleQuiz = moduleData.quiz ?? buildQuiz(moduleData.title, moduleData.description, moduleData.lessons.flatMap((lessonData) => lessonData.exercises));

  await prisma.module.upsert({
    where: { id: moduleData.id },
    update: {
      title: moduleData.title,
      description: moduleData.description,
      theory: JSON.stringify(moduleTheory),
      quiz: JSON.stringify(moduleQuiz),
      order: moduleIndex,
      courseId: fullStackCourse.id,
    },
    create: {
      id: moduleData.id,
      title: moduleData.title,
      description: moduleData.description,
      theory: JSON.stringify(moduleTheory),
      quiz: JSON.stringify(moduleQuiz),
      order: moduleIndex,
      courseId: fullStackCourse.id,
    },
  });

  for (const [lessonIndex, lessonData] of moduleData.lessons.entries()) {
    const lessonTheory = lessonData.theory ?? buildLessonTheory(lessonData.title, lessonData.summary, lessonData.exercises);
    const lessonQuiz = lessonData.quiz ?? buildQuiz(lessonData.title, lessonData.summary, lessonData.exercises);

    await prisma.lesson.upsert({
      where: { id: lessonData.id },
      update: {
        title: lessonData.title,
        summary: lessonData.summary,
        guide: JSON.stringify(lessonData.guide),
        theory: JSON.stringify(lessonTheory),
        quiz: JSON.stringify(lessonQuiz),
        order: lessonIndex,
        moduleId: moduleData.id,
      },
      create: {
        id: lessonData.id,
        title: lessonData.title,
        summary: lessonData.summary,
        guide: JSON.stringify(lessonData.guide),
        theory: JSON.stringify(lessonTheory),
        quiz: JSON.stringify(lessonQuiz),
        order: lessonIndex,
        moduleId: moduleData.id,
      },
    });

    for (const [exerciseIndex, exercise] of lessonData.exercises.entries()) {
      const savedExercise = await prisma.exercise.upsert({
        where: { slug: exercise.slug },
        update: {
          title: exercise.title,
          prompt: exercise.prompt,
          hints: JSON.stringify(exercise.hints),
          starterCode: exercise.starterCode,
          referenceCode: exercise.referenceCode,
          language: exercise.language,
          difficulty: exercise.difficulty,
          status: "PUBLISHED",
          order: exerciseIndex,
          lessonId: lessonData.id,
        },
        create: {
          slug: exercise.slug,
          title: exercise.title,
          prompt: exercise.prompt,
          hints: JSON.stringify(exercise.hints),
          starterCode: exercise.starterCode,
          referenceCode: exercise.referenceCode,
          language: exercise.language,
          difficulty: exercise.difficulty,
          status: "PUBLISHED",
          order: exerciseIndex,
          lessonId: lessonData.id,
        },
      });

      await prisma.testCase.deleteMany({
        where: { exerciseId: savedExercise.id },
      });

      await prisma.testCase.createMany({
        data: [
          {
            name: "Ejemplo visible",
            input: exercise.input,
            expected: exercise.expected,
            isHidden: false,
            exerciseId: savedExercise.id,
          },
          {
            name: "Caso oculto",
            input: exercise.hiddenInput,
            expected: exercise.hiddenExpected,
            isHidden: true,
            exerciseId: savedExercise.id,
          },
        ],
      });
    }
  }
}

const moduleIds = program.map((moduleData) => moduleData.id);
const lessonIds = program.flatMap((moduleData) => moduleData.lessons.map((lessonData) => lessonData.id));
const exerciseSlugs = program.flatMap((moduleData) =>
  moduleData.lessons.flatMap((lessonData) => lessonData.exercises.map((exercise) => exercise.slug)),
);

await prisma.exercise.deleteMany({
  where: {
    lessonId: { in: lessonIds },
    slug: { notIn: exerciseSlugs },
  },
});

await prisma.lesson.deleteMany({
  where: {
    moduleId: { in: moduleIds },
    id: { notIn: lessonIds },
  },
});

await seedCourse({
  id: "seed-course-frontend",
  slug: "frontend-js-react",
  title: "Frontend con JavaScript y React",
  description: "Programa enfocado en crear interfaces bonitas, interactivas y accesibles con HTML, CSS, JavaScript y React.",
  duration: "4 meses",
  order: 1,
  modules: [
    courseModule("frontend-module-0", "Frontend Mes 1 - HTML, CSS y componentes visuales", "Estructura páginas, tarjetas, botones y estilos reutilizables.", [
      js("frontend-html-card", "Card HTML", "Crea cardHtml(title, body), que retorne article con h2 y p.", "function cardHtml(title, body) {\n  return '';\n}", "cardHtml('Perfil', 'Hola Ana')", "<article><h2>Perfil</h2><p>Hola Ana</p></article>", "cardHtml('Curso', 'React')", "<article><h2>Curso</h2><p>React</p></article>"),
      js("frontend-css-button", "Botón CSS", "Crea botonCss(color), que retorne 'button{background:COLOR;color:white;}'.", "function botonCss(color) {\n  return '';\n}", "botonCss('blue')", "button{background:blue;color:white;}", "botonCss('#10b981')", "button{background:#10b981;color:white;}"),
      js("frontend-layout-grid", "Layout grid", "Crea layoutGrid(cols), que retorne una regla CSS grid con repeat(cols,1fr).", "function layoutGrid(cols) {\n  return '';\n}", "layoutGrid(3)", "display:grid;grid-template-columns:repeat(3,1fr);", "layoutGrid(2)", "display:grid;grid-template-columns:repeat(2,1fr);"),
      js("frontend-theme-vars", "Variables de tema", "Crea themeVars(bg, text), que retorne '--bg:BG;--text:TEXT;'.", "function themeVars(bg, text) {\n  return '';\n}", "themeVars('#fff', '#111')", "--bg:#fff;--text:#111;", "themeVars('#111', '#fff')", "--bg:#111;--text:#fff;"),
    ]),
    courseModule("frontend-module-1", "Frontend Mes 2 - JavaScript para interfaces", "Eventos, estado simple, filtros y validación para pantallas interactivas.", [
      js("frontend-toggle-menu", "Toggle de menú", "Crea toggleMenu(open), que retorne el valor contrario.", "function toggleMenu(open) {\n  return open;\n}", "toggleMenu(false)", "true", "toggleMenu(true)", "false"),
      js("frontend-filter-products", "Filtrar productos", "Crea filtrarProductos(items, texto), que retorne productos cuyo nombre incluya texto sin importar mayúsculas.", "function filtrarProductos(items, texto) {\n  return [];\n}", "filtrarProductos([{ nombre: 'Libro' }, { nombre: 'Mouse' }], 'li')", "[{\"nombre\":\"Libro\"}]", "filtrarProductos([{ nombre: 'React' }, { nombre: 'CSS' }], 's')", "[{\"nombre\":\"CSS\"}]"),
      js("frontend-form-errors", "Errores de formulario", "Crea erroresLogin(data), que retorne mensajes si faltan email o password.", "function erroresLogin(data) {\n  return [];\n}", "erroresLogin({ email: '', password: '' })", "[\"email requerido\",\"password requerido\"]", "erroresLogin({ email: 'a@test.com', password: '12345678' })", "[]"),
      js("frontend-progress", "Progreso visual", "Crea progreso(completadas, total), que retorne 0 si total es 0 o el porcentaje entero.", "function progreso(completadas, total) {\n  return 0;\n}", "progreso(3, 5)", "60", "progreso(0, 0)", "0"),
    ]),
    courseModule("frontend-module-2", "Frontend Mes 3 - React con props y estado", "Componentes, props, listas, estado y reducers de forma amigable.", [
      js("frontend-react-title", "Componente título", "Crea Title(props), que retorne { type:'h1', props:{ children: props.text } }.", "function Title(props) {\n  return {};\n}", "Title({ text: 'Hola React' })", "{\"type\":\"h1\",\"props\":{\"children\":\"Hola React\"}}", "Title({ text: 'CIAD' })", "{\"type\":\"h1\",\"props\":{\"children\":\"CIAD\"}}"),
      js("frontend-react-list", "Lista React", "Crea toListItems(items), que retorne objetos { key, label } usando índice como key.", "function toListItems(items) {\n  return [];\n}", "toListItems(['A', 'B'])", "[{\"key\":0,\"label\":\"A\"},{\"key\":1,\"label\":\"B\"}]", "toListItems(['React'])", "[{\"key\":0,\"label\":\"React\"}]"),
      js("frontend-react-reducer", "Reducer de likes", "Crea likesReducer(state, action), que sume con like, reste con unlike y deje igual otros casos.", "function likesReducer(state, action) {\n  return state;\n}", "likesReducer(4, { type: 'like' })", "5", "likesReducer(4, { type: 'unlike' })", "3"),
      js("frontend-react-empty", "Empty state", "Crea emptyMessage(items), que retorne 'Sin elementos' si no hay items o 'Listo' si hay.", "function emptyMessage(items) {\n  return '';\n}", "emptyMessage([])", "Sin elementos", "emptyMessage(['x'])", "Listo"),
    ]),
    courseModule("frontend-module-3", "Frontend Mes 4 - Proyecto frontend", "Une componentes y lógica para una mini app de tareas o catálogo.", [
      js("frontend-create-task", "Crear tarea UI", "Crea crearTareaUi(title), que retorne { title, done:false, editing:false }.", "function crearTareaUi(title) {\n  return {};\n}", "crearTareaUi('Leer')", "{\"title\":\"Leer\",\"done\":false,\"editing\":false}", "crearTareaUi('React')", "{\"title\":\"React\",\"done\":false,\"editing\":false}"),
      js("frontend-kanban-ui", "Columnas UI", "Crea columnasUi(tareas), que retorne { pendientes, listas } separando por done.", "function columnasUi(tareas) {\n  return {};\n}", "columnasUi([{ title:'A', done:false }, { title:'B', done:true }])", "{\"pendientes\":[{\"title\":\"A\",\"done\":false}],\"listas\":[{\"title\":\"B\",\"done\":true}]}", "columnasUi([])", "{\"pendientes\":[],\"listas\":[]}"),
      js("frontend-route-label", "Etiqueta de ruta", "Crea routeLabel(path), que retorne 'Inicio' para '/', 'Perfil' para '/perfil' y 'Página' para otros.", "function routeLabel(path) {\n  return '';\n}", "routeLabel('/')", "Inicio", "routeLabel('/perfil')", "Perfil"),
      js("frontend-final-summary", "Resumen frontend", "Crea resumenFrontend(nombre, componentes), que retorne 'Nombre creó N componentes'.", "function resumenFrontend(nombre, componentes) {\n  return '';\n}", "resumenFrontend('Ana', ['Card', 'Button'])", "Ana creó 2 componentes", "resumenFrontend('Leo', ['Navbar'])", "Leo creó 1 componentes"),
    ]),
  ],
});

await seedCourse({
  id: "seed-course-backend",
  slug: "backend-javascript",
  title: "Backend con JavaScript",
  description: "Programa enfocado en APIs, validaciones, permisos, datos y lógica de servidor con JavaScript.",
  duration: "4 meses",
  order: 2,
  modules: [
    courseModule("backend-module-0", "Backend Mes 1 - Fundamentos de servidor", "Entradas, salidas, errores y respuestas HTTP.", [
      js("backend-ok-response", "Respuesta OK", "Crea ok(data), que retorne { status: 200, body: data }.", "function ok(data) {\n  return {};\n}", "ok({ ready: true })", "{\"status\":200,\"body\":{\"ready\":true}}", "ok({ id: 1 })", "{\"status\":200,\"body\":{\"id\":1}}"),
      js("backend-error-response", "Respuesta error", "Crea error(message, status), que retorne { status, body:{ error: message } }.", "function error(message, status) {\n  return {};\n}", "error('No autorizado', 401)", "{\"status\":401,\"body\":{\"error\":\"No autorizado\"}}", "error('No existe', 404)", "{\"status\":404,\"body\":{\"error\":\"No existe\"}}"),
      js("backend-read-param", "Leer parámetro", "Crea readParam(params, key), que retorne params[key] o null.", "function readParam(params, key) {\n  return null;\n}", "readParam({ id: '10' }, 'id')", "10", "readParam({}, 'id')", "null"),
      js("backend-safe-json", "JSON seguro", "Crea safeJson(value), que retorne JSON.stringify(value).", "function safeJson(value) {\n  return '';\n}", "safeJson({ ok: true })", "{\"ok\":true}", "safeJson([1,2])", "[1,2]"),
    ]),
    courseModule("backend-module-1", "Backend Mes 2 - Validación y seguridad", "Valida datos y protege acciones con roles.", [
      js("backend-valid-user", "Validar usuario", "Crea validarUsuario(data), true si name tiene 2+ letras y email incluye @.", "function validarUsuario(data) {\n  return false;\n}", "validarUsuario({ name:'Ana', email:'a@test.com' })", "true", "validarUsuario({ name:'A', email:'nope' })", "false"),
      js("backend-can-delete", "Puede eliminar", "Crea puedeEliminar(user, resource), true si user.role es admin o user.id es ownerId.", "function puedeEliminar(user, resource) {\n  return false;\n}", "puedeEliminar({ id:1, role:'student' }, { ownerId:1 })", "true", "puedeEliminar({ id:2, role:'student' }, { ownerId:1 })", "false"),
      js("backend-clean-user", "Usuario público", "Crea usuarioPublico(user), que quite passwordHash y token.", "function usuarioPublico(user) {\n  return {};\n}", "usuarioPublico({ id:1, name:'Ana', passwordHash:'x', token:'y' })", "{\"id\":1,\"name\":\"Ana\"}", "usuarioPublico({ email:'a@test.com', token:'z' })", "{\"email\":\"a@test.com\"}"),
      js("backend-rate-key", "Clave de límite", "Crea rateKey(userId, action), que retorne 'userId:action'.", "function rateKey(userId, action) {\n  return '';\n}", "rateKey('u1', 'login')", "u1:login", "rateKey('u2', 'submit')", "u2:submit"),
    ]),
    courseModule("backend-module-2", "Backend Mes 3 - Datos y consultas", "Busca, filtra, pagina y calcula métricas de una API.", [
      js("backend-find-by-id", "Buscar por id", "Crea findById(items, id), que retorne el item con id o null.", "function findById(items, id) {\n  return null;\n}", "findById([{id:1},{id:2}], 2)", "{\"id\":2}", "findById([{id:1}], 9)", "null"),
      js("backend-paginate", "Paginar", "Crea paginate(items, page, size), que retorne la página empezando en 1.", "function paginate(items, page, size) {\n  return [];\n}", "paginate([1,2,3,4], 2, 2)", "[3,4]", "paginate(['a','b','c'], 1, 2)", "[\"a\",\"b\"]"),
      js("backend-count-status", "Contar estados", "Crea countStatus(rows), que cuente rows por status.", "function countStatus(rows) {\n  return {};\n}", "countStatus([{status:'ok'},{status:'ok'},{status:'fail'}])", "{\"ok\":2,\"fail\":1}", "countStatus([{status:'new'}])", "{\"new\":1}"),
      js("backend-sort-created", "Ordenar por fecha", "Crea sortCreated(rows), que retorne copia ordenada por createdAt asc.", "function sortCreated(rows) {\n  return [];\n}", "sortCreated([{id:1,createdAt:'2026-02-01'},{id:2,createdAt:'2026-01-01'}])", "[{\"id\":2,\"createdAt\":\"2026-01-01\"},{\"id\":1,\"createdAt\":\"2026-02-01\"}]", "sortCreated([{id:3,createdAt:'2026-03-01'},{id:4,createdAt:'2026-02-01'}])", "[{\"id\":4,\"createdAt\":\"2026-02-01\"},{\"id\":3,\"createdAt\":\"2026-03-01\"}]"),
    ]),
    courseModule("backend-module-3", "Backend Mes 4 - Proyecto API", "Diseña piezas de una API para tareas, cursos o juegos.", [
      js("backend-create-task", "Crear tarea API", "Crea createTask(title, ownerId), que retorne tarea con done false.", "function createTask(title, ownerId) {\n  return {};\n}", "createTask('API', 7)", "{\"title\":\"API\",\"ownerId\":7,\"done\":false}", "createTask('DB', 2)", "{\"title\":\"DB\",\"ownerId\":2,\"done\":false}"),
      js("backend-update-task", "Actualizar tarea API", "Crea updateTask(task, changes), permitiendo solo title y done.", "function updateTask(task, changes) {\n  return {};\n}", "updateTask({id:1,title:'A',done:false}, {title:'B',admin:true})", "{\"id\":1,\"title\":\"B\",\"done\":false}", "updateTask({id:2,title:'X',done:false}, {done:true})", "{\"id\":2,\"title\":\"X\",\"done\":true}"),
      js("backend-api-summary", "Resumen API", "Crea apiSummary(name, routes), que retorne 'name tiene N rutas'.", "function apiSummary(name, routes) {\n  return '';\n}", "apiSummary('Cursos', ['GET','POST'])", "Cursos tiene 2 rutas", "apiSummary('Usuarios', ['GET'])", "Usuarios tiene 1 rutas"),
      js("backend-final-health", "Health check", "Crea health(deps), que retorne 'ok' si todos los valores son true, si no 'fail'.", "function health(deps) {\n  return '';\n}", "health({ db:true, auth:true })", "ok", "health({ db:true, auth:false })", "fail"),
    ]),
  ],
});

await seedCourse({
  id: "seed-course-english",
  slug: "ingles-basico",
  title: "Ingles basico para conversar",
  description: "Programa de prueba para practicar vocabulario cotidiano y oraciones simples en presente, pasado y futuro.",
  duration: "4 semanas",
  order: 3,
  modules: [
    languageModule(
      "english-module-0",
      "Mes 1 - Vocabulario cotidiano",
      "Aprende saludos, objetos y palabras utiles para conversaciones cortas.",
      {
        intro: "El vocabulario es el punto de partida para entender y construir frases sencillas en ingles.",
        keyIdeas: [
          "Relaciona cada palabra nueva con una imagen o una situacion cotidiana.",
          "Practica saludos y despedidas en voz alta.",
          "Usa palabras nuevas en frases muy cortas.",
        ],
        vocabulary: [
          { term: "Hello", definition: "Hola; saludo para iniciar una conversacion." },
          { term: "Book", definition: "Libro; objeto que puedes leer." },
          { term: "Family", definition: "Familia; personas cercanas como padres o hermanos." },
        ],
        sections: [
          { title: "Saludos", body: "Hello significa hola y Goodbye significa adios. Puedes decir: Hello, Maria!" },
          { title: "Objetos y personas", body: "Book significa libro y Family significa familia. Ejemplo: My book. My family." },
          { title: "Practica rapida", body: "Lee las palabras, di su significado y crea una frase de dos o tres palabras." },
        ],
        practiceTips: [
          "Repite cada palabra tres veces.",
          "Agrupa palabras por tema: saludos, objetos y personas.",
          "Usa una palabra nueva en una frase propia.",
        ],
      },
      [
        quizItem('Que significa "book"?', ["Libro", "Mesa", "Casa"], 0, "Book significa libro."),
        quizItem('Como se dice "hola" en ingles?', ["Hello", "Goodbye", "Please"], 0, "Hello es un saludo."),
        quizItem('Que palabra significa "familia"?', ["Family", "School", "Water"], 0, "Family significa familia."),
      ],
    ),
    languageModule(
      "english-module-1",
      "Mes 2 - Verbo to be",
      "Construye oraciones con am, is y are para decir quien eres o como estas.",
      {
        intro: "El verbo to be permite decir soy, eres o es, y tambien describir estados sencillos.",
        keyIdeas: [
          "Usa am con I.",
          "Usa is con he, she o it.",
          "Usa are con you, we o they.",
        ],
        vocabulary: [
          { term: "I am", definition: "Yo soy o yo estoy." },
          { term: "She is", definition: "Ella es o ella esta." },
          { term: "They are", definition: "Ellos o ellas son, o estan." },
        ],
        sections: [
          { title: "Am", body: "I am happy significa Yo estoy feliz. Con I siempre usamos am." },
          { title: "Is", body: "She is my friend significa Ella es mi amiga. Con she usamos is." },
          { title: "Are", body: "They are students significa Ellos son estudiantes. Con they usamos are." },
        ],
        practiceTips: [
          "Primero identifica el sujeto: I, she o they.",
          "Di la oracion completa antes de elegir el verbo.",
          "Practica tres frases sobre ti y tus amigos.",
        ],
      },
      [
        quizItem("Completa: I ___ happy.", ["am", "is", "are"], 0, "Con I usamos am."),
        quizItem("Completa: She ___ my friend.", ["are", "is", "am"], 1, "Con she usamos is."),
        quizItem("Completa: They ___ students.", ["am", "is", "are"], 2, "Con they usamos are."),
      ],
    ),
    languageModule(
      "english-module-2",
      "Mes 3 - Pasado con was y were",
      "Habla de situaciones de ayer usando was y were.",
      {
        intro: "Para decir como era o donde estaba alguien en el pasado, usamos was y were.",
        keyIdeas: [
          "Usa was con I, he, she o it.",
          "Usa were con you, we o they.",
          "Yesterday ayuda a reconocer que hablamos del pasado.",
        ],
        vocabulary: [
          { term: "Yesterday", definition: "Ayer; indica un momento pasado." },
          { term: "Was", definition: "Forma pasada de to be para I, he, she o it." },
          { term: "Were", definition: "Forma pasada de to be para you, we o they." },
        ],
        sections: [
          { title: "Was", body: "Yesterday I was at home significa Ayer yo estaba en casa." },
          { title: "Were", body: "They were happy yesterday significa Ellos estaban felices ayer." },
          { title: "Comparacion", body: "Hoy: I am happy. Ayer: I was happy." },
        ],
        practiceTips: [
          "Busca palabras de tiempo como yesterday.",
          "Cambia oraciones de presente a pasado.",
          "Escribe una frase sobre donde estabas ayer.",
        ],
      },
      [
        quizItem("Completa: Yesterday I ___ at home.", ["was", "am", "will be"], 0, "Con I en pasado usamos was."),
        quizItem("Completa: They ___ happy yesterday.", ["were", "are", "is"], 0, "Con they en pasado usamos were."),
        quizItem("Que palabra indica pasado?", ["Yesterday", "Tomorrow", "Now"], 0, "Yesterday significa ayer."),
      ],
    ),
    languageModule(
      "english-module-3",
      "Mes 4 - Futuro con will",
      "Expresa planes y acciones futuras usando will y tomorrow.",
      {
        intro: "Will permite decir lo que ocurrira despues o lo que planeas hacer en el futuro.",
        keyIdeas: [
          "Usa will antes del verbo principal.",
          "Will se usa igual con I, she o they.",
          "Tomorrow ayuda a reconocer una idea futura.",
        ],
        vocabulary: [
          { term: "Tomorrow", definition: "Manana; indica un momento futuro." },
          { term: "Will", definition: "Palabra que marca una accion futura." },
          { term: "Will be", definition: "Forma futura de to be: sera o estara." },
        ],
        sections: [
          { title: "Acciones futuras", body: "I will study tomorrow significa Yo estudiare manana." },
          { title: "To be en futuro", body: "She will be happy significa Ella estara feliz." },
          { title: "Practica", body: "Piensa en manana y completa: I will..." },
        ],
        practiceTips: [
          "Coloca will antes del verbo.",
          "Practica planes sencillos para manana.",
          "Compara yesterday con tomorrow para distinguir pasado y futuro.",
        ],
      },
      [
        quizItem("Completa: I ___ study tomorrow.", ["will", "was", "am"], 0, "Will expresa una accion futura."),
        quizItem("Completa: She will ___ happy.", ["be", "is", "was"], 0, "Despues de will usamos be."),
        quizItem("Que palabra indica futuro?", ["Tomorrow", "Yesterday", "Last"], 0, "Tomorrow significa manana."),
      ],
    ),
  ],
});

const legacyModuleAssignments = await prisma.groupModuleAssignment.findMany({
  include: {
    module: {
      select: { courseId: true },
    },
  },
});

for (const assignment of legacyModuleAssignments) {
  if (!assignment.module.courseId) {
    continue;
  }

  await prisma.groupCourseAssignment.upsert({
    where: {
      groupId_courseId: {
        groupId: assignment.groupId,
        courseId: assignment.module.courseId,
      },
    },
    update: {},
    create: {
      groupId: assignment.groupId,
      courseId: assignment.module.courseId,
    },
  });
}

console.log("Seed completado. Admin: admin@ciad.local / Python123! | Profesor: profesor@ciad.local / Teacher123!");
console.log("Programas publicados: Full Stack, Frontend JS/React, Backend JavaScript e Ingles basico.");

await prisma.$disconnect();

async function seedCourse(courseData) {
  const course = await prisma.course.upsert({
    where: { slug: courseData.slug },
    update: {
      title: courseData.title,
      description: courseData.description,
      audience: "Niños y adolescentes",
      duration: courseData.duration,
      order: courseData.order,
    },
    create: {
      id: courseData.id,
      slug: courseData.slug,
      title: courseData.title,
      description: courseData.description,
      audience: "Niños y adolescentes",
      duration: courseData.duration,
      order: courseData.order,
    },
  });

  for (const [moduleIndex, moduleData] of courseData.modules.entries()) {
    const moduleTheory = moduleData.theory ?? buildModuleTheory(moduleData.title, moduleData.description, moduleData.lessons);
    const moduleQuiz = moduleData.quiz ?? buildQuiz(moduleData.title, moduleData.description, moduleData.lessons.flatMap((lessonData) => lessonData.exercises));

    await prisma.module.upsert({
      where: { id: moduleData.id },
      update: {
        title: moduleData.title,
        description: moduleData.description,
        theory: JSON.stringify(moduleTheory),
        quiz: JSON.stringify(moduleQuiz),
        order: moduleIndex,
        courseId: course.id,
      },
      create: {
        id: moduleData.id,
        title: moduleData.title,
        description: moduleData.description,
        theory: JSON.stringify(moduleTheory),
        quiz: JSON.stringify(moduleQuiz),
        order: moduleIndex,
        courseId: course.id,
      },
    });

    for (const [lessonIndex, lessonData] of moduleData.lessons.entries()) {
      const lessonTheory = lessonData.theory ?? buildLessonTheory(lessonData.title, lessonData.summary, lessonData.exercises);
      const lessonQuiz = lessonData.quiz ?? buildQuiz(lessonData.title, lessonData.summary, lessonData.exercises);

      await prisma.lesson.upsert({
        where: { id: lessonData.id },
        update: {
          title: lessonData.title,
          summary: lessonData.summary,
          guide: JSON.stringify(lessonData.guide),
          theory: JSON.stringify(lessonTheory),
          quiz: JSON.stringify(lessonQuiz),
          order: lessonIndex,
          moduleId: moduleData.id,
        },
        create: {
          id: lessonData.id,
          title: lessonData.title,
          summary: lessonData.summary,
          guide: JSON.stringify(lessonData.guide),
          theory: JSON.stringify(lessonTheory),
          quiz: JSON.stringify(lessonQuiz),
          order: lessonIndex,
          moduleId: moduleData.id,
        },
      });

      for (const [exerciseIndex, exerciseData] of lessonData.exercises.entries()) {
        const savedExercise = await prisma.exercise.upsert({
          where: { slug: exerciseData.slug },
          update: {
            title: exerciseData.title,
            prompt: exerciseData.prompt,
            hints: JSON.stringify(exerciseData.hints),
            starterCode: exerciseData.starterCode,
            referenceCode: exerciseData.referenceCode,
            language: exerciseData.language,
            difficulty: exerciseData.difficulty,
            status: "PUBLISHED",
            order: exerciseIndex,
            lessonId: lessonData.id,
          },
          create: {
            slug: exerciseData.slug,
            title: exerciseData.title,
            prompt: exerciseData.prompt,
            hints: JSON.stringify(exerciseData.hints),
            starterCode: exerciseData.starterCode,
            referenceCode: exerciseData.referenceCode,
            language: exerciseData.language,
            difficulty: exerciseData.difficulty,
            status: "PUBLISHED",
            order: exerciseIndex,
            lessonId: lessonData.id,
          },
        });

        await prisma.testCase.deleteMany({
          where: { exerciseId: savedExercise.id },
        });

        await prisma.testCase.createMany({
          data: [
            {
              name: "Ejemplo visible",
              input: exerciseData.input,
              expected: exerciseData.expected,
              isHidden: false,
              exerciseId: savedExercise.id,
            },
            {
              name: "Caso oculto",
              input: exerciseData.hiddenInput,
              expected: exerciseData.hiddenExpected,
              isHidden: true,
              exerciseId: savedExercise.id,
            },
          ],
        });
      }
    }
  }
}

function lesson(id, title, summary, exercises) {
  const practiceContext = [title, summary, ...exercises.flatMap((exerciseData) => [exerciseData.title, exerciseData.prompt])].join(" ");
  const expandedExercises = [...exercises, ...buildPracticeExercises(id, exercises[0]?.language ?? "JAVASCRIPT", practiceContext)];

  return {
    id,
    title,
    summary,
    exercises: expandedExercises,
    guide: buildLessonGuide(title, summary, expandedExercises),
    theory: buildLessonTheory(title, summary, expandedExercises),
    quiz: buildQuiz(title, summary, expandedExercises),
  };
}

function courseModule(id, title, description, exercises) {
  return {
    id,
    title,
    description,
    theory: buildModuleTheory(title, description, [{ title: "Actividades guiadas", summary: description }]),
    quiz: buildQuiz(title, description, exercises),
    lessons: [lesson(`${id}-lesson-0`, "Actividades guiadas", description, exercises)],
  };
}

function languageModule(id, title, description, theory, quiz) {
  return {
    id,
    title,
    description,
    theory,
    quiz,
    lessons: [
      {
        id: `${id}-lesson-0`,
        title: title.replace(/^Mes \d+ - /, "Leccion: "),
        summary: description,
        exercises: [],
        guide: buildLanguageLessonGuide(title, description),
        theory,
        quiz,
      },
    ],
  };
}

function buildLanguageLessonGuide(title, summary) {
  return {
    overview: summary,
    objectives: [
      "Reconocer las palabras o formas gramaticales de la leccion.",
      "Construir frases cortas con ejemplos cotidianos.",
      "Responder un quiz breve para comprobar comprension.",
    ],
    materials: [
      "Computadora con acceso a la plataforma.",
      "Cuaderno para anotar vocabulario y ejemplos.",
      "Tarjetas de palabras o imagenes de apoyo.",
    ],
    agenda: [
      { minutes: 10, title: "Inicio", description: `Presentar el tema: ${title.replace(/^Mes \d+ - /, "")}.` },
      { minutes: 15, title: "Vocabulario", description: "Leer palabras y ejemplos en voz alta con el grupo." },
      { minutes: 20, title: "Practica oral", description: "Crear y repetir frases cortas usando el tema de la clase." },
      { minutes: 15, title: "Quiz", description: "Resolver las preguntas de seleccion simple y revisar las respuestas." },
      { minutes: 10, title: "Cierre", description: "Cada estudiante comparte una palabra o frase nueva." },
    ],
    teacherNotes: [
      "Pronunciar cada ejemplo lentamente antes de pedir repeticion.",
      "Aceptar frases cortas correctas antes de ampliar el vocabulario.",
      "Usar el error como oportunidad para repetir la forma correcta.",
    ],
    checks: [
      "El estudiante reconoce el significado del vocabulario central.",
      "El estudiante completa al menos una frase correctamente.",
      "El estudiante explica una respuesta del quiz.",
    ],
  };
}

function buildLessonGuide(title, summary, exercises) {
  const exerciseTitles = exercises.map((exerciseData) => exerciseData.title);

  return {
    overview: summary,
    objectives: [
      "Entender el concepto principal de la lección con ejemplos concretos.",
      "Resolver ejercicios cortos usando razonamiento paso a paso.",
      "Explicar con palabras simples qué hace cada solución.",
    ],
    materials: [
      "Computadora con acceso a la plataforma.",
      "Pizarra o pantalla para mostrar ejemplos.",
      "Cuaderno para anotar ideas, errores comunes y soluciones.",
    ],
    agenda: [
      { minutes: 10, title: "Activación", description: "Conversar sobre un ejemplo cotidiano relacionado con la lección." },
      { minutes: 15, title: "Demostración", description: "Resolver un ejemplo en vivo y preguntar qué debería pasar antes de ejecutar." },
      { minutes: 35, title: "Práctica guiada", description: `Trabajar en: ${exerciseTitles.slice(0, 2).join(", ")}.` },
      { minutes: 20, title: "Reto independiente", description: "Cada estudiante intenta mejorar su solución y leer los errores del runner." },
      { minutes: 10, title: "Cierre", description: "Compartir una solución, un error aprendido y una pregunta para la próxima clase." },
    ],
    teacherNotes: [
      "Pedir que lean el nombre exacto de la función antes de escribir código.",
      "Recordar que pasar un test visible no siempre significa que todos los casos estén cubiertos.",
      "Celebrar explicaciones claras, no solo respuestas correctas.",
    ],
    checks: [
      "El estudiante identifica entradas, proceso y salida.",
      "El estudiante ejecuta tests y usa el feedback para corregir.",
      "El estudiante puede explicar su solución sin leer línea por línea.",
    ],
  };
}

function buildModuleTheory(title, description, lessons) {
  const lessonTitles = lessons.map((lessonData) => lessonData.title).filter(Boolean);
  const topic = getTopicProfile(title, description);

  return {
    intro: `${description} En este modulo la teoria se enfoca en ${topic.subject}.`,
    keyIdeas: topic.keyIdeas,
    vocabulary: topic.vocabulary,
    sections: [
      {
        title: `Que se trabaja en ${topic.subject}`,
        body: topic.overview,
      },
      {
        title: "Clases incluidas",
        body: lessonTitles.length > 0 ? lessonTitles.join(", ") : "Actividades guiadas y retos de practica.",
      },
      {
        title: "Como saber que vamos bien",
        body: topic.successCheck,
      },
    ],
    practiceTips: topic.practiceTips,
  };
}

function buildLessonTheory(title, summary, exercises) {
  const firstExercise = exercises[0];
  const topic = getTopicProfile(title, summary);

  return {
    intro: `${summary} La idea central de esta clase es ${topic.subject}.`,
    keyIdeas: topic.keyIdeas,
    vocabulary: topic.vocabulary,
    sections: [
      {
        title: `Idea principal: ${topic.subject}`,
        body: topic.overview,
      },
      {
        title: "Ejemplo de la clase",
        body: firstExercise
          ? `En "${firstExercise.title}", el estudiante aplica ${topic.subject} para convertir una entrada concreta en una respuesta verificable.`
          : "El docente puede crear un ejemplo corto antes de iniciar la practica.",
      },
      {
        title: "Error comun",
        body: topic.commonMistake,
      },
    ],
    practiceTips: topic.practiceTips,
  };
}

function buildQuiz(title, summary, exercises) {
  const firstExercise = exercises[0]?.title ?? "primer reto";
  const topic = getTopicProfile(title, summary);
  const topicQuestions = topic.quiz.map((question) => ({ ...question }));

  return [
    ...topicQuestions,
    {
      question: `Como se conecta "${firstExercise}" con ${topic.subject}?`,
      options: [
        topic.exerciseConnection,
        "No se conecta; es solo para escribir mas codigo.",
        "Sirve para evitar leer el enunciado.",
      ],
      answerIndex: 0,
      explanation: summary,
    },
  ].slice(0, 4);
}

function getTopicProfile(title, summary) {
  const text = normalizeTopic(`${title} ${summary}`);
  const profiles = [
    {
      match: ["etiquetas", "html", "semantica"],
      subject: "HTML semantico y estructura de contenido",
      overview: "HTML sirve para describir que es cada parte de una pagina: titulos, parrafos, listas, tarjetas y secciones. Una buena estructura ayuda a leer, mantener y hacer accesible el contenido.",
      successCheck: "El contenido usa etiquetas adecuadas, mantiene una jerarquia clara y produce exactamente el HTML solicitado.",
      commonMistake: "Usar cualquier etiqueta solo porque se ve parecido, olvidar cierres o cambiar el orden esperado del HTML.",
      keyIdeas: [
        "HTML describe significado antes que apariencia.",
        "Los titulos organizan la informacion por niveles.",
        "Las listas y secciones ayudan a agrupar contenido relacionado.",
      ],
      vocabulary: [
        { term: "Etiqueta", definition: "Marca HTML que define una pieza de contenido, como h1, p, ul o article." },
        { term: "Semantica", definition: "Uso de etiquetas que explican el significado del contenido." },
        { term: "Jerarquia", definition: "Orden visual y logico de titulos, textos y secciones." },
      ],
      practiceTips: [
        "Elegir la etiqueta por su significado, no solo por como se ve.",
        "Revisar que el texto quede dentro de la etiqueta correcta.",
        "Mantener el orden exacto que pide el ejercicio.",
      ],
      quiz: [
        quizItem("Para que sirve HTML?", ["Para describir la estructura y significado del contenido.", "Para guardar contrasenas.", "Para ejecutar consultas de base de datos."], 0, "HTML organiza el contenido que luego CSS y JavaScript pueden mejorar."),
        quizItem("Que etiqueta representa mejor un titulo principal?", ["h1", "p", "button"], 0, "h1 comunica el titulo principal de una pagina o seccion."),
        quizItem("Que significa usar HTML semantico?", ["Usar etiquetas segun el significado del contenido.", "Usar solo div para todo.", "Cambiar colores desde JavaScript."], 0, "La semantica mejora accesibilidad y claridad."),
      ],
      exerciseConnection: "El reto pide construir marcas HTML correctas para representar contenido.",
    },
    {
      match: ["css", "layout", "grid", "estilos", "visual"],
      subject: "CSS, clases y layout visual",
      overview: "CSS controla como se ve una interfaz: colores, espaciado, tamanos, cajas, grillas y estados visuales. Las clases permiten reutilizar estilos en muchos elementos.",
      successCheck: "La regla CSS usa el selector correcto, declara propiedades claras y mantiene espaciado o columnas segun el reto.",
      commonMistake: "Confundir selector con propiedad, olvidar llaves o crear estilos que no se pueden reutilizar.",
      keyIdeas: [
        "Una clase conecta un elemento HTML con reglas visuales reutilizables.",
        "El modelo de caja ayuda a entender padding, borde, margen y tamano.",
        "Grid organiza elementos en filas y columnas de forma predecible.",
      ],
      vocabulary: [
        { term: "Selector", definition: "Parte de CSS que indica que elementos recibiran una regla." },
        { term: "Clase", definition: "Nombre reutilizable para aplicar estilos a uno o varios elementos." },
        { term: "Grid", definition: "Sistema de CSS para organizar contenido en columnas y filas." },
      ],
      practiceTips: [
        "Separar selector, propiedad y valor antes de escribir la regla.",
        "Probar primero una sola propiedad y luego agregar mas.",
        "Usar nombres de clase claros y consistentes.",
      ],
      quiz: [
        quizItem("Que hace CSS?", ["Define la apariencia visual de la pagina.", "Crea tablas en SQL.", "Reemplaza todas las etiquetas HTML."], 0, "CSS se encarga de estilos y layout."),
        quizItem("Para que sirve una clase CSS?", ["Para reutilizar estilos en elementos.", "Para crear usuarios.", "Para ejecutar una API."], 0, "Las clases permiten aplicar reglas por nombre."),
        quizItem("Que propiedad suele definir columnas en CSS Grid?", ["grid-template-columns", "font-family", "passwordHash"], 0, "grid-template-columns describe la estructura de columnas."),
      ],
      exerciseConnection: "El reto pide transformar una decision visual en una clase o regla CSS comprobable.",
    },
    {
      match: ["variables", "funciones", "logica", "javascript"],
      subject: "funciones, variables y logica en JavaScript",
      overview: "JavaScript permite dar comportamiento a una app. Las funciones reciben datos, aplican una regla y retornan una respuesta que podemos probar.",
      successCheck: "La funcion recibe los parametros correctos, no depende de datos externos y retorna el valor esperado.",
      commonMistake: "Mostrar un valor con console.log cuando el ejercicio pide retornar, o cambiar el nombre exacto de la funcion.",
      keyIdeas: [
        "Una variable guarda un dato que puede usarse despues.",
        "Una funcion empaqueta una accion reutilizable.",
        "return entrega el resultado para que otro codigo lo use o lo pruebe.",
      ],
      vocabulary: [
        { term: "Variable", definition: "Nombre que guarda un valor." },
        { term: "Funcion", definition: "Bloque reutilizable que recibe parametros y devuelve un resultado." },
        { term: "Return", definition: "Instruccion que entrega la salida de una funcion." },
      ],
      practiceTips: [
        "Leer el nombre exacto de la funcion pedida.",
        "Identificar parametros antes de escribir la solucion.",
        "Preferir una solucion clara antes que una demasiado larga.",
      ],
      quiz: [
        quizItem("Que hace return dentro de una funcion?", ["Devuelve el resultado de la funcion.", "Cambia el color de la pagina.", "Crea una tabla."], 0, "Los tests leen el valor retornado."),
        quizItem("Que es un parametro?", ["Dato que recibe una funcion.", "Una etiqueta HTML.", "Un archivo de imagen."], 0, "Los parametros son entradas de la funcion."),
        quizItem("Que conviene evitar en estos retos?", ["Cambiar el nombre de la funcion.", "Usar nombres claros.", "Leer los tests."], 0, "Si cambia el nombre, el runner no encuentra la funcion."),
      ],
      exerciseConnection: "El reto practica una funcion pequena con entrada, regla y salida.",
    },
    {
      match: ["condicionales", "decisiones", "if", "else"],
      subject: "condicionales y toma de decisiones",
      overview: "Los condicionales permiten que un programa elija caminos distintos segun una comparacion. Son utiles para validar, clasificar y responder a casos diferentes.",
      successCheck: "Cada caso posible cae en una rama clara y los limites estan bien definidos.",
      commonMistake: "Ordenar mal las condiciones, por ejemplo revisar primero una condicion amplia y bloquear casos mas especificos.",
      keyIdeas: [
        "if revisa si una condicion se cumple.",
        "else cubre lo que ocurre cuando no se cumple lo anterior.",
        "El orden de las condiciones cambia el resultado.",
      ],
      vocabulary: [
        { term: "Condicion", definition: "Expresion que puede ser verdadera o falsa." },
        { term: "Comparacion", definition: "Revision entre valores, como mayor que, igual a o incluye." },
        { term: "Rama", definition: "Camino que toma el codigo segun una condicion." },
      ],
      practiceTips: [
        "Escribir ejemplos para cada caso antes de codificar.",
        "Revisar los limites: menor que, mayor que o igual.",
        "Ordenar de casos especificos a casos generales cuando sea necesario.",
      ],
      quiz: [
        quizItem("Para que sirve un condicional?", ["Para elegir un camino segun una condicion.", "Para pintar imagenes automaticamente.", "Para crear una base de datos."], 0, "Un condicional decide entre opciones."),
        quizItem("Por que importa el orden de los if?", ["Porque una condicion puede capturar un caso antes que otra.", "Porque cambia el idioma del editor.", "Porque elimina los parametros."], 0, "El primer caso que se cumple puede detener la decision."),
        quizItem("Que valor suele producir una comparacion?", ["true o false", "un archivo", "un color obligatorio"], 0, "Las comparaciones se evaluan como booleanos."),
      ],
      exerciseConnection: "El reto clasifica una entrada usando reglas y comparaciones.",
    },
    {
      match: ["arrays", "listas", "filtra", "recorre", "colecciones"],
      subject: "listas, arrays y recorrido de colecciones",
      overview: "Las listas y arrays guardan varios datos en orden. Podemos recorrerlos para contar, filtrar, transformar o sumar informacion.",
      successCheck: "La solucion respeta el orden de los elementos y maneja listas vacias sin romperse.",
      commonMistake: "Olvidar el caso de lista vacia o modificar el arreglo original cuando el reto pide devolver uno nuevo.",
      keyIdeas: [
        "Un array/lista agrupa varios valores.",
        "Filtrar conserva solo los elementos que cumplen una regla.",
        "Mapear o transformar crea nuevos valores desde los existentes.",
      ],
      vocabulary: [
        { term: "Array", definition: "Coleccion ordenada de valores en JavaScript." },
        { term: "Lista", definition: "Coleccion ordenada de valores en Python." },
        { term: "Filtro", definition: "Operacion que conserva solo elementos que cumplen una condicion." },
      ],
      practiceTips: [
        "Probar con varios elementos y con lista vacia.",
        "Decidir si debes contar, transformar, filtrar o sumar.",
        "Mantener el orden original si el enunciado no pide cambiarlo.",
      ],
      quiz: [
        quizItem("Que representa un array o lista?", ["Varios valores guardados en orden.", "Una sola regla CSS.", "Una respuesta HTTP."], 0, "Las colecciones permiten trabajar con muchos datos."),
        quizItem("Que hace filtrar?", ["Conserva elementos que cumplen una regla.", "Cambia todas las etiquetas a h1.", "Cierra el servidor."], 0, "Filtrar reduce la coleccion a los elementos validos."),
        quizItem("Que caso borde conviene probar?", ["Lista vacia.", "Solo pantalla completa.", "Un logo grande."], 0, "Las listas vacias suelen revelar errores."),
      ],
      exerciseConnection: "El reto trabaja con varios valores y aplica una regla sobre la coleccion.",
    },
    {
      match: ["objetos", "diccionarios", "registro", "configuracion"],
      subject: "objetos, diccionarios y datos estructurados",
      overview: "Los objetos y diccionarios agrupan informacion con claves y valores. Son utiles para representar usuarios, tareas, configuraciones y respuestas.",
      successCheck: "El objeto final tiene las claves pedidas, valores correctos y no incluye datos extra si no corresponden.",
      commonMistake: "Escribir mal el nombre de una clave o devolver un arreglo cuando el ejercicio pide un objeto.",
      keyIdeas: [
        "Una clave identifica un dato dentro de un objeto.",
        "Un valor puede ser texto, numero, booleano, lista u otro objeto.",
        "Los objetos ayudan a modelar entidades reales.",
      ],
      vocabulary: [
        { term: "Clave", definition: "Nombre de una propiedad dentro de un objeto o diccionario." },
        { term: "Valor", definition: "Dato guardado dentro de una clave." },
        { term: "Registro", definition: "Conjunto de datos que representa una entidad." },
      ],
      practiceTips: [
        "Copiar exactamente los nombres de claves del enunciado.",
        "Revisar si se pide quitar campos extra.",
        "Comparar el objeto esperado con el objeto retornado.",
      ],
      quiz: [
        quizItem("Que guardan los objetos o diccionarios?", ["Datos organizados por claves y valores.", "Solo colores CSS.", "Unicamente imagenes."], 0, "Son estructuras para modelar informacion."),
        quizItem("Que pasa si una clave se escribe diferente?", ["Puede fallar el test porque no coincide con lo esperado.", "Siempre funciona igual.", "Se convierte en HTML."], 0, "Las claves deben coincidir exactamente."),
        quizItem("Para que sirve modelar un usuario como objeto?", ["Para agrupar nombre, email, rol u otros datos relacionados.", "Para eliminar la interfaz.", "Para cambiar el navegador."], 0, "Un objeto representa datos relacionados."),
      ],
      exerciseConnection: "El reto construye o lee datos organizados con claves.",
    },
    {
      match: ["react", "componentes", "props", "estado", "eventos", "formularios", "render"],
      subject: "React, componentes, props y estado",
      overview: "React divide una interfaz en componentes reutilizables. Las props entregan datos desde afuera y el estado representa informacion que cambia con eventos.",
      successCheck: "El componente o estructura mantiene datos claros, no muta estado directamente y responde a eventos de forma predecible.",
      commonMistake: "Modificar el estado original directamente o mezclar datos de props con datos internos sin claridad.",
      keyIdeas: [
        "Un componente representa una pieza de interfaz.",
        "Las props son datos que recibe un componente.",
        "El estado cambia cuando ocurre una accion del usuario.",
      ],
      vocabulary: [
        { term: "Componente", definition: "Pieza reutilizable de una interfaz React." },
        { term: "Props", definition: "Datos que un componente recibe desde su padre." },
        { term: "Estado", definition: "Datos internos que pueden cambiar durante la interaccion." },
      ],
      practiceTips: [
        "Separar datos recibidos por props de datos que cambian.",
        "Crear copias nuevas cuando se actualizan listas o objetos.",
        "Pensar que evento dispara cada cambio de interfaz.",
      ],
      quiz: [
        quizItem("Que es un componente en React?", ["Una pieza reutilizable de interfaz.", "Una tabla SQL.", "Un archivo de contrasenas."], 0, "React construye interfaces con componentes."),
        quizItem("Que son las props?", ["Datos que recibe un componente.", "Errores del servidor.", "Columnas de CSS Grid."], 0, "Las props comunican datos hacia un componente."),
        quizItem("Como debe actualizarse una lista en estado?", ["Creando una copia nueva.", "Mutandola sin control.", "Borrando el componente."], 0, "La inmutabilidad ayuda a que React detecte cambios."),
      ],
      exerciseConnection: "El reto representa comportamiento de interfaz como datos testeables.",
    },
    {
      match: ["python", "algoritmos"],
      subject: "Python y pensamiento algoritmico",
      overview: "Python permite resolver problemas con sintaxis clara. Un algoritmo divide una meta en pasos pequenos que podemos probar.",
      successCheck: "La funcion retorna el valor correcto, cubre casos borde y mantiene pasos entendibles.",
      commonMistake: "Resolver solo el ejemplo visible sin pensar en otros datos posibles.",
      keyIdeas: [
        "Python usa indentacion para organizar bloques.",
        "Un algoritmo es una secuencia de pasos para resolver un problema.",
        "Las funciones permiten probar cada idea por separado.",
      ],
      vocabulary: [
        { term: "Indentacion", definition: "Espacios que indican que instrucciones pertenecen a un bloque en Python." },
        { term: "Algoritmo", definition: "Conjunto ordenado de pasos para resolver un problema." },
        { term: "Caso borde", definition: "Situacion extrema o especial que tambien debe funcionar." },
      ],
      practiceTips: [
        "Escribir los pasos en palabras antes de programar.",
        "Probar numeros pequenos y casos extremos.",
        "Cuidar la indentacion y el retorno de la funcion.",
      ],
      quiz: [
        quizItem("Que es un algoritmo?", ["Una lista de pasos para resolver un problema.", "Un color de CSS.", "Una etiqueta HTML."], 0, "Los algoritmos ordenan el pensamiento."),
        quizItem("Que usa Python para marcar bloques?", ["Indentacion", "Llaves obligatorias", "Etiquetas article"], 0, "La indentacion es parte de la sintaxis de Python."),
        quizItem("Por que probar casos borde?", ["Porque ayudan a descubrir errores ocultos.", "Porque reemplazan el codigo.", "Porque hacen mas grande el titulo."], 0, "Un buen algoritmo funciona mas alla del primer ejemplo."),
      ],
      exerciseConnection: "El reto pide convertir un problema en pasos claros y verificables.",
    },
    {
      match: ["http", "backend", "api", "servidor", "rutas", "contratos"],
      subject: "backend, APIs y respuestas HTTP",
      overview: "El backend recibe solicitudes, valida datos, aplica reglas y devuelve respuestas claras. Una API necesita contratos estables para que frontend sepa que esperar.",
      successCheck: "La respuesta incluye status, body y estructura consistente para exito y error.",
      commonMistake: "Devolver datos con formas distintas en cada caso o mezclar validacion con presentacion visual.",
      keyIdeas: [
        "Una API define como se comunican frontend y servidor.",
        "HTTP usa codigos de estado para comunicar el resultado.",
        "Un contrato estable evita confusiones entre cliente y backend.",
      ],
      vocabulary: [
        { term: "Ruta", definition: "Direccion de una accion o recurso en una API." },
        { term: "Status", definition: "Codigo HTTP que indica si una solicitud fue exitosa o fallo." },
        { term: "Body", definition: "Contenido de la respuesta enviada por el servidor." },
      ],
      practiceTips: [
        "Definir primero que entra y que debe responder la API.",
        "Mantener la misma forma de respuesta para casos parecidos.",
        "Separar errores de exito con status claros.",
      ],
      quiz: [
        quizItem("Que comunica un status HTTP?", ["El resultado de una solicitud.", "El color principal de la marca.", "La fuente del titulo."], 0, "Los status ayudan a interpretar la respuesta."),
        quizItem("Que es una API?", ["Una forma acordada de comunicarse con un sistema.", "Una clase CSS.", "Una imagen del logo."], 0, "La API define entradas y salidas."),
        quizItem("Por que importa el contrato de una API?", ["Porque frontend necesita saber que estructura recibira.", "Porque elimina la base de datos.", "Porque cambia el idioma del navegador."], 0, "Los contratos evitan respuestas ambiguas."),
      ],
      exerciseConnection: "El reto practica estructuras de respuesta o reglas del servidor.",
    },
    {
      match: ["validacion", "seguridad", "permisos", "roles"],
      subject: "validacion, seguridad y permisos",
      overview: "Validar protege la aplicacion de datos incompletos o incorrectos. Los permisos deciden quien puede hacer una accion segun rol o propiedad del recurso.",
      successCheck: "La regla permite acciones validas, bloquea casos incorrectos y no expone datos sensibles.",
      commonMistake: "Confiar en que todos los datos llegan bien o permitir acciones sin revisar el usuario.",
      keyIdeas: [
        "Validar es revisar datos antes de usarlos.",
        "Un rol define permisos generales de un usuario.",
        "Los datos sensibles no deben enviarse al cliente.",
      ],
      vocabulary: [
        { term: "Validacion", definition: "Revision de datos antes de aceptarlos." },
        { term: "Rol", definition: "Tipo de usuario con permisos especificos." },
        { term: "Permiso", definition: "Regla que autoriza o bloquea una accion." },
      ],
      practiceTips: [
        "Revisar campos obligatorios antes de guardar.",
        "Comprobar rol y propietario antes de editar o borrar.",
        "Quitar claves sensibles de respuestas publicas.",
      ],
      quiz: [
        quizItem("Para que sirve validar datos?", ["Para evitar datos incompletos o peligrosos.", "Para dibujar un logo.", "Para crear columnas CSS."], 0, "La validacion protege la logica."),
        quizItem("Que define un rol?", ["Permisos generales de un usuario.", "El color del boton.", "El nombre del archivo."], 0, "Los roles ayudan a autorizar acciones."),
        quizItem("Que dato no deberia enviarse al cliente?", ["passwordHash o token secreto.", "Nombre publico.", "Titulo de una tarea."], 0, "Los secretos deben quedarse en el servidor."),
      ],
      exerciseConnection: "El reto comprueba si una accion o dato cumple reglas de seguridad.",
    },
    {
      match: ["base de datos", "modelos", "consultas", "agregaciones", "dashboard"],
      subject: "base de datos, modelos y consultas",
      overview: "Una base de datos guarda informacion para usarla despues. Los modelos describen entidades y las consultas permiten buscar, filtrar, ordenar y resumir datos.",
      successCheck: "La consulta devuelve solo los datos necesarios, con filtros correctos y metricas precisas.",
      commonMistake: "Mezclar datos no relacionados, olvidar identificadores o contar elementos sin filtrar por estado.",
      keyIdeas: [
        "Un modelo describe una entidad y sus campos.",
        "Una relacion conecta entidades, como curso y lecciones.",
        "Una agregacion resume datos para reportes o dashboards.",
      ],
      vocabulary: [
        { term: "Modelo", definition: "Definicion de una entidad con sus campos." },
        { term: "Consulta", definition: "Pedido de datos a una base de datos o coleccion." },
        { term: "Agregacion", definition: "Calculo resumido, como contar o sumar por categoria." },
      ],
      practiceTips: [
        "Identificar la entidad principal antes de consultar.",
        "Usar id para encontrar registros especificos.",
        "Revisar que los conteos coincidan con el filtro pedido.",
      ],
      quiz: [
        quizItem("Que describe un modelo de datos?", ["Una entidad y sus campos.", "Una fuente tipografica.", "Un color hexadecimal."], 0, "Los modelos ordenan la informacion."),
        quizItem("Para que sirve una consulta?", ["Para obtener datos segun una condicion.", "Para cambiar una imagen.", "Para reemplazar HTML."], 0, "Las consultas buscan y filtran informacion."),
        quizItem("Que es una agregacion?", ["Un resumen como contar o sumar datos.", "Un boton de login.", "Una etiqueta h1."], 0, "Las agregaciones alimentan dashboards y metricas."),
      ],
      exerciseConnection: "El reto modela, busca o resume informacion como lo haria una app real.",
    },
    {
      match: ["proyecto", "integrador", "presentacion", "kanban", "final"],
      subject: "proyecto integrador y presentacion de producto",
      overview: "Un proyecto integrador une interfaz, logica, datos y explicacion. La meta es crear algo funcional y poder contar que problema resuelve.",
      successCheck: "El proyecto tiene una regla clara, datos consistentes y una presentacion simple de resultados.",
      commonMistake: "Construir piezas sueltas sin explicar como se conectan en una experiencia completa.",
      keyIdeas: [
        "Un proyecto combina varias habilidades aprendidas.",
        "Las metricas muestran avance y resultado.",
        "Presentar tambien es explicar decisiones y aprendizajes.",
      ],
      vocabulary: [
        { term: "Integracion", definition: "Union de varias piezas para que funcionen juntas." },
        { term: "Metrica", definition: "Dato que resume avance o resultado." },
        { term: "Demo", definition: "Presentacion corta de como funciona el proyecto." },
      ],
      practiceTips: [
        "Definir que problema resuelve el proyecto.",
        "Probar el flujo completo, no solo una funcion.",
        "Preparar una explicacion breve de decisiones tecnicas.",
      ],
      quiz: [
        quizItem("Que busca un proyecto integrador?", ["Unir varias habilidades en una app funcional.", "Memorizar un solo comando.", "Evitar mostrar resultados."], 0, "Integra frontend, logica y datos."),
        quizItem("Para que sirve una metrica?", ["Para resumir avance o resultado.", "Para cerrar etiquetas HTML.", "Para cambiar roles sin permiso."], 0, "Las metricas ayudan a evaluar el proyecto."),
        quizItem("Que debe incluir una demo?", ["Funcionamiento y explicacion clara.", "Solo codigo sin contexto.", "Un error sin revisar."], 0, "La presentacion comunica el valor del proyecto."),
      ],
      exerciseConnection: "El reto construye una pieza que ayuda a completar o explicar un producto.",
    },
  ];

  const prioritySubjects = [
    "Python y pensamiento algoritmico",
    "validacion, seguridad y permisos",
    "base de datos, modelos y consultas",
    "proyecto integrador y presentacion de producto",
    "backend, APIs y respuestas HTTP",
    "React, componentes, props y estado",
    "listas, arrays y recorrido de colecciones",
    "objetos, diccionarios y datos estructurados",
    "condicionales y toma de decisiones",
    "funciones, variables y logica en JavaScript",
    "CSS, clases y layout visual",
    "HTML semantico y estructura de contenido",
  ];
  const selectedProfile = prioritySubjects
    .map((subject) => profiles.find((profile) => profile.subject === subject))
    .find((profile) => profile?.match.some((keyword) => text.includes(keyword)));

  return selectedProfile ?? {
    subject: "pensamiento computacional aplicado",
    overview: "El tema se trabaja con problemas pequenos para entender una idea, practicarla y luego aplicarla en proyectos reales.",
    successCheck: "La solucion es clara, pasa las pruebas y puede explicarse con palabras simples.",
    commonMistake: "Resolver sin leer completo el enunciado o no comprobar el resultado esperado.",
    keyIdeas: [
      "Identificar entradas, proceso y salida.",
      "Dividir el problema en pasos pequenos.",
      "Probar y corregir con ayuda de los tests.",
    ],
    vocabulary: [
      { term: "Entrada", definition: "Dato inicial que recibe el problema." },
      { term: "Proceso", definition: "Pasos para transformar la entrada." },
      { term: "Salida", definition: "Resultado final esperado." },
    ],
    practiceTips: [
      "Leer el enunciado antes de escribir.",
      "Resolver el caso simple primero.",
      "Comparar esperado contra obtenido.",
    ],
    quiz: [
      quizItem("Que conviene identificar primero?", ["Entradas, proceso y salida.", "Solo el color de la pagina.", "El tamano del monitor."], 0, "Eso ordena la solucion."),
      quizItem("Que hacen los tests?", ["Comparan tu respuesta con un resultado esperado.", "Escriben el codigo por ti.", "Cambian el nombre de la funcion."], 0, "Los tests validan comportamiento."),
      quizItem("Que ayuda a corregir un error?", ["Leer esperado y obtenido.", "Ignorar el mensaje.", "Cambiar todo sin pensar."], 0, "Comparar revela la diferencia."),
    ],
    exerciseConnection: "El reto usa una idea concreta para resolver un problema verificable.",
  };
}

function normalizeTopic(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function quizItem(question, options, answerIndex, explanation) {
  return { question, options, answerIndex, explanation };
}

function buildPracticeExercises(lessonId, language, context = "") {
  const base = lessonId.replace(/[^a-zA-Z0-9]+/g, "_");

  if (language === "HTML") {
    return buildHtmlPracticeExercises(lessonId);
  }

  if (language === "CSS") {
    return buildCssPracticeExercises(lessonId);
  }

  if (language === "PYTHON") {
    return [
      py(
        `${lessonId}-practica-contar`,
        "Práctica: contar elementos",
        `Crea contar_${base}(items), que retorne cuántos elementos tiene la lista.`,
        `def contar_${base}(items):\n    return 0`,
        `result = contar_${base}(['a', 'b', 'c'])`,
        "3",
        `result = contar_${base}([])`,
        "0",
      ),
      py(
        `${lessonId}-practica-primero`,
        "Práctica: primer valor",
        `Crea primero_${base}(items), que retorne el primer elemento de la lista o None si está vacía.`,
        `def primero_${base}(items):\n    return None`,
        `result = primero_${base}([8, 9, 10])`,
        "8",
        `result = primero_${base}([])`,
        "None",
      ),
      py(
        `${lessonId}-practica-estado`,
        "Práctica: estado de lista",
        `Crea estado_${base}(items), que retorne 'vacia' si la lista no tiene elementos y 'lista' si tiene al menos uno.`,
        `def estado_${base}(items):\n    return ""`,
        `result = estado_${base}([1])`,
        "lista",
        `result = estado_${base}([])`,
        "vacia",
      ),
      py(
        `${lessonId}-practica-sumar`,
        "Práctica: sumar puntos",
        `Crea sumar_${base}(puntos), que retorne la suma de todos los números de la lista.`,
        `def sumar_${base}(puntos):\n    return 0`,
        `result = sumar_${base}([2, 3, 5])`,
        "10",
        `result = sumar_${base}([])`,
        "0",
      ),
    ];
  }

  const camel = toCamel(base);
  const normalizedContext = normalizeTopic(context);

  if (/(html|css|etiqueta|semantica|layout|grid|estilo)/.test(normalizedContext)) {
    return buildMarkupAndStylePracticeExercises(lessonId, camel, normalizedContext);
  }

  return [
    js(
      `${lessonId}-practica-contar`,
      "Práctica: contar elementos",
      `Crea contar${camel}(items), que retorne cuántos elementos tiene el array.`,
      `function contar${camel}(items) {\n  return 0;\n}`,
      `contar${camel}(['a', 'b', 'c'])`,
      "3",
      `contar${camel}([])`,
      "0",
    ),
    js(
      `${lessonId}-practica-primero`,
      "Práctica: primer valor",
      `Crea primero${camel}(items), que retorne el primer elemento del array o null si está vacío.`,
      `function primero${camel}(items) {\n  return null;\n}`,
      `primero${camel}([8, 9, 10])`,
      "8",
      `primero${camel}([])`,
      "null",
    ),
    js(
      `${lessonId}-practica-estado`,
      "Práctica: estado de array",
      `Crea estado${camel}(items), que retorne 'vacio' si el array no tiene elementos y 'listo' si tiene al menos uno.`,
      `function estado${camel}(items) {\n  return '';\n}`,
      `estado${camel}([1])`,
      "listo",
      `estado${camel}([])`,
      "vacio",
    ),
    js(
      `${lessonId}-practica-sumar`,
      "Práctica: sumar puntos",
      `Crea sumar${camel}(puntos), que retorne la suma de todos los números del array.`,
      `function sumar${camel}(puntos) {\n  return 0;\n}`,
      `sumar${camel}([2, 3, 5])`,
      "10",
      `sumar${camel}([])`,
      "0",
    ),
  ];
}

function buildHtmlPracticeExercises(lessonId) {
  return [
    html(
      `${lessonId}-practica-contar`,
      "Práctica: encabezado de sección",
      "Escribe un encabezado h2 con el texto Cursos.",
      "<h2></h2>",
      "Marcado HTML",
      "<h2>Cursos</h2>",
    ),
    html(
      `${lessonId}-practica-primero`,
      "Práctica: enlace HTML",
      "Escribe un enlace que muestre Inicio y apunte a /.",
      "<a href=\"\"></a>",
      "Marcado HTML",
      "<a href=\"/\">Inicio</a>",
    ),
    html(
      `${lessonId}-practica-estado`,
      "Práctica: imagen accesible",
      "Escribe una imagen con src /logo.png y texto alternativo Logo CIAD.",
      "<img src=\"\" alt=\"\">",
      "Marcado HTML",
      "<img src=\"/logo.png\" alt=\"Logo CIAD\">",
    ),
    html(
      `${lessonId}-practica-sumar`,
      "Práctica: sección semántica",
      "Escribe una section con un h2 HTML y un parrafo Etiquetas.",
      "<section>\n  \n</section>",
      "Marcado HTML",
      "<section><h2>HTML</h2><p>Etiquetas</p></section>",
    ),
  ];
}

function buildCssPracticeExercises(lessonId) {
  return [
    css(
      `${lessonId}-practica-contar`,
      "Práctica: color de texto",
      "Escribe una regla .subtitle que pinte el texto de color green.",
      ".subtitle {\n  \n}",
      "Reglas CSS",
      ".subtitle{color:green;}",
    ),
    css(
      `${lessonId}-practica-primero`,
      "Práctica: espacio interior",
      "Escribe una regla .card con padding de 16px.",
      ".card {\n  \n}",
      "Reglas CSS",
      ".card{padding:16px;}",
    ),
    css(
      `${lessonId}-practica-estado`,
      "Práctica: botón visual",
      "Escribe una regla button con fondo blue y border-radius de 8px.",
      "button {\n  \n}",
      "Reglas CSS",
      "button{background:blue;border-radius:8px;}",
    ),
    css(
      `${lessonId}-practica-sumar`,
      "Práctica: columnas responsivas",
      "Escribe una regla .cards con display grid y dos columnas iguales.",
      ".cards {\n  \n}",
      "Reglas CSS",
      ".cards{display:grid;grid-template-columns:repeat(2,1fr);}",
    ),
  ];
}

function buildMarkupAndStylePracticeExercises(lessonId, camel, context) {
  const isCssLesson = /(css|layout|grid|estilo|clase|espaciado)/.test(context);

  if (isCssLesson) {
    return [
      js(
        `${lessonId}-practica-contar`,
        "Práctica: color de texto",
        `Crea colorTexto${camel}(selector, color), que retorne una regla CSS con la propiedad color.`,
        `function colorTexto${camel}(selector, color) {\n  return '';\n}`,
        `colorTexto${camel}('.titulo', 'purple')`,
        ".titulo{color:purple;}",
        `colorTexto${camel}('p', '#333')`,
        "p{color:#333;}",
      ),
      js(
        `${lessonId}-practica-primero`,
        "Práctica: espacio interior",
        `Crea padding${camel}(selector, px), que retorne una regla CSS de padding en píxeles.`,
        `function padding${camel}(selector, px) {\n  return '';\n}`,
        `padding${camel}('.card', 16)`,
        ".card{padding:16px;}",
        `padding${camel}('main', 24)`,
        "main{padding:24px;}",
      ),
      js(
        `${lessonId}-practica-estado`,
        "Práctica: botón visual",
        `Crea boton${camel}(background), que retorne CSS para un botón con fondo y borde redondeado.`,
        `function boton${camel}(background) {\n  return '';\n}`,
        `boton${camel}('#2563eb')`,
        "button{background:#2563eb;border-radius:8px;}",
        `boton${camel}('green')`,
        "button{background:green;border-radius:8px;}",
      ),
      js(
        `${lessonId}-practica-sumar`,
        "Práctica: columnas responsivas",
        `Crea columnas${camel}(cantidad), que retorne una regla grid con la cantidad de columnas recibida.`,
        `function columnas${camel}(cantidad) {\n  return '';\n}`,
        `columnas${camel}(3)`,
        "display:grid;grid-template-columns:repeat(3,1fr);",
        `columnas${camel}(2)`,
        "display:grid;grid-template-columns:repeat(2,1fr);",
      ),
    ];
  }

  return [
    js(
      `${lessonId}-practica-contar`,
      "Práctica: encabezado de sección",
      `Crea encabezado${camel}(texto), que retorne un h2 con el texto recibido.`,
      `function encabezado${camel}(texto) {\n  return '';\n}`,
      `encabezado${camel}('Cursos')`,
      "<h2>Cursos</h2>",
      `encabezado${camel}('Noticias')`,
      "<h2>Noticias</h2>",
    ),
    js(
      `${lessonId}-practica-primero`,
      "Práctica: enlace HTML",
      `Crea enlace${camel}(texto, url), que retorne una etiqueta a con href y contenido.`,
      `function enlace${camel}(texto, url) {\n  return '';\n}`,
      `enlace${camel}('Inicio', '/')`,
      "<a href=\"/\">Inicio</a>",
      `enlace${camel}('Cursos', '/cursos')`,
      "<a href=\"/cursos\">Cursos</a>",
    ),
    js(
      `${lessonId}-practica-estado`,
      "Práctica: imagen accesible",
      `Crea imagen${camel}(src, alt), que retorne una etiqueta img con src y alt.`,
      `function imagen${camel}(src, alt) {\n  return '';\n}`,
      `imagen${camel}('/logo.png', 'Logo CIAD')`,
      "<img src=\"/logo.png\" alt=\"Logo CIAD\">",
      `imagen${camel}('/curso.png', 'Curso')`,
      "<img src=\"/curso.png\" alt=\"Curso\">",
    ),
    js(
      `${lessonId}-practica-sumar`,
      "Práctica: sección semántica",
      `Crea seccion${camel}(titulo, contenido), que retorne section con h2 y p.`,
      `function seccion${camel}(titulo, contenido) {\n  return '';\n}`,
      `seccion${camel}('HTML', 'Etiquetas')`,
      "<section><h2>HTML</h2><p>Etiquetas</p></section>",
      `seccion${camel}('CSS', 'Estilos')`,
      "<section><h2>CSS</h2><p>Estilos</p></section>",
    ),
  ];
}

function toCamel(value) {
  return value
    .split("_")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

function py(slug, title, prompt, starterCode, input, expected, hiddenInput, hiddenExpected) {
  return exercise({
    slug,
    title,
    prompt,
    starterCode,
    input,
    expected,
    hiddenInput,
    hiddenExpected,
    language: "PYTHON",
  });
}

function js(slug, title, prompt, starterCode, input, expected, hiddenInput, hiddenExpected) {
  return exercise({
    slug,
    title,
    prompt,
    starterCode,
    input,
    expected,
    hiddenInput,
    hiddenExpected,
    language: "JAVASCRIPT",
  });
}

function html(slug, title, prompt, starterCode, input, expected) {
  return exercise({
    slug,
    title,
    prompt,
    starterCode,
    input,
    expected,
    hiddenInput: input,
    hiddenExpected: expected,
    language: "HTML",
  });
}

function css(slug, title, prompt, starterCode, input, expected) {
  return exercise({
    slug,
    title,
    prompt,
    starterCode,
    input,
    expected,
    hiddenInput: input,
    hiddenExpected: expected,
    language: "CSS",
  });
}

function exercise(data) {
  const hints =
    data.language === "HTML"
      ? [
          "Escribe etiquetas HTML directamente; no necesitas function, return ni JavaScript.",
          "Revisa que cada etiqueta de apertura tenga su cierre cuando corresponde.",
          "Compara el contenido y los atributos con el resultado esperado.",
        ]
      : data.language === "CSS"
        ? [
            "Escribe reglas CSS directamente; no necesitas function, return ni JavaScript.",
            "Comprueba que el selector y cada propiedad coincidan con el ejercicio.",
            "No olvides los dos puntos entre propiedad y valor, y el punto y coma final.",
          ]
      : [
          "Lee el nombre exacto de la funcion y los parametros del enunciado.",
          "Compara tu retorno con el valor esperado del test visible.",
          "Resuelve primero el caso simple; despues ajusta bordes como listas vacias o datos faltantes.",
        ];

  return {
    ...data,
    difficulty: data.slug.includes("kanban") || data.slug.includes("final") ? "MEDIUM" : "EASY",
    hints,
    referenceCode: null,
  };
}
