import { useState } from "react";
import { Menu } from "lucide-react";
import { InicioSidebar } from "@/components/inicio/InicioSidebar";
import { ClientLogo } from "@/components/inicio/ClientLogo";
import { cn } from "@/lib/utils";

const activities = [
  { title: "NIDEC · 2979.0 MEZANINNE", detail: "Actualización de presupuesto solicitada", time: "Hace 12 min", marker: "filled" },
  { title: "Season Group", detail: "Validación técnica completada por ingeniería", time: "Hace 2 h", marker: "outline" },
  { title: "Eaton", detail: "Cotización enviada y en seguimiento", time: "Ayer", marker: "muted" },
] as const;

const trackers = [
  { label: "TRACKER CLIENTE", value: "94%", progress: 94 },
  { label: "TRACKER INTERNO", value: "82%", progress: 82 },
  { label: "TRACKER SERVICIO AL CLIENTE", value: "100%", progress: 100 },
  { label: "TRACKER LEAN CONSTRUCTION", value: "1.2x", progress: 88, inverted: true },
];

const projects = [
  { client: "nidec", name: "2979.0 MEZANINNE", sub: "NIDEC", status: "EN EJECUCIÓN", variant: "solid", owner: "Luis Carlos", progress: "68%" },
  { client: "season", name: "Season Group", sub: "SEASON GROUP", status: "REVISIÓN", variant: "outline", owner: "Ing. Martínez", progress: "84%" },
  { client: "eaton", name: "Eaton", sub: "EATON", status: "ENVIADA", variant: "muted", owner: "Luis Carlos", progress: "100%" },
] as const;

function SectionTitle({ title, right }: { title: string; right?: string }) {
  return (
    <div className="flex items-end justify-between border-b border-foreground pb-3">
      <h2 className="font-grotesk text-[13px] font-bold tracking-[0.18em] text-foreground">{title}</h2>
      {right && <span className="text-[9px] font-semibold tracking-[0.1em] text-muted-foreground">{right}</span>}
    </div>
  );
}

