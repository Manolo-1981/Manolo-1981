export type SpeakerId = "camila" | "tomas";

export type Beat =
  | { kind: "prose"; text: string }
  | { kind: "quote"; cite: string; text: string }
  | { kind: "metrics"; items: { label: string; value: string; hint: string }[] }
  | { kind: "point"; title: string; body: string }
  | { kind: "patent"; letra: string; name: string; meta: string; utm: string }
  | { kind: "hour"; place: string; time: string; note: string }
  | { kind: "warn"; text: string };

export type Slide = {
  id: string;
  kicker: string;
  title: string;
  beats: Beat[];
};

export type Line = {
  id: string;
  speaker: SpeakerId;
  say: string;
  chapter: string;
  chip: string;
  question?: string;
  slideId?: string;
  /** Cuántos beats de la diapositiva ya están a la vista al empezar esta frase. */
  reveal?: number;
};

export const cast = {
  camila: {
    name: "Camila Rivas",
    role: "Conduce",
    src: "/cast/camila.jpg",
  },
  tomas: {
    name: "Tomás Herrera",
    role: "Abogado",
    src: "/cast/tomas.jpg",
  },
} as const;

export const slides: Record<string, Slide> = {
  apertura: {
    id: "apertura",
    kicker: "Programa 01 · Mesa Abierta",
    title: "La ley, sin letra chica",
    beats: [
      {
        kind: "prose",
        text: "Ley N° 19.925, sobre expendio y consumo de bebidas alcohólicas. Ministerio del Interior.",
      },
      {
        kind: "metrics",
        items: [
          { label: "Promulgación", value: "19 dic 2003", hint: "Congreso" },
          { label: "Publicación", value: "19 ene 2004", hint: "Diario Oficial" },
          { label: "Reforma clave", value: "Ley 21.363", hint: "Etiqueta y publicidad" },
        ],
      },
      {
        kind: "warn",
        text: "Camila pregunta. Tomás responde. La diapositiva se escribe al mismo tiempo que él habla.",
      },
    ],
  },
  objeto: {
    id: "objeto",
    kicker: "Artículo 1",
    title: "Qué regula la ley",
    beats: [
      {
        kind: "quote",
        cite: "Artículo 1, con la frase añadida por la Ley N° 21.363",
        text: "Regula el expendio de bebidas alcohólicas, su etiquetado y las normas sobre publicidad; la prevención y la rehabilitación del alcoholismo; y las sanciones y el procedimiento.",
      },
      {
        kind: "metrics",
        items: [
          { label: "01", value: "Expendio", hint: "Quién vende y con qué patente" },
          { label: "02", value: "Etiqueta", hint: "Qué debe decir la botella" },
          { label: "03", value: "Sanción", hint: "Qué pasa si se incumple" },
        ],
      },
      {
        kind: "point",
        title: "No es un catálogo de tragos",
        body: "La ley organiza el negocio del alcohol y la información al público. El detalle fino del horario local vive, además, en la ordenanza de cada municipalidad.",
      },
    ],
  },
  patente: {
    id: "patente",
    kicker: "Artículos 2 y 5",
    title: "Sin patente pagada no se vende",
    beats: [
      {
        kind: "prose",
        text: "Todo establecimiento que expenda, proporcione o distribuya bebidas alcohólicas necesita la patente de alcoholes, pagada antes de funcionar. La otorga la municipalidad, por decreto alcaldicio.",
      },
      {
        kind: "metrics",
        items: [
          { label: "Cuándo", value: "Ene y jul", hint: "Semestre anticipado" },
          { label: "En pesos", value: "UTM del día", hint: "La del pago, no un promedio" },
          { label: "Quién cobra", value: "El municipio", hint: "No basta la patente comercial" },
        ],
      },
      {
        kind: "metrics",
        items: [
          { label: "1.ª vez", value: "10 UTM", hint: "Funcionar sin patente pagada" },
          { label: "Si insiste", value: "20 UTM", hint: "La multa sube" },
          { label: "Sigue impago", value: "Clausura", hint: "Definitiva, y caduca la patente" },
        ],
      },
      {
        kind: "warn",
        text: "Artículo 5. El valor en pesos cambia con la UTM del día del pago. No se convierte aquí a una cifra fija.",
      },
    ],
  },
  letras: {
    id: "letras",
    kicker: "Artículo 3",
    title: "La letra manda, no el nombre del local",
    beats: [
      {
        kind: "prose",
        text: "Hay más de veinte categorías. Estas son las que más se preguntan. El valor es el de la patente, por semestre.",
      },
      {
        kind: "patent",
        letra: "A",
        name: "Depósito. La botillería",
        meta: "Venta para consumir fuera del local. Tiene cupo comunal.",
        utm: "1 UTM",
      },
      {
        kind: "patent",
        letra: "H",
        name: "Minimercado",
        meta: "Alcohol envasado, para llevar. El área de alcohol no supera el 10% del local. Con cupo.",
        utm: "1,5 UTM",
      },
      {
        kind: "patent",
        letra: "P",
        name: "Supermercado",
        meta: "Autoservicio, sala de al menos 100 m² y dos cajas o más. Área de alcohol hasta el 10%. Sin cupo.",
        utm: "3 UTM",
      },
      {
        kind: "patent",
        letra: "C",
        name: "Restaurante",
        meta: "Alcohol a quien concurre a comer. El diurno, con esta patente, puede tener música en vivo.",
        utm: "1,2 UTM",
      },
      {
        kind: "patent",
        letra: "E",
        name: "Bar, pub o taberna",
        meta: "Cantina, bar, pub o taberna, con comida rápida. Tiene cupo comunal.",
        utm: "2 UTM",
      },
      {
        kind: "patent",
        letra: "D",
        name: "Cabaré y peña",
        meta: "Cabaré, con espectáculo: 3,5 UTM. Peña folclórica: 3 UTM.",
        utm: "3,5 / 3",
      },
      {
        kind: "warn",
        text: "El artículo 7 pone cupo comunal a las letras A, E, F y H. La P, de supermercado, no entra en ese cupo. La música en vivo del restaurante diurno viene de la Ley N° 20.591.",
      },
    ],
  },
  inhabilidades: {
    id: "inhabilidades",
    kicker: "Artículo 4",
    title: "Quién no puede obtener la patente",
    beats: [
      {
        kind: "prose",
        text: "Es una lista cerrada. Si la persona está en ella, la municipalidad no puede autorizarla.",
      },
      {
        kind: "point",
        title: "Autoridades",
        body: "Integrantes del Congreso Nacional, delegados presidenciales regionales y provinciales, alcaldes y miembros del Poder Judicial.",
      },
      {
        kind: "point",
        title: "Función pública y condenas",
        body: "Empleados o funcionarios fiscales o municipales. Quienes hayan sido condenados por crimen o simple delito. Dueños o administradores de un negocio clausurado de manera definitiva.",
      },
      {
        kind: "point",
        title: "Concejo, región y edad",
        body: "Consejeros regionales, concejales y toda persona menor de dieciocho años.",
      },
      {
        kind: "warn",
        text: "Al promulgarse, el N° 1 decía intendentes y gobernadores: esa función hoy es de los delegados presidenciales. Un club con personalidad jurídica solo puede obtener patente con informe anual favorable de la Prefectura de Carabineros.",
      },
    ],
  },
  horarios: {
    id: "horarios",
    kicker: "Artículo 21",
    title: "Hasta qué hora se puede vender",
    beats: [
      {
        kind: "prose",
        text: "La ley separa el alcohol que se lleva del alcohol que se consume en el local. Estos son los márgenes nacionales.",
      },
      {
        kind: "hour",
        place: "Para llevar",
        time: "09:00 – 01:00",
        note: "Botillería, minimercado, supermercado. Sábado y feriados, el cierre se corre dos horas: hasta las 03:00.",
      },
      {
        kind: "hour",
        place: "Bodega al por mayor",
        time: "10:00 – 22:00",
        note: "Elaboradoras o distribuidoras de vino, licor o cerveza que venden al por mayor. Sin esa ampliación.",
      },
      {
        kind: "hour",
        place: "Consumo en el local",
        time: "10:00 – 04:00",
        note: "Restaurante, bar y afines. Sábado y feriados, una hora más: hasta las 05:00.",
      },
      {
        kind: "hour",
        place: "Discoteca o salón de baile",
        time: "19:00 – 04:00",
        note: "Parten más tarde. La misma ampliación de sábado y feriado: hasta las 05:00.",
      },
      {
        kind: "hour",
        place: "1 de enero y Fiestas Patrias",
        time: "Sin tope",
        note: "La restricción horaria no rige esos días.",
      },
      {
        kind: "warn",
        text: "El alcalde, con acuerdo fundado del concejo, puede fijar horarios distintos por zona de la comuna, pero dentro de estos márgenes. Por eso dos comunas no siempre cierran igual.",
      },
    ],
  },
  menores: {
    id: "menores",
    kicker: "Artículos 29 y 42",
    title: "Menores de dieciocho años",
    beats: [
      {
        kind: "prose",
        text: "Son dos prohibiciones distintas. Conviene no mezclar la puerta del local con la venta de la botella.",
      },
      {
        kind: "point",
        title: "Artículo 29 · la puerta",
        body: "Prohibido el ingreso de menores de 18 años a cabarés, cantinas, bares y tabernas, y a las discotecas cuando ahí se vende alcohol. Hay que exigir cédula de identidad u otro documento público.",
      },
      {
        kind: "metrics",
        items: [
          { label: "Dejar entrar", value: "3 a 10", hint: "UTM. El doble si el dueño lo autorizó" },
          { label: "Segunda vez", value: "×2", hint: "Multa doble y clausura de hasta 3 meses" },
          { label: "Tercera vez", value: "×3", hint: "Clausura definitiva. Puede caer la patente" },
        ],
      },
      {
        kind: "point",
        title: "Artículo 42 · la venta",
        body: "Prohibido vender, regalar o suministrar alcohol a un menor de 18 años, en cualquier local. Pena: prisión en grado medio —de 21 a 40 días— y multa de 3 a 10 UTM.",
      },
      {
        kind: "metrics",
        items: [
          { label: "Quien atiende", value: "21–40 días", hint: "Prisión en grado medio + 3 a 10 UTM" },
          { label: "Dueño o admin.", value: "41–60 días", hint: "Grado máximo + 50 a 100 UTM" },
          { label: "Además", value: "Hasta 3 meses", hint: "Clausura temporal del local" },
        ],
      },
      {
        kind: "warn",
        text: "La misma pena del dueño corre si induce a menores a consumir, de forma directa o por publicidad. «Prisión» aquí es pena de días, no presidio de años. Reforma de montos: Ley N° 21.363.",
      },
    ],
  },
  publicidad: {
    id: "publicidad",
    kicker: "Ley N° 21.363",
    title: "La botella y la pantalla",
    beats: [
      {
        kind: "point",
        title: "Artículo 40 bis · la advertencia",
        body: "Toda bebida alcohólica debe llevar en el envase una advertencia clara, precisa y visible sobre las consecuencias del consumo nocivo. La misma va en las cajas promocionales que llegan al consumidor.",
      },
      {
        kind: "metrics",
        items: [
          { label: "Si falta", value: "5 a 200", hint: "UTM, artículo 47 bis" },
          { label: "Además", value: "Comiso", hint: "Se decomisan las bebidas" },
          { label: "Reincide", value: "Puede ×2", hint: "Artículo 47 quáter" },
        ],
      },
      {
        kind: "hour",
        place: "Televisión",
        time: "22:00 – 06:00",
        note: "Único tramo en que puede emitirse publicidad de bebidas alcohólicas. Artículo 40 ter.",
      },
      {
        kind: "hour",
        place: "Radio",
        time: "Vedada 16–18 h",
        note: "Prohibida la publicidad directa o indirecta entre las dieciséis y las dieciocho.",
      },
      {
        kind: "point",
        title: "Menores",
        body: "Prohibida cualquier publicidad, comercial o no, en productos, publicaciones o actividades destinadas solo a menores. No se puede inducirlos a consumir ni aprovecharse de su credulidad.",
      },
      {
        kind: "warn",
        text: "Infringir el artículo 40 ter no se paga en UTM: la multa es de 20 a 200 unidades tributarias anuales. En reincidencia, el 47 quáter permite doblarla.",
      },
    ],
  },
  cierre: {
    id: "cierre",
    kicker: "Para quien abre un local",
    title: "La ley nacional no va sola",
    beats: [
      {
        kind: "prose",
        text: "La ordenanza de la municipalidad precisa horarios por zona, papeles y distancias. El texto que manda en la puerta del local es ese, leído junto con la Ley N° 19.925.",
      },
      {
        kind: "warn",
        text: "Mesa Abierta es un resumen educativo. No reemplaza el texto oficial ni una asesoría. Contraste siempre la versión vigente en la Biblioteca del Congreso Nacional.",
      },
    ],
  },
};

