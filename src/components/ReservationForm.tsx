import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Send } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

export const ReservationForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [checkInDate, setCheckInDate] = useState<Date>();
  const [checkOutDate, setCheckOutDate] = useState<Date>();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    guests: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase.functions.invoke("send-contact-email", {
        body: {
          type: "reservation",
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          checkIn: checkInDate ? format(checkInDate, "dd.MM.yyyy") : undefined,
          checkOut: checkOutDate ? format(checkOutDate, "dd.MM.yyyy") : undefined,
          guests: formData.guests,
          message: formData.message,
        },
      });

      if (error) throw error;

      toast.success("Вашата заявка е изпратена успешно. Ще се свържем с вас за потвърждение.");
      
      setFormData({
        name: "",
        phone: "",
        email: "",
        guests: "",
        message: "",
      });
      setCheckInDate(undefined);
      setCheckOutDate(undefined);
    } catch (error) {
      console.error("Error sending reservation:", error);
      toast.error("Възникна проблем при изпращането. Моля, опитайте отново.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name">Име *</Label>
          <Input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Вашето име"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Телефон *</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="089 XXX XXXX"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Имейл *</Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          value={formData.email}
          onChange={handleChange}
          placeholder="your@email.com"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label>Дата на настаняване *</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !checkInDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {checkInDate ? format(checkInDate, "dd.MM.yyyy") : "Изберете дата"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={checkInDate}
                onSelect={setCheckInDate}
                disabled={(date) => date < new Date()}
                initialFocus
                className="pointer-events-auto"
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <Label>Дата на напускане *</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !checkOutDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {checkOutDate ? format(checkOutDate, "dd.MM.yyyy") : "Изберете дата"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={checkOutDate}
                onSelect={setCheckOutDate}
                disabled={(date) => date < (checkInDate || new Date())}
                initialFocus
                className="pointer-events-auto"
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="guests">Брой гости *</Label>
        <Input
          id="guests"
          name="guests"
          type="number"
          min="1"
          max="10"
          required
          value={formData.guests}
          onChange={handleChange}
          placeholder="Брой гости"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Съобщение</Label>
        <Textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Допълнителни изисквания или въпроси..."
          rows={4}
        />
      </div>

      <Button 
        type="submit" 
        className="w-full btn-primary"
        disabled={isSubmitting || !checkInDate || !checkOutDate}
      >
        {isSubmitting ? (
          "Изпращане..."
        ) : (
          <>
            <Send className="w-4 h-4 mr-2" />
            Изпрати заявка за резервация
          </>
        )}
      </Button>

      <p className="text-xs text-muted-foreground text-center">
        Това е заявка за резервация. Ще се свържем с вас за потвърждение.
      </p>
    </form>
  );
};