export default function Inicio() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="theme-ejecutivo flex h-screen w-full bg-background font-sans text-foreground">
      {/* Desktop sidebar */}
      <div className="hidden lg:flex">
        <InicioSidebar />
      </div>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <InicioSidebar onNavigate={() => setMobileOpen(false)} />
          <button
            aria-label="Cerrar menú"
            className="flex-1 bg-foreground/30"
            onClick={() => setMobileOpen(false)}
          />
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col overflow-y-auto">
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background px-4 py-3 md:px-[30px]">
          <div className="flex items-center gap-3">
            <button
              aria-label="Abrir menú"
              className="lg:hidden"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-grotesk text-[19px] font-semibold tracking-tight text-foreground">
                Centro de Control Ejecutivo
              </h1>
              <p className="text-[10px] text-muted-foreground">Grupo Salazar · Operación nacional</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[12px] text-foreground">
            <span className="h-2 w-2 rounded-full bg-success" />
            Sistema en línea
          </div>
        </header>

        <main className="space-y-10 px-4 pb-12 pt-2 md:px-[30px]">
          {/* Cotizaciones */}
          <div className="grid gap-5 md:grid-cols-2">
            <div className="bg-card px-6 pb-6 pt-4">
              <div className="flex items-start justify-between">
                <p className="text-[11px] font-medium tracking-[0.2em] text-muted-foreground">COTIZACIONES</p>
                <span className="bg-primary px-2 py-1 text-[8px] font-bold tracking-wider text-primary-foreground">ACTIVO</span>
              </div>
              <p className="mt-1 font-grotesk text-5xl font-semibold text-foreground">42</p>
              <p className="mt-4 text-[13px] text-foreground">En ejecución</p>
              <div className="mt-6 h-1 w-full bg-muted">
                <div className="h-full bg-primary" style={{ width: "75%" }} />
              </div>
            </div>

            <div className="bg-card px-6 pb-6 pt-4">
              <div className="flex items-start justify-between">
                <p className="text-[11px] font-medium tracking-[0.2em] text-muted-foreground">COTIZACIONES</p>
                <span className="border border-muted-foreground/50 px-2 py-1 text-[8px] font-bold tracking-wider text-foreground">ENVIADO</span>
              </div>
              <p className="mt-1 font-grotesk text-5xl font-semibold text-foreground">128</p>
              <p className="mt-4 text-[13px] text-foreground">Enviadas este mes</p>
              <div className="mt-6 grid grid-cols-4 gap-1">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className={cn("h-1", i < 3 ? "bg-bar-mid" : "bg-muted")} />
                ))}
              </div>
            </div>
          </div>

          {/* Actividades + Trackers */}
          <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
            <section className="space-y-4">
              <SectionTitle title="ACTIVIDADES" right="ACTUALIZADO HOY" />
              <div className="border border-border bg-surface">
                {activities.map((a) => (
                  <div key={a.title} className="flex items-center gap-4 border-b border-border px-4 py-4 last:border-b-0">
                    <span
                      className={cn(
                        "h-2 w-2 shrink-0",
                        a.marker === "filled" && "bg-primary",
                        a.marker === "outline" && "border border-primary",
                        a.marker === "muted" && "bg-muted",
                      )}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-medium text-foreground">{a.title}</p>
                      <p className="text-[11px] text-muted-foreground">{a.detail}</p>
                    </div>
                    <span className="shrink-0 text-[9px] text-muted-foreground">{a.time}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <SectionTitle title="TRACKERS" />
              <div className="grid grid-cols-2 gap-2.5">
                {trackers.map((t) => (
                  <div
                    key={t.label}
                    className={cn(
                      "flex min-h-[106px] flex-col justify-between border p-4",
                      t.inverted
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-surface text-foreground",
                    )}
                  >
                    <div>
                      <p className={cn("text-[8px] font-semibold leading-relaxed tracking-wide", t.inverted ? "text-primary-foreground/60" : "text-muted-foreground")}>
                        {t.label}
                      </p>
                      <p className="mt-1 font-grotesk text-[22px] font-semibold">{t.value}</p>
                    </div>
                    <div className={cn("mt-3 h-1 w-full", t.inverted ? "bg-primary-foreground/25" : "bg-muted")}>
                      <div
                        className={cn("h-full", t.inverted ? "bg-primary-foreground" : "bg-primary")}
                        style={{ width: `${t.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Proyectos activos */}
          <section>
            <h2 className="font-grotesk text-[13px] font-bold tracking-[0.18em] text-foreground">PROYECTOS ACTIVOS</h2>
            <div className="mt-2 flex items-end justify-between border-b border-foreground pb-3">
              <p className="text-[11px] text-muted-foreground">Resumen de cuentas y seguimiento comercial</p>
              <span className="text-[9px] font-semibold tracking-[0.1em] text-muted-foreground">03 CUENTAS</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left">
                <thead>
                  <tr className="border-b border-border text-[9px] font-semibold tracking-[0.15em] text-foreground">
                    <th className="py-5 font-semibold">CLIENTE</th>
                    <th className="py-5 font-semibold">PROYECTO</th>
                    <th className="py-5 font-semibold">ESTADO</th>
                    <th className="py-5 font-semibold">RESPONSABLE</th>
                    <th className="py-5 text-right font-semibold">AVANCE</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((p) => (
                    <tr key={p.name} className="border-b border-border">
                      <td className="py-4">
                        <ClientLogo client={p.client} />
                      </td>
                      <td className="py-4">
                        <p className="text-[13px] font-medium text-foreground">{p.name}</p>
                        <p className="text-[9px] text-muted-foreground">{p.sub}</p>
                      </td>
                      <td className="py-4">
                        <span
                          className={cn(
                            "inline-block px-2 py-1 text-[8px] font-bold tracking-wider",
                            p.variant === "solid" && "bg-primary text-primary-foreground",
                            p.variant === "outline" && "border border-muted-foreground/50 text-foreground",
                            p.variant === "muted" && "bg-secondary text-foreground",
                          )}
                        >
                          {p.status}
                        </span>
                      </td>
                      <td className="py-4 text-[12px] text-foreground">{p.owner}</td>
                      <td className="py-4 text-right font-grotesk text-[14px] font-bold text-foreground">{p.progress}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
