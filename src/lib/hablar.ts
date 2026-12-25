type Opciones = {
  femenina: boolean;
  rate: number;
};

let generacion = 0;

const MUJER =
  /female|mujer|woman|paulina|m[oó]nica|elvira|luc[ií]a|helena|sof[ií]a|camila|sabina|laura|francisca|dalia|elena|paola|mar[ií]a|catalina|paloma/;
const HOMBRE =
  /male|hombre|\bman\b|jorge|diego|pablo|[aá]lvaro|enrique|raul|ra[uú]l|andr[eé]s|tomas|tom[aá]s|alonso|carlos|miguel|juan|david|sergio/;
const CLARA = /natural|neural|wavenet|premium|enhanced|google|network/;

function langDe(voz: SpeechSynthesisVoice) {
  return voz.lang.toLowerCase().replaceAll("_", "-");
}

function esChile(voz: SpeechSynthesisVoice) {
  const nombre = `${voz.name} ${voz.voiceURI ?? ""}`.toLowerCase();
  return langDe(voz).startsWith("es-cl") || nombre.includes("chile");
}

function puntaje(voz: SpeechSynthesisVoice, femenina: boolean) {
  const nombre = `${voz.lang} ${voz.name} ${voz.voiceURI ?? ""}`.toLowerCase();
  const lang = langDe(voz);
  let puntos = 0;

  if (esChile(voz)) puntos += 80;
  else if (!lang.startsWith("es")) puntos -= 40;
  else if (lang.startsWith("es-es")) puntos += 14;
  else puntos += 6;

  const mujer = MUJER.test(nombre);
  const hombre = HOMBRE.test(nombre);
  if (femenina && mujer) puntos += 32;
  if (!femenina && hombre) puntos += 48;
  if (femenina && hombre) puntos -= 26;
  if (!femenina && mujer) puntos -= 36;
  if (CLARA.test(nombre)) puntos += 10;
  return puntos;
}

function elegirVoz(femenina: boolean) {
  const voces = window.speechSynthesis?.getVoices() ?? [];
  if (!voces.length) return null;
  if (!femenina) {
    const chilenas = voces.filter(esChile);
    if (chilenas.length) {
      return [...chilenas].sort((a, b) => puntaje(b, false) - puntaje(a, false))[0] ?? null;
    }
    return null;
  }
  const espanol = voces.filter((voz) => langDe(voz).startsWith("es"));
  const base = espanol.length ? espanol : voces;
  return [...base].sort((a, b) => puntaje(b, true) - puntaje(a, true))[0] ?? null;
}

/** Tomás: hombre, dicción clara, español de Chile. El tono no se hunde para que se entienda. */
function tonoDe(femenina: boolean, voz: SpeechSynthesisVoice | null) {
  if (femenina) {
    return { pitch: 1.08, rateMul: 1, lang: voz?.lang || "es-CL" };
  }
  const nombre = voz ? `${voz.name} ${voz.voiceURI ?? ""}`.toLowerCase() : "";
  const esHombre = HOMBRE.test(nombre) && !MUJER.test(nombre);
  return {
    pitch: esHombre ? 1 : 0.9,
    rateMul: 0.98,
    lang: "es-CL",
  };
}

export function callar() {
  generacion += 1;
  if (typeof window !== "undefined") window.speechSynthesis?.cancel();
}

export function hayVoces(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

/** Lee una frase. Si el navegador no tiene voz, espera el tiempo de lectura. */
export function decir(texto: string, opciones: Opciones): Promise<void> {
  const mia = generacion;
  const minima = Math.min(16000, Math.max(1800, (texto.length * 64) / opciones.rate));
  const topeMs = (texto.length * 110) / opciones.rate + 3500;

  return new Promise((resolve) => {
    let cerrado = false;
    const cerrar = () => {
      if (cerrado) return;
      cerrado = true;
      resolve();
    };

    const correr = () => {
      if (mia !== generacion) {
        cerrar();
        return;
      }
      if (!hayVoces()) {
        window.setTimeout(cerrar, minima);
        return;
      }

      const sintesis = window.speechSynthesis;
      const frase = new SpeechSynthesisUtterance(texto);
      const voz = elegirVoz(opciones.femenina);
      const tono = tonoDe(opciones.femenina, voz);
      frase.lang = tono.lang;
      frase.rate = Math.min(1.2, Math.max(0.85, opciones.rate * tono.rateMul));
      frase.pitch = tono.pitch;
      frase.volume = 1;
      if (voz) frase.voice = voz;

      const inicio = performance.now();
      const tope = window.setTimeout(cerrar, topeMs);

      const terminar = (confiarEnElAudio: boolean) => {
        window.clearTimeout(tope);
        if (mia !== generacion) {
          cerrar();
          return;
        }
        if (!confiarEnElAudio) {
          const queda = minima - (performance.now() - inicio);
          if (queda > 0) {
            window.setTimeout(cerrar, queda);
            return;
          }
        }
        cerrar();
      };

      frase.onend = () => {
        const tardo = performance.now() - inicio > 400;
        terminar(tardo);
      };
      frase.onerror = () => terminar(false);

      try {
        sintesis.speak(frase);
      } catch {
        terminar(false);
      }
    };

    window.setTimeout(correr, 70);
  });
}
