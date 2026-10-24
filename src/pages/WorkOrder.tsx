import { Link } from "react-router-dom";
import { BookOpen, DollarSign, LineChart, FileText, CalendarDays, Upload, FileText as Doc } from "lucide-react";
import { cn } from "@/lib/utils";

const team = [
  { name: "Teresa Garza", area: "Construcción", i: "TG" },
  { name: "Eduardo Manzanares", area: "HVAC", i: "EM" },
  { name: "Ramiro Rodríguez", area: "Construcción", i: "RR" },
];

const actions = [
  { label: "CATÁLOGO DE CONCEPTOS", icon: BookOpen, c: "bg-info" },
  { label: "Control Financiero", icon: DollarSign, c: "bg-navy" },
  { label: "Control de Gastos de Obra", icon: LineChart, c: "bg-pink" },
  { label: "Orden de Compra", icon: FileText, c: "bg-success" },
  { label: "Centro de Órdenes de Compra", icon: CalendarDays, c: "bg-orange" },
  { label: "Requisición / Cotización", icon: Doc, c: "bg-violet" },
  { label: "OCR · Subir documento", icon: Upload, c: "bg-info" },
];

const columns = [
  { title: "Pendientes", dot: "bg-muted-foreground", tasks: [["Comprar 20 bultos de cemento", "#T1", "28 Abr", "RR"], ["Arreglar luminaria suelta en pasillo 2", "#T2", "24 Abr", "TG"], ["Revisar plano de mezzanine", "#T3", "30 Abr", "EM"], ["Limpieza de área de carga", "#T4", "2 May", "RR"]] },
  { title: "En Proceso", dot: "bg-info", tasks: [["Solicitud de materiales", "#T5", "17 Abr", "TG"], ["Revisión de conexiones HVAC", "#T6", "20 May", "EM"], ["Montaje de estructura nivel 1", "#T7", "22 May", "RR"], ["Cableado tablero principal", "#T8", "25 May", "EM"]] },
  { title: "Hecho", dot: "bg-success", tasks: [["Cimentación casa 1", "#T9", "10 Abr", "RR"], ["Solicitud de materiales (lote A)", "#T10", "11 Jun", "TG"], ["Trazo y nivelación", "#T11", "5 Abr", "RR"], ["Permisos de seguridad", "#T12", "3 Abr", "TG"]] },
];

function Avatar({ i, size = "h-14 w-14 text-sm" }: { i: string; size?: string }) {
  return <div className={cn("flex shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground", size)}>{i}</div>;
}

export default function WorkOrder() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="border-b border-border bg-card px-6 py-3">
        <div className="flex items-center gap-8">
          <span className="text-xl font-black tracking-tight">⊕HOLTMONT</span>
          <span className="text-xl font-black italic text-success">Nidec</span>
        </div>
        <p className="mt-1 pl-10 text-[11px] font-semibold">Proyecto: Construcción de Mezzanine 2979.4</p>
      </div>

      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-5 py-4">
        <div>
          <p className="text-lg font-bold">HOLTZAR AI</p>
          <p className="text-xs text-muted-foreground">Control de Obra</p>
        </div>
        <span className="flex items-center gap-2 rounded-full bg-muted px-4 py-1.5 text-sm"><span className="h-1.5 w-1.5 rounded-full bg-success" />Proyecto NIDEC</span>
        <div className="flex items-center gap-3">
          <Link to="/" className="rounded-md border border-border bg-card px-4 py-2 text-sm">← Inicio</Link>
          <span className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"><FileText className="h-4 w-4" />Work Order</span>
          {team.map((t) => <Avatar key={t.i} i={t.i} size="h-9 w-9 text-[10px]" />)}
        </div>
      </header>

      <main className="space-y-8 p-4">
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-medium">Involucrados</h2>
              <p className="text-sm text-muted-foreground">Equipo asignado al Proyecto NIDEC</p>
            </div>
            <span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">3 miembros</span>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {team.map((t) => (
              <div key={t.name} className="flex items-center gap-4 rounded-xl border border-border p-4">
                <Avatar i={t.i} />
                <div><p className="font-medium">{t.name}</p><p className="text-sm text-muted-foreground">{t.area}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-medium">Tablero de Tareas</h2>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="text-sm text-muted-foreground">Arrastra las tarjetas entre columnas</span>
            {actions.map((a) => (
              <button key={a.label} className={cn("flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium text-primary-foreground", a.c)}>
                <a.icon className="h-4 w-4" />{a.label}
              </button>
            ))}
          </div>
          <div className="mt-5 grid gap-6 md:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="flex items-center gap-2 font-medium"><span className={cn("h-2 w-2 rounded-full", col.dot)} />{col.title}</p>
                  <span className="rounded-full bg-muted px-2 text-xs">{col.tasks.length}</span>
                </div>
                <div className="mt-4 space-y-4">
                  {col.tasks.map(([t, id, due, who]) => (
                    <div key={id} className="rounded-xl border border-border bg-card p-5 shadow-sm">
                      <div className="flex justify-between"><p>{t}</p><span className="text-xs text-muted-foreground">{id}</span></div>
                      <div className="mt-4 flex items-center justify-between">
                        <Avatar i={who} size="h-8 w-8 text-[10px]" />
                        <span className="text-sm text-muted-foreground">Vence · {due}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
