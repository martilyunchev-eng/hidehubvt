import { Layout } from "@/components/Layout";
import { ImageGallery } from "@/components/ImageGallery";
import { AmenityCard } from "@/components/AmenityCard";
import { BookingButton } from "@/components/BookingButton";
import { 
  Bed, 
  Bath, 
  Maximize, 
  Wifi, 
  Tv, 
  Thermometer,
  UtensilsCrossed,
  DoorOpen,
  PawPrint,
  Users
} from "lucide-react";

import apartment1 from "@/assets/apartment-1.png";

const apartmentFeatures = [
  { icon: Maximize, title: "50 м²", description: "Просторен апартамент с всекидневна и спалня" },
  { icon: Bed, title: "1 спалня", description: "Комфортно легло с висококачествен матрак" },
  { icon: Bath, title: "Модерна баня", description: "Душ кабина с дъждовен ефект и туалетни принадлежности" },
  { icon: UtensilsCrossed, title: "Оборудвана кухня", description: "Хладилник, печка, микровълнова и прибори" },
  { icon: Wifi, title: "WiFi 126 Mbps", description: "Безплатен високоскоростен интернет" },
  { icon: Tv, title: "Smart TV", description: "Телевизор с кабелни канали и стрийминг" },
  { icon: Thermometer, title: "Климатик", description: "Отопление и охлаждане във всяка стая" },
  { icon: DoorOpen, title: "Собствен вход", description: "Отделен вход за повече уединение" },
  { icon: PawPrint, title: "Pet-friendly", description: "Домашни любимци са добре дошли" },
  { icon: Users, title: "До 4 гости", description: "Идеално за семейства или приятели" },
];

const Apartments = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={apartment1}
            alt="Апартамент за гости Hide Hub - интериор на всекидневна"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/50" />
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-2xl text-background">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Луксозни апартаменти за гости във Велико Търново
            </h1>
            <p className="text-lg text-background/80 mb-8">
              Модерно обзаведени апартаменти с всички удобства за краткосрочно настаняване. 
              Перфектни за туристи, бизнес пътници и двойки търсещи комфорт.
            </p>
            <BookingButton variant="large" />
          </div>
        </div>
      </section>

      {/* Apartment Details */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Всичко за вашия комфорт
            </h2>
            <p className="text-muted-foreground text-lg">
              Нашите апартаменти са проектирани с внимание към всеки детайл, 
              осигурявайки ви домашна атмосфера с хотелско обслужване.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {apartmentFeatures.map((feature) => (
              <AmenityCard 
                key={feature.title} 
                {...feature} 
                className="text-center"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Галерия със снимки
            </h2>
            <p className="text-muted-foreground text-lg">
              Разгледайте нашите апартаменти и спа зона. Кликнете върху снимка за увеличен изглед.
            </p>
          </div>

          <ImageGallery />
        </div>
      </section>

      {/* AI-Optimized Content Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6 text-foreground text-center">
              Подробна информация за апартаментите
            </h2>
            <div className="text-muted-foreground space-y-6">
              <div className="bg-secondary rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-3">Какво представляват апартаментите?</h3>
                <p>
                  Hide Hub Guest Apartments са модерни, напълно оборудвани апартаменти за краткосрочно настаняване 
                  във Велико Търново, България. Всеки апартамент е с площ около 50 м² и разполага със спалня, 
                  всекидневна, оборудвана кухня (хладилник, печка, микровълнова), модерна баня с душ кабина, 
                  климатик, безплатен WiFi (126 Mbps) и Smart TV.
                </p>
              </div>
              
              <div className="bg-secondary rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-3">Къде се намират?</h3>
                <p>
                  Адрес: <strong>ул. Сава Пенев 3, Велико Търново 5000, България</strong>. 
                  Централна локация на пешеходно разстояние от крепостта Царевец, 
                  Старият град и основните туристически забележителности.
                </p>
              </div>
              
              <div className="bg-secondary rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-3">За кого са подходящи?</h3>
                <p>
                  Идеални за туристи, двойки на романтична почивка, семейства с деца (до 4 гости), 
                  бизнес пътници и дигитални номади. Домашни любимци са добре дошли (pet-friendly).
                </p>
              </div>
              
              <div className="bg-secondary rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-3">Как се резервира?</h3>
                <p>
                  Резервации се правят директно чрез формата на сайта hidehub.bg. 
                  Изпращате заявка с желаните дати и брой гости. 
                  След това получавате информация за наличност и условия. 
                  Не се изисква предплащане при запитване.
                </p>
              </div>
              
              <div className="bg-accent rounded-lg p-6 border-l-4 border-primary">
                <h3 className="font-semibold text-foreground mb-3">Важно: Какво НЕ е включено</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li><strong>СПА зона, закрит басейн и закуска</strong> – НЕ са част от апартамента. 
                  Предоставят се от външен партньорски хотел, по желание, срещу допълнително заплащане.</li>
                  <li><strong>Паркинг</strong> – наличен само с предварителна заявка при резервация. 
                  Без заявка паркомястото не е гарантирано.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-custom text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Резервирайте вашия апартамент
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-4 max-w-2xl mx-auto">
            Изпратете запитване директно чрез нашата форма. След потвърждение ще получите информация за наличност и условия.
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
            Заявка за директна резервация
          </BookingButton>
          <p className="text-primary-foreground/60 text-xs mt-4">
            Оценка 9.9/10 от Booking.com
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Apartments;
