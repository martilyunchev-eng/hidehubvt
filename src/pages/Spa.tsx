import { Layout } from "@/components/Layout";
import { AmenityCard } from "@/components/AmenityCard";
import { BookingButton } from "@/components/BookingButton";
import { 
  Waves, 
  Droplets, 
  Clock, 
  Thermometer,
  Coffee,
  UtensilsCrossed,
  Croissant,
  Grape
} from "lucide-react";

import apartment3 from "@/assets/apartment-3.png";
import apartment4 from "@/assets/apartment-4.png";

const spaFeatures = [
  { 
    icon: Waves, 
    title: "Закрит басейн", 
    description: "Плувен басейн с контролирана температура за целогодишно ползване. Идеален за релаксация след дълъг ден." 
  },
  { 
    icon: Droplets, 
    title: "Парна баня", 
    description: "Модерна парна баня за детоксикация и пълно отпускане на мускулите." 
  },
  { 
    icon: Thermometer, 
    title: "Оптимална температура", 
    description: "Контролирана температура на водата и въздуха за максимален комфорт." 
  },
  { 
    icon: Clock, 
    title: "Работно време", 
    description: "Спа зоната е на разположение на гостите по време на целия им престой." 
  },
];

const breakfastItems = [
  { 
    icon: Coffee, 
    title: "Топли напитки", 
    description: "Прясно кафе, чай и горещ шоколад за перфектно начало на деня." 
  },
  { 
    icon: Croissant, 
    title: "Пресни печива", 
    description: "Круасани, хляб и домашни сладки от местна пекарна." 
  },
  { 
    icon: UtensilsCrossed, 
    title: "Местни специалитети", 
    description: "Традиционни български ястия и млечни продукти от региона." 
  },
  { 
    icon: Grape, 
    title: "Плодове и зеленчуци", 
    description: "Пресни сезонни плодове и зеленчуци за здравословно начало." 
  },
];

const Spa = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={apartment3}
            alt="Спа център със закрит басейн в Hide Hub Guest Apartments"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/50 to-foreground/30" />
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-2xl text-background">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Спа зона и удобства за пълен релакс
            </h1>
            <p className="text-lg text-background/80 mb-4">
              Отпуснете се в луксозна спа зона със закрит басейн и парна баня. 
              Идеалното място за релаксация след разходка из историческия Велико Търново.
            </p>
            <div className="bg-background/20 backdrop-blur-sm rounded-lg px-4 py-4 mb-8 border border-background/30">
              <p className="text-sm text-background font-bold mb-2">
                ⚠️ ВАЖНО:
              </p>
              <ul className="text-sm text-background/90 space-y-1 list-disc list-inside">
                <li>СПА зоната, басейнът и закуската <strong>НЕ са част от апартамента</strong></li>
                <li>Предоставят се от <strong>външен хотел</strong></li>
                <li>Ползват се <strong>само по желание</strong> на госта</li>
                <li>Изискват <strong>допълнително заплащане</strong></li>
              </ul>
            </div>
            <BookingButton variant="large" />
          </div>
        </div>
      </section>

      {/* Spa Features */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Закрит басейн и парна баня
            </h2>
            <p className="text-muted-foreground text-lg mb-4">
              Насладете се на топла вода и пара по всяко време на годината.
            </p>
            <p className="text-sm text-foreground bg-accent rounded-lg px-4 py-3 inline-block font-medium">
              ⚠️ Услуга от външен хотел – не е включена в апартамента. По желание, срещу допълнително заплащане.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="order-2 lg:order-1">
              <div className="grid sm:grid-cols-2 gap-4">
                {spaFeatures.map((feature) => (
                  <AmenityCard key={feature.title} {...feature} />
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <img
                src={apartment4}
                alt="Парна баня в спа зоната на Hide Hub"
                className="w-full rounded-xl shadow-elevated"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Breakfast Section */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Закуска на бюфет
            </h2>
            <p className="text-muted-foreground text-lg mb-4">
              Богата закуска с местни продукти и специалитети от региона.
            </p>
            <p className="text-sm text-foreground bg-accent rounded-lg px-4 py-3 inline-block font-medium">
              ⚠️ Услуга от външен хотел – не е включена в апартамента. По желание, срещу допълнително заплащане.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {breakfastItems.map((item) => (
              <AmenityCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* Additional Amenities */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-8 text-center">
              Допълнителни удобства
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-card rounded-xl p-8 border border-border">
                <h3 className="font-display text-xl font-semibold mb-4">Паркинг</h3>
                <p className="text-muted-foreground mb-3">
                  Частен паркинг на място за гости.
                </p>
                <p className="text-sm text-foreground font-medium bg-accent rounded px-3 py-2">
                  ⚠️ Само с предварителна заявка. Без заявка – не е гарантиран.
                </p>
              </div>
              
              <div className="bg-card rounded-xl p-8 border border-border">
                <h3 className="font-display text-xl font-semibold mb-4">Високоскоростен WiFi</h3>
                <p className="text-muted-foreground">
                  Безплатен интернет с 126 Mbps във всички помещения. 
                  Идеален за работа от разстояние или стрийминг.
                </p>
              </div>
              
              <div className="bg-card rounded-xl p-8 border border-border">
                <h3 className="font-display text-xl font-semibold mb-4">Pet-friendly</h3>
                <p className="text-muted-foreground">
                  Домашни любимци са добре дошли в нашите апартаменти. 
                  Моля, уведомете ни предварително при резервация.
                </p>
              </div>
              
              <div className="bg-card rounded-xl p-8 border border-border">
                <h3 className="font-display text-xl font-semibold mb-4">Климатизация</h3>
                <p className="text-muted-foreground">
                  Всяко помещение е оборудвано с климатик за отопление и охлаждане, 
                  осигурявайки оптимален комфорт целогодишно.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-custom text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Насладете се на луксозен престой
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-4 max-w-2xl mx-auto">
            Изпратете запитване и ще ви отговорим с информация за наличност и условия.
          </p>
          <div className="text-primary-foreground/70 text-sm mb-8 max-w-xl mx-auto space-y-2 bg-primary-foreground/10 rounded-lg p-4">
            <p className="font-medium">🚗 Паркинг: само с предварителна заявка. Без заявка – не е гарантиран.</p>
            <p className="font-medium">🏊 СПА зона, басейн и закуска НЕ са част от апартамента.</p>
            <p className="text-xs">Те се предоставят от външен хотел, ползват се само по желание и срещу допълнително заплащане.</p>
          </div>
          <BookingButton 
            variant="outline"
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 border-0"
          >
            Изпратете запитване за резервация
          </BookingButton>
          <p className="text-primary-foreground/60 text-xs mt-4">
            Оценка 9.9/10 от Booking.com
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Spa;
