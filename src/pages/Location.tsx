import { Layout } from "@/components/Layout";
import { BookingButton } from "@/components/BookingButton";
import { 
  MapPin, 
  Clock, 
  Mountain, 
  Church, 
  Building2, 
  TreePine,
  Users,
  Briefcase,
  Heart
} from "lucide-react";

const nearbyPlaces = [
  {
    name: "Крепост Царевец",
    distance: "1.5 км",
    description: "Средновековна крепост и символ на Велико Търново",
    icon: Mountain,
  },
  {
    name: "Църква 'Св. 40 мъченици'",
    distance: "1.2 км",
    description: "Историческа църква с уникална архитектура",
    icon: Church,
  },
  {
    name: "Археологически музей",
    distance: "1 км",
    description: "Богата колекция от находки от региона",
    icon: Building2,
  },
  {
    name: "Старият град",
    distance: "0.8 км",
    description: "Живописни улички с традиционни занаяти",
    icon: TreePine,
  },
];

const idealFor = [
  {
    icon: Heart,
    title: "Романтичен уикенд",
    description: "Перфектно за двойки, търсещи уединение и романтика в исторически град.",
  },
  {
    icon: Users,
    title: "Семейна почивка",
    description: "Просторни апартаменти с всички удобства за комфортна семейна ваканция.",
  },
  {
    icon: Briefcase,
    title: "Бизнес пътуване",
    description: "Бърз WiFi, тихо пространство и близост до центъра за продуктивна работа.",
  },
  {
    icon: Clock,
    title: "Дълъг престой",
    description: "Напълно оборудвана кухня и домашна атмосфера за удължени почивки.",
  },
];

const Location = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Локация в сърцето на Велико Търново
            </h1>
            <p className="text-muted-foreground text-lg mb-8">
              Hide Hub Guest Apartments се намира на тиха улица в близост до историческите 
              забележителности и центъра на града.
            </p>
            <div className="inline-flex items-center gap-2 text-primary text-lg">
              <MapPin size={24} />
              <span className="font-semibold">ул. „Сава Пенев" 3, Велико Търново</span>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] md:h-[500px] relative">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1169.1234567890123!2d25.62654321098765!3d43.07543210987654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40aadcbabcdef123%3A0xabcdef1234567890!2sUlitsa%20Sava%20Penev%203%2C%205000%20Veliko%20Tarnovo%2C%20Bulgaria!5e0!3m2!1sen!2sbg!4v1709145600000!5m2!1sen!2sbg"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Карта на Hide Hub Guest Apartments във Велико Търново"
          className="grayscale hover:grayscale-0 transition-all duration-500"
        />
      </section>

      {/* Nearby Places */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Какво има наблизо
            </h2>
            <p className="text-muted-foreground text-lg">
              Нашата локация ви позволява лесен достъп до най-известните забележителности 
              на стара столица.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {nearbyPlaces.map((place) => (
              <div
                key={place.name}
                className="p-6 bg-card rounded-xl border border-border hover:border-primary/30 transition-all hover-lift"
              >
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                  <place.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-1">{place.name}</h3>
                <p className="text-primary text-sm font-medium mb-2">{place.distance}</p>
                <p className="text-muted-foreground text-sm">{place.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ideal For Section */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              За кого е подходящо
            </h2>
            <p className="text-muted-foreground text-lg">
              Hide Hub е идеалният избор за различни типове гости, търсещи комфорт и качество.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {idealFor.map((item) => (
              <div
                key={item.title}
                className="p-6 bg-card rounded-xl border border-border text-center"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Getting Here */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-8 text-center">
              Как да стигнете до нас
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-card rounded-xl p-8 border border-border">
                <h3 className="font-display text-xl font-semibold mb-4">С кола</h3>
                <p className="text-muted-foreground mb-4">
                  Велико Търново е на около 220 км от София по магистрала „Хемус". 
                  Апартаментите разполагат с безплатен частен паркинг.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• От София: ~2.5 часа</li>
                  <li>• От Пловдив: ~2 часа</li>
                  <li>• От Варна: ~2 часа</li>
                </ul>
              </div>

              <div className="bg-card rounded-xl p-8 border border-border">
                <h3 className="font-display text-xl font-semibold mb-4">С обществен транспорт</h3>
                <p className="text-muted-foreground mb-4">
                  Градът е добре свързан с автобусни линии от всички големи градове. 
                  Автогарата е на около 10 минути пеша от апартаментите.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Автобуси от София, Пловдив, Варна</li>
                  <li>• Такси от автогарата</li>
                  <li>• Трансфер при поискване</li>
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
            Открийте Велико Търново с нас
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
            Резервирайте вашия престой и изживейте магията на стара столица.
          </p>
          <BookingButton 
            variant="outline"
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 border-0"
          />
        </div>
      </section>
    </Layout>
  );
};

export default Location;
