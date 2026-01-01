import { Layout } from "@/components/Layout";
import { ContactForm } from "@/components/ContactForm";
import { ReservationForm } from "@/components/ReservationForm";
import { MapPin, Clock, Star, Phone, Send } from "lucide-react";

const PHONE_NUMBER = "089 676 4655";
const PHONE_LINK = "tel:0896764655";

const Contact = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Свържете се с нас
            </h1>
            <p className="text-muted-foreground text-lg">
              Имате въпроси или специални заявки? Изпратете ни съобщение и ще ви отговорим 
              възможно най-скоро.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-xl border border-border p-8">
                <h2 className="font-display text-2xl font-semibold mb-6">
                  Общо запитване
                </h2>
                <p className="text-muted-foreground text-sm mb-6">
                  За въпроси, информация или специални заявки. За резервация използвайте формата по-долу.
                </p>
                <ContactForm />
              </div>
            </div>

            {/* Contact Info Sidebar */}
            <div className="space-y-6">
              {/* Quick Booking */}
              <div className="bg-primary text-primary-foreground rounded-xl p-8">
                <h3 className="font-display text-xl font-semibold mb-4">
                  Резервирайте директно
                </h3>
                <p className="text-primary-foreground/80 mb-6">
                  Основният начин за резервация е чрез формата по-долу. Ще ви отговорим с информация за наличност и условия.
                </p>
                <a 
                  href="#reservation"
                  className="btn-booking w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                >
                  Към формата за резервация
                  <Send className="w-4 h-4" />
                </a>
              </div>

              {/* Location Card */}
              <div className="bg-card rounded-xl border border-border p-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold mb-2">Адрес</h3>
                    <p className="text-muted-foreground text-sm">
                      ул. „Сава Пенев" 3<br />
                      Велико Търново<br />
                      България
                    </p>
                  </div>
                </div>
              </div>

              {/* Phone Card */}
              <div className="bg-card rounded-xl border border-border p-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold mb-2">Телефон</h3>
                    <a 
                      href={PHONE_LINK}
                      className="text-primary font-semibold text-lg hover:underline"
                    >
                      {PHONE_NUMBER}
                    </a>
                    <p className="text-muted-foreground text-sm mt-1">
                      Обадете се за бърза връзка
                    </p>
                  </div>
                </div>
              </div>

              {/* Hours Card */}
              <div className="bg-card rounded-xl border border-border p-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold mb-2">Работно време</h3>
                    <p className="text-muted-foreground text-sm">
                      Check-in: 14:00 - 00:00<br />
                      Check-out: до 11:30<br />
                      Рецепция: 24/7
                    </p>
                  </div>
                </div>
              </div>

              {/* Rating Card */}
              <div className="bg-card rounded-xl border border-border p-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center shrink-0">
                    <Star className="w-5 h-5 text-primary" fill="currentColor" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold mb-2">Оценка</h3>
                    <p className="text-muted-foreground text-sm">
                      <span className="text-primary font-semibold text-lg">9.9/10</span>
                      <br />
                      от Booking.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Reservation Section */}
      <section id="reservation" className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                Директна резервация
              </h2>
              <p className="text-muted-foreground mb-4">
                Изпратете заявка за резервация директно до нас. Ще се свържем с вас за потвърждение на наличност и условия.
              </p>
              <div className="bg-accent rounded-lg px-4 py-3 text-sm text-muted-foreground space-y-2">
                <p><strong>📋 Как работи:</strong> След получаване на заявката, ще ви изпратим информация за наличност и условия.</p>
                <p><strong>🚗 Паркинг:</strong> Само с предварителна заявка при резервация.</p>
                <p><strong>🏊 СПА зона, басейн и закуска:</strong> Допълнителни услуги от партньорски хотел, по желание и срещу доплащане.</p>
              </div>
            </div>
            <div className="bg-card rounded-xl border border-border p-8">
              <ReservationForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] relative">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2920.123456789!2d25.630000!3d43.078000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40aadef123456789%3A0x123456789abcdef!2sSava%20Penev%203%2C%205000%20Veliko%20Tarnovo%2C%20Bulgaria!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Карта на Hide Hub Guest Apartments"
        />
      </section>
    </Layout>
  );
};

export default Contact;
