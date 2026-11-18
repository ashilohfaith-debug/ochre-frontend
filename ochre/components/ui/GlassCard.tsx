import { cn } from "@/lib/utils";

export default function GlassCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl",
        className
      )}
    >
      {children}
    </div>
  );
}
