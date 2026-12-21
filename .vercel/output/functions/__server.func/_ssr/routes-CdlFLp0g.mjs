import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as SlidersHorizontal, c as Music, d as Copy, f as Check, l as ImagePlus, n as UserRound, o as Play, r as Type, s as Pause, t as Video, u as Download } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-CdlFLp0g.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var NOTES = [
	"Do",
	"Do♯",
	"Re",
	"Re♯",
	"Mi",
	"Fa",
	"Fa♯",
	"Sol",
	"Sol♯",
	"La",
	"La♯",
	"Si"
];
function keyLabel(home, semis, mode) {
	return `${NOTES[((home + semis) % 12 + 12) % 12]} ${mode}`;
}
var PERSONAS = [
	{
		id: "galan",
		name: "El galán",
		note: "Esmoquin y pañuelo",
		look: "Hombre adulto de esmoquin oscuro y pañuelo dorado, cabello corto con canas en las sienes y barba breve. Misma cara, misma ropa.",
		src: "/personas/galan.jpg"
	},
	{
		id: "estrella",
		name: "La estrella",
		note: "Vestido rosa, aros de oro",
		look: "Mujer adulta de vestido rosa, aros dorados y ondas oscuras. Sonrisa medida. Misma cara, misma ropa.",
		src: "/personas/estrella.jpg"
	},
	{
		id: "twist",
		name: "El del twist",
		note: "Chaqueta rayada",
		look: "Hombre adulto de chaqueta rayada clara y corbata angosta, listo para girar. Misma cara, misma ropa.",
		src: "/personas/twist.jpg"
	},
	{
		id: "brisa",
		name: "La del malecón",
		note: "Lino y atardecer",
		look: "Mujer adulta de vestido de lino claro, pelo al viento, en una terraza. Misma cara, misma ropa.",
		src: "/personas/brisa.jpg"
	}
];
var FONDOS = [
	{
		id: "teatro",
		name: "Teatro",
		note: "Telón y un foco",
		src: "/fondos/teatro.jpg",
		prompt: "Escenario de teatro de los años sesenta, telón de terciopelo oscuro y un solo foco dorado sobre el piso de madera. Nadie más en escena."
	},
	{
		id: "cabaret",
		name: "Cabaret",
		note: "Rosa y oro",
		src: "/fondos/cabaret.jpg",
		prompt: "Cabaret íntimo de noche, paredes en penumbra, una luz rosa suave y lámparas doradas. La pista está vacía salvo quien canta."
	},
	{
		id: "malecon",
		name: "Malecón",
		note: "Viña al atardecer",
		src: "/fondos/malecon.jpg",
		prompt: "Malecón de Viña del Mar al atardecer, mar en calma, luces cálidas y brisa. Sin gente alrededor."
	},
	{
		id: "radio",
		name: "Radio",
		note: "Cabina de voz",
		src: "/fondos/radio.jpg",
		prompt: "Cabina de radio de los años sesenta, micrófono de pie, madera tibia y una cortina rosa. Sin público."
	},
	{
		id: "puerto",
		name: "Puerto",
		note: "Valparaíso mojado",
		src: "/fondos/puerto.jpg",
		prompt: "Calle de Valparaíso de noche, después de la lluvia, adoquines húmedos con reflejos dorados y rosas. Sin gente cerca."
	}
];
var RHYTHMS = [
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
			{
				k: .8,
				b: 0,
				l: 0
			},
			{},
			{ h: .25 },
			{},
			{
				s: .3,
				h: .2
			},
			{},
			{
				h: .25,
				l: 2
			},
			{},
			{
				k: .55,
				b: 0
			},
			{},
			{
				h: .25,
				b: 4
			},
			{ l: 4 },
			{
				s: .35,
				h: .2
			},
			{},
			{
				h: .2,
				l: 2
			},
			{ b: 3 }
		]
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
			{
				k: .85,
				b: 0,
				h: .35
			},
			{ h: .25 },
			{
				h: .3,
				l: 0
			},
			{ h: .25 },
			{
				s: .45,
				h: .35,
				b: 0
			},
			{ h: .25 },
			{
				h: .3,
				l: 3
			},
			{ h: .25 },
			{
				k: .7,
				h: .35,
				b: 4
			},
			{ h: .25 },
			{
				h: .3,
				l: 4
			},
			{ h: .25 },
			{
				s: .7,
				h: .4,
				b: 3
			},
			{ h: .2 },
			{
				l: 2,
				h: .25
			},
			{ h: .2 }
		]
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
			{
				k: .9,
				b: 0,
				h: .3
			},
			{ h: .35 },
			{
				s: .25,
				h: .25
			},
			{
				b: 3,
				h: .3
			},
			{
				h: .35,
				l: 0
			},
			{
				k: .4,
				h: .25
			},
			{
				s: .55,
				b: 4
			},
			{ h: .3 },
			{
				k: .75,
				h: .35,
				l: 4
			},
			{ h: .3 },
			{
				b: 0,
				h: .25
			},
			{
				s: .3,
				h: .3
			},
			{
				h: .35,
				l: 2
			},
			{ k: .35 },
			{
				b: 3,
				s: .5
			},
			{ h: .25 }
		]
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
			{
				k: .85,
				b: 0,
				h: .4,
				l: 0
			},
			{ h: .25 },
			{ s: .35 },
			{
				h: .3,
				b: 2
			},
			{
				k: .45,
				h: .35,
				l: 4
			},
			{ h: .25 },
			{
				k: .8,
				b: 4,
				s: .4
			},
			{ h: .3 },
			{
				l: 2,
				h: .35
			},
			{ s: .3 },
			{
				b: 0,
				h: .3
			},
			{
				h: .25,
				l: 4
			}
		]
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
			{
				k: .95,
				b: 0,
				l: 0
			},
			{},
			{ s: .35 },
			{ h: .2 },
			{
				k: .8,
				b: 0,
				l: 1
			},
			{},
			{ s: .4 },
			{ b: 3 },
			{
				k: .85,
				l: 4
			},
			{},
			{
				s: .45,
				b: 4
			},
			{ h: .2 },
			{
				k: .7,
				b: 3,
				l: 3
			},
			{},
			{ s: .55 },
			{ l: 0 }
		]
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
			{
				k: .9,
				b: 0,
				h: .3
			},
			{ h: .22 },
			{
				h: .28,
				l: 0
			},
			{ s: .35 },
			{
				h: .3,
				b: 3
			},
			{ h: .22 },
			{
				k: .55,
				s: .5,
				l: 3
			},
			{ h: .25 },
			{
				b: 4,
				h: .3,
				l: 4
			},
			{ h: .22 },
			{
				k: .7,
				h: .28
			},
			{
				s: .4,
				b: 0
			},
			{
				h: .3,
				l: 2
			},
			{ h: .2 },
			{
				s: .55,
				b: 3
			},
			{ h: .22 }
		]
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
			{
				k: .9,
				b: 0,
				l: 0
			},
			{ h: .2 },
			{ h: .15 },
			{ l: 2 },
			{
				s: .4,
				b: 4,
				h: .25
			},
			{ h: .15 },
			{
				h: .15,
				l: 4
			},
			{ h: .15 },
			{
				s: .45,
				b: 2
			},
			{ h: .2 },
			{
				l: 0,
				h: .15
			},
			{ h: .15 }
		]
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
			{
				k: .85,
				b: 0,
				h: .35,
				l: 0
			},
			{ h: .2 },
			{ h: .3 },
			{ h: .2 },
			{
				s: .75,
				h: .4,
				b: 0
			},
			{ h: .2 },
			{
				l: 4,
				h: .3
			},
			{ h: .2 },
			{
				k: .7,
				b: 4,
				h: .35
			},
			{ h: .2 },
			{
				l: 2,
				h: .3
			},
			{ h: .2 },
			{
				s: .8,
				h: .4,
				b: 3
			},
			{ h: .2 },
			{
				l: 4,
				h: .25
			},
			{ h: .2 }
		]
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
			{
				k: .55,
				b: 0,
				l: 0
			},
			{},
			{ h: .15 },
			{},
			{ s: .2 },
			{ l: 2 },
			{},
			{ h: .12 },
			{
				b: 4,
				k: .4
			},
			{},
			{ l: 4 },
			{},
			{
				s: .22,
				b: 2
			},
			{},
			{
				l: 0,
				h: .12
			},
			{}
		]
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
			{
				k: .9,
				b: 0,
				l: 0,
				h: .25
			},
			{},
			{ h: .3 },
			{ s: .3 },
			{
				k: .55,
				b: 4,
				l: 4
			},
			{},
			{
				s: .55,
				h: .3
			},
			{ b: 2 },
			{
				k: .8,
				l: 2,
				h: .25
			},
			{},
			{ h: .3 },
			{ s: .35 },
			{
				b: 0,
				k: .6,
				l: 4
			},
			{},
			{
				s: .6,
				h: .3
			},
			{ l: 0 }
		]
	}
];
var SONGS = [
	{
		id: "luna-vina",
		title: "Luna de Viña",
		rhythmId: "balada",
		lyrics: "Luna de Viña, quédate\nun minuto más conmigo.\nLa orilla sabe mi nombre\ncuando el verano es testigo.\n\nSi te vas, deja el farol\nencendido en el malecón.\nYo vuelvo el sábado próximo\ncon la misma canción."
	},
	{
		id: "radio-sabado",
		title: "Radio de sábado",
		rhythmId: "twist",
		lyrics: "Sube la radio de sábado\ny no le bajes el dial.\nEl twist empieza en la esquina\ny la ciudad sale a bailar.\n\nDame la mano un instante,\ndespacio, sin apurar.\nSi el disco da otra vuelta,\nnos quedamos a cantar."
	},
	{
		id: "farol",
		title: "Farol de Valparaíso",
		rhythmId: "bolero",
		lyrics: "Farol de Valparaíso,\nno me dejes sin señal.\nBajé la cuesta despacio\npor si volvías al bar.\n\nEl puerto guarda silencio\ny yo guardo la canción.\nSi el barco toca sirena,\nme encuentras en el malecón."
	},
	{
		id: "carta",
		title: "Carta sin sello",
		rhythmId: "balada",
		lyrics: "Te escribí una carta breve\ny se quedó sin sello.\nLa puse bajo la almohada\ncomo un secreto pequeño.\n\nSi algún día la lees,\nno hace falta contestar.\nCon que digas mi nombre\nel sábado va a bastar."
	},
	{
		id: "rambla",
		title: "Twist en la rambla",
		rhythmId: "cumbia",
		lyrics: "En la rambla hay un twist\nque no pide permiso.\nLos zapatos nuevos brillan\ny el compás va de improviso.\n\nGira una vez, gira otra,\ny no mires el reloj.\nLa noche es corta en verano\ny larga si hay canción."
	},
	{
		id: "mirada",
		title: "Mirada de sábado",
		rhythmId: "bachata",
		lyrics: "No me mires tan de frente\nsi el sábado recién empieza.\nDeja el vaso en la mesa\ny acércate un momento.\n\nSi el ritmo pide la quinta,\nyo subo la voz contigo.\nLa noche cabe en un gesto\ny en este estribillo."
	}
];
function findRhythm(id) {
	return RHYTHMS.find((item) => item.id === id) ?? RHYTHMS[0];
}
function findFondo(id) {
	return FONDOS.find((item) => item.id === id) ?? FONDOS[0];
}
function findPersona(id) {
	return PERSONAS.find((item) => item.id === id) ?? PERSONAS[0];
}
var LYRIC_LIMIT = 2400;
function lyricLines(text) {
	return text.slice(0, LYRIC_LIMIT).split(/\n+/).map((line) => line.trim()).filter(Boolean).filter((line) => !/^(verso|estrofa|coro|intro|puente)\b/i.test(line));
}
function charsThatFit(seconds) {
	return Math.round(seconds * 14);
}
var MORE = [
	(title, hook) => [
		`${title}, no te apures`,
		"que el ritmo todavía da.",
		"Si el sábado se alarga,",
		"yo me quedo a cantar.",
		"",
		hook,
		"una vez y otra más.",
		"Que el estribillo vuelva",
		"cuando empiece a aclarar."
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
		"de volver a decir."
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
		"y el sábado es de los dos."
	]
];
function amplifySong(title, lyrics) {
	const name = (title.trim() || "Esta canción").replace(/\s+/g, " ").slice(0, 42);
	const hook = (lyricLines(lyrics)[0] || `${name}, quédate un momento`).slice(0, 80);
	const block = ["", ...MORE[(lyrics.match(/\n\n/g) ?? []).length % MORE.length](name, hook)].join("\n");
	return (lyrics.trim() ? `${lyrics.trimEnd()}\n${block}` : block.trim()).slice(0, LYRIC_LIMIT);
}
function fitSungLyrics(raw, seconds) {
	const lines = lyricLines(raw);
	const budget = charsThatFit(seconds);
	const kept = [];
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
	return {
		lines: kept,
		budget,
		chars: kept.join("\n").length,
		dropped: lines.length - kept.length
	};
}
var SCALES = {
	mayor: [
		0,
		2,
		4,
		5,
		7,
		9,
		11
	],
	menor: [
		0,
		2,
		3,
		5,
		7,
		8,
		10
	]
};
function midiToHz(midi) {
	return 440 * 2 ** ((midi - 69) / 12);
}
function degreeMidi(home, degree, semis, mode, octave) {
	const scale = SCALES[mode];
	const span = scale.length;
	const wrapped = (degree % span + span) % span;
	const octaves = Math.floor(degree / span);
	const pc = (home + scale[wrapped] + semis + 120) % 12;
	return (octave + octaves) * 12 + pc;
}
function createEngine(onTick) {
	let ctx = null;
	let noise = null;
	let master = null;
	let sink = null;
	let timer = 0;
	let next = 0;
	let step = 0;
	let bar = 0;
	let playing = false;
	let sungWord = "";
	const params = {
		bpm: 96,
		semis: 0,
		mode: "menor",
		register: "medio",
		home: 0,
		steps: [],
		lines: []
	};
	function ensure() {
		if (ctx) return ctx;
		const Ctx = window.AudioContext || window.webkitAudioContext;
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
	function envGain(when, peak, dur) {
		if (!ctx) return null;
		const amp = ctx.createGain();
		amp.gain.setValueAtTime(1e-4, when);
		amp.gain.exponentialRampToValueAtTime(Math.max(.001, peak), when + .012);
		amp.gain.exponentialRampToValueAtTime(1e-4, when + dur);
		amp.connect(bus());
		return amp;
	}
	function tone(when, midi, dur, type, peak, sing = false) {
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
		osc.stop(when + dur + .02);
	}
	function voice(when, degree, dur) {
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
		const amp = envGain(when, .34, dur);
		if (!amp) return;
		osc.connect(formant).connect(amp);
		osc.start(when);
		osc.stop(when + dur + .02);
	}
	function burst(when, dur, peak, highpass) {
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
		src.stop(when + dur + .02);
	}
	function kick(when, vel) {
		if (!ctx) return;
		const osc = ctx.createOscillator();
		const amp = envGain(when, .85 * vel, .26);
		if (!amp) return;
		osc.frequency.setValueAtTime(150, when);
		osc.frequency.exponentialRampToValueAtTime(46, when + .12);
		osc.connect(amp);
		osc.start(when);
		osc.stop(when + .28);
	}
	function schedule(when, index) {
		const steps = params.steps;
		if (!steps.length) return;
		const hit = steps[index % steps.length];
		if (!hit) return;
		if (hit.k) kick(when, hit.k);
		if (hit.s) {
			burst(when, .12, .28 * hit.s, 1400);
			tone(when, 190, .08, "triangle", .08 * hit.s);
		}
		if (hit.h) burst(when, .04, .12 * hit.h, 7e3);
		if (hit.b != null) tone(when, degreeMidi(params.home, hit.b, params.semis, params.mode, 3), .2, "triangle", .16);
		if (index % 2 === 0) {
			const lines = params.lines.map((item) => item.trim()).filter(Boolean);
			const words = lines.length ? lines[bar % lines.length].split(/\s+/).filter(Boolean) : [];
			const slot = Math.floor(index / 2);
			sungWord = words.length ? words[slot % words.length] : "";
			const phrase = [
				0,
				2,
				4,
				5,
				4,
				2,
				7,
				5
			];
			voice(when, phrase[slot % phrase.length], 60 / Math.max(48, params.bpm) / 2);
		}
	}
	function loop() {
		if (!ctx || !playing) return;
		const horizon = ctx.currentTime + .14;
		const six = 60 / Math.max(48, params.bpm) / 4;
		let guard = 0;
		while (next < horizon && guard < 32) {
			const length = Math.max(1, params.steps.length);
			schedule(next, step);
			if (step % 2 === 0) onTick({
				step,
				bar,
				word: sungWord
			});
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
				next = audio.currentTime + .06;
				step = 0;
				bar = 0;
				onTick({
					step: 0,
					bar: 0,
					word: ""
				});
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
			ctx?.close();
			ctx = null;
			master = null;
			sink = null;
		}
	};
}
var VIDEO_STEPS = [
	25,
	35,
	45,
	55
];
var SIZE = {
	"9:16": [720, 1280],
	"1:1": [960, 960],
	"16:9": [1280, 720]
};
var DUSK = "#12090d";
var BLUSH = "#fff4f6";
var GOLD = "#e7c17a";
var ready = /* @__PURE__ */ new Map();
var pending = /* @__PURE__ */ new Map();
function dancePose(kind, step, playing, motion) {
	const still = {
		x: 0,
		y: 0,
		rot: 0,
		scale: 1,
		skew: 0
	};
	if (!playing || !motion) return still;
	const beat = step % 8;
	const phase = step % 4;
	const side = beat < 4 ? -1 : 1;
	if (kind === "twist") return {
		x: side * 34,
		y: phase % 2 === 0 ? -28 : 0,
		rot: side * 16,
		scale: phase % 2 === 0 ? 1.06 : .94,
		skew: side * 8
	};
	if (kind === "cadera") return {
		x: side * 42,
		y: phase === 0 ? -18 : 6,
		rot: side * 8,
		scale: 1,
		skew: side * 12
	};
	if (kind === "vals") {
		const waltz = Math.floor(step / 4) % 3;
		return {
			x: waltz === 0 ? -36 : waltz === 1 ? 36 : 0,
			y: waltz === 2 ? -6 : -22,
			rot: waltz === 0 ? -10 : waltz === 1 ? 10 : 0,
			scale: waltz === 2 ? 1.04 : .96,
			skew: 0
		};
	}
	if (kind === "tango") return {
		x: side * 48,
		y: phase === 0 ? -8 : 0,
		rot: side * -6,
		scale: 1,
		skew: side * 5
	};
	if (kind === "marcha") return {
		x: beat % 2 === 0 ? -22 : 22,
		y: phase === 0 ? -30 : 8,
		rot: 0,
		scale: phase === 0 ? 1.05 : .95,
		skew: 0
	};
	return {
		x: side * 22,
		y: phase % 2 === 0 ? -14 : 0,
		rot: side * 6,
		scale: phase % 2 === 0 ? 1.03 : .98,
		skew: side * 4
	};
}
function danceCss(kind, step, playing, motion) {
	const move = dancePose(kind, step, playing, motion);
	return `translate(${move.x}px, ${move.y}px) rotate(${move.rot}deg) skewX(${move.skew}deg) scale(${move.scale})`;
}
function loadImage(src) {
	if (!src) return Promise.resolve(null);
	const hit = ready.get(src);
	if (hit !== void 0) return Promise.resolve(hit);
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
function cover(ctx, image, x, y, width, height) {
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
function paint(ctx, frame, width, height) {
	ctx.fillStyle = DUSK;
	ctx.fillRect(0, 0, width, height);
	const fondo = frame.fondo ? ready.get(frame.fondo) : null;
	if (fondo) cover(ctx, fondo, 0, 0, width, height);
	ctx.fillStyle = "rgba(18, 9, 13, 0.28)";
	ctx.fillRect(0, 0, width, height);
	const bar = Math.round(height * .2);
	const top = Math.round(height * .04);
	const gap = Math.round(width * .04);
	const stageH = height - bar - top - gap;
	const people = [frame.figure, frame.partner].filter(Boolean);
	const slot = people.length ? (width - gap * (people.length + 1)) / people.length : 0;
	people.forEach((src, index) => {
		const image = ready.get(src);
		if (!image) return;
		const x = gap + index * (slot + gap);
		const move = dancePose(frame.sway, frame.step + index * 2, frame.playing, frame.motion);
		ctx.save();
		ctx.translate(x + slot / 2, top + stageH);
		ctx.rotate(move.rot * Math.PI / 180);
		ctx.transform(move.scale, 0, Math.tan(move.skew * Math.PI / 180), move.scale, move.x, move.y);
		cover(ctx, image, -slot / 2, -stageH, slot, stageH);
		ctx.restore();
	});
	ctx.fillStyle = "rgba(18, 9, 13, 0.82)";
	ctx.fillRect(0, height - bar, width, bar);
	ctx.fillStyle = GOLD;
	ctx.font = `500 ${Math.round(width * .028)}px Outfit, sans-serif`;
	ctx.fillText(frame.title || "Tu show", gap, height - bar + Math.round(bar * .32), width - gap * 2);
	ctx.fillStyle = BLUSH;
	ctx.font = `600 ${Math.round(width * .04)}px Fraunces, Georgia, serif`;
	ctx.fillText(frame.line, gap, height - bar + Math.round(bar * .62), width - gap * 2);
	if (frame.word) {
		ctx.fillStyle = GOLD;
		ctx.font = `600 ${Math.round(width * .034)}px Outfit, sans-serif`;
		ctx.fillText(frame.word, gap, height - bar + Math.round(bar * .88), width - gap * 2);
	}
}
function mimeType() {
	return [
		"video/webm;codecs=vp9,opus",
		"video/webm;codecs=vp8,opus",
		"video/webm",
		"video/mp4"
	].find((type) => MediaRecorder.isTypeSupported(type)) ?? "";
}
function clipName(title, type) {
	const ext = type.includes("mp4") ? "mp4" : "webm";
	return `tu-show-${title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "show"}.${ext}`;
}
async function recordShow(options) {
	if (typeof MediaRecorder === "undefined") throw new Error("Este navegador no puede grabar el vídeo.");
	const first = options.frame();
	await Promise.all([
		loadImage(first.fondo),
		loadImage(first.figure),
		loadImage(first.partner)
	]);
	if (document.fonts?.load) await Promise.all([document.fonts.load("500 28px Outfit"), document.fonts.load("600 40px Fraunces")]).catch(() => void 0);
	const [width, height] = SIZE[first.aspect];
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("No pude preparar el cuadro del vídeo.");
	const video = canvas.captureStream(30);
	const mixed = new MediaStream([...video.getVideoTracks(), ...options.audio.getAudioTracks()]);
	const mime = mimeType();
	const rec = new MediaRecorder(mixed, mime ? { mimeType: mime } : void 0);
	const chunks = [];
	rec.ondataavailable = (event) => {
		if (event.data.size) chunks.push(event.data);
	};
	return await new Promise((resolve, reject) => {
		let aborted = false;
		const fail = () => reject(new DOMException("Grabación cancelada", "AbortError"));
		options.signal.addEventListener("abort", () => {
			aborted = true;
			if (rec.state === "recording") rec.stop();
			else fail();
		}, { once: true });
		rec.onerror = () => reject(/* @__PURE__ */ new Error("No se pudo grabar el vídeo."));
		rec.onstop = () => {
			if (aborted) {
				fail();
				return;
			}
			const file = new Blob(chunks, { type: rec.mimeType || mime || "video/webm" });
			if (file.size < 800) reject(/* @__PURE__ */ new Error("El vídeo salió vacío. Prueba de nuevo."));
			else resolve(file);
		};
		rec.start(250);
		const started = performance.now();
		let lastPaint = 0;
		const loop = (now) => {
			if (options.signal.aborted || rec.state !== "recording") return;
			const frame = options.frame();
			loadImage(frame.fondo);
			loadImage(frame.figure);
			loadImage(frame.partner);
			const elapsed = (now - started) / 1e3;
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
}
function store() {
	return new Promise((resolve, reject) => {
		const open = indexedDB.open("tu-show", 1);
		open.onupgradeneeded = () => open.result.createObjectStore("clips");
		open.onsuccess = () => resolve(open.result);
		open.onerror = () => reject(open.error);
	});
}
async function storeClip(clip) {
	const db = await store();
	await new Promise((resolve, reject) => {
		const tx = db.transaction("clips", "readwrite");
		tx.objectStore("clips").put(clip, "last");
		tx.oncomplete = () => resolve();
		tx.onerror = () => reject(tx.error);
	});
	db.close();
}
async function loadClip() {
	const db = await store();
	const clip = await new Promise((resolve, reject) => {
		const req = db.transaction("clips", "readonly").objectStore("clips").get("last");
		req.onsuccess = () => resolve(req.result ?? null);
		req.onerror = () => reject(req.error);
	});
	db.close();
	if (!clip?.blob) return null;
	return clip;
}
var VOICE = {
	foto: "la persona de la foto: si es mujer, voz de mujer; si es hombre, voz de hombre",
	mujer: "mujer adulta",
	hombre: "hombre adulto"
};
var FRAME = {
	"9:16": "vertical 9:16",
	"1:1": "cuadrado",
	"16:9": "horizontal 16:9"
};
function buildPrompt(input) {
	const rhythm = findRhythm(input.rhythmId);
	const persona = findPersona(input.personaId);
	const fondo = input.fondoId === "libre" ? null : findFondo(input.fondoId);
	const sung = fitSungLyrics(input.lyrics, input.seconds);
	const tone = keyLabel(rhythm.home, input.semis, input.mode);
	const who = input.ownPhoto ? "La persona de la foto. Conserva ese rostro en todo el clip: ojos, nariz, boca, mandíbula, edad, piel, pelo, lentes y barba si los tiene. No la embellezcas, no la rejuvenezcas y no la cambies por otra." : `${persona.name}. ${persona.look} No cambies de persona en ningún segundo.`;
	const pair = input.partner ? "Hay una segunda persona adulta, la de la otra foto. Las dos se reconocen, no se fusionan y no se tapan la cara." : "No agregues otras personas.";
	const letter = sung.lines.length ? `Canta solo estas palabras, en español, sin inventar el resto: «${sung.lines.join(" / ")}».` : "No inventes una letra. Si no hay texto, tararea el ritmo sin palabras.";
	const scene = (input.fondoText || fondo?.prompt || "El lugar que ya se ve.").replace(/\s+/g, " ").trim();
	const move = input.action.trim() || rhythm.move;
	return {
		text: [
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
			"Sin subtítulos, sin texto en pantalla, sin logos y sin marca de agua."
		].filter(Boolean).join("\n"),
		tone,
		sung,
		budget: charsThatFit(input.seconds)
	};
}
var KEY = "tu-show.v1";
var mira = SONGS.find((song) => song.id === "mirada") ?? SONGS[0];
var INITIAL = {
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
	seconds: 25
};
var TABS = [
	{
		id: "persona",
		label: "Persona",
		icon: UserRound
	},
	{
		id: "ritmo",
		label: "Ritmo",
		icon: Music
	},
	{
		id: "letra",
		label: "Letra",
		icon: Type
	},
	{
		id: "tono",
		label: "Tono",
		icon: SlidersHorizontal
	},
	{
		id: "fondo",
		label: "Fondo",
		icon: ImagePlus
	}
];
function clampSemis(value) {
	return Math.max(-5, Math.min(7, value));
}
function readFields() {
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return null;
		const data = JSON.parse(raw);
		const personaId = PERSONAS.some((item) => item.id === data.personaId) ? data.personaId : INITIAL.personaId;
		const rhythmId = RHYTHMS.some((item) => item.id === data.rhythmId) ? data.rhythmId : INITIAL.rhythmId;
		const fondoId = data.fondoId === "libre" || FONDOS.some((item) => item.id === data.fondoId) ? data.fondoId : INITIAL.fondoId;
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
			seconds
		};
	} catch {
		return null;
	}
}
async function readPhoto(file) {
	if (!file.type.startsWith("image/")) throw new Error("Usa una foto JPG, PNG o WEBP.");
	if (file.size > 8e6) throw new Error("La foto pasa de 8 MB. Prueba con una más liviana.");
	return await new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(String(reader.result));
		reader.onerror = () => reject(/* @__PURE__ */ new Error("No se pudo leer la foto."));
		reader.readAsDataURL(file);
	});
}
function Studio() {
	const [fields, setFields] = (0, import_react.useState)(INITIAL);
	const [tab, setTab] = (0, import_react.useState)("persona");
	const [photo, setPhoto] = (0, import_react.useState)(null);
	const [partner, setPartner] = (0, import_react.useState)(null);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [tick, setTick] = (0, import_react.useState)({
		step: 0,
		bar: 0,
		word: ""
	});
	const [copied, setCopied] = (0, import_react.useState)(null);
	const [notice, setNotice] = (0, import_react.useState)(null);
	const [hydrated, setHydrated] = (0, import_react.useState)(false);
	const [motion, setMotion] = (0, import_react.useState)(true);
	const [recording, setRecording] = (0, import_react.useState)(false);
	const [elapsed, setElapsed] = (0, import_react.useState)(0);
	const [clip, setClip] = (0, import_react.useState)(null);
	const [showFilm, setShowFilm] = (0, import_react.useState)(false);
	const engineRef = (0, import_react.useRef)(null);
	const planRef = (0, import_react.useRef)(INITIAL.seconds);
	const playingRef = (0, import_react.useRef)(false);
	const frameRef = (0, import_react.useRef)({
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
		motion: true
	});
	const abortRef = (0, import_react.useRef)(null);
	const busyRef = (0, import_react.useRef)(false);
	const rhythm = findRhythm(fields.rhythmId);
	const persona = findPersona(fields.personaId);
	const fondo = fields.fondoId === "libre" ? null : findFondo(fields.fondoId);
	const bpm = fields.bpm ?? rhythm.bpm;
	const mode = fields.mode === "ritmo" ? rhythm.mode : fields.mode;
	const lines = lyricLines(fields.lyrics);
	const line = lines.length ? lines[tick.bar % lines.length] : "Escribe la letra y elige el ritmo.";
	const tone = keyLabel(rhythm.home, fields.semis, mode);
	const prompt = (0, import_react.useMemo)(() => buildPrompt({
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
		seconds: fields.seconds
	}), [
		fields,
		photo,
		partner,
		bpm,
		mode
	]);
	(0, import_react.useEffect)(() => {
		const saved = readFields();
		if (saved) setFields(saved);
		setHydrated(true);
		setMotion(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
		const engine = createEngine(setTick);
		engineRef.current = engine;
		loadClip().then((saved) => {
			if (!saved) return;
			setClip({
				url: URL.createObjectURL(saved.blob),
				blob: saved.blob
			});
		}).catch(() => void 0);
		return () => {
			abortRef.current?.abort();
			window.speechSynthesis?.cancel();
			engine.stop();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		localStorage.setItem(KEY, JSON.stringify(fields));
	}, [fields, hydrated]);
	(0, import_react.useEffect)(() => {
		engineRef.current?.set({
			bpm,
			semis: fields.semis,
			mode,
			home: rhythm.home,
			steps: rhythm.steps,
			register: fields.register === "mujer" ? "agudo" : fields.register === "hombre" ? "grave" : "medio",
			lines: lyricLines(fields.lyrics)
		});
	}, [
		bpm,
		fields.lyrics,
		fields.semis,
		fields.register,
		mode,
		rhythm
	]);
	(0, import_react.useEffect)(() => {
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
			utter.rate = Math.min(1.15, Math.max(.85, bpm / 110));
			utter.pitch = fields.register === "mujer" ? 1.35 : fields.register === "hombre" ? .75 : 1.05;
			window.speechSynthesis.speak(utter);
		} catch {}
	}, [
		playing,
		tick.bar,
		fields.lyrics,
		bpm,
		fields.register
	]);
	function patch(partial) {
		setFields((current) => ({
			...current,
			...partial
		}));
	}
	async function onPhoto(file, which) {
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
				onElapsed: setElapsed
			});
			if (ctrl.signal.aborted) return;
			setClip((current) => {
				if (current) URL.revokeObjectURL(current.url);
				return {
					url: URL.createObjectURL(blob),
					blob
				};
			});
			await storeClip({
				blob,
				title: fields.title,
				seconds: planRef.current
			}).catch(() => void 0);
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
	async function copy(kind) {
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
		window.setTimeout(() => setCopied((current) => current === kind ? null : current), 1800);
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
		motion
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "min-h-screen bg-bg pb-28 text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mx-auto flex w-full max-w-6xl items-end justify-between gap-4 px-4 pt-5 pb-3 lg:px-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-widest text-gold uppercase",
						children: "En escena"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-4xl leading-none font-medium",
						children: "Tu show"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-sm text-sm text-muted",
						children: "La persona canta, baila y el vídeo sale al terminar."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "hidden text-right text-sm text-gold sm:block",
					children: [tone, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mt-1 block text-muted",
						children: [bpm, " ppm"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid w-full max-w-6xl gap-4 px-4 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:px-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "lg:self-start",
					"aria-label": "Escenario",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mx-auto overflow-hidden rounded-lg border border-line bg-surface",
						style: {
							aspectRatio: ratio,
							height: "min(62vh, 680px)",
							maxWidth: "100%"
						},
						children: [
							fondo?.src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: fondo.src,
								alt: "",
								className: "absolute inset-0 h-full w-full object-cover"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-surface-2" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-bg/25" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `absolute inset-x-3 top-3 bottom-16 grid ${partner ? "grid-cols-2" : "grid-cols-1"} gap-2`,
								children: [figure ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: figure,
									alt: photo ? "Tu foto" : persona.name,
									className: "stage-figure h-full w-full origin-bottom rounded-lg object-cover object-top shadow-lg",
									style: {
										transform: danceCss(rhythm.sway, tick.step, playing, motion),
										transition: motion ? "transform 120ms linear" : "none"
									}
								}) : null, partner ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: partner,
									alt: "Acompañante",
									className: "stage-figure h-full w-full origin-bottom rounded-lg object-cover object-top",
									style: {
										transform: danceCss(rhythm.sway, tick.step + 2, playing, motion),
										transition: motion ? "transform 120ms linear" : "none"
									}
								}) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute inset-x-0 bottom-0 bg-bg/80 px-3 py-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-gold",
									children: fields.title || rhythm.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-lg leading-snug",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lyric, {
										line,
										word: tick.word,
										on: playing
									})
								})]
							}),
							recording ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "absolute top-3 right-3 rounded-lg bg-bg/80 px-2 py-1 text-sm text-gold",
								"aria-live": "polite",
								children: [
									"Grabando ",
									elapsed,
									"/",
									fields.seconds,
									" s"
								]
							}) : null
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => void createVideo(),
									disabled: recording,
									className: "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent px-3 text-sm font-medium text-accent-fg disabled:opacity-40",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, {
										className: "size-4",
										"aria-hidden": true
									}), recording ? `Creando ${elapsed} s` : `Crear vídeo · ${fields.seconds} s`]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: extend,
									disabled: fields.seconds >= 55,
									className: "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line px-3 text-sm disabled:opacity-40",
									children: "Extender 10 s"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: saveVideo,
								disabled: !clip,
								className: "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-gold px-3 text-sm font-medium text-gold-fg disabled:opacity-40",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
									className: "size-4",
									"aria-hidden": true
								}), "Salvar vídeo"]
							}),
							clip ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								src: clip.url,
								controls: true,
								className: "w-full rounded-lg border border-line bg-bg"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted",
								children: [
									"Crea un vídeo de ",
									fields.seconds,
									" segundos con el ritmo y la letra. Extender suma otros 10."
								]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "grid gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-2 overflow-x-auto pb-1",
							role: "tablist",
							"aria-label": "Partes del estudio",
							children: TABS.map((item) => {
								const Icon = item.icon;
								const on = tab === item.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									role: "tab",
									"aria-selected": on,
									onClick: () => setTab(item.id),
									className: `inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg border px-3 text-sm font-medium ${on ? "border-accent bg-accent text-accent-fg" : "border-line bg-surface text-fg"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										className: "size-4",
										"aria-hidden": true
									}), item.label]
								}, item.id);
							})
						}),
						notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "rounded-lg border border-line bg-surface px-3 py-2 text-sm text-gold",
							children: notice
						}) : null,
						tab === "persona" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
							title: "Persona",
							text: "Elige quién canta. Tu foto reemplaza al personaje, sin cambiarle la cara en el prompt.",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 gap-2",
									children: PERSONAS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-pressed": !photo && fields.personaId === item.id,
										onClick: () => {
											setPhoto(null);
											patch({ personaId: item.id });
										},
										className: `overflow-hidden rounded-lg border text-left ${!photo && fields.personaId === item.id ? "border-accent" : "border-line"}`,
										children: [
											item.src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: item.src,
												alt: "",
												className: "aspect-[3/4] w-full object-cover"
											}) : null,
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block px-2 pt-2 text-sm",
												children: item.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block px-2 pb-2 text-sm text-muted",
												children: item.note
											})
										]
									}, item.id))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileButton, {
										label: photo ? "Cambiar mi foto" : "Subir mi foto",
										onFile: (file) => void onPhoto(file, "uno")
									}), photo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ghost, {
										label: "Quitar mi foto",
										onClick: () => {
											setPhoto(null);
										}
									}) : null]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-2 border-t border-line pt-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted",
										children: "Acompañante, si quieres a dos en la escena."
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileButton, {
											label: partner ? "Cambiar acompañante" : "Subir acompañante",
											onFile: (file) => void onPhoto(file, "dos")
										}), partner ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ghost, {
											label: "Quitar",
											onClick: () => setPartner(null)
										}) : null]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "grid gap-2 text-sm text-muted",
									children: ["Qué hace", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										value: fields.action,
										maxLength: 180,
										rows: 3,
										placeholder: rhythm.move,
										onChange: (event) => patch({ action: event.target.value }),
										className: "rounded-lg border border-line bg-bg px-3 py-2 text-fg"
									})]
								})
							]
						}) : null,
						tab === "ritmo" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
							title: "Ritmo",
							text: "La pista suena aquí. El prompt pide el mismo ritmo, sin letra de fondo.",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 gap-2",
								children: RHYTHMS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-pressed": fields.rhythmId === item.id,
									onClick: () => patch({
										rhythmId: item.id,
										bpm: null,
										mode: "ritmo",
										semis: 0
									}),
									className: `min-h-11 rounded-lg border px-3 py-2 text-left ${fields.rhythmId === item.id ? "border-accent bg-accent text-accent-fg" : "border-line bg-bg text-fg"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-sm font-medium",
										children: item.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `block text-sm ${fields.rhythmId === item.id ? "text-accent-fg" : "text-muted"}`,
										children: [
											item.feel,
											" · ",
											item.bpm
										]
									})]
								}, item.id))
							})
						}) : null,
						tab === "letra" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
							title: "Letra",
							text: "Escribe la canción o amplíala. Una frase por línea. Las letras son originales, no discos ajenos.",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "grid gap-2 text-sm text-muted",
									children: ["Canción", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: fields.title,
										maxLength: 80,
										onChange: (event) => patch({ title: event.target.value }),
										className: "h-11 rounded-lg border border-line bg-bg px-3 text-fg"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "grid gap-2 text-sm text-muted",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center justify-between gap-2",
										children: ["Letra", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "tabular-nums",
											children: [
												fields.lyrics.length,
												"/",
												LYRIC_LIMIT
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										value: fields.lyrics,
										maxLength: LYRIC_LIMIT,
										rows: 14,
										onChange: (event) => patch({ lyrics: event.target.value }),
										className: "min-h-64 rounded-lg border border-line bg-bg px-3 py-2 text-fg"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: amplify,
									className: "inline-flex min-h-11 items-center justify-center rounded-lg border border-line px-3 text-sm font-medium",
									children: "Ampliar canción"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-muted",
									children: [
										"En ",
										fields.seconds,
										" s el vídeo canta ",
										prompt.sung.chars,
										" de ",
										prompt.sung.budget,
										" letras",
										prompt.sung.dropped > 0 ? `. Quedan ${prompt.sung.dropped} fuera: extiende el vídeo o acorta la letra.` : "."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid gap-2",
									children: SONGS.map((song) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => patch({
											title: song.title,
											lyrics: song.lyrics,
											rhythmId: song.rhythmId,
											bpm: null,
											mode: "ritmo",
											semis: 0
										}),
										className: "min-h-11 rounded-lg border border-line px-3 py-2 text-left text-sm",
										children: [song.title, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-0.5 block text-muted",
											children: findRhythm(song.rhythmId).name
										})]
									}, song.id))
								})
							]
						}) : null,
						tab === "tono" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
							title: "Modulación",
							text: "Sube o baja el tono mientras suena. La quinta cambia la canción de centro, como un estribillo nuevo.",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-3xl text-gold",
									children: tone
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: fields.semis === 0 ? "Tono del ritmo" : fields.semis > 0 ? `+${fields.semis} semitonos` : `${fields.semis} semitonos`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "grid gap-1 text-sm text-muted",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex justify-between",
										children: ["Semitonos", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-fg tabular-nums",
											children: fields.semis
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: -5,
										max: 7,
										step: 1,
										value: fields.semis,
										"aria-label": "Semitonos de modulación",
										onChange: (event) => patch({ semis: Number(event.target.value) })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "min-h-11 rounded-lg border border-line text-sm",
											onClick: () => patch({ semis: clampSemis(fields.semis - 1) }),
											children: "Bajar un semitono"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "min-h-11 rounded-lg border border-line text-sm",
											onClick: () => patch({ semis: clampSemis(fields.semis + 1) }),
											children: "Subir un semitono"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "min-h-11 rounded-lg bg-gold text-sm font-medium text-gold-fg",
											onClick: () => patch({ semis: 7 }),
											children: "Modular a la quinta"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "min-h-11 rounded-lg border border-line text-sm",
											onClick: () => patch({
												semis: 0,
												mode: "ritmo"
											}),
											children: "Volver al tono"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-3 gap-2",
									children: [
										["ritmo", "Del ritmo"],
										["mayor", "Mayor"],
										["menor", "Menor"]
									].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": fields.mode === id,
										onClick: () => patch({ mode: id }),
										className: `min-h-11 rounded-lg border text-sm ${fields.mode === id ? "border-accent bg-accent text-accent-fg" : "border-line text-fg"}`,
										children: label
									}, id))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "grid gap-1 text-sm text-muted",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex justify-between",
										children: ["Tempo", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-fg tabular-nums",
											children: [bpm, " ppm"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 60,
										max: 180,
										step: 1,
										value: bpm,
										"aria-label": "Tempo en pulsos por minuto",
										onChange: (event) => patch({ bpm: Number(event.target.value) })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "min-h-11 rounded-lg border border-line text-sm",
									onClick: () => patch({ bpm: null }),
									children: [
										"Tempo del ritmo (",
										rhythm.bpm,
										")"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
									className: "grid gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
											className: "text-sm text-muted",
											children: "Registro de la voz"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-3 gap-2",
											children: [
												["foto", "Como la foto"],
												["mujer", "Mujer"],
												["hombre", "Hombre"]
											].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-pressed": fields.register === id,
												onClick: () => patch({ register: id }),
												className: `min-h-11 rounded-lg border px-2 text-sm ${fields.register === id ? "border-accent bg-accent text-accent-fg" : "border-line text-fg"}`,
												children: label
											}, id))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted",
											children: "La pista sube o baja de octava. No copia la voz de un cantante real."
										})
									]
								})
							]
						}) : null,
						tab === "fondo" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
							title: "Fondo",
							text: "La foto ambienta el escenario. El texto es el prompt que se copia para el video.",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 gap-2",
									children: FONDOS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-pressed": fields.fondoId === item.id,
										onClick: () => patch({
											fondoId: item.id,
											fondoText: item.prompt
										}),
										className: `overflow-hidden rounded-lg border text-left ${fields.fondoId === item.id ? "border-accent" : "border-line"}`,
										children: [
											item.src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: item.src,
												alt: "",
												className: "aspect-video w-full object-cover"
											}) : null,
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block px-2 pt-2 text-sm",
												children: item.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block px-2 pb-2 text-sm text-muted",
												children: item.note
											})
										]
									}, item.id))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": fields.fondoId === "libre",
									onClick: () => patch({ fondoId: "libre" }),
									className: `min-h-11 rounded-lg border text-sm ${fields.fondoId === "libre" ? "border-accent bg-accent text-accent-fg" : "border-line text-fg"}`,
									children: "Solo el prompt, sin foto de fondo"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "grid gap-2 text-sm text-muted",
									children: ["Prompt del fondo", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										value: fields.fondoText,
										maxLength: 400,
										rows: 4,
										onChange: (event) => patch({ fondoText: event.target.value }),
										className: "rounded-lg border border-line bg-bg px-3 py-2 text-fg"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-3 gap-2",
									children: [
										["9:16", "Vertical"],
										["1:1", "Cuadrado"],
										["16:9", "Horizontal"]
									].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": fields.aspect === id,
										onClick: () => patch({ aspect: id }),
										className: `min-h-11 rounded-lg border text-sm ${fields.aspect === id ? "border-accent bg-accent text-accent-fg" : "border-line text-fg"}`,
										children: label
									}, id))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-2 rounded-lg border border-line bg-bg p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-gold",
										children: "Prompt completo"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
										className: "font-sans text-sm leading-relaxed whitespace-pre-wrap text-fg",
										children: prompt.text
									})]
								})
							]
						}) : null
					]
				})]
			}),
			showFilm && clip ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-40 grid items-end bg-bg/80 p-3 sm:items-center",
				role: "dialog",
				"aria-label": "Vídeo del show",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid w-full max-w-md gap-3 rounded-lg border border-line bg-surface p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl",
							children: "Tu vídeo"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							src: clip.url,
							controls: true,
							autoPlay: true,
							playsInline: true,
							className: "max-h-[70vh] w-full rounded-lg bg-bg"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: saveVideo,
							className: "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-gold text-sm font-medium text-gold-fg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								className: "size-4",
								"aria-hidden": true
							}), "Salvar vídeo"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setShowFilm(false),
							className: "min-h-11 rounded-lg border border-line text-sm",
							children: "Cerrar"
						})
					]
				})
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex w-full max-w-6xl flex-wrap items-center gap-2 px-3 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void toggle(),
							className: "inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-4 text-sm font-medium text-accent-fg",
							children: [playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, {
								className: "size-4",
								"aria-hidden": true
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
								className: "size-4",
								"aria-hidden": true
							}), playing ? "Pausa" : "Cantar y bailar"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void copy("fondo"),
							className: "inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-3 text-sm",
							children: [copied === "fondo" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								className: "size-4",
								"aria-hidden": true
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, {
								className: "size-4",
								"aria-hidden": true
							}), "Fondo"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void copy("todo"),
							className: "inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-gold px-3 text-sm font-medium text-gold-fg",
							children: [copied === "todo" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								className: "size-4",
								"aria-hidden": true
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
								className: "size-4",
								"aria-hidden": true
							}), copied === "todo" ? "Copiado" : "Copiar prompt"]
						})
					]
				})
			})
		]
	});
}
function Lyric({ line, word, on }) {
	if (!on || !word) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: line });
	const at = line.toLowerCase().indexOf(word.toLowerCase());
	if (at < 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: line });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		line.slice(0, at),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-gold",
			children: line.slice(at, at + word.length)
		}),
		line.slice(at + word.length)
	] });
}
function Panel({ title, text, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-3 rounded-lg border border-line bg-surface p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-2xl font-medium",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-muted",
			children: text
		})] }), children]
	});
}
function FileButton({ label, onFile }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-line bg-surface-2 px-3 text-sm font-medium",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, {
				className: "size-4",
				"aria-hidden": true
			}),
			label,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "file",
				accept: "image/jpeg,image/png,image/webp",
				className: "sr-only",
				onChange: (event) => {
					const file = event.target.files?.[0];
					event.target.value = "";
					onFile(file);
				}
			})
		]
	});
}
function Ghost({ label, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: "inline-flex min-h-11 items-center rounded-lg px-3 text-sm text-muted",
		children: label
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Studio, {});
}
export { Home as component };
