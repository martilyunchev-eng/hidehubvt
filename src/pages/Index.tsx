import { Layout } from "@/components/Layout";
import { Hero } from "@/components/Hero";
import { AmenityCard } from "@/components/AmenityCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { BookingButton } from "@/components/BookingButton";
import { Link } from "react-router-dom";
import { 
  Waves, 
  Droplets, 
  Car, 
  Wifi, 
  Coffee, 
  Thermometer,
  ArrowRight,
  MapPin,
  Clock,
  Star
} from "lucide-react";

import apartment2 from "@/assets/apartment-2.png";
import apartment3 from "@/assets/apartment-3.png";
import apartmentInterior1 from "@/assets/apartment-interior-1.png";
import apartmentInterior2 from "@/assets/apartment-interior-2.png";

// Удобства за Hero секцията
const heroMainFeatures = [
  { icon: Wifi, label: "WiFi 126 Mbps" },
  { icon: Car, label: "Паркинг (само с предв. заявка)" },
];

const heroExtraFeatures = [
  { icon: Waves, label: "Закрит басейн*" },
  { icon: Droplets, label: "Спа зона*" },
  { icon: Coffee, label: "Закуска*" },
];

// Основни удобства (част от апартамента)
const mainAmenities = [
  {
    icon: Wifi,
    title: "Бърз WiFi",
    description: "Високоскоростен интернет 126 Mbps за работа или забавление.",
  },
  {
    icon: Car,
    title: "Паркинг",
    description: "Само с предварителна заявка при резервация. Без заявка паркомястото не е гарантирано.",
  },
  {
    icon: Thermometer,
    title: "Климатизация",
    description: "Климатик във всяко помещение за идеална температура.",
  },
];

// Допълнителни екстри (външни услуги)
const extraAmenities = [
  {
    icon: Waves,
    title: "Закрит басейн*",
    description: "Не е част от апартамента. Предоставя се от външен хотел, по желание, срещу допълнително заплащане.",
  },
  {
    icon: Droplets,
    title: "Парна баня*",
    description: "Не е част от апартамента. Предоставя се от външен хотел, по желание, срещу допълнително заплащане.",
  },
  {
    icon: Coffee,
    title: "Закуска на бюфет*",
    description: "Не е част от апартамента. Предоставя се от външен хотел, по желание, срещу допълнително заплащане.",
  },
];

