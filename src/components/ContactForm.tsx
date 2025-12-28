import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission (will be replaced with actual backend later)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    
    toast({
      title: "Съобщението е изпратено!",
      description: "Ще се свържем с вас възможно най-скоро.",
    });
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-12">
        <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
        <h3 className="font-display text-2xl font-semibold mb-2">Благодарим ви!</h3>
        <p className="text-muted-foreground">
          Получихме вашето запитване и ще се свържем с вас скоро.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium">
            Име <span className="text-destructive">*</span>
          </label>
          <Input
            id="name"
            name="name"
            placeholder="Вашето име"
            required
            className="bg-background"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">
            Имейл <span className="text-destructive">*</span>
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="email@example.com"
            required
            className="bg-background"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="phone" className="text-sm font-medium">
            Телефон
          </label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+359..."
            className="bg-background"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="dates" className="text-sm font-medium">
            Желани дати
          </label>
          <Input
            id="dates"
            name="dates"
            placeholder="напр. 15-20 май 2024"
            className="bg-background"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="text-sm font-medium">
          Съобщение <span className="text-destructive">*</span>
        </label>
        <Textarea
          id="message"
          name="message"
          placeholder="Вашето запитване..."
          rows={5}
          required
          className="bg-background resize-none"
        />
      </div>

      <Button 
        type="submit" 
        className="btn-booking w-full md:w-auto"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          "Изпращане..."
        ) : (
          <>
            Изпрати запитване
            <Send size={18} />
          </>
        )}
      </Button>
    </form>
  );
};
