import { cn } from "@/lib/utils";

export const GlassCard = ({ children, className, hover = true }) => {
  return (
    <div
      className={cn(
        "glass rounded-2xl p-6 shadow-lg",
        hover && "hover-glow cursor-pointer",
        className
      )}
    >
      {children}
    </div>
  );
};
