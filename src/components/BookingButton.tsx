import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const BOOKING_URL = "https://www.booking.com/hotel/bg/hide-hub-guest-apart.bg.html";

interface BookingButtonProps {
  className?: string;
  variant?: "default" | "outline" | "large";
  children?: React.ReactNode;
}

export const BookingButton = ({ 
  className, 
  variant = "default",
  children = "Резервирай в Booking" 
}: BookingButtonProps) => {
  const baseStyles = "btn-booking";
  
  const variantStyles = {
    default: "",
    outline: "bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground",
    large: "px-8 py-4 text-lg",
  };

  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(baseStyles, variantStyles[variant], className)}
    >
      {children}
      <ExternalLink size={18} />
    </a>
  );
};
