export const VIDEO_STEPS = [25, 35, 45, 55] as const;
export type VideoSeconds = (typeof VIDEO_STEPS)[number];

export type FilmFrame = {
  aspect: "9:16" | "1:1" | "16:9";
  fondo: string | null;
  figure: string | null;
  partner: string | null;
  title: string;
  line: string;
  word: string;
  sway: string;
  step: number;
  playing: boolean;
  motion: boolean;
};

export type SavedClip = { blob: Blob; title: string; seconds: number };

const SIZE: Record<FilmFrame["aspect"], [number, number]> = {
  "9:16": [720, 1280],
  "1:1": [960, 960],
  "16:9": [1280, 720],
};

const DUSK = "#12090d";
const BLUSH = "#fff4f6";
const GOLD = "#e7c17a";

const ready = new Map<string, HTMLImageElement | null>();
const pending = new Map<string, Promise<HTMLImageElement | null>>();

export type Dance = { x: number; y: number; rot: number; scale: number; skew: number };

export function dancePose(kind: string, step: number, playing: boolean, motion: boolean): Dance {
  const still: Dance = { x: 0, y: 0, rot: 0, scale: 1, skew: 0 };
  if (!playing || !motion) return still;
  const beat = step % 8;
  const phase = step % 4;
  const side = beat < 4 ? -1 : 1;
  if (kind === "twist") {
    return { x: side * 34, y: phase % 2 === 0 ? -28 : 0, rot: side * 16, scale: phase % 2 === 0 ? 1.06 : 0.94, skew: side * 8 };
  }
  if (kind === "cadera") {
    return { x: side * 42, y: phase === 0 ? -18 : 6, rot: side * 8, scale: 1, skew: side * 12 };
  }
  if (kind === "vals") {
    const waltz = Math.floor(step / 4) % 3;
    return {
      x: waltz === 0 ? -36 : waltz === 1 ? 36 : 0,
      y: waltz === 2 ? -6 : -22,
      rot: waltz === 0 ? -10 : waltz === 1 ? 10 : 0,
      scale: waltz === 2 ? 1.04 : 0.96,
      skew: 0,
    };
  }
  if (kind === "tango") {
    return { x: side * 48, y: phase === 0 ? -8 : 0, rot: side * -6, scale: 1, skew: side * 5 };
  }
  if (kind === "marcha") {
    return { x: beat % 2 === 0 ? -22 : 22, y: phase === 0 ? -30 : 8, rot: 0, scale: phase === 0 ? 1.05 : 0.95, skew: 0 };
  }
  return { x: side * 22, y: phase % 2 === 0 ? -14 : 0, rot: side * 6, scale: phase % 2 === 0 ? 1.03 : 0.98, skew: side * 4 };
}

export function danceCss(kind: string, step: number, playing: boolean, motion: boolean) {
  const move = dancePose(kind, step, playing, motion);
  return `translate(${move.x}px, ${move.y}px) rotate(${move.rot}deg) skewX(${move.skew}deg) scale(${move.scale})`;
}

function loadImage(src: string | null) {
  if (!src) return Promise.resolve(null);
  const hit = ready.get(src);
  if (hit !== undefined) return Promise.resolve(hit);
  let job = pending.get(src);
  if (!job) {
    job = new Promise((resolve) => {
      const image = new Image();
      image.onload = () => {
        ready.set(src, image);
        resolve(image);
      };
      image.onerror = () => {
        ready.set(src, null);
        resolve(null);
      };
      image.src = src;
    });
    pending.set(src, job);
  }
  return job;
}

function cover(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  x: number,
  y: number,
  width: number,
  height: number,
) {
  const ratio = image.width / image.height;
  const box = width / height;
  let sx = 0;
  let sy = 0;
  let sw = image.width;
  let sh = image.height;
  if (ratio > box) {
    sw = image.height * box;
    sx = (image.width - sw) / 2;
  } else {
    sh = image.width / box;
    sy = (image.height - sh) / 2;
  }
  ctx.drawImage(image, sx, sy, sw, sh, x, y, width, height);
}

