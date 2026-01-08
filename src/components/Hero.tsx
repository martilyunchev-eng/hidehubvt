import { Star } from "lucide-react";
import { BookingButton } from "./BookingButton";
import apartment1 from "@/assets/apartment-1.png";

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={apartment1}
          alt="Hide Hub Guest Apart - модерен апартамент за гости във Велико Търново"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
      </div>

      {/* Content */}
      <div className="container-custom relative z-10 py-20">
        <div className="max-w-2xl text-background">
          {/* Rating Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 animate-fade-up">
            <Star size={18} className="text-primary" fill="currentColor" />
            <span className="font-semibold">9.9/10</span>
            <span className="text-background/70 text-sm">от Booking.com</span>
          </div>

          {/* H1 - AI Optimized */}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Hide Hub Guest Apart – Велико Търново, България
          </h1>

          <p className="text-lg md:text-xl text-background/80 mb-8 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Hide Hub Guest Apart е модерен, уютен апартамент за гости, разположен на тиха калдъръмена улица в централната част на града – ул. „Сава Пенев" №3. Предлага стилен интериор и отлични условия за престой. Локацията е голямо предимство – само на метри от хотел „Премиер" и в непосредствена близост до ключови забележителности, заведения, магазини и културни обекти, което го прави идеален избор за почивка, туризъм или бизнес пътуване.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <BookingButton variant="large">
              Заявка за директна резервация
            </BookingButton>
            <a
              href="#apartments"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-background border-2 border-background/30 rounded-lg hover:bg-background/10 transition-all"
            >
              Разгледай апартамента
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-background/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-background/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};
