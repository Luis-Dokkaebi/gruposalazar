import { Link } from "react-router-dom";
import { ArrowLeft, RefreshCw, Plus, Save, ArrowUpDown, ListChecks, History, ChevronUp, CloudUpload, Link2, X, Flame } from "lucide-react";
import { cn } from "@/lib/utils";

const rows = [
  { n: 85, folio: "AV-0213", cliente: "REXNORD 1", concepto: "remodelación de baños" },
  { n: 86, folio: "AV-0216", cliente: "DANHIL", concepto: "ACTUALIZACION COT FIJO TRINCHERAS" },
  { n: 87, folio: "AV-0217", cliente: "DANHIL", concepto: "ACTUALIZACION COT FIJO CUBIERTAS" },
  { n: 88, folio: "AV-0218", cliente: "EATON", concepto: "COTIZACIÓN MEZZANINE NAVE 2" },
  { n: 89, folio: "AV-0219", cliente: "NIDEC", concepto: "AMPLIACIÓN ÁREA DE ALMACÉN" },
];
const steps = ["L", "CO", "EP", "CI", "EV", "CSC", "RCC"];

const kpis = [
  { label: "ACTIVIDADES", value: "706", dot: "bg-success", color: "text-foreground", subs: [156, 427, 113] },
  { label: "TERMINADAS", value: "463", dot: "bg-destructive", color: "text-foreground", subs: [99, 280, 82] },
  { label: "RETRASADAS", value: "229", dot: "bg-destructive", color: "text-destructive", subs: [57, 145, 27] },
  { label: "URGENTES", value: "0", dot: "bg-warning", color: "text-foreground", subs: [0, 0, 0] },
];

function Tags({ subs }: { subs: number[] }) {
  const t = [["A", "bg-cyan"], ["AA", "bg-info"], ["AAA", "bg-violet"]];
  return (
    <div className="mt-1 flex items-center gap-1.5 text-[8px] text-muted-foreground">
      {t.map(([l, c], i) => (
        <span key={l} className="flex items-center gap-0.5">
          <span className={cn("rounded px-1 font-bold text-primary-foreground", c)}>{l}</span>{subs[i]}
        </span>
      ))}
    </div>
  );
}