function paint(ctx: CanvasRenderingContext2D, frame: FilmFrame, width: number, height: number) {
  ctx.fillStyle = DUSK;
  ctx.fillRect(0, 0, width, height);
  const fondo = frame.fondo ? ready.get(frame.fondo) : null;
  if (fondo) cover(ctx, fondo, 0, 0, width, height);
  ctx.fillStyle = "rgba(18, 9, 13, 0.28)";
  ctx.fillRect(0, 0, width, height);

  const bar = Math.round(height * 0.2);
  const top = Math.round(height * 0.04);
  const gap = Math.round(width * 0.04);
  const stageH = height - bar - top - gap;
  const people = [frame.figure, frame.partner].filter(Boolean) as string[];
  const slot = people.length ? (width - gap * (people.length + 1)) / people.length : 0;
  people.forEach((src, index) => {
    const image = ready.get(src);
    if (!image) return;
    const x = gap + index * (slot + gap);
    const move = dancePose(frame.sway, frame.step + index * 2, frame.playing, frame.motion);
    ctx.save();
    ctx.translate(x + slot / 2, top + stageH);
    ctx.rotate((move.rot * Math.PI) / 180);
    ctx.transform(move.scale, 0, Math.tan((move.skew * Math.PI) / 180), move.scale, move.x, move.y);
    cover(ctx, image, -slot / 2, -stageH, slot, stageH);
    ctx.restore();
  });

  ctx.fillStyle = "rgba(18, 9, 13, 0.82)";
  ctx.fillRect(0, height - bar, width, bar);
  ctx.fillStyle = GOLD;
  ctx.font = `500 ${Math.round(width * 0.028)}px Outfit, sans-serif`;
  ctx.fillText(frame.title || "Tu show", gap, height - bar + Math.round(bar * 0.32), width - gap * 2);
  ctx.fillStyle = BLUSH;
  ctx.font = `600 ${Math.round(width * 0.04)}px Fraunces, Georgia, serif`;
  ctx.fillText(frame.line, gap, height - bar + Math.round(bar * 0.62), width - gap * 2);
  if (frame.word) {
    ctx.fillStyle = GOLD;
    ctx.font = `600 ${Math.round(width * 0.034)}px Outfit, sans-serif`;
    ctx.fillText(frame.word, gap, height - bar + Math.round(bar * 0.88), width - gap * 2);
  }
}

function mimeType() {
  const types = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm", "video/mp4"];
  return types.find((type) => MediaRecorder.isTypeSupported(type)) ?? "";
}

export function clipName(title: string, type: string) {
  const ext = type.includes("mp4") ? "mp4" : "webm";
  const slug =
    title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 40) || "show";
  return `tu-show-${slug}.${ext}`;
}

export async function recordShow(options: {
  seconds: () => number;
  frame: () => FilmFrame;
  audio: MediaStream;
  signal: AbortSignal;
  onElapsed: (seconds: number) => void;
}) {
  if (typeof MediaRecorder === "undefined") {
    throw new Error("Este navegador no puede grabar el vídeo.");
  }
  const first = options.frame();
  await Promise.all([loadImage(first.fondo), loadImage(first.figure), loadImage(first.partner)]);
  if (document.fonts?.load) {
    await Promise.all([
      document.fonts.load("500 28px Outfit"),
      document.fonts.load("600 40px Fraunces"),
    ]).catch(() => undefined);
  }
  const [width, height] = SIZE[first.aspect];
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("No pude preparar el cuadro del vídeo.");
  const video = canvas.captureStream(30);
  const mixed = new MediaStream([...video.getVideoTracks(), ...options.audio.getAudioTracks()]);
  const mime = mimeType();
  const rec = new MediaRecorder(mixed, mime ? { mimeType: mime } : undefined);
  const chunks: Blob[] = [];
  rec.ondataavailable = (event) => {
    if (event.data.size) chunks.push(event.data);
  };

  const blob = await new Promise<Blob>((resolve, reject) => {
    let aborted = false;
    const fail = () => reject(new DOMException("Grabación cancelada", "AbortError"));
    options.signal.addEventListener(
      "abort",
      () => {
        aborted = true;
        if (rec.state === "recording") rec.stop();
        else fail();
      },
      { once: true },
    );
    rec.onerror = () => reject(new Error("No se pudo grabar el vídeo."));
    rec.onstop = () => {
      if (aborted) {
        fail();
        return;
      }
      const file = new Blob(chunks, { type: rec.mimeType || mime || "video/webm" });
      if (file.size < 800) reject(new Error("El vídeo salió vacío. Prueba de nuevo."));
      else resolve(file);
    };
    rec.start(250);
    const started = performance.now();
    let lastPaint = 0;
    const loop = (now: number) => {
      if (options.signal.aborted || rec.state !== "recording") return;
      const frame = options.frame();
      void loadImage(frame.fondo);
      void loadImage(frame.figure);
      void loadImage(frame.partner);
      const elapsed = (now - started) / 1000;
      if (now - lastPaint > 200) {
        lastPaint = now;
        options.onElapsed(Math.min(options.seconds(), Math.floor(elapsed)));
      }
      paint(ctx, frame, width, height);
      if (elapsed >= options.seconds()) {
        rec.stop();
        return;
      }
      requestAnimationFrame(loop);
    };
    paint(ctx, first, width, height);
    requestAnimationFrame(loop);
  });
  return blob;
}

function store() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const open = indexedDB.open("tu-show", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("clips");
    open.onsuccess = () => resolve(open.result);
    open.onerror = () => reject(open.error);
  });
}

export async function storeClip(clip: SavedClip) {
  const db = await store();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction("clips", "readwrite");
    tx.objectStore("clips").put(clip, "last");
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

export async function loadClip() {
  const db = await store();
  const clip = await new Promise<SavedClip | null>((resolve, reject) => {
    const tx = db.transaction("clips", "readonly");
    const req = tx.objectStore("clips").get("last");
    req.onsuccess = () => resolve((req.result as SavedClip | undefined) ?? null);
    req.onerror = () => reject(req.error);
  });
  db.close();
  if (!clip?.blob) return null;
  return clip;
}
