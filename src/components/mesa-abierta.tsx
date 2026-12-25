import { useEffect, useRef, useState } from "react";
import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { cast, chapters, lines, slides, type Beat, type Line, type SpeakerId } from "@/data/programa";
import { callar, decir, hayVoces } from "@/lib/hablar";
import { ConsultasPublico } from "@/components/consultas-publico";

type Fase = "idle" | "playing" | "paused" | "ended";
type Vista = "norma" | "consultas";

const velocidades = [
  { id: "lenta", valor: 0.92, etiqueta: "Lenta" },
  { id: "clara", valor: 1, etiqueta: "Clara" },
  { id: "agil", valor: 1.12, etiqueta: "Ágil" },
] as const;

function fraseVisible(linea: Line) {
  if (linea.question) return linea.question;
  return linea.say;
}

export function MesaAbierta() {
  const [indice, setIndice] = useState(0);
  const [fase, setFase] = useState<Fase>("idle");
  const [velocidad, setVelocidad] = useState(1);
  const [conVoz, setConVoz] = useState(true);
  const [vista, setVista] = useState<Vista>("norma");
  const indiceRef = useRef(0);
  const faseRef = useRef<Fase>("idle");
  const velocidadRef = useRef(1);
  const token = useRef(0);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setConVoz(hayVoces());
    const sintesis = window.speechSynthesis;
    sintesis?.getVoices();
    const calentar = () => sintesis?.getVoices();
    sintesis?.addEventListener("voiceschanged", calentar);
    return () => {
      sintesis?.removeEventListener("voiceschanged", calentar);
      token.current += 1;
      callar();
    };
  }, []);

  useEffect(() => {
    const nodo = panel.current?.querySelector<HTMLElement>("[data-activo='true']");
    if (!nodo) return;
    const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    nodo.scrollIntoView({ block: "nearest", behavior: suave ? "smooth" : "auto" });
  }, [indice]);

  useEffect(() => {
    const alTeclado = (evento: KeyboardEvent) => {
      if (evento.code !== "Space" || evento.repeat) return;
      const tag = (evento.target as HTMLElement | null)?.tagName;
      if (tag === "BUTTON" || tag === "A") return;
      evento.preventDefault();
      if (faseRef.current === "playing") pausar();
      else reproducirDesde(indiceRef.current === lines.length - 1 && faseRef.current === "ended" ? 0 : indiceRef.current);
    };
    window.addEventListener("keydown", alTeclado);
    return () => window.removeEventListener("keydown", alTeclado);
  }, []);

  const linea = lines[indice];
  const persona = cast[linea.speaker];
  const hablando: SpeakerId | null = fase === "playing" ? linea.speaker : null;

  function fijarFase(siguiente: Fase) {
    faseRef.current = siguiente;
    setFase(siguiente);
  }

  function interrumpir() {
    token.current += 1;
    callar();
  }

  async function correr(desde: number, mio: number) {
    for (let i = desde; i < lines.length; i += 1) {
      if (mio !== token.current || faseRef.current !== "playing") return;
      indiceRef.current = i;
      setIndice(i);
      const actual = lines[i];
      await decir(actual.say, {
        femenina: actual.speaker === "camila",
        rate: velocidadRef.current,
      });
      if (mio !== token.current || faseRef.current !== "playing") return;
    }
    if (mio === token.current) fijarFase("ended");
  }

  function reproducirDesde(i: number) {
    const destino = Math.min(lines.length - 1, Math.max(0, i));
    interrumpir();
    const mio = token.current;
    indiceRef.current = destino;
    setIndice(destino);
    fijarFase("playing");
    void correr(destino, mio);
  }

  function pausar() {
    fijarFase("paused");
    interrumpir();
  }

  function alPlay() {
    if (faseRef.current === "playing") {
      pausar();
      return;
    }
    const reinicio = faseRef.current === "ended" ? 0 : indiceRef.current;
    reproducirDesde(reinicio);
  }

  function paso(delta: number) {
    const destino = Math.min(lines.length - 1, Math.max(0, indiceRef.current + delta));
    if (faseRef.current === "playing") {
      reproducirDesde(destino);
      return;
    }
    indiceRef.current = destino;
    setIndice(destino);
    if (faseRef.current === "idle" || faseRef.current === "ended") fijarFase("paused");
  }

  function irAlCapitulo(id: string) {
    const destino = lines.findIndex((item) => item.chapter === id);
    if (destino < 0) return;
    if (faseRef.current === "playing") reproducirDesde(destino);
    else {
      indiceRef.current = destino;
      setIndice(destino);
      if (faseRef.current === "idle" || faseRef.current === "ended") fijarFase("paused");
    }
  }

  function cambiarVelocidad(valor: number) {
    velocidadRef.current = valor;
    setVelocidad(valor);
  }

  function abrirVista(siguiente: Vista) {
    if (siguiente !== "norma" && faseRef.current === "playing") fijarFase("paused");
    if (siguiente !== "norma") interrumpir();
    setVista(siguiente);
  }

  const progreso = indice / (lines.length - 1);
  const etiquetaPlay =
    fase === "playing" ? "Pausar" : fase === "paused" ? "Seguir" : fase === "ended" ? "Otra vez" : "Escuchar";

  return (
    <main
      className={`mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 lg:px-6 ${
        vista === "norma" ? "lg:h-dvh lg:overflow-hidden" : ""
      }`}
    >
      <header className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-wide text-brass uppercase">Ley N° 19.925</p>
          <h1 className="font-display text-3xl leading-none text-paper text-balance sm:text-4xl">Mesa Abierta</h1>
          <p className="mt-1 text-sm text-paper/70">
            {vista === "norma"
              ? "Primero la normativa, sin costo · Camila pregunta, Tomás responde"
              : "Después, la consulta del público, con costo"}
          </p>
        </div>
        <p className="flex shrink-0 items-center gap-2 text-xs font-medium tracking-wide text-paper uppercase">
          <span
            className={`inline-block size-2.5 rounded-full ${
              vista === "norma" && fase === "playing" ? "lamp-live bg-brass" : "bg-paper/30"
            }`}
            aria-hidden
          />
          {vista === "consultas" ? "Con costo" : fase === "playing" ? "Al aire" : fase === "ended" ? "Cierre" : "En cabina"}
        </p>
      </header>

      <div className="flex gap-2" role="tablist" aria-label="Partes del programa">
        <button
          type="button"
          onClick={() => abrirVista("norma")}
          className={`h-11 rounded-full px-4 text-sm font-medium ${vista === "norma" ? "bg-paper text-ink" : "bg-paper/10 text-paper"}`}
          aria-pressed={vista === "norma"}
        >
          Normativa
        </button>
        <button
          type="button"
          onClick={() => abrirVista("consultas")}
          className={`h-11 rounded-full px-4 text-sm font-medium ${vista === "consultas" ? "bg-wine text-paper" : "bg-paper/10 text-paper"}`}
          aria-pressed={vista === "consultas"}
        >
          Consultas del público · con costo
        </button>
      </div>

      {vista === "consultas" ? (
        <ConsultasPublico modulos={chapters.filter((capitulo) => capitulo.id !== "cierre")} />
      ) : (
        <>
      <div className="grid gap-4 lg:min-h-0 lg:flex-1 lg:grid-cols-4">
        <aside className="grid grid-cols-2 gap-3 lg:col-span-1 lg:grid-cols-1 lg:content-start">
          <Rostro id="camila" activo={hablando === "camila"} atenuado={hablando !== null && hablando !== "camila"} />
          <Rostro id="tomas" activo={hablando === "tomas"} atenuado={hablando !== null && hablando !== "tomas"} />
        </aside>

        <section className="flex min-h-0 flex-col gap-3 lg:col-span-3 lg:overflow-hidden">
          <div ref={panel} className="flex min-h-[32rem] flex-col lg:min-h-0 lg:flex-1">
            <Proyector linea={linea} enVivo={fase === "playing"} />
          </div>
          <p className="text-sm text-pretty text-paper/80" aria-live="polite">
            <span className="font-medium text-brass">{persona.name}. </span>
            {fraseVisible(linea)}
          </p>
        </section>
      </div>

      <nav className="flex gap-2 overflow-x-auto" aria-label="Capítulos">
        {chapters.map((capitulo) => {
          const activo = capitulo.id === linea.chapter;
          return (
            <button
              key={capitulo.id}
              type="button"
              onClick={() => irAlCapitulo(capitulo.id)}
              className={`h-11 shrink-0 rounded-full px-4 text-sm font-medium ${
                activo ? "bg-wine text-paper" : "bg-paper/10 text-paper"
              }`}
              aria-current={activo ? "true" : undefined}
            >
              {capitulo.chip}
            </button>
          );
        })}
      </nav>

      <div className="flex flex-col gap-3 border-t border-paper/15 pt-3">
        <div className="h-1 overflow-hidden rounded-full bg-paper/15" aria-hidden>
          <div className="h-full bg-brass" style={{ width: `${Math.round(progreso * 100)}%` }} />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => paso(-1)}
              disabled={indice === 0}
              className="grid size-11 place-items-center rounded-full bg-paper/10 text-paper disabled:opacity-40"
              aria-label="Frase anterior"
            >
              <SkipBack className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={alPlay}
              className="flex h-14 items-center gap-2 rounded-full bg-wine px-5 text-base font-medium text-paper"
            >
              {fase === "playing" ? <Pause className="size-5" aria-hidden /> : <Play className="size-5" aria-hidden />}
              {etiquetaPlay}
            </button>
            <button
              type="button"
              onClick={() => paso(1)}
              disabled={indice === lines.length - 1}
              className="grid size-11 place-items-center rounded-full bg-paper/10 text-paper disabled:opacity-40"
              aria-label="Frase siguiente"
            >
              <SkipForward className="size-5" aria-hidden />
            </button>
          </div>

          <div className="flex items-center gap-1 rounded-full bg-paper/10 p-1" role="group" aria-label="Velocidad">
            {velocidades.map((opcion) => {
              const activa = velocidad === opcion.valor;
              return (
                <button
                  key={opcion.id}
                  type="button"
                  onClick={() => cambiarVelocidad(opcion.valor)}
                  className={`h-11 rounded-full px-3 text-sm font-medium ${
                    activa ? "bg-paper text-ink" : "text-paper/80"
                  }`}
                  aria-pressed={activa}
                >
                  {opcion.etiqueta}
                </button>
              );
            })}
          </div>

          <p className="ml-auto text-xs tabular-nums text-paper/60">
            {indice + 1} / {lines.length}
            <span className="hidden sm:inline">
              {" "}
              · {conVoz ? "Camila y Tomás en español de Chile" : "Sin voz: la diapositiva avanza igual"}
            </span>
          </p>
        </div>
      </div>
        </>
      )}
    </main>
  );
}

