import { Star, Quote } from "lucide-react";
import { cn } from "@/lib/utils";

interface TestimonialCardProps {
  quote: string;
  author: string;
  country: string;
  rating: number;
  className?: string;
}

export const TestimonialCard = ({ quote, author, country, rating, className }: TestimonialCardProps) => {
  return (
    <div className={cn(
      "p-6 bg-card rounded-xl border border-border relative",
      className
    )}>
      <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/20" />
      
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < rating ? "text-primary fill-primary" : "text-border"}
          />
        ))}
      </div>
      
      <p className="text-foreground mb-4 italic leading-relaxed">"{quote}"</p>
      
      <div className="text-sm">
        <span className="font-semibold">{author}</span>
        <span className="text-muted-foreground"> · {country}</span>
      </div>
    </div>
  );
};