export const lines: Line[] = [
  {
    id: "abre",
    speaker: "camila",
    chapter: "ley",
    chip: "La ley",
    say: "Buenas noches. Esto es Mesa Abierta, y hoy la ley de alcoholes se sienta a la mesa. Soy Camila Rivas. Conmigo está Tomás Herrera, abogado. Vamos a leer la Ley diecinueve mil novecientos veinticinco sin letra chica: yo pregunto, él responde, y la diapositiva se escribe mientras habla.",
    slideId: "apertura",
  },
  {
    id: "q-objeto",
    speaker: "camila",
    chapter: "ley",
    chip: "La ley",
    question: "¿Qué regula, exactamente, esta ley?",
    say: "Tomás, partamos por el principio. ¿Qué regula, exactamente, esta ley?",
  },
  {
    id: "a-objeto-1",
    speaker: "tomas",
    chapter: "ley",
    chip: "La ley",
    slideId: "objeto",
    reveal: 1,
    say: "La Ley diecinueve mil novecientos veinticinco no es un catálogo de tragos. El artículo primero regula el expendio de bebidas alcohólicas, su etiquetado y las normas sobre publicidad.",
  },
  {
    id: "a-objeto-2",
    speaker: "tomas",
    chapter: "ley",
    chip: "La ley",
    slideId: "objeto",
    reveal: 2,
    say: "El mismo artículo cubre la prevención y la rehabilitación del alcoholismo, y cierra con las sanciones y el procedimiento cuando alguien se sale de la regla. Tres piezas: vender, informar y sancionar.",
  },
  {
    id: "a-objeto-3",
    speaker: "tomas",
    chapter: "ley",
    chip: "La ley",
    slideId: "objeto",
    reveal: 3,
    say: "El texto se publicó el diecinueve de enero de dos mil cuatro. Años después, la Ley veintiún mil trescientos sesenta y tres le puso nombre y apellido al etiquetado y a la publicidad. De eso hablamos al final.",
  },
  {
    id: "q-patente",
    speaker: "camila",
    chapter: "patente",
    chip: "La patente",
    question: "¿Basta la patente comercial para vender alcohol?",
    say: "Entonces, una pregunta de mostrador. ¿Un local puede vender alcohol solo con la patente comercial?",
  },
  {
    id: "a-patente-1",
    speaker: "tomas",
    chapter: "patente",
    chip: "La patente",
    slideId: "patente",
    reveal: 1,
    say: "No. Todo establecimiento que expenda, proporcione o distribuya bebidas alcohólicas necesita, además, la patente de alcoholes, y tiene que estar pagada antes de abrir. La otorga la municipalidad.",
  },
  {
    id: "a-patente-2",
    speaker: "tomas",
    chapter: "patente",
    chip: "La patente",
    slideId: "patente",
    reveal: 2,
    say: "Se paga por semestre anticipado, en enero y en julio. El monto en pesos no es fijo: se usa la unidad tributaria mensual del día del pago. Artículo cinco.",
  },
  {
    id: "a-patente-3",
    speaker: "tomas",
    chapter: "patente",
    chip: "La patente",
    slideId: "patente",
    reveal: 3,
    say: "Si el local funciona sin esa patente pagada, la multa es de diez U T M. Si insiste, sube a veinte. Y si después de la segunda multa sigue sin pagar, vienen la clausura definitiva y la caducidad de la patente.",
  },
  {
    id: "a-patente-4",
    speaker: "tomas",
    chapter: "patente",
    chip: "La patente",
    slideId: "patente",
    reveal: 4,
    say: "Ojo con convertir eso a pesos en una diapositiva: la U T M cambia todos los meses. La ley habla en unidades, no en una cifra congelada.",
  },
  {
    id: "q-letras",
    speaker: "camila",
    chapter: "letras",
    chip: "Las letras",
    question: "¿Todas las patentes cuestan lo mismo?",
    say: "¿Y todas cuestan lo mismo? Porque una botillería no es un cabaré.",
  },
  {
    id: "a-letras-1",
    speaker: "tomas",
    chapter: "letras",
    chip: "Las letras",
    slideId: "letras",
    reveal: 1,
    say: "Exacto. El artículo tres no mira el nombre del letrero: mira cómo se vende el alcohol. Cada forma tiene una letra y un valor en U T M, por semestre. Hay muchas letras. Voy a las que más se preguntan.",
  },
  {
    id: "a-letras-2",
    speaker: "tomas",
    chapter: "letras",
    chip: "Las letras",
    slideId: "letras",
    reveal: 2,
    say: "La letra A es el depósito, la botillería clásica: venta para consumir fuera del local. Vale una U T M, y tiene cupo por comuna.",
  },
  {
    id: "a-letras-3",
    speaker: "tomas",
    chapter: "letras",
    chip: "Las letras",
    slideId: "letras",
    reveal: 3,
    say: "La H es el minimercado. Alcohol envasado, para llevar, en un área que no puede pasar del diez por ciento del local. La patente es de una coma cinco U T M, y también tiene cupo.",
  },
  {
    id: "a-letras-4",
    speaker: "tomas",
    chapter: "letras",
    chip: "Las letras",
    slideId: "letras",
    reveal: 4,
    say: "La P es el supermercado de autoservicio: sala de al menos cien metros cuadrados y dos cajas o más. El área de alcohol tampoco supera el diez por ciento. Vale tres U T M, y esta no tiene cupo.",
  },
  {
    id: "a-letras-5",
    speaker: "tomas",
    chapter: "letras",
    chip: "Las letras",
    slideId: "letras",
    reveal: 5,
    say: "Si el alcohol se toma en el local, cambia la letra. Restaurante, letra C, una coma dos U T M. El restaurante diurno, con esta patente, puede tener música en vivo. Eso lo agregó la Ley veinte mil quinientos noventa y uno.",
  },
  {
    id: "a-letras-6",
    speaker: "tomas",
    chapter: "letras",
    chip: "Las letras",
    slideId: "letras",
    reveal: 6,
    say: "Cantina, bar, pub o taberna, con comida rápida: letra E, dos U T M, y sí tiene cupo.",
  },
  {
    id: "a-letras-7",
    speaker: "tomas",
    chapter: "letras",
    chip: "Las letras",
    slideId: "letras",
    reveal: 7,
    say: "Cabaré, letra D, tres coma cinco U T M. La peña folclórica, en la misma letra, vale tres.",
  },
  {
    id: "a-letras-8",
    speaker: "tomas",
    chapter: "letras",
    chip: "Las letras",
    slideId: "letras",
    reveal: 8,
    say: "Y un aviso de cupos: el artículo siete limita, por comuna, las patentes de las letras A, E, F y H. Cuando ese cupo está lleno, no sale una patente nueva aunque el local esté listo.",
  },
  {
    id: "q-inh",
    speaker: "camila",
    chapter: "inhabilidades",
    chip: "Prohibidos",
    question: "¿Cualquiera puede pedir la patente?",
    say: "¿Cualquiera puede pedirla, si tiene el local en regla?",
  },
  {
    id: "a-inh-1",
    speaker: "tomas",
    chapter: "inhabilidades",
    chip: "Prohibidos",
    slideId: "inhabilidades",
    reveal: 1,
    say: "No. El artículo cuatro es una lista cerrada. Si estás en ella, la municipalidad no puede darte la autorización. No es una recomendación: es una prohibición.",
  },
  {
    id: "a-inh-2",
    speaker: "tomas",
    chapter: "inhabilidades",
    chip: "Prohibidos",
    slideId: "inhabilidades",
    reveal: 2,
    say: "Quedan fuera las autoridades: integrantes del Congreso, delegados presidenciales regionales y provinciales, alcaldes, y los miembros del Poder Judicial.",
  },
  {
    id: "a-inh-3",
    speaker: "tomas",
    chapter: "inhabilidades",
    chip: "Prohibidos",
    slideId: "inhabilidades",
    reveal: 3,
    say: "Tampoco los funcionarios fiscales o municipales. Tampoco quien tenga condena por crimen o simple delito. Y tampoco el dueño o administrador de un negocio que ya fue clausurado de manera definitiva.",
  },
  {
    id: "a-inh-4",
    speaker: "tomas",
    chapter: "inhabilidades",
    chip: "Prohibidos",
    slideId: "inhabilidades",
    reveal: 4,
    say: "Se suman los consejeros regionales, los concejales, y toda persona menor de dieciocho años.",
  },
  {
    id: "a-inh-5",
    speaker: "tomas",
    chapter: "inhabilidades",
    chip: "Prohibidos",
    slideId: "inhabilidades",
    reveal: 5,
    say: "Una nota de lectura. Cuando la ley se publicó, ese primer número decía intendentes y gobernadores. Hoy esa función corresponde a los delegados presidenciales. Y un club con personalidad jurídica solo puede obtener la patente con un informe favorable, cada año, de la Prefectura de Carabineros.",
  },
  {
    id: "q-hora",
    speaker: "camila",
    chapter: "horarios",
    chip: "Horarios",
    question: "¿Hasta qué hora se puede vender?",
    say: "Vamos a la pregunta de la calle. ¿Hasta qué hora se puede vender?",
  },
  {
    id: "a-hora-1",
    speaker: "tomas",
    chapter: "horarios",
    chip: "Horarios",
    slideId: "horarios",
    reveal: 1,
    say: "El artículo veintiuno separa dos mundos: el alcohol que se lleva, y el alcohol que se toma en el local. Lo que voy a decir son los márgenes de la ley. La ordenanza se mueve dentro de ellos, no por encima.",
  },
  {
    id: "a-hora-2",
    speaker: "tomas",
    chapter: "horarios",
    chip: "Horarios",
    slideId: "horarios",
    reveal: 2,
    say: "Para llevar —botillería, minimercado, supermercado— el local solo puede funcionar entre las nueve de la mañana y la una de la madrugada. La madrugada del sábado y de los feriados, el cierre se corre dos horas: hasta las tres.",
  },
  {
    id: "a-hora-3",
    speaker: "tomas",
    chapter: "horarios",
    chip: "Horarios",
    slideId: "horarios",
    reveal: 3,
    say: "Hay una excepción. Las bodegas que elaboran o distribuyen vino, licor o cerveza al por mayor solo abren entre las diez de la mañana y las veintidós horas.",
  },
  {
    id: "a-hora-4",
    speaker: "tomas",
    chapter: "horarios",
    chip: "Horarios",
    slideId: "horarios",
    reveal: 4,
    say: "Si se consume en el mismo local, el horario va de las diez de la mañana a las cuatro de la madrugada. El sábado y los feriados, el cierre se amplía una hora: hasta las cinco.",
  },
  {
    id: "a-hora-5",
    speaker: "tomas",
    chapter: "horarios",
    chip: "Horarios",
    slideId: "horarios",
    reveal: 5,
    say: "Las discotecas y los salones de baile parten más tarde: de las diecinueve a las cuatro. Les corre la misma ampliación, así que sábado y feriado pueden llegar hasta las cinco.",
  },
  {
    id: "a-hora-6",
    speaker: "tomas",
    chapter: "horarios",
    chip: "Horarios",
    slideId: "horarios",
    reveal: 6,
    say: "Esa restricción no rige el primero de enero, ni los días de Fiestas Patrias.",
  },
  {
    id: "a-hora-7",
    speaker: "tomas",
    chapter: "horarios",
    chip: "Horarios",
    slideId: "horarios",
    reveal: 7,
    say: "Y el matiz municipal, que es donde muchos se confunden. El alcalde, con acuerdo fundado del concejo, puede fijar horarios distintos según la zona de la comuna. Siempre dentro de los márgenes que acabo de leer. Por eso dos comunas vecinas no cierran necesariamente a la misma hora.",
  },
  {
    id: "q-menor",
    speaker: "camila",
    chapter: "menores",
    chip: "Menores",
    question: "¿Qué pasa con los menores de edad?",
    say: "¿Qué pasa con los menores de edad? Ahí la ley no deja margen.",
  },
  {
    id: "a-menor-1",
    speaker: "tomas",
    chapter: "menores",
    chip: "Menores",
    slideId: "menores",
    reveal: 1,
    say: "Hay dos prohibiciones, y conviene no mezclarlas. Una es la puerta. La otra es la botella.",
  },
  {
    id: "a-menor-2",
    speaker: "tomas",
    chapter: "menores",
    chip: "Menores",
    slideId: "menores",
    reveal: 2,
    say: "El artículo veintinueve cierra la puerta. Los menores de dieciocho años no entran a cabarés, cantinas, bares ni tabernas. Tampoco a una discoteca, si ahí se vende alcohol. Quien atiende debe pedir la cédula de identidad, u otro documento expedido por la autoridad.",
  },
  {
    id: "a-menor-3",
    speaker: "tomas",
    chapter: "menores",
    chip: "Menores",
    slideId: "menores",
    reveal: 3,
    say: "Dejarlos entrar se multa de tres a diez U T M. Si el dueño o el administrador lo autorizó o lo indujo, la multa puede doblarse. A la segunda vez: multa doble y clausura de hasta tres meses. A la tercera: multa triple, clausura definitiva, y puede cancelarse la patente.",
  },
  {
    id: "a-menor-4",
    speaker: "tomas",
    chapter: "menores",
    chip: "Menores",
    slideId: "menores",
    reveal: 4,
    say: "El artículo cuarenta y dos es otra cosa: vender, regalar o suministrar alcohol a un menor de dieciocho, en cualquier establecimiento. No es solo una multa de local. Hay prisión en su grado medio, esto es de veintiuno a cuarenta días, más multa de tres a diez U T M.",
  },
  {
    id: "a-menor-5",
    speaker: "tomas",
    chapter: "menores",
    chip: "Menores",
    slideId: "menores",
    reveal: 5,
    say: "Si quien infringe es el dueño o el administrador, la prisión sube a su grado máximo: de cuarenta y uno a sesenta días. La multa pasa a un tramo de cincuenta a cien U T M, y el local puede clausurarse hasta tres meses.",
  },
  {
    id: "a-menor-6",
    speaker: "tomas",
    chapter: "menores",
    chip: "Menores",
    slideId: "menores",
    reveal: 6,
    say: "La misma pena corre si el dueño o el administrador induce a menores a consumir, de forma directa o por medio de publicidad. Y una precisión, para no asustar de más ni de menos: esa prisión es pena de días. No es presidio de años. Los montos del dueño quedaron así con la Ley veintiún mil trescientos sesenta y tres.",
  },
  {
    id: "q-pub",
    speaker: "camila",
    chapter: "publicidad",
    chip: "Publicidad",
    question: "¿Qué debe decir la botella, y a qué hora sale el aviso?",
    say: "Cerramos el bloque legal con lo que se ve en la botella y en la tele. ¿Qué cambió con la reforma de publicidad?",
  },
  {
    id: "a-pub-1",
    speaker: "tomas",
    chapter: "publicidad",
    chip: "Publicidad",
    slideId: "publicidad",
    reveal: 1,
    say: "La Ley veintiún mil trescientos sesenta y tres obligó a que toda bebida alcohólica lleve en el envase una advertencia clara, precisa y visible, sobre las consecuencias del consumo nocivo. La misma advertencia va en las cajas promocionales que llegan al público. Es el artículo cuarenta bis.",
  },
  {
    id: "a-pub-2",
    speaker: "tomas",
    chapter: "publicidad",
    chip: "Publicidad",
    slideId: "publicidad",
    reveal: 2,
    say: "Saltarse esa advertencia se multa de cinco a doscientas U T M, y además se decomisan las bebidas. Artículo cuarenta y siete bis. Si hay reincidencia, el cuarenta y siete quáter permite doblar la sanción.",
  },
  {
    id: "a-pub-3",
    speaker: "tomas",
    chapter: "publicidad",
    chip: "Publicidad",
    slideId: "publicidad",
    reveal: 3,
    say: "En televisión, la publicidad de alcohol solo puede salir entre las veintidós y las seis de la mañana. Artículo cuarenta ter.",
  },
  {
    id: "a-pub-4",
    speaker: "tomas",
    chapter: "publicidad",
    chip: "Publicidad",
    slideId: "publicidad",
    reveal: 4,
    say: "En la radio, la publicidad directa o indirecta está prohibida entre las dieciséis y las dieciocho horas.",
  },
  {
    id: "a-pub-5",
    speaker: "tomas",
    chapter: "publicidad",
    chip: "Publicidad",
    slideId: "publicidad",
    reveal: 5,
    say: "Y queda vedada cualquier forma de publicidad, aunque no sea comercial, en productos, publicaciones o actividades hechas solo para menores de edad. No se puede inducirlos a consumir, ni valerse de medios que se aprovechen de su credulidad.",
  },
  {
    id: "a-pub-6",
    speaker: "tomas",
    chapter: "publicidad",
    chip: "Publicidad",
    slideId: "publicidad",
    reveal: 6,
    say: "Un detalle que casi nadie retiene. Infringir el horario de publicidad no se cobra en U T M mensuales. La multa del artículo cuarenta y siete ter va de veinte a doscientas unidades tributarias anuales. La anual, no la mensual.",
  },
  {
    id: "q-cierre",
    speaker: "camila",
    chapter: "cierre",
    chip: "Cierre",
    question: "¿Qué debería recordar quien tiene un local?",
    say: "Tomás, una línea para quien nos escucha desde el local, no desde la facultad.",
  },
  {
    id: "a-cierre-1",
    speaker: "tomas",
    chapter: "cierre",
    chip: "Cierre",
    slideId: "cierre",
    reveal: 1,
    say: "Esta es la ley nacional. La ordenanza de tu municipalidad puede precisar el horario por zona, los papeles y las distancias. Antes de abrir, el texto que manda es el de tu comuna, leído al lado de la Ley diecinueve mil novecientos veinticinco.",
  },
  {
    id: "a-cierre-2",
    speaker: "tomas",
    chapter: "cierre",
    chip: "Cierre",
    slideId: "cierre",
    reveal: 2,
    say: "Y una cautela de este micrófono. Mesa Abierta explica. No reemplaza el texto oficial ni una asesoría. La versión que vale es la vigente en la Biblioteca del Congreso Nacional. Camila, devolvemos el aire.",
  },
  {
    id: "despide",
    speaker: "camila",
    chapter: "cierre",
    chip: "Cierre",
    say: "Así cerramos el programa uno. Si quiere repetir una letra, un horario o la multa, elija el capítulo: la diapositiva vuelve a escribirse desde el principio. Buenas noches.",
    slideId: "cierre",
    reveal: 2,
  },
];

export const chapters = Array.from(
  lines.reduce((map, line) => {
    if (!map.has(line.chapter)) map.set(line.chapter, line.chip);
    return map;
  }, new Map<string, string>()),
  ([id, chip]) => ({ id, chip }),
);
