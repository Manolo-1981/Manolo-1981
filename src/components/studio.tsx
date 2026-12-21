import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  Check,
  Copy,
  Download,
  ImagePlus,
  Music,
  Pause,
  Play,
  SlidersHorizontal,
  Type,
  UserRound,
  Video,
} from "lucide-react";
import {
  FONDOS,
  LYRIC_LIMIT,
  PERSONAS,
  RHYTHMS,
  SONGS,
  amplifySong,
  findFondo,
  findPersona,
  findRhythm,
  keyLabel,
  lyricLines,
  type Mode,
  type Register,
} from "@/lib/catalog";
import { createEngine, type Engine, type Tick } from "@/lib/engine";
import { VIDEO_STEPS, clipName, danceCss, loadClip, recordShow, storeClip, type FilmFrame, type VideoSeconds } from "@/lib/film";
import { buildPrompt } from "@/lib/prompt";

type Tab = "persona" | "ritmo" | "letra" | "tono" | "fondo";
type Aspect = "9:16" | "1:1" | "16:9";

type Fields = {
  personaId: string;
  rhythmId: string;
  title: string;
  lyrics: string;
  semis: number;
  bpm: number | null;
  mode: "ritmo" | Mode;
  register: Register;
  fondoId: string;
  fondoText: string;
  action: string;
  aspect: Aspect;
  seconds: VideoSeconds;
};

const KEY = "tu-show.v1";
const mira = SONGS.find((song) => song.id === "mirada") ?? SONGS[0];

const INITIAL: Fields = {
  personaId: "estrella",
  rhythmId: mira.rhythmId,
  title: mira.title,
  lyrics: mira.lyrics,
  semis: 0,
  bpm: null,
  mode: "ritmo",
  register: "foto",
  fondoId: "cabaret",
  fondoText: findFondo("cabaret").prompt,
  action: "",
  aspect: "9:16",
  seconds: 25,
};

const TABS: { id: Tab; label: string; icon: typeof UserRound }[] = [
  { id: "persona", label: "Persona", icon: UserRound },
  { id: "ritmo", label: "Ritmo", icon: Music },
  { id: "letra", label: "Letra", icon: Type },
  { id: "tono", label: "Tono", icon: SlidersHorizontal },
  { id: "fondo", label: "Fondo", icon: ImagePlus },
];

function clampSemis(value: number) {
  return Math.max(-5, Math.min(7, value));
}

function readFields(): Fields | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as Partial<Fields>;
    const personaId = PERSONAS.some((item) => item.id === data.personaId)
      ? data.personaId!
      : INITIAL.personaId;
    const rhythmId = RHYTHMS.some((item) => item.id === data.rhythmId) ? data.rhythmId! : INITIAL.rhythmId;
    const fondoId =
      data.fondoId === "libre" || FONDOS.some((item) => item.id === data.fondoId)
        ? data.fondoId!
        : INITIAL.fondoId;
    const mode = data.mode === "mayor" || data.mode === "menor" || data.mode === "ritmo" ? data.mode : "ritmo";
    const register = data.register === "mujer" || data.register === "hombre" || data.register === "foto" ? data.register : "foto";
    const aspect = data.aspect === "16:9" || data.aspect === "1:1" || data.aspect === "9:16" ? data.aspect : "9:16";
    const seconds = VIDEO_STEPS.find((value) => value === data.seconds) ?? 25;
    return {
      personaId,
      rhythmId,
      title: typeof data.title === "string" ? data.title.slice(0, 80) : "",
      lyrics: typeof data.lyrics === "string" ? data.lyrics.slice(0, LYRIC_LIMIT) : "",
      semis: clampSemis(Number(data.semis) || 0),
      bpm: data.bpm == null ? null : Math.max(60, Math.min(180, Number(data.bpm) || 96)),
      mode,
      register,
      fondoId,
      fondoText: typeof data.fondoText === "string" ? data.fondoText.slice(0, 400) : findFondo(fondoId === "libre" ? "teatro" : fondoId).prompt,
      action: typeof data.action === "string" ? data.action.slice(0, 180) : "",
      aspect,
      seconds,
    };
  } catch {
    return null;
  }
}

