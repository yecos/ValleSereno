// Datos: romance. Extraído sin cambios de lógica del bundle original.

const Ai = [
  [0, "negro", "#4a4048"],
  [15, "morado", "#9a5ad0"],
  [30, "azul", "#4f93d6"],
  [45, "verde", "#4caf3c"],
  [60, "amarillo", "#e8b82a"],
  [75, "naranja", "#ef8a2a"],
  [90, "rojo", "#e8414a"],
];

const Ei = { price: 1e3, house: 1 };

const Ti = 3;

const qi = {
  ernesto: [0, 8],
  lucia: [0, 17],
  tomas: [1, 5],
  marta: [3, 11],
  julian: [2, 4],
  gloria: [1, 19],
  andres: [2, 15],
  elena: [1, 28],
  ines: [3, 6],
  valentina: [2, 27],
  ramiro: [3, 18],
  clara: [0, 26],
  gonzalo: [1, 12],
  samuel: [2, 9],
  carmen: [0, 4],
  pablo: [3, 29],
};

const Gi = {
  lucia: {
    rival: "tomas",
    events: [
      {
        lv: 15,
        place: "Casa de Lucía · mañana",
        lines: [
          [
            "lucia",
            "¡Ay! Me asustaste. Estaba hablándole a mis geranios… dicen que así crecen más bonitos.",
          ],
          ["lucia", "¿Tú les hablas a tus cultivos?"],
        ],
        a: [
          [
            "Todos los días, son mis compañeros",
            6,
            "¡Lo sabía! Tienes cara de alguien que cuida bien las cosas.",
          ],
          ["No, son solo plantas", -3, "Mmm… bueno, cada quien con su manera."],
        ],
      },
      {
        lv: 30,
        place: "Plaza · atardecer",
        lines: [
          ["lucia", "Mira el sol entre los árboles. A esta hora la plaza se pone dorada."],
          ["lucia", "De niña quería irme a la ciudad. Ahora no cambiaría este valle por nada."],
        ],
        a: [
          ["Yo también encontré mi lugar aquí", 6, "Entonces somos dos. Me alegra que llegaras."],
          [
            "La ciudad tiene más cosas",
            -2,
            "Seguro… pero aquí la gente se saluda por su nombre.",
          ],
        ],
      },
      {
        lv: 60,
        place: "Colina · día de lluvia",
        lines: [
          ["lucia", "Me agarró el aguacero buscando flores silvestres. Qué boba."],
          ["yo", "(Le ofreces tu chaqueta.)"],
          ["lucia", "Gracias… huele a tierra mojada y a ti. Es un olor bonito."],
        ],
        a: [
          ["Te acompaño hasta tu casa", 7, "Me gustaría mucho. Caminemos despacio, ¿sí?"],
          ["Mejor corre antes de que empeore", -2, "Ah… sí, claro. Nos vemos."],
        ],
      },
      {
        lv: 75,
        place: "Tu granja · noche",
        lines: [
          ["lucia", "Perdón por venir tan tarde. Te traje una flor que solo abre de noche."],
          ["lucia", "La sembré pensando en ti. Quería que la vieras abrir conmigo."],
        ],
        a: [
          [
            "Es lo más bonito que me han regalado",
            8,
            "Entonces cuídala. Y cuídame un poquito a mí también.",
          ],
          ["Mañana madrugo, mejor otro día", -4, "Tienes razón… perdona la molestia."],
        ],
      },
    ],
    yes: "Sí… ¡sí, sí y mil veces sí! Llevaba tanto tiempo soñando con esto.",
    wedding:
      "Prometo regar nuestro amor cada mañana, como a mis flores, para que nunca se marchite.",
    spouse: [
      "Buenos días, amor. Te dejé flores frescas en la mesa.",
      "¿Viste cómo creció el rosal de la ventana?",
      "Cuando trabajas en el campo te veo desde aquí y sonrío.",
      "Hoy hice limonada. Tómate un vaso antes de salir.",
    ],
    rivalNews: "Lucía y Tomás se casaron en la iglesia. Ella le llevó girasoles del río.",
  },
  elena: {
    rival: "andres",
    events: [
      {
        lv: 15,
        place: "Clínica · mediodía",
        lines: [
          ["elena", "Tienes las manos llenas de ampollas. Ven, siéntate, te pongo una crema."],
          ["elena", "¿Siempre trabajas sin guantes?"],
        ],
        a: [
          [
            "Se me olvidan, gracias por cuidarme",
            6,
            "Para eso estoy. Pero prométeme que te los vas a poner.",
          ],
          ["Las ampollas son de valientes", -3, "Las ampollas son de gente que no se cuida."],
        ],
      },
      {
        lv: 30,
        place: "Plaza · noche",
        lines: [
          ["elena", "Salgo tarde de la clínica y me gusta ver las estrellas antes de ir a casa."],
          ["elena", "Mi mamá decía que cada estrella es alguien que nos cuida."],
        ],
        a: [
          ["Entonces hay muchas cuidándote", 6, "Qué cosas dices… pero me gustó."],
          ["Son solo bolas de gas", -2, "Ya sé… el doctor dice lo mismo."],
        ],
      },
      {
        lv: 60,
        place: "Clínica · tarde",
        lines: [
          [
            "elena",
            "Hoy perdimos a la vaca vieja de la abuela Carmen. Sé que es tonto, pero lloré.",
          ],
          ["elena", "¿Crees que soy demasiado sensible para este trabajo?"],
        ],
        a: [
          ["Por eso eres tan buena enfermera", 7, "Gracias… necesitaba oír eso de alguien."],
          ["Tienes que endurecerte", -3, "Puede ser. No me sale."],
        ],
      },
      {
        lv: 75,
        place: "Río · amanecer",
        lines: [
          ["elena", "Pedí el día libre. Quería ver contigo cómo sale el sol sobre el río."],
          ["elena", "Contigo siento que puedo dejar de cuidar a todos por un rato."],
        ],
        a: [
          ["Hoy yo te cuido a ti", 8, "Ay… no me digas esas cosas que me pongo roja."],
          ["Deberías estar en la clínica", -4, "Sí… tienes razón. Ya me voy."],
        ],
      },
    ],
    yes: "¿En serio? Yo… sí. Sí quiero cuidarte toda la vida, y que tú me cuides a mí.",
    wedding:
      "Prometo estar a tu lado en la salud y en la enfermedad, y obligarte a usar guantes.",
    spouse: [
      "Buenos días. Desayuna bien, que te veo cansado.",
      "Te dejé un botiquín en la mochila, por si acaso.",
      "Hoy no hubo pacientes graves. Qué alivio.",
      "Ven, déjame ver esas manos.",
    ],
    rivalNews: "Elena y el doctor Andrés se casaron. La clínica cerró un día para celebrar.",
  },
  valentina: {
    rival: "samuel",
    events: [
      {
        lv: 15,
        place: "Taberna · noche",
        lines: [
          ["valentina", "Shh, no le digas a mi mamá que estoy leyendo en vez de lavar platos."],
          ["valentina", "Es una novela de aventuras. ¿Tú lees?"],
        ],
        a: [
          [
            "Cuéntame de qué se trata",
            6,
            "¡Es de una chica que cruza el mar sola! Algún día haré algo así.",
          ],
          ["Leer me da sueño", -3, "Ah. Bueno… a mí me despierta."],
        ],
      },
      {
        lv: 30,
        place: "Colina · tarde",
        lines: [
          [
            "valentina",
            "¡Aquí estás! Te quería mostrar mi lugar favorito. Desde aquí se ve todo el valle.",
          ],
          ["valentina", "A veces siento que la taberna me queda pequeña."],
        ],
        a: [
          ["El valle es grande si lo exploras", 6, "Tienes razón. ¿Me acompañas a explorarlo?"],
          ["Tu mamá te necesita allá", -2, "Ya sé, ya sé… no me lo recuerdes."],
        ],
      },
      {
        lv: 60,
        place: "Mina · entrada",
        lines: [
          ["valentina", "Quería entrar a la mina sola, pero me dio miedo. ¿Me das la mano?"],
          ["yo", "(Entran unos pasos y ven brillar un cristal en la pared.)"],
          ["valentina", "¡Es precioso! Nunca lo habría visto sin ti."],
        ],
        a: [
          ["Es tuyo, llévatelo", 7, "Lo voy a guardar siempre. Siempre, ¿oíste?"],
          ["Ese lo vendo mañana", -3, "Ah… claro, es tu trabajo."],
        ],
      },
      {
        lv: 75,
        place: "Playa · atardecer",
        lines: [
          ["valentina", "Antes soñaba con irme lejos. Ahora sueño con quedarme… contigo."],
          ["valentina", "¿Es raro que te diga eso?"],
        ],
        a: [
          ["Es lo más lindo que me han dicho", 8, "Entonces quedémonos así un rato más."],
          ["Un poco, sí", -4, "Olvídalo. Hace frío, me voy."],
        ],
      },
    ],
    yes: "¡Esta es la mejor aventura de todas! Sí, sí, ¡claro que sí!",
    wedding:
      "Prometo que cada día contigo será una aventura nueva, aunque solo sea ir a la colina.",
    spouse: [
      "¡Buenos días! Te hice la sopa de mi mamá, versión mejorada.",
      "Anoche soñé que navegábamos juntos. ¿Algún día?",
      "Leí un libro sobre granjas. ¡Ahora sé más que tú!",
      "Vuelve temprano, que te quiero contar algo.",
    ],
    rivalNews: "Valentina y Samuel se casaron en la playa, junto al muelle que él construyó.",
  },
  clara: {
    rival: "gonzalo",
    events: [
      {
        lv: 15,
        place: "Biblioteca · mañana",
        lines: [
          [
            "clara",
            "Llevas tres veces ese libro de cultivos sin devolverlo. Te voy a cobrar multa.",
          ],
          ["clara", "…Es broma. ¿Te está sirviendo?"],
        ],
        a: [
          [
            "Muchísimo, gracias por recomendarlo",
            6,
            "Me alegra. Pocos leen de verdad lo que se llevan.",
          ],
          ["Solo vi los dibujos", -3, "Ya veo. Los dibujos también cuentan, supongo."],
        ],
      },
      {
        lv: 30,
        place: "Colina · lunes",
        lines: [
          ["clara", "Los lunes cierro y vengo a escribir aquí. Estoy escribiendo un libro."],
          ["clara", "Es sobre el valle. Y… quizás sobre alguien que llegó a la granja vieja."],
        ],
        a: [
          ["Me encantaría leerlo cuando acabes", 6, "Serás el primero. Lo prometo."],
          ["Espero salir bien", -1, "Depende de cómo te portes."],
        ],
      },
      {
        lv: 60,
        place: "Biblioteca · noche de lluvia",
        lines: [
          [
            "clara",
            "Se fue la luz. Menos mal que tengo velas. ¿Te quedas hasta que pase la tormenta?",
          ],
          ["clara", "Te leo un poema, si quieres."],
        ],
        a: [
          [
            "Me quedo, léeme lo que quieras",
            7,
            "Entonces este. Es mío. Nunca se lo leí a nadie.",
          ],
          ["Prefiero irme antes de que empeore", -3, "Claro… cuídate en el camino."],
        ],
      },
      {
        lv: 75,
        place: "Tu granja · tarde",
        lines: [
          ["clara", "Terminé el libro. El último capítulo no tiene final todavía."],
          ["clara", "Pensé que tal vez… podríamos escribirlo juntos."],
        ],
        a: [
          [
            "Escribámoslo juntos, página por página",
            8,
            "Esa es la mejor línea que he leído en mi vida.",
          ],
          ["No soy bueno escribiendo", -4, "No hablaba de escribir de verdad. Olvídalo."],
        ],
      },
    ],
    yes: "Siempre supe cómo terminaba este libro. Sí, quiero casarme contigo.",
    wedding:
      "Prometo que nuestra historia tendrá muchos capítulos, y que tú siempre serás mi favorito.",
    spouse: [
      "Buenos días. Hice café y te subrayé algo en el periódico.",
      "Anoche escribí un capítulo nuevo. Saliste tú.",
      "¿Sabías que este valle tiene trescientos años?",
      "Cuando llueve me gusta leer junto a la ventana, contigo cerca.",
    ],
    rivalNews:
      "Clara y Gonzalo se casaron. Él le hizo una estantería enorme como regalo de bodas.",
  },
  marta: {
    rival: "julian",
    events: [
      {
        lv: 15,
        place: "Herrería · mediodía",
        lines: [
          [
            "marta",
            "Ven, sostén esta barra mientras la golpeo. No te muevas, que el fuego no perdona.",
          ],
          ["yo", "(¡CLANG! ¡CLANG!)"],
          ["marta", "Nada mal. ¿Te asusta el fuego?"],
        ],
        a: [
          [
            "Me impresiona, pero me gusta",
            6,
            "Así se habla. El fuego respeta a quien lo respeta.",
          ],
          ["Un poco, sí", 1, "Normal. Yo también le tenía miedo de niña."],
        ],
      },
      {
        lv: 30,
        place: "Cantera · tarde",
        lines: [
          ["marta", "Vengo a buscar piedras para afilar. Mira esta, tiene vetas de cobre."],
          ["marta", "Mi papá decía que cada piedra guarda un secreto."],
        ],
        a: [
          ["Como las personas", 6, "…Sí. Como las personas. Eres más listo de lo que pareces."],
          ["Una piedra es una piedra", -2, "Hmph. Mi papá no estaría de acuerdo."],
        ],
      },
      {
        lv: 60,
        place: "Herrería · noche",
        lines: [
          ["marta", "Me quemé el brazo. No es nada, no hagas esa cara."],
          ["marta", "…Bueno, sí duele un poco."],
        ],
        a: [
          [
            "Déjame llevarte a la clínica",
            7,
            "Está bien, pero no le digas a nadie que me ayudaste.",
          ],
          ["Tú eres fuerte, ya pasará", -3, "Sí… supongo."],
        ],
      },
      {
        lv: 75,
        place: "Tu granja · mañana",
        lines: [
          ["marta", "Te forjé esto. Una azada con tu nombre grabado. Me tomó tres noches."],
          ["marta", "No soy buena con las palabras. Por eso hago cosas con las manos."],
        ],
        a: [
          ["Es perfecta, como tú", 8, "…No digas tonterías. Pero no dejes de decirlas."],
          ["Ya tengo azada", -4, "Ah. Claro. Qué tonta soy."],
        ],
      },
    ],
    yes: "Hmph… ya era hora de que me lo pidieras. Sí. Claro que sí, tonto.",
    wedding:
      "Prometo que nuestro amor será como el buen acero: forjado con fuego y para siempre.",
    spouse: [
      "Buenos días. Afilé tus herramientas mientras dormías.",
      "Si alguien te molesta en el pueblo, me avisas.",
      "Hoy encontré plata en la cantera. Es para ti.",
      "No me mires así… ya sé que te quiero.",
    ],
    rivalNews: "Marta y Julián se casaron. Ella forjó los anillos con oro de la mina.",
  },
};

const zi = "¿Una pluma azul? Es… muy bonita, pero no estoy preparada para algo así todavía.";

const Li = "Amor, siéntate… Vamos a tener un bebé.";

const Pi = "Nuestro bebé nació sano y fuerte. ¿Cómo lo llamamos?";

const Di = {
  0: ["(El bebé duerme en su cuna.)", "(El bebé te mira y suelta una risita.)"],
  1: ["(El bebé gatea hacia ti con una sonrisa.)", "¡Ba-ba-ba!"],
  2: ["¡Papá! ¡Papá!", "¿Vamos a ver las vacas?"],
  3: [
    "Papá, cuando sea grande quiero tener una granja como la tuya.",
    "Hoy ayudé a mamá en la cocina.",
    "¿Me cuentas otra vez cómo conociste a mamá?",
  ],
};

const Oi = {
  colors: Ai,
  feather: Ei,
  rivalYear: Ti,
  bdays: qi,
  cands: Gi,
  noFeather: zi,
  pregnant: Li,
  baby: Pi,
  child: Di,
};


export const romance = Oi;
