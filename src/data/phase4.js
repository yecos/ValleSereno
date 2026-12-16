// Datos: phase4. Extraído sin cambios de lógica del bundle original.

const Hi = {
  leche: ["leche", "lecheB", "lecheO"],
  pezM: ["pezM", "pezL"],
  pezS: ["pezS", "pezM", "pezL"],
};

const Bi = [
  {
    id: "ensalada",
    n: "Ensalada fresca",
    in: ["pepino", "tomate"],
    eat: 30,
    sell: 120,
    col: "#5ab84a",
    known: !0,
  },
  {
    id: "tortilla",
    n: "Tortilla de cebolla",
    in: ["huevo", "cebolla"],
    eat: 35,
    sell: 140,
    col: "#f3cc3a",
    known: !0,
  },
  {
    id: "jugoT",
    n: "Jugo de tomate",
    in: ["tomate"],
    eat: 20,
    sell: 80,
    col: "#e8414a",
    known: !0,
    cup: !0,
  },
  { id: "palomitas", n: "Palomitas", in: ["maiz"], eat: 15, sell: 70, col: "#fff4c8", known: !0 },
  { id: "pureP", n: "Puré de papa", in: ["papa", "leche"], eat: 35, sell: 150, col: "#f2e2b0" },
  { id: "batataA", n: "Batata asada", in: ["batata"], eat: 30, sell: 120, col: "#c8602a" },
  {
    id: "sopaV",
    n: "Sopa de verduras",
    in: ["nabo", "zanahoria", "papa"],
    eat: 45,
    sell: 200,
    col: "#ef8a2a",
    bowl: !0,
  },
  {
    id: "mermelada",
    n: "Mermelada de uva",
    in: ["uva"],
    eat: 25,
    sell: 160,
    col: "#7a3a9a",
    cup: !0,
  },
  {
    id: "te",
    n: "Té de hierbas",
    in: ["hierba", "hierbaRoja"],
    eat: 30,
    sell: 100,
    col: "#8ab84a",
    cup: !0,
    fat: 25,
  },
  {
    id: "pezAsado",
    n: "Pescado asado",
    in: ["pezM", "hierba"],
    eat: 50,
    sell: 260,
    col: "#9ab0c8",
  },
  {
    id: "pinaD",
    n: "Batido de piña",
    in: ["pina", "leche"],
    eat: 40,
    sell: 300,
    col: "#ffd25a",
    cup: !0,
  },
  {
    id: "curry",
    n: "Curry de verduras",
    in: ["berenjena", "pimiento", "cebolla"],
    eat: 60,
    sell: 380,
    col: "#c8902a",
    bowl: !0,
  },
  {
    id: "pastelF",
    n: "Pastel de fresa",
    in: ["fresa", "huevo", "leche"],
    eat: 60,
    sell: 400,
    col: "#ff8ab8",
  },
  {
    id: "hongoS",
    n: "Salteado de hongos",
    in: ["hongo", "trufa"],
    eat: 55,
    sell: 450,
    col: "#8a6a4a",
  },
  {
    id: "estofado",
    n: "Estofado de mar",
    in: ["pezM", "papa", "zanahoria"],
    eat: 80,
    sell: 600,
    col: "#d86a3a",
    bowl: !0,
  },
];

const Ii = [
  "El alcalde Ernesto anunció que este año habrá más flores en la plaza.",
  "Pescadores reportan peces enormes en el río después de las lluvias.",
  "Se busca: el gato de la abuela Carmen. Responde al nombre de Bigotes.",
  "Gonzalo y Samuel terminaron un banco nuevo para la plaza.",
  "La biblioteca recibió libros nuevos sobre el cuidado de animales.",
  "Vecinos aseguran haber visto pequeños duendes en la colina al amanecer.",
  "Dicen que si lanzas una ofrenda al lago de la colina, algo responde.",
  "La herrera Marta recuerda que en la mina profunda hay herramientas antiguas… y malditas.",
  "La taberna El Fogón estrena sopa de temporada esta semana.",
  "Expertos recomiendan regar temprano: el sol de mediodía evapora el agua.",
];

const Ni = [
  "Corazones del Valle, capítulo 1: Rosalinda llega al pueblo con una maleta y un secreto.",
  "Capítulo 2: Don Federico descubre que Rosalinda es la nieta perdida del dueño de la hacienda.",
  "Capítulo 3: El capataz Ramón se enamora de Rosalinda, pero ella ama al poeta del pueblo.",
  "Capítulo 4: ¡Tormenta en la hacienda! Rosalinda salva a los caballos ella sola.",
  "Capítulo 5: El poeta escribe una carta… que nunca llega. ¿Quién la escondió?",
  "Capítulo 6: Doña Clemencia confiesa que ella escondió la carta. Todos lloran.",
  "Capítulo 7: Rosalinda pierde la memoria tras caerse de un caballo. Clásico.",
  "Capítulo 8: Ramón cuida a Rosalinda día y noche. El poeta se va a la ciudad.",
  "Capítulo 9: Rosalinda recupera la memoria al oler unas flores silvestres.",
  "Capítulo 10: Aparece un gemelo malvado. Nadie lo esperaba. Bueno, todos lo esperaban.",
  "Capítulo 11: El poeta vuelve con un libro publicado dedicado a Rosalinda.",
  "Capítulo 12: Gran final: boda en la hacienda y el gemelo malvado se vuelve bueno. Fin… ¿o no?",
];

const Fi = [
  {
    id: "chispa",
    n: "Chispa",
    job: "cosecha",
    jobN: "Cosecha hasta 45 frutos y los envía",
    hat: "#e8414a",
    likes: ["fresa", "pastel", "pastelF"],
  },
  {
    id: "gota",
    n: "Gota",
    job: "riego",
    jobN: "Riega hasta 80 cultivos (más mientras más te quiera)",
    hat: "#4f93d6",
    likes: ["jugo", "uva", "jugoT"],
  },
  {
    id: "trebol",
    n: "Trébol",
    job: "animales",
    jobN: "Pone el forraje y alimenta a las gallinas",
    hat: "#4caf3c",
    likes: ["hierba", "hongo", "te"],
  },
];

const Wi = {
  hi: "Soy la Diosa de la Cosecha. Gracias por tu ofrenda, granjero de corazón noble.",
  again: "Hoy ya recibí tu ofrenda. Vuelve mañana, y que tus cultivos crezcan fuertes.",
  gift: "Has sido constante como la lluvia de primavera. Acepta mi bendición.",
};

const Vi = {
  hi: "¡Kyuu! ¡Un pepino! Soy el Kappa del lago. Tráeme más, kyuu.",
  gift: "¡Kyuu kyuu! Tantos pepinos… Toma, un tesoro del fondo del lago.",
};

const Ui = { alias: Hi, recipes: Bi, news: Ii, novela: Ni, sprites: Fi, goddess: Wi, kappa: Vi };


export const phase4 = Ui;