function Rostro({ id, activo, atenuado }: { id: SpeakerId; activo: boolean; atenuado: boolean }) {
  const persona = cast[id];
  return (
    <figure
      className={`overflow-hidden rounded-card bg-ink ${
        activo ? "ring-2 ring-wine" : "ring-1 ring-paper/15"
      } ${atenuado ? "opacity-55" : ""}`}
    >
      <div className="relative aspect-4/3 overflow-hidden lg:aspect-3/4 lg:max-h-64">
        <img
          src={persona.src}
          alt=""
          width={1200}
          height={1600}
          className="portrait h-full w-full object-cover"
        />
        {activo ? (
          <span className="eq absolute bottom-3 left-3 flex items-end gap-1 rounded-full bg-ink/80 px-2 py-1.5">
            <i />
            <i />
            <i />
            <i />
          </span>
        ) : null}
      </div>
      <figcaption className="flex items-baseline justify-between gap-2 px-3 py-2">
        <span className="font-display text-lg text-paper">{persona.name}</span>
        <span className="text-xs tracking-wide text-brass uppercase">{persona.role}</span>
      </figcaption>
    </figure>
  );
}

function Proyector({ linea, enVivo }: { linea: Line; enVivo: boolean }) {
  if (linea.question) {
    return (
      <article className="flex min-h-[32rem] flex-1 flex-col overflow-y-auto rounded-card bg-paper px-5 py-6 text-ink ring-1 ring-brass/50 sm:px-8 sm:py-8 lg:min-h-0">
        <p className="text-xs font-medium tracking-wide text-wine uppercase">Pregunta · {linea.chip}</p>
        <h2 className="mt-3 font-display text-3xl leading-tight text-balance text-ink italic sm:text-4xl">
          {linea.question}
        </h2>
        <p className="mt-auto pt-6 text-sm text-ink/70">Tomás responde a continuación. La diapositiva se arma con su respuesta.</p>
      </article>
    );
  }

  const slide = linea.slideId ? slides[linea.slideId] : slides.apertura;
  const total = slide.beats.length;
  const visibles = linea.reveal == null ? total : Math.min(total, linea.reveal);
  const marcarUltimo = linea.reveal != null && enVivo;

  return (
    <article className="flex min-h-[32rem] flex-1 flex-col overflow-y-auto rounded-card bg-paper px-5 py-6 text-ink ring-1 ring-brass/50 sm:px-8 sm:py-8 lg:min-h-0">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-xs font-medium tracking-wide text-wine uppercase">{slide.kicker}</p>
        <p className="text-xs tabular-nums text-ink/50">
          {visibles}/{total}
        </p>
      </div>
      <h2 className="mt-2 font-display text-3xl leading-tight text-balance text-ink sm:text-4xl">{slide.title}</h2>
      <div className="mt-5 flex flex-col gap-3">
        {slide.beats.slice(0, visibles).map((beat, i) => (
          <Bloque key={`${slide.id}-${i}`} beat={beat} activo={marcarUltimo && i === visibles - 1} />
        ))}
      </div>
      <p className="mt-auto border-t border-ink/10 pt-3 text-xs text-ink/60">
        Resumen educativo de la Ley N° 19.925. No reemplaza el texto vigente ni la ordenanza de su comuna.
      </p>
    </article>
  );
}

