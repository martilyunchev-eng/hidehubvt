import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface AmenityCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
}

export const AmenityCard = ({ icon: Icon, title, description, className }: AmenityCardProps) => {
  return (
    <div className={cn(
      "group p-6 bg-card rounded-xl border border-border hover:border-primary/30 transition-all hover-lift",
      className
    )}>
      <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <h3 className="font-display text-lg font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </div>
  );
};
