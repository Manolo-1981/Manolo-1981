import {
  charsThatFit,
  findFondo,
  findPersona,
  findRhythm,
  fitSungLyrics,
  keyLabel,
  type Mode,
  type Register,
} from "@/lib/catalog";

export type PromptInput = {
  personaId: string;
  ownPhoto: boolean;
  partner: boolean;
  rhythmId: string;
  semis: number;
  bpm: number;
  mode: Mode;
  register: Register;
  lyrics: string;
  title: string;
  fondoId: string;
  fondoText: string;
  action: string;
  aspect: "9:16" | "1:1" | "16:9";
  seconds: number;
};

const VOICE: Record<Register, string> = {
  foto: "la persona de la foto: si es mujer, voz de mujer; si es hombre, voz de hombre",
  mujer: "mujer adulta",
  hombre: "hombre adulto",
};

const FRAME: Record<PromptInput["aspect"], string> = {
  "9:16": "vertical 9:16",
  "1:1": "cuadrado",
  "16:9": "horizontal 16:9",
};

export function buildPrompt(input: PromptInput) {
  const rhythm = findRhythm(input.rhythmId);
  const persona = findPersona(input.personaId);
  const fondo = input.fondoId === "libre" ? null : findFondo(input.fondoId);
  const sung = fitSungLyrics(input.lyrics, input.seconds);
  const tone = keyLabel(rhythm.home, input.semis, input.mode);
  const who = input.ownPhoto
    ? "La persona de la foto. Conserva ese rostro en todo el clip: ojos, nariz, boca, mandíbula, edad, piel, pelo, lentes y barba si los tiene. No la embellezcas, no la rejuvenezcas y no la cambies por otra."
    : `${persona.name}. ${persona.look} No cambies de persona en ningún segundo.`;
  const pair = input.partner
    ? "Hay una segunda persona adulta, la de la otra foto. Las dos se reconocen, no se fusionan y no se tapan la cara."
    : "No agregues otras personas.";
  const letter = sung.lines.length
    ? `Canta solo estas palabras, en español, sin inventar el resto: «${sung.lines.join(" / ")}».`
    : "No inventes una letra. Si no hay texto, tararea el ritmo sin palabras.";
  const scene = (input.fondoText || fondo?.prompt || "El lugar que ya se ve.").replace(/\s+/g, " ").trim();
  const move = input.action.trim() || rhythm.move;

  const lines = [
    who,
    pair,
    `Canta con voz de ${VOICE[input.register]}. El timbre no cambia. La boca marca cada sílaba a tiempo con la música.`,
    `Ritmo: ${rhythm.name} a ${input.bpm} pulsos por minuto, en ${tone}. ${rhythm.move}`,
    `Música de fondo: ${rhythm.music}. No la anuncies ni la describas en voz alta.`,
    input.title.trim() ? `La canción se llama «${input.title.trim()}». No escribas el título en pantalla.` : "",
    letter,
    `En escena: ${move}`,
    `Fondo: ${scene} El lugar sigue igual. No lo menciones.`,
    `Encuadre ${FRAME[input.aspect]}, ${input.seconds} segundos, un solo plano continuo. La persona cabe entera, sin salirse del cuadro.`,
    "Sin subtítulos, sin texto en pantalla, sin logos y sin marca de agua.",
  ].filter(Boolean);

  return {
    text: lines.join("\n"),
    tone,
    sung,
    budget: charsThatFit(input.seconds),
  };
}
