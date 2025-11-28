import { GlassCard } from "./GlassCard";
import { cn } from "@/lib/utils";

export const FeatureCard = ({ icon: Icon, title, description, gradient = false }) => {
  return (
    <GlassCard className="group">
      <div
        className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300",
          gradient ? "gradient-bg" : "bg-primary"
        )}
      >
        <Icon className="w-6 h-6 text-primary-foreground" />
      </div>

      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </GlassCard>
  );
};
