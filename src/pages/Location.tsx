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
    description: "Просторен апартамент с всички удобства за комфортна семейна ваканция.",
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
              Hide Hub Guest Apart се намира на тиха улица в близост до историческите 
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
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1460.5!2d25.6329106!3d43.0837569!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDA1JzAxLjUiTiAyNcKwMzcnNTguNSJF!5e0!3m2!1sen!2sbg!4v1709145600000"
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
            <p className="text-muted-foreground text-lg mb-4">
              Hide Hub Guest Apart се намира на тиха калдъръмена улица в централната част на града – ул. „Сава Пенев" №3. Апартаментът предлага модерен интериор, уют и отлични условия за престой.
            </p>
            <p className="text-muted-foreground text-lg">
              <strong>Локацията е истинско предимство!</strong><br />
              Само на метри от хотел „Премиер", апартаментът е в непосредствена близост до Изложбени зали „Рафаел Михайлов" (50 м), кафе „23" (50 м), Dinnero (160 м), dm България (120 м), „Биросфера" (150 м), „Ego 1 Pizza & Grill" (150 м), площад „Майка България" (200 м), ресторант „Етно" (350 м), пекарна Amareto (450 м), „Щастливеца" (400 м), Самоводска чаршия (600 м), сладкарница „Стратилат" (600 м), Хан „Хаджи Николи" (600 м), Паметник „Асеневци" (600 м), а емблематичната крепост Царевец е само на 1.3 км.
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
              За кого е подходящ
            </h2>
            <p className="text-muted-foreground text-lg">
              Hide Hub Guest Apart е идеален избор както за романтичен уикенд, така и за семейна почивка, делово пътуване или престой на задочни студенти по време на сесии и учебни ангажименти. Тук гостите могат да се насладят на спокойствие, удобство и специално усещане за домашен комфорт.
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
                  Апартаментът разполага с безплатен частен паркинг.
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
                  Автогарата е на около 10 минути пеша от апартамента.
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