async function readPhoto(file: File) {
  if (!file.type.startsWith("image/")) throw new Error("Usa una foto JPG, PNG o WEBP.");
  if (file.size > 8_000_000) throw new Error("La foto pasa de 8 MB. Prueba con una más liviana.");
  const data = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("No se pudo leer la foto."));
    reader.readAsDataURL(file);
  });
  return data;
}

export function Studio() {
  const [fields, setFields] = useState<Fields>(INITIAL);
  const [tab, setTab] = useState<Tab>("persona");
  const [photo, setPhoto] = useState<string | null>(null);
  const [partner, setPartner] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [tick, setTick] = useState<Tick>({ step: 0, bar: 0, word: "" });
  const [copied, setCopied] = useState<"todo" | "fondo" | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [motion, setMotion] = useState(true);
  const [recording, setRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [clip, setClip] = useState<{ url: string; blob: Blob } | null>(null);
  const [showFilm, setShowFilm] = useState(false);
  const engineRef = useRef<Engine | null>(null);
  const planRef = useRef<VideoSeconds>(INITIAL.seconds);
  const playingRef = useRef(false);
  const frameRef = useRef<FilmFrame>({
    aspect: "9:16",
    fondo: null,
    figure: null,
    partner: null,
    title: "",
    line: "",
    word: "",
    sway: "suave",
    step: 0,
    playing: false,
    motion: true,
  });
  const abortRef = useRef<AbortController | null>(null);
  const busyRef = useRef(false);

  const rhythm = findRhythm(fields.rhythmId);
  const persona = findPersona(fields.personaId);
  const fondo = fields.fondoId === "libre" ? null : findFondo(fields.fondoId);
  const bpm = fields.bpm ?? rhythm.bpm;
  const mode: Mode = fields.mode === "ritmo" ? rhythm.mode : fields.mode;
  const lines = lyricLines(fields.lyrics);
  const line = lines.length ? lines[tick.bar % lines.length] : "Escribe la letra y elige el ritmo.";
  const tone = keyLabel(rhythm.home, fields.semis, mode);

  const prompt = useMemo(
    () =>
      buildPrompt({
        personaId: fields.personaId,
        ownPhoto: Boolean(photo),
        partner: Boolean(partner),
        rhythmId: fields.rhythmId,
        semis: fields.semis,
        bpm,
        mode,
        register: fields.register,
        lyrics: fields.lyrics,
        title: fields.title,
        fondoId: fields.fondoId,
        fondoText: fields.fondoText,
        action: fields.action,
        aspect: fields.aspect,
        seconds: fields.seconds,
      }),
    [fields, photo, partner, bpm, mode],
  );

  useEffect(() => {
    const saved = readFields();
    if (saved) setFields(saved);
    setHydrated(true);
    setMotion(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const engine = createEngine(setTick);
    engineRef.current = engine;
    void loadClip()
      .then((saved) => {
        if (!saved) return;
        setClip({ url: URL.createObjectURL(saved.blob), blob: saved.blob });
      })
      .catch(() => undefined);
    return () => {
      abortRef.current?.abort();
      window.speechSynthesis?.cancel();
      engine.stop();
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(KEY, JSON.stringify(fields));
  }, [fields, hydrated]);

  useEffect(() => {
    engineRef.current?.set({
      bpm,
      semis: fields.semis,
      mode,
      home: rhythm.home,
      steps: rhythm.steps,
      register: fields.register === "mujer" ? "agudo" : fields.register === "hombre" ? "grave" : "medio",
      lines: lyricLines(fields.lyrics),
    });
  }, [bpm, fields.lyrics, fields.semis, fields.register, mode, rhythm]);

  useEffect(() => {
    if (!playing) {
      window.speechSynthesis?.cancel();
      return;
    }
    const sung = lyricLines(fields.lyrics);
    const text = sung[tick.bar % Math.max(1, sung.length)] ?? "";
    if (!text || typeof window.speechSynthesis === "undefined") return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "es-CL";
      utter.rate = Math.min(1.15, Math.max(0.85, bpm / 110));
      utter.pitch = fields.register === "mujer" ? 1.35 : fields.register === "hombre" ? 0.75 : 1.05;
      window.speechSynthesis.speak(utter);
    } catch {
      /* el navegador no prestó la voz hablada; queda la melodía */
    }
  }, [playing, tick.bar, fields.lyrics, bpm, fields.register]);

  function patch(partial: Partial<Fields>) {
    setFields((current) => ({ ...current, ...partial }));
  }

  async function onPhoto(file: File | undefined, which: "uno" | "dos") {
    if (!file) return;
    try {
      const data = await readPhoto(file);
      if (which === "uno") {
        setPhoto(data);
        setNotice(null);
      } else setPartner(data);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "No se pudo abrir la foto.");
    }
  }

  async function toggle() {
    try {
      const next = await engineRef.current?.toggle();
      setPlaying(Boolean(next));
      setNotice(null);
    } catch (error) {
      setPlaying(false);
      setNotice(error instanceof Error ? error.message : "No pude iniciar el ritmo.");
    }
  }

  function extend() {
    const next = VIDEO_STEPS.find((value) => value > fields.seconds);
    if (!next) {
      setNotice("El vídeo llega hasta 55 segundos.");
      return;
    }
    planRef.current = next;
    patch({ seconds: next });
    setNotice(recording ? `Sigue grabando hasta ${next} segundos.` : `El vídeo durará ${next} segundos.`);
  }

  function amplify() {
    const next = amplifySong(fields.title, fields.lyrics);
    if (next === fields.lyrics) {
      setNotice("La letra ya no cabe más.");
      return;
    }
    patch({ lyrics: next });
    setNotice("Sumé otra estrofa. Puedes editarla.");
  }

  async function createVideo() {
    if (busyRef.current) return;
    const engine = engineRef.current;
    if (!engine) return;
    busyRef.current = true;
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    setRecording(true);
    setElapsed(0);
    setNotice(null);
    try {
      if (!playingRef.current) {
        const next = await engine.toggle();
        setPlaying(Boolean(next));
      }
      const blob = await recordShow({
        seconds: () => planRef.current,
        frame: () => frameRef.current,
        audio: engine.stream(),
        signal: ctrl.signal,
        onElapsed: setElapsed,
      });
      if (ctrl.signal.aborted) return;
      setClip((current) => {
        if (current) URL.revokeObjectURL(current.url);
        return { url: URL.createObjectURL(blob), blob };
      });
      await storeClip({ blob, title: fields.title, seconds: planRef.current }).catch(() => undefined);
      if (playingRef.current) {
        const next = await engine.toggle();
        setPlaying(Boolean(next));
      }
      setNotice("Vídeo listo. Ya puedes verlo y salvarlo.");
      setShowFilm(true);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setNotice(error instanceof Error ? error.message : "No pude crear el vídeo.");
    } finally {
      busyRef.current = false;
      abortRef.current = null;
      setRecording(false);
    }
  }

  function saveVideo() {
    if (!clip) return;
    const link = document.createElement("a");
    link.href = clip.url;
    link.download = clipName(fields.title, clip.blob.type);
    link.click();
    setNotice("Vídeo salvado en tus descargas.");
  }

  async function copy(kind: "todo" | "fondo") {
    const text = kind === "todo" ? prompt.text : fields.fondoText.trim();
    if (!text) {
      setNotice("El prompt del fondo está vacío.");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(kind);
    setNotice(null);
    window.setTimeout(() => setCopied((current) => (current === kind ? null : current)), 1800);
  }

  const ratio = fields.aspect === "16:9" ? "16 / 9" : fields.aspect === "1:1" ? "1 / 1" : "9 / 16";
  const figure = photo ?? persona.src;
  planRef.current = fields.seconds;
  playingRef.current = playing;
  frameRef.current = {
    aspect: fields.aspect,
    fondo: fondo?.src ?? null,
    figure,
    partner,
    title: fields.title || rhythm.name,
    line,
    word: tick.word,
    sway: rhythm.sway,
    step: tick.step,
    playing,
    motion,
  };

  return (
    <main className="min-h-screen bg-bg pb-28 text-fg">
      <header className="mx-auto flex w-full max-w-6xl items-end justify-between gap-4 px-4 pt-5 pb-3 lg:px-6">
        <div>
          <p className="text-xs font-medium tracking-widest text-gold uppercase">En escena</p>
          <h1 className="font-display text-4xl leading-none font-medium">Tu show</h1>
          <p className="mt-2 max-w-sm text-sm text-muted">
            La persona canta, baila y el vídeo sale al terminar.
          </p>
        </div>
        <p className="hidden text-right text-sm text-gold sm:block">
          {tone}
          <span className="mt-1 block text-muted">{bpm} ppm</span>
        </p>
      </header>

      <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:px-6">
        <section className="lg:self-start" aria-label="Escenario">
          <div
            className="relative mx-auto overflow-hidden rounded-lg border border-line bg-surface"
            style={{ aspectRatio: ratio, height: "min(62vh, 680px)", maxWidth: "100%" }}
          >
            {fondo?.src ? (
              <img src={fondo.src} alt="" className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <div className="absolute inset-0 bg-surface-2" />
            )}
            <div className="absolute inset-0 bg-bg/25" />
            <div className={`absolute inset-x-3 top-3 bottom-16 grid ${partner ? "grid-cols-2" : "grid-cols-1"} gap-2`}>
              {figure ? (
                <img
                  src={figure}
                  alt={photo ? "Tu foto" : persona.name}
                  className="stage-figure h-full w-full origin-bottom rounded-lg object-cover object-top shadow-lg"
                  style={{ transform: danceCss(rhythm.sway, tick.step, playing, motion), transition: motion ? "transform 120ms linear" : "none" }}
                />
              ) : null}
              {partner ? (
                <img
                  src={partner}
                  alt="Acompañante"
                  className="stage-figure h-full w-full origin-bottom rounded-lg object-cover object-top"
                  style={{
                    transform: danceCss(rhythm.sway, tick.step + 2, playing, motion),
                    transition: motion ? "transform 120ms linear" : "none",
                  }}
                />
              ) : null}
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-bg/80 px-3 py-3">
              <p className="text-xs text-gold">{fields.title || rhythm.name}</p>
              <p className="font-display text-lg leading-snug">
                <Lyric line={line} word={tick.word} on={playing} />
              </p>
            </div>
            {recording ? (
              <p className="absolute top-3 right-3 rounded-lg bg-bg/80 px-2 py-1 text-sm text-gold" aria-live="polite">
                Grabando {elapsed}/{fields.seconds} s
              </p>
            ) : null}
          </div>
          <div className="mt-3 grid gap-2">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => void createVideo()}
                disabled={recording}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent px-3 text-sm font-medium text-accent-fg disabled:opacity-40"
              >
                <Video className="size-4" aria-hidden />
                {recording ? `Creando ${elapsed} s` : `Crear vídeo · ${fields.seconds} s`}
              </button>
              <button
                type="button"
                onClick={extend}
                disabled={fields.seconds >= 55}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line px-3 text-sm disabled:opacity-40"
              >
                Extender 10 s
              </button>
            </div>
            <button
              type="button"
              onClick={saveVideo}
              disabled={!clip}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-gold px-3 text-sm font-medium text-gold-fg disabled:opacity-40"
            >
              <Download className="size-4" aria-hidden />
              Salvar vídeo
            </button>
            {clip ? (
              <video src={clip.url} controls className="w-full rounded-lg border border-line bg-bg" />
            ) : (
              <p className="text-sm text-muted">
                Crea un vídeo de {fields.seconds} segundos con el ritmo y la letra. Extender suma otros 10.
              </p>
            )}
          </div>
        </section>

        <section className="grid gap-3">
          <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Partes del estudio">
            {TABS.map((item) => {
              const Icon = item.icon;
              const on = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setTab(item.id)}
                  className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg border px-3 text-sm font-medium ${
                    on ? "border-accent bg-accent text-accent-fg" : "border-line bg-surface text-fg"
                  }`}
                >
                  <Icon className="size-4" aria-hidden />
                  {item.label}
                </button>
              );
            })}
          </div>

          {notice ? (
            <p role="alert" className="rounded-lg border border-line bg-surface px-3 py-2 text-sm text-gold">
              {notice}
            </p>
          ) : null}

          {tab === "persona" ? (
            <Panel title="Persona" text="Elige quién canta. Tu foto reemplaza al personaje, sin cambiarle la cara en el prompt.">
              <div className="grid grid-cols-2 gap-2">
                {PERSONAS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={!photo && fields.personaId === item.id}
                    onClick={() => {
                      setPhoto(null);
                      patch({ personaId: item.id });
                    }}
                    className={`overflow-hidden rounded-lg border text-left ${
                      !photo && fields.personaId === item.id ? "border-accent" : "border-line"
                    }`}
                  >
                    {item.src ? <img src={item.src} alt="" className="aspect-[3/4] w-full object-cover" /> : null}
                    <span className="block px-2 pt-2 text-sm">{item.name}</span>
                    <span className="block px-2 pb-2 text-sm text-muted">{item.note}</span>
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                <FileButton label={photo ? "Cambiar mi foto" : "Subir mi foto"} onFile={(file) => void onPhoto(file, "uno")} />
                {photo ? (
                  <Ghost
                    label="Quitar mi foto"
                    onClick={() => {
                      setPhoto(null);
                    }}
                  />
                ) : null}
              </div>
              <div className="grid gap-2 border-t border-line pt-3">
                <p className="text-sm text-muted">Acompañante, si quieres a dos en la escena.</p>
                <div className="flex flex-wrap gap-2">
                  <FileButton
                    label={partner ? "Cambiar acompañante" : "Subir acompañante"}
                    onFile={(file) => void onPhoto(file, "dos")}
                  />
                  {partner ? <Ghost label="Quitar" onClick={() => setPartner(null)} /> : null}
                </div>
              </div>
              <label className="grid gap-2 text-sm text-muted">
                Qué hace
                <textarea
                  value={fields.action}
                  maxLength={180}
                  rows={3}
                  placeholder={rhythm.move}
                  onChange={(event) => patch({ action: event.target.value })}
                  className="rounded-lg border border-line bg-bg px-3 py-2 text-fg"
                />
              </label>
            </Panel>
          ) : null}

          {tab === "ritmo" ? (
            <Panel title="Ritmo" text="La pista suena aquí. El prompt pide el mismo ritmo, sin letra de fondo.">
              <div className="grid grid-cols-2 gap-2">
                {RHYTHMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={fields.rhythmId === item.id}
                    onClick={() => patch({ rhythmId: item.id, bpm: null, mode: "ritmo", semis: 0 })}
                    className={`min-h-11 rounded-lg border px-3 py-2 text-left ${
                      fields.rhythmId === item.id ? "border-accent bg-accent text-accent-fg" : "border-line bg-bg text-fg"
                    }`}
                  >
                    <span className="block text-sm font-medium">{item.name}</span>
                    <span className={`block text-sm ${fields.rhythmId === item.id ? "text-accent-fg" : "text-muted"}`}>
                      {item.feel} · {item.bpm}
                    </span>
                  </button>
                ))}
              </div>
            </Panel>
          ) : null}

          {tab === "letra" ? (
            <Panel title="Letra" text="Escribe la canción o amplíala. Una frase por línea. Las letras son originales, no discos ajenos.">
              <label className="grid gap-2 text-sm text-muted">
                Canción
                <input
                  value={fields.title}
                  maxLength={80}
                  onChange={(event) => patch({ title: event.target.value })}
                  className="h-11 rounded-lg border border-line bg-bg px-3 text-fg"
                />
              </label>
              <label className="grid gap-2 text-sm text-muted">
                <span className="flex items-center justify-between gap-2">
                  Letra
                  <span className="tabular-nums">
                    {fields.lyrics.length}/{LYRIC_LIMIT}
                  </span>
                </span>
                <textarea
                  value={fields.lyrics}
                  maxLength={LYRIC_LIMIT}
                  rows={14}
                  onChange={(event) => patch({ lyrics: event.target.value })}
                  className="min-h-64 rounded-lg border border-line bg-bg px-3 py-2 text-fg"
                />
              </label>
              <button
                type="button"
                onClick={amplify}
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-line px-3 text-sm font-medium"
              >
                Ampliar canción
              </button>
              <p className="text-sm text-muted">
                En {fields.seconds} s el vídeo canta {prompt.sung.chars} de {prompt.sung.budget} letras
                {prompt.sung.dropped > 0 ? `. Quedan ${prompt.sung.dropped} fuera: extiende el vídeo o acorta la letra.` : "."}
              </p>
              <div className="grid gap-2">
                {SONGS.map((song) => (
                  <button
                    key={song.id}
                    type="button"
                    onClick={() =>
                      patch({
                        title: song.title,
                        lyrics: song.lyrics,
                        rhythmId: song.rhythmId,
                        bpm: null,
                        mode: "ritmo",
                        semis: 0,
                      })
                    }
                    className="min-h-11 rounded-lg border border-line px-3 py-2 text-left text-sm"
                  >
                    {song.title}
                    <span className="mt-0.5 block text-muted">{findRhythm(song.rhythmId).name}</span>
                  </button>
                ))}
              </div>
            </Panel>
          ) : null}

          {tab === "tono" ? (
            <Panel
              title="Modulación"
              text="Sube o baja el tono mientras suena. La quinta cambia la canción de centro, como un estribillo nuevo."
            >
              <p className="font-display text-3xl text-gold">{tone}</p>
              <p className="text-sm text-muted">
                {fields.semis === 0 ? "Tono del ritmo" : fields.semis > 0 ? `+${fields.semis} semitonos` : `${fields.semis} semitonos`}
              </p>
              <label className="grid gap-1 text-sm text-muted">
                <span className="flex justify-between">
                  Semitonos
                  <span className="text-fg tabular-nums">{fields.semis}</span>
                </span>
                <input
                  type="range"
                  min={-5}
                  max={7}
                  step={1}
                  value={fields.semis}
                  aria-label="Semitonos de modulación"
                  onChange={(event) => patch({ semis: Number(event.target.value) })}
                />
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" className="min-h-11 rounded-lg border border-line text-sm" onClick={() => patch({ semis: clampSemis(fields.semis - 1) })}>
                  Bajar un semitono
                </button>
                <button type="button" className="min-h-11 rounded-lg border border-line text-sm" onClick={() => patch({ semis: clampSemis(fields.semis + 1) })}>
                  Subir un semitono
                </button>
                <button
                  type="button"
                  className="min-h-11 rounded-lg bg-gold text-sm font-medium text-gold-fg"
                  onClick={() => patch({ semis: 7 })}
                >
                  Modular a la quinta
                </button>
                <button type="button" className="min-h-11 rounded-lg border border-line text-sm" onClick={() => patch({ semis: 0, mode: "ritmo" })}>
                  Volver al tono
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    ["ritmo", "Del ritmo"],
                    ["mayor", "Mayor"],
                    ["menor", "Menor"],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={fields.mode === id}
                    onClick={() => patch({ mode: id })}
                    className={`min-h-11 rounded-lg border text-sm ${
                      fields.mode === id ? "border-accent bg-accent text-accent-fg" : "border-line text-fg"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <label className="grid gap-1 text-sm text-muted">
                <span className="flex justify-between">
                  Tempo
                  <span className="text-fg tabular-nums">{bpm} ppm</span>
                </span>
                <input
                  type="range"
                  min={60}
                  max={180}
                  step={1}
                  value={bpm}
                  aria-label="Tempo en pulsos por minuto"
                  onChange={(event) => patch({ bpm: Number(event.target.value) })}
                />
              </label>
              <button type="button" className="min-h-11 rounded-lg border border-line text-sm" onClick={() => patch({ bpm: null })}>
                Tempo del ritmo ({rhythm.bpm})
              </button>
              <fieldset className="grid gap-2">
                <legend className="text-sm text-muted">Registro de la voz</legend>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      ["foto", "Como la foto"],
                      ["mujer", "Mujer"],
                      ["hombre", "Hombre"],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={fields.register === id}
                      onClick={() => patch({ register: id })}
                      className={`min-h-11 rounded-lg border px-2 text-sm ${
                        fields.register === id ? "border-accent bg-accent text-accent-fg" : "border-line text-fg"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <p className="text-sm text-muted">La pista sube o baja de octava. No copia la voz de un cantante real.</p>
              </fieldset>
            </Panel>
          ) : null}

          {tab === "fondo" ? (
            <Panel title="Fondo" text="La foto ambienta el escenario. El texto es el prompt que se copia para el video.">
              <div className="grid grid-cols-2 gap-2">
                {FONDOS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={fields.fondoId === item.id}
                    onClick={() => patch({ fondoId: item.id, fondoText: item.prompt })}
                    className={`overflow-hidden rounded-lg border text-left ${
                      fields.fondoId === item.id ? "border-accent" : "border-line"
                    }`}
                  >
                    {item.src ? <img src={item.src} alt="" className="aspect-video w-full object-cover" /> : null}
                    <span className="block px-2 pt-2 text-sm">{item.name}</span>
                    <span className="block px-2 pb-2 text-sm text-muted">{item.note}</span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                aria-pressed={fields.fondoId === "libre"}
                onClick={() => patch({ fondoId: "libre" })}
                className={`min-h-11 rounded-lg border text-sm ${
                  fields.fondoId === "libre" ? "border-accent bg-accent text-accent-fg" : "border-line text-fg"
                }`}
              >
                Solo el prompt, sin foto de fondo
              </button>
              <label className="grid gap-2 text-sm text-muted">
                Prompt del fondo
                <textarea
                  value={fields.fondoText}
                  maxLength={400}
                  rows={4}
                  onChange={(event) => patch({ fondoText: event.target.value })}
                  className="rounded-lg border border-line bg-bg px-3 py-2 text-fg"
                />
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    ["9:16", "Vertical"],
                    ["1:1", "Cuadrado"],
                    ["16:9", "Horizontal"],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={fields.aspect === id}
                    onClick={() => patch({ aspect: id })}
                    className={`min-h-11 rounded-lg border text-sm ${
                      fields.aspect === id ? "border-accent bg-accent text-accent-fg" : "border-line text-fg"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="grid gap-2 rounded-lg border border-line bg-bg p-3">
                <p className="text-sm text-gold">Prompt completo</p>
                <pre className="font-sans text-sm leading-relaxed whitespace-pre-wrap text-fg">{prompt.text}</pre>
              </div>
            </Panel>
          ) : null}
        </section>
      </div>

      {showFilm && clip ? (
        <div className="fixed inset-0 z-40 grid items-end bg-bg/80 p-3 sm:items-center" role="dialog" aria-label="Vídeo del show">
          <div className="mx-auto grid w-full max-w-md gap-3 rounded-lg border border-line bg-surface p-3">
            <h2 className="font-display text-2xl">Tu vídeo</h2>
            <video src={clip.url} controls autoPlay playsInline className="max-h-[70vh] w-full rounded-lg bg-bg" />
            <button
              type="button"
              onClick={saveVideo}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-gold text-sm font-medium text-gold-fg"
            >
              <Download className="size-4" aria-hidden />
              Salvar vídeo
            </button>
            <button type="button" onClick={() => setShowFilm(false)} className="min-h-11 rounded-lg border border-line text-sm">
              Cerrar
            </button>
          </div>
        </div>
      ) : null}

      <footer className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-2 px-3 py-3">
          <button
            type="button"
            onClick={() => void toggle()}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-4 text-sm font-medium text-accent-fg"
          >
            {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
            {playing ? "Pausa" : "Cantar y bailar"}
          </button>
          <button
            type="button"
            onClick={() => void copy("fondo")}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-3 text-sm"
          >
            {copied === "fondo" ? <Check className="size-4" aria-hidden /> : <ImagePlus className="size-4" aria-hidden />}
            Fondo
          </button>
          <button
            type="button"
            onClick={() => void copy("todo")}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-gold px-3 text-sm font-medium text-gold-fg"
          >
            {copied === "todo" ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
            {copied === "todo" ? "Copiado" : "Copiar prompt"}
          </button>
        </div>
      </footer>
    </main>
  );
}

function Lyric({ line, word, on }: { line: string; word: string; on: boolean }) {
  if (!on || !word) return <>{line}</>;
  const at = line.toLowerCase().indexOf(word.toLowerCase());
  if (at < 0) return <>{line}</>;
  return (
    <>
      {line.slice(0, at)}
      <span className="text-gold">{line.slice(at, at + word.length)}</span>
      {line.slice(at + word.length)}
    </>
  );
}

function Panel({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <div className="grid gap-3 rounded-lg border border-line bg-surface p-3">
      <div>
        <h2 className="font-display text-2xl font-medium">{title}</h2>
        <p className="mt-1 text-sm text-muted">{text}</p>
      </div>
      {children}
    </div>
  );
}

function FileButton({ label, onFile }: { label: string; onFile: (file: File | undefined) => void }) {
  return (
    <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-line bg-surface-2 px-3 text-sm font-medium">
      <ImagePlus className="size-4" aria-hidden />
      {label}
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          onFile(file);
        }}
      />
    </label>
  );
}

function Ghost({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm text-muted">
      {label}
    </button>
  );
}
