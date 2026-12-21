export type Mode = "mayor" | "menor";
export type Register = "foto" | "mujer" | "hombre";
export type Sway = "suave" | "cadera" | "twist" | "vals" | "tango" | "marcha";

export type Step = {
  k?: number;
  s?: number;
  h?: number;
  b?: number;
  l?: number;
};

export type Rhythm = {
  id: string;
  name: string;
  place: string;
  feel: string;
  bpm: number;
  home: number;
  mode: Mode;
  sway: Sway;
  music: string;
  move: string;
  steps: Step[];
};

export type Persona = {
  id: string;
  name: string;
  note: string;
  look: string;
  src: string | null;
};

export type Fondo = {
  id: string;
  name: string;
  note: string;
  src: string | null;
  prompt: string;
};

export type Song = {
  id: string;
  title: string;
  rhythmId: string;
  lyrics: string;
};

const NOTES = ["Do", "Do♯", "Re", "Re♯", "Mi", "Fa", "Fa♯", "Sol", "Sol♯", "La", "La♯", "Si"];

export function keyLabel(home: number, semis: number, mode: Mode) {
  const name = NOTES[((home + semis) % 12 + 12) % 12];
  return `${name} ${mode}`;
}

export const PERSONAS: Persona[] = [
  {
    id: "galan",
    name: "El galán",
    note: "Esmoquin y pañuelo",
    look: "Hombre adulto de esmoquin oscuro y pañuelo dorado, cabello corto con canas en las sienes y barba breve. Misma cara, misma ropa.",
    src: "/personas/galan.jpg",
  },
  {
    id: "estrella",
    name: "La estrella",
    note: "Vestido rosa, aros de oro",
    look: "Mujer adulta de vestido rosa, aros dorados y ondas oscuras. Sonrisa medida. Misma cara, misma ropa.",
    src: "/personas/estrella.jpg",
  },
  {
    id: "twist",
    name: "El del twist",
    note: "Chaqueta rayada",
    look: "Hombre adulto de chaqueta rayada clara y corbata angosta, listo para girar. Misma cara, misma ropa.",
    src: "/personas/twist.jpg",
  },
  {
    id: "brisa",
    name: "La del malecón",
    note: "Lino y atardecer",
    look: "Mujer adulta de vestido de lino claro, pelo al viento, en una terraza. Misma cara, misma ropa.",
    src: "/personas/brisa.jpg",
  },
];

export const FONDOS: Fondo[] = [
  {
    id: "teatro",
    name: "Teatro",
    note: "Telón y un foco",
    src: "/fondos/teatro.jpg",
    prompt:
      "Escenario de teatro de los años sesenta, telón de terciopelo oscuro y un solo foco dorado sobre el piso de madera. Nadie más en escena.",
  },
  {
    id: "cabaret",
    name: "Cabaret",
    note: "Rosa y oro",
    src: "/fondos/cabaret.jpg",
    prompt:
      "Cabaret íntimo de noche, paredes en penumbra, una luz rosa suave y lámparas doradas. La pista está vacía salvo quien canta.",
  },
  {
    id: "malecon",
    name: "Malecón",
    note: "Viña al atardecer",
    src: "/fondos/malecon.jpg",
    prompt:
      "Malecón de Viña del Mar al atardecer, mar en calma, luces cálidas y brisa. Sin gente alrededor.",
  },
  {
    id: "radio",
    name: "Radio",
    note: "Cabina de voz",
    src: "/fondos/radio.jpg",
    prompt:
      "Cabina de radio de los años sesenta, micrófono de pie, madera tibia y una cortina rosa. Sin público.",
  },
  {
    id: "puerto",
    name: "Puerto",
    note: "Valparaíso mojado",
    src: "/fondos/puerto.jpg",
    prompt:
      "Calle de Valparaíso de noche, después de la lluvia, adoquines húmedos con reflejos dorados y rosas. Sin gente cerca.",
  },
];

