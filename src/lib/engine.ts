import type { Mode, Step } from "@/lib/catalog";

export type EngineParams = {
  bpm: number;
  semis: number;
  mode: Mode;
  register: "grave" | "medio" | "agudo";
  home: number;
  steps: Step[];
  lines: string[];
};

export type Tick = { step: number; bar: number; word: string };

const SCALES: Record<Mode, number[]> = {
  mayor: [0, 2, 4, 5, 7, 9, 11],
  menor: [0, 2, 3, 5, 7, 8, 10],
};

function midiToHz(midi: number) {
  return 440 * 2 ** ((midi - 69) / 12);
}

function degreeMidi(home: number, degree: number, semis: number, mode: Mode, octave: number) {
  const scale = SCALES[mode];
  const span = scale.length;
  const wrapped = ((degree % span) + span) % span;
  const octaves = Math.floor(degree / span);
  const pc = (home + scale[wrapped] + semis + 120) % 12;
  return (octave + octaves) * 12 + pc;
}

export type Engine = {
  toggle: () => Promise<boolean>;
  set: (patch: Partial<EngineParams>) => void;
  stream: () => MediaStream;
  stop: () => void;
};

export function createEngine(onTick: (tick: Tick) => void): Engine {
  let ctx: AudioContext | null = null;
  let noise: AudioBuffer | null = null;
  let master: GainNode | null = null;
  let sink: MediaStreamAudioDestinationNode | null = null;
  let timer = 0;
  let next = 0;
  let step = 0;
  let bar = 0;
  let playing = false;
  let sungWord = "";
  const params: EngineParams = {
    bpm: 96,
    semis: 0,
    mode: "menor",
    register: "medio",
    home: 0,
    steps: [],
    lines: [],
  };

  function ensure() {
    if (ctx) return ctx;
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) throw new Error("Este navegador no puede sonar la pista.");
    ctx = new Ctx();
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
    return ctx;
  }

  function bus() {
    const audio = ensure();
    if (!master) {
      master = audio.createGain();
      master.gain.value = 1;
      master.connect(audio.destination);
    }
    return master;
  }

  function envGain(when: number, peak: number, dur: number) {
    if (!ctx) return null;
    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, when);
    amp.gain.exponentialRampToValueAtTime(Math.max(0.001, peak), when + 0.012);
    amp.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    amp.connect(bus());
    return amp;
  }

  function tone(when: number, midi: number, dur: number, type: OscillatorType, peak: number, sing = false) {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const amp = envGain(when, peak, dur);
    if (!amp) return;
    osc.type = type;
    osc.frequency.setValueAtTime(midiToHz(midi), when);
    if (sing) {
      const lfo = ctx.createOscillator();
      const depth = ctx.createGain();
      lfo.frequency.value = 5;
      depth.gain.value = 7;
      lfo.connect(depth).connect(osc.frequency);
      lfo.start(when);
      lfo.stop(when + dur);
    }
    osc.connect(amp);
    osc.start(when);
    osc.stop(when + dur + 0.02);
  }

  function voice(when: number, degree: number, dur: number) {
    if (!ctx) return;
    const shift = params.register === "grave" ? -12 : params.register === "agudo" ? 12 : 0;
    const midi = degreeMidi(params.home, degree, params.semis, params.mode, 5) + shift;
    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(midiToHz(midi), when);
    const lfo = ctx.createOscillator();
    const depth = ctx.createGain();
    lfo.frequency.value = 5.4;
    depth.gain.value = 9;
    lfo.connect(depth).connect(osc.frequency);
    lfo.start(when);
    lfo.stop(when + dur);
    const formant = ctx.createBiquadFilter();
    formant.type = "bandpass";
    formant.frequency.value = params.register === "grave" ? 480 : params.register === "agudo" ? 1100 : 780;
    formant.Q.value = 5;
    const amp = envGain(when, 0.34, dur);
    if (!amp) return;
    osc.connect(formant).connect(amp);
    osc.start(when);
    osc.stop(when + dur + 0.02);
  }

  function burst(when: number, dur: number, peak: number, highpass: number) {
    if (!ctx || !noise) return;
    const src = ctx.createBufferSource();
    src.buffer = noise;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = highpass;
    const amp = envGain(when, peak, dur);
    if (!amp) return;
    src.connect(filter).connect(amp);
    src.start(when);
    src.stop(when + dur + 0.02);
  }

  function kick(when: number, vel: number) {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const amp = envGain(when, 0.85 * vel, 0.26);
    if (!amp) return;
    osc.frequency.setValueAtTime(150, when);
    osc.frequency.exponentialRampToValueAtTime(46, when + 0.12);
    osc.connect(amp);
    osc.start(when);
    osc.stop(when + 0.28);
  }

  function schedule(when: number, index: number) {
    const steps = params.steps;
    if (!steps.length) return;
    const hit = steps[index % steps.length];
    if (!hit) return;
    if (hit.k) kick(when, hit.k);
    if (hit.s) {
      burst(when, 0.12, 0.28 * hit.s, 1400);
      tone(when, 190, 0.08, "triangle", 0.08 * hit.s);
    }
    if (hit.h) burst(when, 0.04, 0.12 * hit.h, 7000);
    if (hit.b != null) {
      tone(when, degreeMidi(params.home, hit.b, params.semis, params.mode, 3), 0.2, "triangle", 0.16);
    }
    if (index % 2 === 0) {
      const lines = params.lines.map((item) => item.trim()).filter(Boolean);
      const words = lines.length ? lines[bar % lines.length].split(/\s+/).filter(Boolean) : [];
      const slot = Math.floor(index / 2);
      sungWord = words.length ? words[slot % words.length] : "";
      const phrase = [0, 2, 4, 5, 4, 2, 7, 5];
      voice(when, phrase[slot % phrase.length], 60 / Math.max(48, params.bpm) / 2);
    }
  }

  function loop() {
    if (!ctx || !playing) return;
    const horizon = ctx.currentTime + 0.14;
    const six = 60 / Math.max(48, params.bpm) / 4;
    let guard = 0;
    while (next < horizon && guard < 32) {
      const length = Math.max(1, params.steps.length);
      schedule(next, step);
      if (step % 2 === 0) onTick({ step, bar, word: sungWord });
      step += 1;
      if (step >= length) {
        step = 0;
        bar += 1;
      }
      next += six;
      guard += 1;
    }
  }

  return {
    async toggle() {
      const audio = ensure();
      if (audio.state === "suspended") await audio.resume();
      playing = !playing;
      window.clearInterval(timer);
      if (playing) {
        next = audio.currentTime + 0.06;
        step = 0;
        bar = 0;
        onTick({ step: 0, bar: 0, word: "" });
        timer = window.setInterval(loop, 25);
        loop();
      }
      return playing;
    },
    set(patch) {
      Object.assign(params, patch);
      if (params.bpm < 48) params.bpm = 48;
      if (params.bpm > 200) params.bpm = 200;
    },
    stream() {
      const audio = ensure();
      if (!sink) {
        sink = audio.createMediaStreamDestination();
        bus().connect(sink);
      }
      return sink.stream;
    },
    stop() {
      playing = false;
      window.clearInterval(timer);
      void ctx?.close();
      ctx = null;
      master = null;
      sink = null;
    },
  };
}
