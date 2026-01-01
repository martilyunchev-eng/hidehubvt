import { ExternalLink, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

interface BookingButtonProps {
  className?: string;
  variant?: "default" | "outline" | "large";
  children?: React.ReactNode;
}

export const BookingButton = ({ 
  className, 
  variant = "default",
  children = "Заявка за директна резервация"
}: BookingButtonProps) => {
  const baseStyles = "btn-booking";
  
  const variantStyles = {
    default: "",
    outline: "bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground",
    large: "px-8 py-4 text-lg",
  };

  return (
    <Link
      to="/contact#reservation"
      className={cn(baseStyles, variantStyles[variant], className)}
    >
      {children}
      <Send size={18} />
    </Link>
  );
};