export const RHYTHMS: Rhythm[] = [
  {
    id: "bolero",
    name: "Bolero",
    place: "Lento",
    feel: "Cercano",
    bpm: 72,
    home: 2,
    mode: "menor",
    sway: "suave",
    music: "bolero lento con guitarra, bajo y escobillas, instrumental",
    move: "Se mece despacio, da un paso corto y canta de frente, sin apuro.",
    steps: [
      { k: 0.8, b: 0, l: 0 },
      {},
      { h: 0.25 },
      {},
      { s: 0.3, h: 0.2 },
      {},
      { h: 0.25, l: 2 },
      {},
      { k: 0.55, b: 0 },
      {},
      { h: 0.25, b: 4 },
      { l: 4 },
      { s: 0.35, h: 0.2 },
      {},
      { h: 0.2, l: 2 },
      { b: 3 },
    ],
  },
  {
    id: "bachata",
    name: "Bachata",
    place: "Caribe",
    feel: "Romántico",
    bpm: 128,
    home: 9,
    mode: "menor",
    sway: "cadera",
    music: "bachata romántica con guitarra, bongó y güira, instrumental",
    move: "Paso lateral, juntos, lateral y un toque suave. La cadera marca el compás.",
    steps: [
      { k: 0.85, b: 0, h: 0.35 },
      { h: 0.25 },
      { h: 0.3, l: 0 },
      { h: 0.25 },
      { s: 0.45, h: 0.35, b: 0 },
      { h: 0.25 },
      { h: 0.3, l: 3 },
      { h: 0.25 },
      { k: 0.7, h: 0.35, b: 4 },
      { h: 0.25 },
      { h: 0.3, l: 4 },
      { h: 0.25 },
      { s: 0.7, h: 0.4, b: 3 },
      { h: 0.2 },
      { l: 2, h: 0.25 },
      { h: 0.2 },
    ],
  },
  {
    id: "cumbia",
    name: "Cumbia",
    place: "Latam",
    feel: "Alegre",
    bpm: 96,
    home: 7,
    mode: "menor",
    sway: "cadera",
    music: "cumbia colombiana con acordeón, tambora y alegre, instrumental",
    move: "Pasos cortos saltados, la cadera en el tumbao y un giro alegre.",
    steps: [
      { k: 0.9, b: 0, h: 0.3 },
      { h: 0.35 },
      { s: 0.25, h: 0.25 },
      { b: 3, h: 0.3 },
      { h: 0.35, l: 0 },
      { k: 0.4, h: 0.25 },
      { s: 0.55, b: 4 },
      { h: 0.3 },
      { k: 0.75, h: 0.35, l: 4 },
      { h: 0.3 },
      { b: 0, h: 0.25 },
      { s: 0.3, h: 0.3 },
      { h: 0.35, l: 2 },
      { k: 0.35 },
      { b: 3, s: 0.5 },
      { h: 0.25 },
    ],
  },
  {
    id: "cueca",
    name: "Cueca",
    place: "Chile",
    feel: "Pañuelo",
    bpm: 108,
    home: 2,
    mode: "mayor",
    sway: "marcha",
    music: "cueca chilena con guitarra y pandero, instrumental",
    move: "Zapatea suave, alza un pañuelo imaginario y avanza y retrocede jugando.",
    steps: [
      { k: 0.85, b: 0, h: 0.4, l: 0 },
      { h: 0.25 },
      { s: 0.35 },
      { h: 0.3, b: 2 },
      { k: 0.45, h: 0.35, l: 4 },
      { h: 0.25 },
      { k: 0.8, b: 4, s: 0.4 },
      { h: 0.3 },
      { l: 2, h: 0.35 },
      { s: 0.3 },
      { b: 0, h: 0.3 },
      { h: 0.25, l: 4 },
    ],
  },
  {
    id: "tango",
    name: "Tango",
    place: "Río de la Plata",
    feel: "Dramático",
    bpm: 120,
    home: 2,
    mode: "menor",
    sway: "tango",
    music: "tango argentino con bandoneón y piano, instrumental",
    move: "Camina lento, hace una pausa marcada y un giro elegante. La cara se ve siempre.",
    steps: [
      { k: 0.95, b: 0, l: 0 },
      {},
      { s: 0.35 },
      { h: 0.2 },
      { k: 0.8, b: 0, l: 1 },
      {},
      { s: 0.4 },
      { b: 3 },
      { k: 0.85, l: 4 },
      {},
      { s: 0.45, b: 4 },
      { h: 0.2 },
      { k: 0.7, b: 3, l: 3 },
      {},
      { s: 0.55 },
      { l: 0 },
    ],
  },
  {
    id: "salsa",
    name: "Salsa",
    place: "Caribe",
    feel: "Brillante",
    bpm: 172,
    home: 0,
    mode: "menor",
    sway: "cadera",
    music: "salsa con clave, congas y piano montuno, instrumental",
    move: "Paso adelante, al lado y un cruce. Los brazos enmarcan un giro.",
    steps: [
      { k: 0.9, b: 0, h: 0.3 },
      { h: 0.22 },
      { h: 0.28, l: 0 },
      { s: 0.35 },
      { h: 0.3, b: 3 },
      { h: 0.22 },
      { k: 0.55, s: 0.5, l: 3 },
      { h: 0.25 },
      { b: 4, h: 0.3, l: 4 },
      { h: 0.22 },
      { k: 0.7, h: 0.28 },
      { s: 0.4, b: 0 },
      { h: 0.3, l: 2 },
      { h: 0.2 },
      { s: 0.55, b: 3 },
      { h: 0.22 },
    ],
  },
  {
    id: "vals",
    name: "Vals",
    place: "Salón",
    feel: "Tres tiempos",
    bpm: 90,
    home: 5,
    mode: "mayor",
    sway: "vals",
    music: "vals de salón en tres tiempos, orquesta suave, instrumental",
    move: "Tres tiempos largos, sube y baja, y un giro gentil bajo el foco.",
    steps: [
      { k: 0.9, b: 0, l: 0 },
      { h: 0.2 },
      { h: 0.15 },
      { l: 2 },
      { s: 0.4, b: 4, h: 0.25 },
      { h: 0.15 },
      { h: 0.15, l: 4 },
      { h: 0.15 },
      { s: 0.45, b: 2 },
      { h: 0.2 },
      { l: 0, h: 0.15 },
      { h: 0.15 },
    ],
  },
  {
    id: "twist",
    name: "Twist",
    place: "Años 60",
    feel: "Giro",
    bpm: 148,
    home: 4,
    mode: "mayor",
    sway: "twist",
    music: "twist de los años sesenta con guitarra, saxo y batería, instrumental",
    move: "Los pies casi quietos, las rodillas flexionan y la cadera gira de lado a lado.",
    steps: [
      { k: 0.85, b: 0, h: 0.35, l: 0 },
      { h: 0.2 },
      { h: 0.3 },
      { h: 0.2 },
      { s: 0.75, h: 0.4, b: 0 },
      { h: 0.2 },
      { l: 4, h: 0.3 },
      { h: 0.2 },
      { k: 0.7, b: 4, h: 0.35 },
      { h: 0.2 },
      { l: 2, h: 0.3 },
      { h: 0.2 },
      { s: 0.8, h: 0.4, b: 3 },
      { h: 0.2 },
      { l: 4, h: 0.25 },
      { h: 0.2 },
    ],
  },
  {
    id: "balada",
    name: "Balada",
    place: "Estudio",
    feel: "Queda",
    bpm: 68,
    home: 0,
    mode: "mayor",
    sway: "suave",
    music: "balada lenta con piano y cuerdas suaves, instrumental",
    move: "Casi no se desplaza. Respira, mira a cámara y canta con calma.",
    steps: [
      { k: 0.55, b: 0, l: 0 },
      {},
      { h: 0.15 },
      {},
      { s: 0.2 },
      { l: 2 },
      {},
      { h: 0.12 },
      { b: 4, k: 0.4 },
      {},
      { l: 4 },
      {},
      { s: 0.22, b: 2 },
      {},
      { l: 0, h: 0.12 },
      {},
    ],
  },
  {
    id: "ranchera",
    name: "Ranchera",
    place: "Campo",
    feel: "Abierta",
    bpm: 110,
    home: 7,
    mode: "mayor",
    sway: "marcha",
    music: "ranchera con trompeta, guitarra y guitarrón, instrumental",
    move: "Pecho abierto, un paso firme y el brazo que acompaña la frase.",
    steps: [
      { k: 0.9, b: 0, l: 0, h: 0.25 },
      {},
      { h: 0.3 },
      { s: 0.3 },
      { k: 0.55, b: 4, l: 4 },
      {},
      { s: 0.55, h: 0.3 },
      { b: 2 },
      { k: 0.8, l: 2, h: 0.25 },
      {},
      { h: 0.3 },
      { s: 0.35 },
      { b: 0, k: 0.6, l: 4 },
      {},
      { s: 0.6, h: 0.3 },
      { l: 0 },
    ],
  },
];