function Bloque({ beat, activo }: { beat: Beat; activo: boolean }) {
  const marca = activo ? "beat-in border-l-2 border-wine pl-3" : "border-l-2 border-transparent pl-3";
  return (
    <div className={marca} data-activo={activo ? "true" : undefined}>
      {activo ? <p className="mb-1 text-xs font-medium tracking-wide text-wine uppercase">En esta frase</p> : null}
      <Cuerpo beat={beat} />
    </div>
  );
}

function Cuerpo({ beat }: { beat: Beat }) {
  switch (beat.kind) {
    case "prose":
      return <p className="text-base text-pretty text-ink/85">{beat.text}</p>;
    case "quote":
      return (
        <blockquote className="border-l-0 bg-ink/5 px-4 py-3">
          <p className="font-display text-xl leading-snug text-pretty text-ink">{beat.text}</p>
          <footer className="mt-2 text-xs tracking-wide text-wine uppercase">{beat.cite}</footer>
        </blockquote>
      );
    case "metrics":
      return (
        <ul className="grid gap-2 sm:grid-cols-3">
          {beat.items.map((item) => (
            <li key={item.label} className="bg-ink/5 px-3 py-3">
              <p className="text-xs tracking-wide text-ink/55 uppercase">{item.label}</p>
              <p className="mt-1 font-display text-2xl leading-none text-wine tabular-nums">{item.value}</p>
              <p className="mt-1 text-sm text-ink/75">{item.hint}</p>
            </li>
          ))}
        </ul>
      );
    case "point":
      return (
        <div>
          <h3 className="font-display text-xl text-ink">{beat.title}</h3>
          <p className="mt-1 text-sm text-pretty text-ink/80">{beat.body}</p>
        </div>
      );
    case "patent":
      return (
        <div className="flex items-start gap-3 border-t border-ink/10 pt-3">
          <span className="grid size-11 shrink-0 place-items-center bg-wine font-display text-xl text-paper">
            {beat.letra}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-lg text-ink">{beat.name}</h3>
              <p className="shrink-0 font-display text-lg text-wine tabular-nums">{beat.utm}</p>
            </div>
            <p className="text-sm text-pretty text-ink/75">{beat.meta}</p>
          </div>
        </div>
      );
    case "hour":
      return (
        <div className="flex flex-col gap-1 border-t border-ink/10 pt-3 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h3 className="font-display text-lg text-ink">{beat.place}</h3>
            <p className="text-sm text-pretty text-ink/75">{beat.note}</p>
          </div>
          <p className="shrink-0 font-display text-xl text-wine tabular-nums">{beat.time}</p>
        </div>
      );
    case "warn":
      return <p className="bg-wine/10 px-3 py-3 text-sm text-pretty text-ink">{beat.text}</p>;
    default:
      return null;
  }
}
