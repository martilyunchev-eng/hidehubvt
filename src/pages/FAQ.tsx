import { Layout } from "@/components/Layout";
import { BookingButton } from "@/components/BookingButton";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqItems = [
  {
    question: "Как мога да направя резервация?",
    answer: "Резервациите се правят лесно през Booking.com. Кликнете върху бутона 'Резервирай в Booking' на нашия сайт, изберете желаните дати и следвайте стъпките за потвърждение. Можете също да ни изпратите запитване през контактната форма за специални заявки.",
  },
  {
    question: "Къде се намират апартаментите?",
    answer: "Hide Hub Guest Apartments се намира на ул. 'Сава Пенев' 3 във Велико Търново. Локацията е тиха и спокойна, но в близост до центъра на града и основните забележителности като крепостта Царевец, църквата 'Св. 40 мъченици' и Археологическия музей.",
  },
  {
    question: "Какви удобства има в апартаментите?",
    answer: "Всеки апартамент разполага с напълно оборудвана кухня (хладилник, печка, микровълнова), комфортна спалня, модерна баня с душ кабина, климатик, Smart TV, безплатен WiFi 126 Mbps и собствен вход. Гостите имат достъп до закрит басейн, парна баня и безплатен паркинг.",
  },
  {
    question: "Има ли безплатен паркинг?",
    answer: "Да, предлагаме безплатен частен паркинг на място за всички гости. Не се изисква предварителна резервация на място за паркиране.",
  },
  {
    question: "Подходящо ли е за дълъг престой?",
    answer: "Абсолютно! Нашите апартаменти са идеални за дълъг престой благодарение на напълно оборудваната кухня, перална машина, просторните помещения и домашната атмосфера. Предлагаме специални цени за резервации над 7 нощувки.",
  },
  {
    question: "Какъв е часът за настаняване и напускане?",
    answer: "Настаняването е възможно от 14:00 до 00:00 часа. Напускането е до 11:00-11:30 часа. При необходимост от ранно настаняване или късно напускане, моля свържете се с нас предварително – ще направим всичко възможно да ви съдействаме.",
  },
  {
    question: "Допускат ли се домашни любимци?",
    answer: "Да, домашни любимци са добре дошли в Hide Hub! Моля, уведомете ни при резервацията, ако пътувате с любимец, за да осигурим подходящо помещение.",
  },
  {
    question: "Включена ли е закуска?",
    answer: "Да, предлагаме вкусна закуска на бюфет всяка сутрин. Закуската включва прясно кафе и чай, домашни печива, местни млечни продукти, сезонни плодове и традиционни български специалитети.",
  },
  {
    question: "Каква е скоростта на интернета?",
    answer: "Предлагаме високоскоростен безплатен WiFi интернет с 126 Mbps във всички помещения. Скоростта е достатъчна за работа от разстояние, видео разговори, стрийминг и всякакви онлайн дейности.",
  },
  {
    question: "Има ли спа зона?",
    answer: "Да, разполагаме с луксозна спа зона, включваща закрит басейн с контролирана температура и парна баня. Спа зоната е на разположение на всички гости по време на техния престой.",
  },
  {
    question: "За колко гости е подходящ апартаментът?",
    answer: "Апартаментите ни могат да приемат до 4 гости комфортно. Те са идеални за двойки, малки семейства или група приятели.",
  },
  {
    question: "Какви са начините на плащане?",
    answer: "Плащането се извършва през Booking.com, където можете да използвате кредитна/дебитна карта. Приемаме Visa, Mastercard и други основни карти.",
  },
];

const FAQ = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Често задавани въпроси
            </h1>
            <p className="text-muted-foreground text-lg">
              Отговори на най-често задаваните въпроси за нашите апартаменти за гости, 
              удобства и резервации.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqItems.map((item, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-card rounded-xl border border-border px-6 data-[state=open]:border-primary/30"
                >
                  <AccordionTrigger className="text-left font-display text-lg font-semibold hover:text-primary py-6">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="section-padding bg-accent">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
              Имате друг въпрос?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Ако не намерихте отговор на вашия въпрос, свържете се с нас през контактната 
              форма или директно през Booking.com.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <BookingButton />
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 font-medium text-primary border-2 border-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition-all"
              >
                Свържете се с нас
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Schema.org FAQ structured data would be added via script tag */}
    </Layout>
  );
};

export default FAQ;
