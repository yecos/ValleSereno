// Datos: npcs. Extraído sin cambios de lógica del bundle original.

const Bl = [
  {
    id: "ernesto",
    n: "Don Ernesto",
    home: [44, 6],
    r: 3,
    likes: ["huevo", "leche", "lecheB", "lecheO", "pastel"],
    hates: ["cebolla"],
    l: [
      [
        "Bienvenido al pueblo. Soy Ernesto, el alcalde. El ayuntamiento abre de 9:00 a 17:00.",
        "Tu abuelo fue el mejor granjero que tuvo este valle.",
      ],
      [
        "Cada vez se ve mejor tu granja. El pueblo lo nota.",
        "En el ayuntamiento puedes encargar ampliaciones para tu casa.",
      ],
      [
        "Eres parte de la familia de Valle Sereno. Tu abuelo estaría orgulloso.",
        "Me alegra verte todos los días por la plaza.",
      ],
    ],
    sched: [
      { d: [0, 1, 2, 3, 4], h: [9, 17], at: [46, 5] },
      { d: [5], h: [10, 16], at: [43, 7] },
      { d: [6], h: [10, 12], at: [72, 6] },
      { d: [4, 5], h: [18, 21], at: [60, 10] },
    ],
  },
  {
    id: "lucia",
    n: "Lucía",
    home: [32, 7],
    r: 3,
    likes: ["tomate", "nabo", "berenjena", "pastel"],
    hates: ["pezS"],
    l: [
      [
        "Hola, soy Lucía. Me encantan las flores… y los tomates bien rojos.",
        "¿Viste las flores de la plaza? Las sembré yo.",
      ],
      [
        "Siempre que pasas me alegras el día.",
        "En primavera hacemos el Festival de las Flores. ¡No faltes!",
      ],
      ["Contigo el tiempo se pasa volando.", "Guardé una flor para ti en mi ventana."],
    ],
    sched: [
      { d: [6], h: [10, 12], at: [71, 7] },
      { h: [9, 12], nw: 1, at: [40, 6] },
      { h: [13, 18], at: [32, 6] },
    ],
  },
  {
    id: "tomas",
    n: "Tomás",
    home: [46, 14],
    r: 4,
    likes: ["pezM", "pezL", "papa"],
    hates: ["lana"],
    l: [
      ["Soy Tomás. El río es mi oficina.", "Los peces grandes pican más cuando llueve."],
      [
        "Hoy el agua está tranquila. Buen día para pescar.",
        "Si ves la boya hundirse, ¡tira rápido!",
      ],
      [
        "Eres buen compañero de pesca. Eso dice mucho de alguien.",
        "Un día te llevo a mi lugar secreto del río.",
      ],
    ],
    sched: [
      { w: "lluvia", h: [12, 20], at: [61, 11] },
      { d: [2], h: [8, 16], s: "beach", at: [20, 9] },
      { h: [6, 17], at: [46, 14] },
    ],
  },
  {
    id: "marta",
    n: "Marta",
    home: [30, 5],
    r: 2,
    likes: ["oro", "plata", "batata"],
    hates: ["nabo"],
    l: [
      [
        "Soy Marta, la herrera. Tráeme mineral y mejoro tus herramientas.",
        "El cobre sale de las rocas. La plata es más rara, y el oro… casi un milagro.",
      ],
      [
        "Tus herramientas ya tienen marcas de trabajo honesto.",
        "Rompe rocas en la cantera: se reponen cada día.",
      ],
      ["Te forjaría lo que me pidieras.", "Pocas personas entienden el fuego como tú y yo."],
    ],
    sched: [
      { d: [0, 1, 2, 3, 4, 5], h: [9, 17], at: [30, 5] },
      { d: [3, 4, 5], h: [18, 21], at: [61, 10] },
    ],
  },
  {
    id: "julian",
    n: "Julián",
    home: [35, 5],
    r: 2,
    likes: ["maiz", "zanahoria", "lana", "lanaF"],
    hates: ["pezS"],
    l: [
      [
        "Soy Julián. Vendo vacas, ovejas y forraje.",
        "Un animal feliz da la mejor leche. Aliméntalo y acarícialo cada día.",
      ],
      [
        "Tus animales te van a querer mucho, ya verás.",
        "El forraje se pone en el comedero del potrero.",
      ],
      [
        "Cuando quieras, te enseño a cuidar terneros.",
        "Eres de los míos: gente de campo de verdad.",
      ],
    ],
    sched: [
      { d: [6], h: [10, 15], s: "hill", at: [20, 12] },
      { h: [9, 17], at: [35, 5] },
    ],
  },
  {
    id: "gloria",
    n: "Gloria",
    home: [59, 5],
    r: 2,
    likes: ["pan", "fresa", "huevo"],
    hates: ["pezS"],
    sched: [
      { d: [6], h: [10, 12], at: [70, 7] },
      { d: [0, 1, 2, 3, 4, 5], h: [9, 17], at: [59, 5] },
    ],
    l: [
      [
        "Bienvenido a Abarrotes Gloria. Tengo pan fresco y semillas que no consigues en otro lado.",
        "Si me compras temprano, el pan todavía está tibio.",
      ],
      [
        "Ya eres de mis clientes fijos. Te guardo lo mejor.",
        "¿Probaste la piña? Tarda, pero vale cada moneda.",
      ],
      ["Contigo da gusto abrir la tienda cada mañana.", "Si algún día te falta algo, solo dime."],
    ],
  },
  {
    id: "andres",
    n: "Dr. Andrés",
    home: [64, 5],
    r: 2,
    likes: ["hierba", "tonico", "pezM"],
    hates: ["pastel"],
    sched: [
      { d: [6], h: [10, 14], s: "beach", at: [14, 7] },
      { d: [4], h: [18, 21], at: [59, 11] },
      { h: [9, 16], at: [64, 5] },
    ],
    l: [
      [
        "Soy el doctor del pueblo. Si te sientes cansado, pasa a la clínica para una revisión.",
        "El cansancio se acumula. Dormir temprano es la mejor medicina.",
      ],
      [
        "Te veo con mejor color que cuando llegaste.",
        "Las hierbas de la colina tienen propiedades curativas.",
      ],
      [
        "Eres de las personas más sanas del valle, y eso me alegra.",
        "Gracias por cuidarte. Me haces el trabajo fácil.",
      ],
    ],
  },
  {
    id: "elena",
    n: "Elena",
    home: [65, 6],
    r: 2,
    likes: ["florLuna", "fresa", "jugo"],
    hates: ["hongo"],
    sched: [
      { d: [0, 1, 2, 3, 4, 5], h: [9, 16], at: [65, 6] },
      { h: [17, 20], nw: 1, at: [45, 11] },
    ],
    l: [
      [
        "Soy Elena, la enfermera. Ayudo al doctor Andrés en la clínica.",
        "Toma mucha agua cuando trabajes al sol.",
      ],
      [
        "Me gusta caminar por la plaza al atardecer.",
        "Las flores de luna crecen en la colina en primavera.",
      ],
      ["Hablar contigo es lo mejor de mi día.", "¿Vamos juntos a ver los fuegos este verano?"],
    ],
  },
  {
    id: "ines",
    n: "Doña Inés",
    home: [60, 10],
    r: 2,
    likes: ["papa", "tomate", "uva"],
    hates: ["lana"],
    sched: [
      { h: [10, 14], at: [58, 5] },
      { h: [17, 23], at: [60, 10] },
    ],
    l: [
      [
        "La taberna El Fogón abre de 17 a 23. Mi sopa levanta a cualquiera.",
        "Por las mañanas hago mercado donde Gloria.",
      ],
      [
        "Si me traes papas buenas, la sopa queda mejor.",
        "Mi hija Valentina siempre pregunta por ti.",
      ],
      ["Aquí siempre tendrás un plato caliente, mijo.", "Eres como de la familia."],
    ],
  },
  {
    id: "valentina",
    n: "Valentina",
    home: [62, 10],
    r: 3,
    likes: ["florLuna", "pastel", "fresa"],
    hates: ["hongo"],
    sched: [
      { d: [0, 2, 4], h: [10, 14], nw: 1, s: "hill", at: [15, 10] },
      { h: [15, 17], at: [80, 6] },
      { h: [17, 22], at: [62, 10] },
    ],
    l: [
      [
        "Hola, soy Valentina. Ayudo a mi mamá en la taberna.",
        "Me escapo a la colina a buscar flores cuando puedo.",
      ],
      [
        "¿Sabías que en la colina hay una mina? Da un poco de miedo.",
        "Me encanta leer en la biblioteca.",
      ],
      [
        "Cuando estás aquí, el pueblo se siente distinto.",
        "¿Me acompañas a la colina algún día?",
      ],
    ],
  },
  {
    id: "ramiro",
    n: "Padre Ramiro",
    home: [73, 6],
    r: 2,
    likes: ["pan", "uva", "leche"],
    hates: ["trufa"],
    sched: [{ h: [8, 18], at: [73, 6] }],
    l: [
      [
        "Bienvenido a la iglesia, hijo. Aquí siempre hay paz.",
        "Cuentan que una diosa vive en un lago de la colina.",
      ],
      [
        "Tu trabajo honesto es una forma de oración.",
        "La Noche de Estrellas es mi festival favorito.",
      ],
      ["Bendito el día en que llegaste al valle.", "Siempre rezo por tu cosecha."],
    ],
  },
  {
    id: "clara",
    n: "Clara",
    home: [80, 5],
    r: 2,
    likes: ["cafe", "concha", "florLuna"],
    hates: ["pezS"],
    sched: [
      { d: [1, 2, 3, 4, 5, 6], h: [10, 17], at: [80, 5] },
      { d: [0], h: [10, 15], nw: 1, s: "hill", at: [28, 12] },
    ],
    l: [
      [
        "Soy Clara, la bibliotecaria. Los lunes cierro y salgo a la colina.",
        "En la biblioteca hay libros sobre cultivos, animales y la historia del valle.",
      ],
      [
        "Me alegra ver a alguien que lee de verdad.",
        "El libro del abuelo del valle es mi favorito.",
      ],
      [
        "Podría hablar contigo horas, como en un buen libro.",
        "Te guardé un rincón en la biblioteca.",
      ],
    ],
  },
  {
    id: "gonzalo",
    n: "Gonzalo",
    home: [68, 10],
    r: 2,
    likes: ["madera", "cafe", "plato"],
    hates: ["nabo"],
    sched: [
      { d: [6], h: [9, 13], s: "hill", at: [18, 8] },
      { h: [9, 17], at: [68, 10] },
    ],
    l: [
      [
        "Soy Gonzalo, el carpintero. Con madera y plata te amplío lo que quieras.",
        "Los domingos subo a la colina a buscar buena madera.",
      ],
      [
        "Tu gallinero se puede agrandar. Pásate por el taller.",
        "Una buena casa se construye tabla por tabla.",
      ],
      [
        "Eres trabajador como pocos. Me recuerdas a mí de joven.",
        "Te haría una casa de reyes si me lo pidieras.",
      ],
    ],
  },
  {
    id: "samuel",
    n: "Samuel",
    home: [69, 11],
    r: 2,
    likes: ["coral", "pina", "maiz"],
    hates: ["hierba"],
    sched: [
      { d: [5, 6], h: [10, 16], nw: 1, s: "beach", at: [25, 8] },
      { h: [9, 17], at: [69, 11] },
    ],
    l: [
      [
        "Soy Samuel, aprendiz de Gonzalo. Los fines de semana me voy a la playa.",
        "Algún día voy a construir un muelle en la playa.",
      ],
      [
        "¿Viste el coral de la playa en verano? Es increíble.",
        "Gonzalo es estricto, pero aprendo mucho.",
      ],
      [
        "Eres el mejor amigo que he tenido en el valle.",
        "Cuando haga mi muelle, tú serás el primero en estrenarlo.",
      ],
    ],
  },
  {
    id: "carmen",
    n: "Abuela Carmen",
    home: [41, 8],
    r: 2,
    likes: ["pastel", "sopa", "hierba"],
    hates: ["coral"],
    sched: [
      { h: [9, 12], nw: 1, at: [41, 8] },
      { h: [13, 17], nw: 1, at: [67, 12] },
    ],
    l: [
      [
        "Ay, mijo, conocí a tu abuelo cuando éramos jóvenes. Bailaba muy mal.",
        "Siéntate un rato conmigo, que el sol está rico.",
      ],
      [
        "Tu abuelo estaría orgulloso de ti, te lo digo yo.",
        "Cuando llueve no salgo; me duelen las rodillas.",
      ],
      ["Eres un nieto para mí también.", "Te tejí unas medias. Bueno, todavía me falta una."],
    ],
  },
  {
    id: "pablo",
    n: "Pablo",
    home: [44, 12],
    r: 3,
    likes: ["concha", "fresa", "huevo"],
    hates: ["pimiento"],
    sched: [
      { w: "lluvia", h: [10, 17], at: [80, 6] },
      { h: [10, 13], nw: 1, at: [44, 12] },
      { h: [14, 18], nw: 1, at: [70, 12] },
    ],
    l: [
      [
        "¡Hola! Soy Pablo. ¿Juegas conmigo?",
        "Cuando llueve me voy a la biblioteca a ver dibujos.",
      ],
      [
        "¡Encontré una concha en la playa! ¿Quieres verla?",
        "¿Es verdad que tienes un caballo? ¡Qué envidia!",
      ],
      ["¡Eres mi mejor amigo grande!", "Cuando sea grande quiero ser granjero como tú."],
    ],
  },
];


export const npcs = Bl;
