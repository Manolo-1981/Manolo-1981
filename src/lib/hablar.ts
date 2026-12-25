type Opciones = {
  femenina: boolean;
  rate: number;
};

let generacion = 0;

function puntaje(voz: SpeechSynthesisVoice, femenina: boolean) {
  const nombre = `${voz.lang} ${voz.name}`.toLowerCase();
  let puntos = 0;
  if (nombre.includes("es-cl") || nombre.includes("es_cl")) puntos += 50;
  else if (nombre.startsWith("es")) puntos += 18;
  else puntos -= 6;

  const mujer =
    /female|mujer|woman|paulina|m[oó]nica|elvira|luc[ií]a|helena|sof[ií]a|camila|sabina|laura|francisca/.test(
      nombre,
    );
  const hombre =
    /male|hombre|\bman\b|jorge|diego|pablo|[aá]lvaro|enrique|raul|ra[uú]l|andr[eé]s|tomas|tom[aá]s/.test(
      nombre,
    );
  if (femenina && mujer) puntos += 16;
  if (!femenina && hombre) puntos += 16;
  if (femenina && hombre) puntos -= 10;
  if (!femenina && mujer) puntos -= 10;
  return puntos;
}

function elegirVoz(femenina: boolean) {
  const voces = window.speechSynthesis?.getVoices() ?? [];
  if (!voces.length) return null;
  return [...voces].sort((a, b) => puntaje(b, femenina) - puntaje(a, femenina))[0] ?? null;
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
      frase.lang = "es-CL";
      frase.rate = opciones.rate;
      frase.pitch = opciones.femenina ? 1.08 : 0.9;
      const voz = elegirVoz(opciones.femenina);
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