export const SONGS: Song[] = [
  {
    id: "luna-vina",
    title: "Luna de Viña",
    rhythmId: "balada",
    lyrics:
      "Luna de Viña, quédate\nun minuto más conmigo.\nLa orilla sabe mi nombre\ncuando el verano es testigo.\n\nSi te vas, deja el farol\nencendido en el malecón.\nYo vuelvo el sábado próximo\ncon la misma canción.",
  },
  {
    id: "radio-sabado",
    title: "Radio de sábado",
    rhythmId: "twist",
    lyrics:
      "Sube la radio de sábado\ny no le bajes el dial.\nEl twist empieza en la esquina\ny la ciudad sale a bailar.\n\nDame la mano un instante,\ndespacio, sin apurar.\nSi el disco da otra vuelta,\nnos quedamos a cantar.",
  },
  {
    id: "farol",
    title: "Farol de Valparaíso",
    rhythmId: "bolero",
    lyrics:
      "Farol de Valparaíso,\nno me dejes sin señal.\nBajé la cuesta despacio\npor si volvías al bar.\n\nEl puerto guarda silencio\ny yo guardo la canción.\nSi el barco toca sirena,\nme encuentras en el malecón.",
  },
  {
    id: "carta",
    title: "Carta sin sello",
    rhythmId: "balada",
    lyrics:
      "Te escribí una carta breve\ny se quedó sin sello.\nLa puse bajo la almohada\ncomo un secreto pequeño.\n\nSi algún día la lees,\nno hace falta contestar.\nCon que digas mi nombre\nel sábado va a bastar.",
  },
  {
    id: "rambla",
    title: "Twist en la rambla",
    rhythmId: "cumbia",
    lyrics:
      "En la rambla hay un twist\nque no pide permiso.\nLos zapatos nuevos brillan\ny el compás va de improviso.\n\nGira una vez, gira otra,\ny no mires el reloj.\nLa noche es corta en verano\ny larga si hay canción.",
  },
  {
    id: "mirada",
    title: "Mirada de sábado",
    rhythmId: "bachata",
    lyrics:
      "No me mires tan de frente\nsi el sábado recién empieza.\nDeja el vaso en la mesa\ny acércate un momento.\n\nSi el ritmo pide la quinta,\nyo subo la voz contigo.\nLa noche cabe en un gesto\ny en este estribillo.",
  },
];