export default function Cotizaciones() {
  return (
    <div className="min-h-screen bg-muted/40 text-foreground">
      <header className="flex items-center justify-between bg-card px-4 py-3">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-muted-foreground hover:text-foreground" aria-label="Volver a inicio"><ArrowLeft className="h-4 w-4" /></Link>
          <h1 className="text-sm font-bold tracking-wide text-muted-foreground">STAFF_TRACKER</h1>
        </div>
        <span className="rounded border border-border bg-card px-2 py-1 text-[10px] font-semibold">Luis Carlos Holt Montero</span>
      </header>

      <div className="mt-4 flex gap-6 border-b border-border bg-card px-6">
        <button className="flex items-center gap-1.5 border-b-2 border-info py-3 text-[11px] font-semibold text-info"><ListChecks className="h-3.5 w-3.5" />OPERATIVO</button>
        <button className="flex items-center gap-1.5 py-3 text-[11px] font-semibold text-muted-foreground"><History className="h-3.5 w-3.5" />HISTORIAL</button>
      </div>

      <section className="relative m-2 grid grid-cols-1 gap-6 rounded border border-border bg-card p-4 md:grid-cols-[auto_1fr_1fr_1fr_1fr]">
        <button className="absolute right-3 top-2 flex items-center gap-1 rounded border border-border px-2 py-0.5 text-[8px] font-semibold text-muted-foreground"><ChevronUp className="h-3 w-3" />PLEGAR</button>
        <div className="flex h-16 w-16 flex-col items-center justify-center rounded-full border-[5px] border-info">
          <span className="text-lg font-bold leading-none">706</span><span className="text-[7px] text-muted-foreground">TOTAL</span>
        </div>
        {kpis.map((k) => (
          <div key={k.label} className="border-r border-border last:border-r-0">
            <p className="flex items-center gap-1 text-[8px] font-bold tracking-wider text-muted-foreground"><span className={cn("h-1.5 w-1.5 rounded-full", k.dot)} />{k.label}</p>
            <p className={cn("text-2xl font-bold", k.color)}>{k.value}</p>
            <Tags subs={k.subs} />
          </div>
        ))}
      </section>

      <div className="m-2 flex flex-wrap items-center gap-2 rounded border border-border bg-card p-2">
        <button className="rounded border border-border p-1"><ArrowLeft className="h-3.5 w-3.5" /></button>
        <span className="text-[9px] font-bold">ANTONIA_VENTAS</span>
        <button className="flex items-center gap-1 rounded bg-info px-2 py-1 text-[10px] font-bold text-primary-foreground"><RefreshCw className="h-3 w-3" />Actualizar</button>
        <button className="flex items-center gap-1 rounded bg-success px-2 py-1 text-[10px] font-bold text-success-foreground"><Plus className="h-3 w-3" />NUEVA ACTIVIDAD</button>
        <button className="flex items-center gap-1 rounded bg-warning px-2 py-1 text-[10px] font-bold text-foreground"><Save className="h-3 w-3" />Guardar Todo</button>
        <button className="flex items-center gap-1 rounded bg-cyan px-2 py-1 text-[10px] font-bold text-primary-foreground"><ArrowUpDown className="h-3 w-3" />Invertir Orden</button>
      </div>

      <div className="m-2 overflow-x-auto rounded border border-border bg-card">
        <table className="w-full min-w-[1600px] border-collapse text-[9px]">
          <thead className="bg-muted/60">
            <tr>
              {["#", "Folio", "Área", "Cliente", "Concepto", "Clasi", "Vendedor", "Fecha Visita", "Fecha Inicio", "Fecha Entrega", "Días", "Avance", "Estatus", "Comentarios", "Requisitor", "Prio. cot.", "Info cliente", "F2", "Cotización", "Timeline", "Layout", ""].map((h) => (
                <th key={h} className="border border-border px-1.5 py-2 text-left font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.n} className="h-11">
                <td className="border border-border bg-muted/60 px-1.5 font-semibold">{r.n}</td>
                <td className="border border-border px-1.5 text-muted-foreground">{r.folio}</td>
                <td className="border border-border text-center font-semibold">C</td>
                <td className="border border-border px-1.5">{r.cliente}</td>
                <td className="w-56 border border-border px-1.5 align-top">{r.concepto}</td>
                <td className="border border-border text-center"><span className="rounded bg-info px-1 font-bold text-primary-foreground">AA</span></td>
                <td className="border border-border bg-mint text-center font-bold">RR</td>
                {["2026-08-03", "2026-08-03", "2026-08-06"].map((d, i) => (
                  <td key={i} className="w-24 border border-border bg-destructive px-1.5 text-destructive-foreground">{d}</td>
                ))}
                <td className="border border-border bg-destructive text-center font-bold text-destructive-foreground">78</td>
                <td className="border border-border text-center">0 %</td>
                <td className="w-80 border border-border px-1">
                  <div className="flex items-center gap-1">
                    <div className="flex-1 rounded-sm bg-success text-center text-[7px] font-bold text-success-foreground">ASIGNADO</div>
                    <Flame className="h-3 w-3 text-destructive" />
                  </div>
                  <div className="mt-1 flex justify-around">
                    {steps.map((s) => (
                      <div key={s} className="flex flex-col items-center">
                        <span className="h-3 w-3 rounded-full bg-destructive" />
                        <span className="text-[6px] text-muted-foreground">{s}</span>
                      </div>
                    ))}
                  </div>
                </td>
                <td className="w-40 border border-border" />
                <td className="w-16 border border-border" />
                <td className="w-16 border border-border" />
                <td className="border border-border text-center">
                  <span className="inline-flex gap-0.5"><Link2 className="h-3 w-3 text-info" /><X className="h-3 w-3 text-destructive" /><CloudUpload className="h-3 w-3" /></span>
                </td>
                {[0, 1, 2, 3].map((i) => (
                  <td key={i} className="border border-border text-center"><CloudUpload className="mx-auto h-3 w-3 text-muted-foreground" /></td>
                ))}
                <td className="border border-border text-center"><Save className="mx-auto h-3 w-3 text-success" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
