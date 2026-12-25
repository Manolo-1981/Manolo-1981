type Opciones = {
  femenina: boolean;
  rate: number;
};

let generacion = 0;

const MUJER =
  /female|mujer|woman|paulina|m[oó]nica|elvira|luc[ií]a|helena|sof[ií]a|camila|sabina|laura|francisca|dalia|elena|paola|mar[ií]a/;
const HOMBRE =
  /male|hombre|\bman\b|jorge|diego|pablo|[aá]lvaro|enrique|raul|ra[uú]l|andr[eé]s|tomas|tom[aá]s|alonso|carlos|miguel|juan|david|sergio/;

function puntaje(voz: SpeechSynthesisVoice, femenina: boolean) {
  const nombre = `${voz.lang} ${voz.name} ${voz.voiceURI ?? ""}`.toLowerCase();
  const lang = voz.lang.toLowerCase().replaceAll("_", "-");
  let puntos = 0;

  if (!lang.startsWith("es")) puntos -= 40;
  else if (lang.startsWith("es-cl")) puntos += femenina ? 28 : 8;
  else if (lang.startsWith("es-mx")) puntos += femenina ? 8 : 30;
  else if (lang.startsWith("es-us")) puntos += femenina ? 6 : 18;
  else if (lang.startsWith("es-es")) puntos += femenina ? 20 : 14;
  else puntos += 10;

  const mujer = MUJER.test(nombre);
  const hombre = HOMBRE.test(nombre);
  if (femenina && mujer) puntos += 32;
  if (!femenina && hombre) puntos += 40;
  if (femenina && hombre) puntos -= 26;
  if (!femenina && mujer) puntos -= 30;
  if (voz.localService) puntos += 3;
  return puntos;
}

function elegirVoz(femenina: boolean) {
  const voces = window.speechSynthesis?.getVoices() ?? [];
  const espanol = voces.filter((voz) => voz.lang.toLowerCase().startsWith("es"));
  const base = espanol.length ? espanol : voces;
  if (!base.length) return null;
  return [...base].sort((a, b) => puntaje(b, femenina) - puntaje(a, femenina))[0] ?? null;
}

/** Tomás suena más grave y un poco más lento. Si el teléfono no tiene voz de hombre, se baja el tono. */
function tonoDe(femenina: boolean, voz: SpeechSynthesisVoice | null) {
  if (femenina) {
    return { pitch: 1.12, rateMul: 1, lang: voz?.lang || "es-CL" };
  }
  const nombre = voz ? `${voz.name} ${voz.voiceURI ?? ""}`.toLowerCase() : "";
  const esHombre = HOMBRE.test(nombre) && !MUJER.test(nombre);
  return {
    pitch: esHombre ? 0.84 : 0.7,
    rateMul: 0.92,
    lang: voz?.lang || "es-MX",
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
      frase.rate = Math.min(1.35, Math.max(0.65, opciones.rate * tono.rateMul));
      frase.pitch = tono.pitch;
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
