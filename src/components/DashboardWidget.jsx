import { GlassCard } from "./GlassCard";

export const DashboardWidget = ({ icon: Icon, title, children, action }) => {
  return (
    <GlassCard hover={false} className="h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon className="w-5 h-5 text-primary" />
          </div>
          <h3 className="text-lg font-semibold">{title}</h3>
        </div>
        {action}
      </div>

      <div>{children}</div>
    </GlassCard>
  );
};
