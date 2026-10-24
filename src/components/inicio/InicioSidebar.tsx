import {
  LayoutGrid,
  FileText,
  HardHat,
  TrendingUp,
  Landmark,
  Clock,
  ClipboardList,
  Wrench,
  CircleDot,
  type LucideIcon,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type Item = { title: string; icon: LucideIcon; to?: string; active?: boolean };

const items: Item[] = [
  { title: "Panel central", icon: LayoutGrid, active: true },
  { title: "Cotizaciones", icon: FileText, to: "/cotizaciones" },
  { title: "Estimaciones", icon: HardHat, to: "/dashboard" },
  { title: "Actividades", icon: TrendingUp },
  { title: "Proyectos", icon: Landmark },
  { title: "Trackers", icon: Clock },
  { title: "Juntas y Agenda Electrónica", icon: ClipboardList },
  { title: "Juntas Holtmont", icon: ClipboardList },
  { title: "Juntas Interdisciplinaria", icon: TrendingUp },
  { title: "Pre Work Order", icon: ClipboardList },
  { title: "Work Order", icon: Wrench, to: "/work-order" },
  { title: "Work Order Plus", icon: FileText },
  { title: "Centro de Works orders", icon: ClipboardList, to: "/centro-work-orders" },
  { title: "Agentes Autoevolutivos de Precios Unitarios y Diseño", icon: CircleDot },
  { title: "Agentes Autoevolutivos de Compras · Papa Caliente", icon: Landmark },
  { title: "Agentes Autoevolutivos de Facturación", icon: FileText },
  { title: "Agentes Autoevolutivos de Proveedores", icon: Wrench },
];

const people = [
  { name: "Ramiro Rodriguez", role: "Staff Tracker", initials: "RR" },
  { name: "Admin Luis Carlos", role: "Administrador", initials: "LC" },
];

function HoltzarMark() {
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden>
      <path d="M4 4h8l16 24h-8z" className="fill-brand-mark" />
      <path d="M28 4h-8L4 28h8z" className="fill-foreground" />
    </svg>
  );
}

export function InicioSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const navigate = useNavigate();

  const handleClick = (item: Item) => {
    if (item.to) {
      navigate(item.to);
    } else if (!item.active) {
      toast("Módulo disponible próximamente", { description: item.title });
    }
    onNavigate?.();
  };

  return (
    <aside className="flex h-full w-[226px] shrink-0 flex-col border-r border-border bg-background">
      <div className="flex items-center gap-3 border-b border-border px-3 py-4">
        <HoltzarMark />
        <div className="leading-tight">
          <p className="font-grotesk text-[15px] font-semibold text-foreground">Holtzar AI</p>
          <p className="text-[9px] font-medium tracking-[0.22em] text-muted-foreground">
            LEAN INTELLIGENCE
          </p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        <p className="px-3 pb-3 text-[9px] font-semibold tracking-[0.2em] text-muted-foreground">
          OPERACIÓN
        </p>
        <ul className="space-y-0.5 pr-4">
          {items.map((item) => (
            <li key={item.title}>
              <button
                type="button"
                onClick={() => handleClick(item)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-r-sm px-3 py-2.5 text-left text-[12px] leading-snug text-foreground/80 transition-colors hover:bg-accent hover:text-foreground",
                  item.active && "bg-accent text-foreground",
                )}
              >
                <item.icon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" strokeWidth={1.75} />
                <span>{item.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-border">
        {people.map((p) => (
          <div key={p.name} className="flex items-center gap-3 border-b border-border px-3 py-3 last:border-b-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-grotesk text-xs font-semibold text-primary-foreground">
              {p.initials}
            </div>
            <div className="leading-tight">
              <p className="text-[12px] font-semibold text-foreground">{p.name}</p>
              <p className="text-[10px] text-muted-foreground">{p.role}</p>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
