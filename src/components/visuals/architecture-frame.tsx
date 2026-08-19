import { cn } from "@/lib/utils";

export function ArchitectureFrame({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("relative min-h-56 overflow-hidden", className)}
    >
      <span className="absolute -bottom-[0.18em] left-0 font-serif text-[clamp(8rem,18vw,18rem)] font-medium leading-none tracking-[-0.08em] text-[color:rgba(7,17,31,0.045)]">
        MV
      </span>
      <div className="absolute inset-y-[8%] left-[12%] w-px bg-[var(--border-on-light)]" />
      <div className="absolute inset-y-[20%] left-[18%] w-px bg-accent-dark" />
      <div className="absolute bottom-0 left-[28%] h-[76%] w-[30%] rounded-t-full border border-[var(--border-on-light)]" />
      <div className="absolute bottom-0 left-[46%] h-[92%] w-[38%] rounded-t-full border border-[var(--border-on-light)]" />
      <div className="absolute bottom-[18%] left-[18%] h-px w-20 bg-accent-dark" />
    </div>
  );
}