const testimonials = [
  {
    quote: "Перфектно място за почивка! Басейнът и спа зоната са невероятни. Определено ще се върнем!",
    author: "Мария",
    country: "България",
    rating: 5,
  },
  {
    quote: "The best place we stayed in Bulgaria. Amazing hospitality and the spa facilities are top notch!",
    author: "Thomas",
    country: "Germany",
    rating: 5,
  },
  {
    quote: "Чисто, уютно и с прекрасна локация близо до центъра. Препоръчвам горещо!",
    author: "Георги",
    country: "България",
    rating: 5,
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <Hero />

      {/* Features Section - after Hero, visible after scroll */}
      <section className="py-6 bg-secondary">
        <div className="container-custom">
          <div className="flex flex-col items-center gap-4">
            {/* Main Features */}
            <div className="flex flex-wrap justify-center gap-3">
              {heroMainFeatures.map((feature) => (
                <div
                  key={feature.label}
                  className="flex items-center gap-2 bg-card px-4 py-2 rounded-full text-sm border border-border"
                >
                  <feature.icon size={16} className="text-primary" />
                  <span>{feature.label}</span>
                </div>
              ))}
            </div>
            
            {/* Extra Features - smaller */}
            <div className="flex flex-wrap justify-center gap-2">
              {heroExtraFeatures.map((feature) => (
                <div
                  key={feature.label}
                  className="flex items-center gap-1.5 bg-muted px-3 py-1.5 rounded-full text-xs text-muted-foreground"
                >
                  <feature.icon size={12} className="text-primary/70" />
                  <span>{feature.label}</span>
                </div>
              ))}
            </div>
            
            {/* Clarification note */}
            <p className="text-xs text-muted-foreground text-center max-w-md">
              *СПА, басейн и закуска НЕ са част от апартамента. Предоставят се от външен хотел, по желание, срещу допълнително заплащане.
            </p>
          </div>
        </div>
      </section>

      {/* About Section - AI Optimized */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-6 text-center">
              Какво представлява Hide Hub Guest Apart?
            </h2>
            <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
              <p>
                <strong>Hide Hub Guest Apart</strong> е модерен апартамент за краткосрочно настаняване, 
                разположен на <strong>ул. Сава Пенев 3, Велико Търново, България</strong>. Локацията е централна – 
                на пешеходно разстояние от крепостта Царевец и историческия център на града.
              </p>
              <p>
                <strong>За кого е подходящ:</strong> Hide Hub Guest Apart е идеален избор както за романтичен уикенд, така и за семейна почивка, делово пътуване или престой на задочни студенти по време на сесии и учебни ангажименти. Тук гостите могат да се насладят на спокойствие, удобство и специално усещане за домашен комфорт.
              </p>
              <p>
                <strong>Как се резервира:</strong> Резервации се правят директно чрез формата за заявка на сайта. 
                След изпращане на заявката ще получите информация за наличност и условия. 
                Не се изисква предплащане при запитване.
              </p>
              <p>
                <strong>Какво е включено:</strong> Апартаментът разполага с напълно оборудвана кухня, климатик, 
                безплатен WiFi (126 Mbps), Smart TV, модерна баня и собствен вход.
              </p>
              <p>
                <strong>Какво НЕ е включено:</strong> СПА зоната, закритият басейн и закуската на бюфет 
                НЕ са част от апартамента. Те се предоставят от външен партньорски хотел, 
                ползват се само по желание и срещу допълнително заплащане. 
                Паркинг е наличен само с предварителна заявка – без заявка не е гарантиран.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Apartments Preview Section */}
      <section id="apartments" className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Модерен апартамент за <span className="text-gradient">незабравим престой</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Напълно оборудван апартамент с кухня, WiFi, климатик и Smart TV. 
              Оценка 9.9/10 от над 200 отзива в Booking.com.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden hover-lift">
              <img
                src={apartment2}
                alt="Уютна спалня в апартамент Hide Hub Велико Търново"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden hover-lift">
              <img
                src={apartmentInterior1}
                alt="Всекидневна с уютна атмосфера в апартамент Hide Hub"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden hover-lift">
              <img
                src={apartmentInterior2}
                alt="Модерна кухня с бар плот в апартамент Hide Hub"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden hover-lift">
              <img
                src={apartment3}
                alt="Закрит басейн и спа зона в Hide Hub Guest Apart"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <div className="flex items-center gap-4 p-4 bg-card rounded-lg">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold">Централна локация</p>
                <p className="text-sm text-muted-foreground">До Царевец и центъра</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-card rounded-lg">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold">Гъвкаво настаняване</p>
                <p className="text-sm text-muted-foreground">Check-in от 14:00</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-card rounded-lg sm:col-span-2 lg:col-span-1">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                <Star className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold">Оценка 9.9/10</p>
                <p className="text-sm text-muted-foreground">от Booking.com</p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link
              to="/apartments"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
            >
              Вижте всички детайли за апартамента
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Удобства и услуги
            </h2>
            <p className="text-muted-foreground text-lg">
              Всичко необходимо за вашия комфорт и релаксация по време на престоя.
            </p>
          </div>

          {/* Основни удобства */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {mainAmenities.map((amenity) => (
              <AmenityCard key={amenity.title} {...amenity} />
            ))}
          </div>

          {/* Допълнителни екстри - по-малки */}
          <div className="mt-8">
            <p className="text-sm text-muted-foreground mb-4 text-center">Допълнителни екстри (външни услуги срещу заплащане)</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {extraAmenities.map((amenity) => (
                <AmenityCard key={amenity.title} {...amenity} className="p-4 [&_h3]:text-base [&_.w-12]:w-10 [&_.h-12]:h-10 [&_svg]:w-5 [&_svg]:h-5" />
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/spa"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
            >
              Разгледайте спа зоната
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-accent">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Какво казват нашите гости
            </h2>
            <p className="text-muted-foreground text-lg">
              Над 200 отзива с отлична оценка в Booking.com
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-custom text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Готови за незабравим престой?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-4 max-w-2xl mx-auto">
            Резервирайте вашия апартамент директно чрез нашата форма за запитване. След получаване на заявката ще ви изпратим информация за наличност и условия.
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

export default Index;