export function findRhythm(id: string) {
  return RHYTHMS.find((item) => item.id === id) ?? RHYTHMS[0];
}

export function findFondo(id: string) {
  return FONDOS.find((item) => item.id === id) ?? FONDOS[0];
}

export function findPersona(id: string) {
  return PERSONAS.find((item) => item.id === id) ?? PERSONAS[0];
}

export const LYRIC_LIMIT = 2400;

export function lyricLines(text: string) {
  return text
    .slice(0, LYRIC_LIMIT)
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .filter((line) => !/^(verso|estrofa|coro|intro|puente)\b/i.test(line));
}

export function charsThatFit(seconds: number) {
  return Math.round(seconds * 14);
}

const MORE: Array<(title: string, hook: string) => string[]> = [
  (title, hook) => [
    `${title}, no te apures`,
    "que el ritmo todavía da.",
    "Si el sábado se alarga,",
    "yo me quedo a cantar.",
    "",
    hook,
    "una vez y otra más.",
    "Que el estribillo vuelva",
    "cuando empiece a aclarar.",
  ],
  (title, hook) => [
    "Baja la luz del salón",
    "y sube un tono la voz.",
    `${title} pide la quinta`,
    "y el coro entra después.",
    "",
    hook,
    "si te quedas aquí.",
    "El compás no se cansa",
    "de volver a decir.",
  ],
  (title, hook) => [
    "Queda un verso en el bolsillo",
    "y otro verso en el pie.",
    "No hace falta el final",
    "si el ritmo sigue en pie.",
    "",
    `${title}, otra vuelta`,
    "sin mirar el reloj.",
    hook,
    "y el sábado es de los dos.",
  ],
];

export function amplifySong(title: string, lyrics: string) {
  const name = (title.trim() || "Esta canción").replace(/\s+/g, " ").slice(0, 42);
  const lines = lyricLines(lyrics);
  const hook = (lines[0] || `${name}, quédate un momento`).slice(0, 80);
  const index = (lyrics.match(/\n\n/g) ?? []).length % MORE.length;
  const block = ["", ...MORE[index](name, hook)].join("\n");
  const base = lyrics.trim() ? `${lyrics.trimEnd()}\n${block}` : block.trim();
  return base.slice(0, LYRIC_LIMIT);
}

export function fitSungLyrics(raw: string, seconds: number) {
  const lines = lyricLines(raw);
  const budget = charsThatFit(seconds);
  const kept: string[] = [];
  let count = 0;
  for (const line of lines) {
    const gap = kept.length ? 1 : 0;
    if (count + gap + line.length > budget) {
      const room = budget - count - gap;
      if (room > 12) kept.push(line.slice(0, room).trim());
      break;
    }
    kept.push(line);
    count += gap + line.length;
  }
  return { lines: kept, budget, chars: kept.join("\n").length, dropped: lines.length - kept.length };
}
