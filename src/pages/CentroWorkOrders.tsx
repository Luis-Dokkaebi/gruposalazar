import { Link } from "react-router-dom";
import { ChevronRight, Image, Paperclip, CheckCircle2, Lock } from "lucide-react";

const rows = [
  { t: "Time Line.", d: ["Asegurar la liberación de planta para inicio de actividades.", "Seguimiento de actividades o trabajos según fecha correspondiente."], p: 67, days: "20 / 30", c: "—" },
  { t: "Cruce de ingenierías (planos).", d: ["Confirmación de ejes de proyecto con respecto a los ejes de expansión."], p: 75, days: "15 / 20", c: "En proceso de revisión con ingeniería." },
  { t: "Ingreso del personal a sitio del proyecto.", d: ["(Nota: seguimiento a los suministros de herramienta para que no afecte el plan de montaje).", "Verificación de lista de personal autorizado para ingreso.", "Presentación de identificación y credenciales de seguridad ante el personal de la planta.", "Asignación de equipo de protección personal (EPP) necesario para la obra (casco, chaleco, botas, lentes, arneses, etc.)."], p: 67, days: "20 / 30", c: "—" },
  { t: "Trámite de permisos de seguridad.", d: ["Revisión de requisitos y entrega de documentación necesaria para permisos de trabajo en áreas específicas.", "Coordinación con el departamento de seguridad industrial del proyecto para la aprobación del trabajo."], p: 75, days: "15 / 20", c: "Pendiente firma en seguridad industrial." },
  { t: "Revisión de equipo de altura y/o especialista.", d: ["Inspección visual del equipo para asegurarse de que esté en condiciones óptimas de operación.", "Prueba de funcionamiento en vacío (sin carga) para verificar que no haya fallas mecánicas."], p: 100, days: "30 min", c: "—" },
  { t: "Montaje de estructuras y/o equipos.", d: ["Instalación, fijación y aseguramiento de estructuras y equipos según planos."], p: 67, days: "2 / 3", c: "Se requiere ajuste en soportes." },
  { t: "Instalación eléctrica y de control.", d: ["Conexión de cableado, tableros y sistema de control según diagrama."], p: 75, days: "15 / 20", c: "—" },
  { t: "Pruebas de funcionamiento.", d: ["Validación de arranque, operación y parámetros de control."], p: 50, days: "10 / 20", c: "En pruebas." },
  { t: "Gestión y entrega de documentación.", d: ["Recolección de manuales, diagramas, certificados y cierre de entregables."], p: 0, days: "0 / 5", c: "Por asignar." },
  { t: "Realizar orden y limpieza del área.", d: ["Limpieza final del área, retiro de residuos y acondicionamiento del espacio de trabajo."], p: 0, days: "0 / 5", c: "—" },
];

function Ring({ p }: { p: number }) {
  const r = 20, c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 50 50" className="h-12 w-12">
      <circle cx="25" cy="25" r={r} fill="none" className="stroke-muted" strokeWidth="5" />
      <circle cx="25" cy="25" r={r} fill="none" className="stroke-success" strokeWidth="5" strokeDasharray={c} strokeDashoffset={c * (1 - p / 100)} transform="rotate(-90 25 25)" />
      <text x="25" y="29" textAnchor="middle" className="fill-foreground text-[11px] font-bold">{p}%</text>
    </svg>
  );
}

export default function CentroWorkOrders() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex items-center gap-8 border-b border-border bg-card px-4 py-2">
        <span className="text-xl font-black tracking-tight">⊕HOLTMONT</span>
        <span className="text-xl font-black italic text-success">Nidec</span>
        <span className="text-[10px] font-bold tracking-[0.2em]">WORK ORDER DIGITAL</span>
      </div>
      <div className="flex items-center justify-between border-b border-border px-4 py-2">
        <div className="flex items-center gap-4 text-[10px]">
          <Link to="/" className="underline">Inicio</Link>
          <span className="font-semibold">CONTROL DE OBRA</span>
          <span className="text-muted-foreground">Creada por Holtzar AI</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">LC</div>
          <div className="leading-tight"><p className="text-[9px] text-muted-foreground">Administrador</p><p className="text-xs font-semibold">Luis Carlos</p></div>
        </div>
      </div>

      <div className="relative overflow-x-auto px-3 py-3">
        <button className="absolute left-0 top-3 z-10 rounded-r bg-primary p-2 text-primary-foreground" aria-label="Abrir panel"><ChevronRight className="h-4 w-4" /></button>
        <table className="w-full min-w-[1200px] border-collapse text-xs">
          <thead className="bg-navy text-[10px] font-bold text-primary-foreground">
            <tr>
              <th className="w-20 py-5">#</th>
              <th>ACTIVIDAD / DESCRIPCIÓN</th>
              <th className="w-44">IMÁGENES</th>
              <th className="w-48">REPORTE DIARIO<br />PERMISOS</th>
              <th className="w-44">KIOSKO</th>
              <th className="w-56">DÍAS PLANEADOS<br />( % )</th>
              <th className="w-56">COMENTARIOS</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.t} className="border-b border-border odd:bg-card even:bg-muted/40">
                <td className="bg-muted text-center text-sm font-bold">{i + 1}</td>
                <td className="px-4 py-3">
                  <p className="font-bold">{r.t}</p>
                  {r.d.map((x) => <p key={x} className="text-[11px] text-muted-foreground">{x}</p>)}
                </td>
                <td className="text-center">
                  <div className="flex justify-center gap-3"><Image className="h-4 w-4" /><Paperclip className="h-4 w-4" /></div>
                  <p className="mt-1 text-[9px] text-muted-foreground">Ver / Adjuntar</p>
                </td>
                <td>
                  <div className="mx-auto flex w-32 items-center gap-2 rounded bg-mint px-3 py-1.5 text-mint-foreground">
                    <CheckCircle2 className="h-4 w-4" />
                    <div className="text-center text-[9px] font-bold leading-tight">Ver<br />calendario<br /><span className="font-normal">(0/0 doc.)</span></div>
                  </div>
                </td>
                <td>
                  <div className="mx-auto flex w-24 items-center justify-center gap-2 rounded bg-mint py-2.5 text-[10px] font-bold text-mint-foreground"><Lock className="h-4 w-4" />Kiosko</div>
                </td>
                <td>
                  <div className="flex items-center justify-center gap-3"><Ring p={r.p} /><div className="text-[10px]"><p>{r.days}</p><p className="text-muted-foreground">días</p></div></div>
                </td>
                <td className="px-3 align-top pt-4 text-[11px]">{r.c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
