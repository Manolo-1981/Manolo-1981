import { useEffect, useState, type FormEvent } from "react";

const LEY_OFICIAL = "https://www.bcn.cl/leychile/navegar?idNorma=220208";
const CLAVE = "mesa-abierta-consultas";

type Consulta = {
  id: string;
  nombre: string;
  comuna: string;
  modulo: string;
  pregunta: string;
  creada: string;
};

function leer(): Consulta[] {
  try {
    const crudo = localStorage.getItem(CLAVE);
    if (!crudo) return [];
    const datos = JSON.parse(crudo) as Consulta[];
    return Array.isArray(datos) ? datos : [];
  } catch {
    return [];
  }
}

export function ConsultasPublico({ modulos }: { modulos: { id: string; chip: string }[] }) {
  const [nombre, setNombre] = useState("");
  const [comuna, setComuna] = useState("");
  const [modulo, setModulo] = useState(modulos[0]?.chip ?? "");
  const [pregunta, setPregunta] = useState("");
  const [lista, setLista] = useState<Consulta[]>([]);
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    setLista(leer());
  }, []);

  function enviar(evento: FormEvent) {
    evento.preventDefault();
    const texto = pregunta.trim();
    const lugar = comuna.trim();
    if (!texto || !lugar) {
      setAviso("Falta la comuna o la pregunta.");
      return;
    }
    const entrada: Consulta = {
      id: crypto.randomUUID(),
      nombre: nombre.trim() || "Sin nombre",
      comuna: lugar,
      modulo,
      pregunta: texto,
      creada: new Date().toISOString(),
    };
    const siguiente = [entrada, ...leer()].slice(0, 40);
    localStorage.setItem(CLAVE, JSON.stringify(siguiente));
    setLista(siguiente);
    setPregunta("");
    setAviso("Consulta recibida. Tiene costo y queda pendiente de pago y de revisión. En esta pantalla no se ha cobrado nada.");
  }

  return (
    <section className="flex flex-col gap-4 pb-8">
      <article className="rounded-card bg-paper px-5 py-6 text-ink sm:px-8">
        <p className="text-xs font-medium tracking-wide text-wine uppercase">Después de la normativa · con costo</p>
        <h2 className="mt-2 font-display text-3xl leading-tight text-balance">Consultas del público</h2>
        <p className="mt-3 text-base text-pretty text-ink/80">
          Camila puede leer después las preguntas que el público deje aquí. Tomás las responde solo con el módulo de la Ley N° 19.925 que corresponda. Esta parte tiene costo y se cobra aparte de la escucha, que es gratuita.
        </p>
        <p className="mt-4 bg-wine/10 px-3 py-3 text-sm text-pretty">
          Por transparencia, antes de pagar debe consultar el texto vigente de la Ley N° 19.925 y la ordenanza de alcoholes de la municipalidad de su comuna. Esta aplicación no reemplaza la ley ni la ordenanza.
        </p>
        <p className="mt-3 text-sm">
          <a className="font-medium text-wine underline" href={LEY_OFICIAL} target="_blank" rel="noreferrer">
            Ley N° 19.925 en la Biblioteca del Congreso Nacional
          </a>
          . La ordenanza se pide en el municipio de la comuna.
        </p>
      </article>

      <form onSubmit={enviar} className="grid gap-3 rounded-card bg-paper/10 p-4 text-paper sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm">
          Nombre
          <input
            value={nombre}
            onChange={(evento) => setNombre(evento.target.value)}
            className="h-11 rounded-card bg-paper px-3 text-ink"
            autoComplete="name"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Comuna
          <input
            value={comuna}
            onChange={(evento) => setComuna(evento.target.value)}
            required
            className="h-11 rounded-card bg-paper px-3 text-ink"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm sm:col-span-2">
          Módulo
          <select
            value={modulo}
            onChange={(evento) => setModulo(evento.target.value)}
            className="h-11 rounded-card bg-paper px-3 text-ink"
          >
            {modulos.map((item) => (
              <option key={item.id} value={item.chip}>
                {item.chip}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm sm:col-span-2">
          Pregunta
          <textarea
            value={pregunta}
            onChange={(evento) => setPregunta(evento.target.value)}
            required
            rows={4}
            className="rounded-card bg-paper px-3 py-2 text-ink"
          />
        </label>
        <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
          <button type="submit" className="h-12 rounded-full bg-wine px-5 font-medium text-paper">
            Dejar consulta con costo
          </button>
          <p className="text-sm text-paper/70">No se debita tarjeta ni créditos en esta pantalla.</p>
        </div>
        {aviso ? <p className="text-sm text-brass sm:col-span-2">{aviso}</p> : null}
      </form>

      {lista.length > 0 ? (
        <ul className="flex flex-col gap-2">
          {lista.map((item) => (
            <li key={item.id} className="rounded-card bg-paper px-4 py-3 text-ink">
              <p className="text-xs font-medium tracking-wide text-wine uppercase">
                {item.modulo} · {item.comuna} · pendiente de pago
              </p>
              <p className="mt-1 text-sm text-pretty">{item.pregunta}</p>
              <p className="mt-1 text-xs text-ink/55">{item.nombre}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
