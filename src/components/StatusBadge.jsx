import { cn } from "@/lib/utils";

export const StatusBadge = ({ status, className }) => {
  const statusConfig = {
    live: {
      color: "bg-destructive",
      text: "LIVE",
      animate: true,
    },
    active: {
      color: "bg-accent",
      text: "ACTIVE",
      animate: true,
    },
    online: {
      color: "bg-secondary",
      text: "ONLINE",
      animate: false,
    },
    offline: {
      color: "bg-muted-foreground",
      text: "OFFLINE",
      animate: false,
    },
  };

  const config = statusConfig[status];

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold",
        "bg-card border border-border",
        className
      )}
    >
      <span
        className={cn(
          "w-2 h-2 rounded-full",
          config.color,
          config.animate && "animate-pulse-soft"
        )}
      />
      <span>{config.text}</span>
    </div>
  );
};
