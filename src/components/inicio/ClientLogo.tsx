export function ClientLogo({ client }: { client: "nidec" | "season" | "eaton" }) {
  return (
    <div className="flex h-10 w-[105px] items-center justify-center overflow-hidden bg-logo-surface">
      {client === "nidec" && (
        <span className="font-sans text-xl font-black italic tracking-tight text-brand-nidec">Nidec</span>
      )}
      {client === "season" && (
        <span className="text-center font-grotesk text-[11px] font-bold leading-[0.95] text-brand-season">
          SEASON
          <br />
          GROUP
        </span>
      )}
      {client === "eaton" && (
        <span className="flex h-full w-full items-center justify-center bg-brand-eaton px-1">
          <span className="font-sans text-lg font-black tracking-tight text-logo-surface">EATON</span>
        </span>
      )}
    </div>
  );
}
