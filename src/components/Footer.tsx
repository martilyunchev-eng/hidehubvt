import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Star } from "lucide-react";

const BOOKING_URL = "https://www.booking.com/hotel/bg/hide-hub-guest-apart.bg.html";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="text-2xl font-display font-semibold">
              <span className="text-primary">Hide</span> Hub
            </Link>
            <p className="text-background/70 text-sm leading-relaxed">
              Модерни апартаменти за гости във Велико Търново със спа зона, закрит басейн и уникална атмосфера.
            </p>
            <div className="flex items-center gap-2 text-primary">
              <Star size={18} fill="currentColor" />
              <span className="font-semibold">9.9/10</span>
              <span className="text-background/70 text-sm">от Booking.com</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">Навигация</h4>
            <ul className="space-y-3">
              {[
                { href: "/apartments", label: "Апартаменти" },
                { href: "/spa", label: "Спа & Удобства" },
                { href: "/location", label: "Локация" },
                { href: "/faq", label: "Често задавани въпроси" },
                { href: "/contact", label: "Контакти" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-background/70 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">Контакти</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm">
                <MapPin size={18} className="text-primary mt-0.5 shrink-0" />
                <span className="text-background/70">
                  ул. „Сава Пенев" 3,<br />
                  Велико Търново, България
                </span>
              </li>
              <li>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-background/70 hover:text-primary transition-colors"
                >
                  <Mail size={18} className="text-primary shrink-0" />
                  Пишете ни през Booking
                </a>
              </li>
            </ul>
          </div>

          {/* Booking CTA */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold">Резервация</h4>
            <p className="text-background/70 text-sm">
              Резервирайте директно през Booking.com за най-добри цени и условия.
            </p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-booking inline-flex"
            >
              Резервирай сега
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-background/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/50">
            <p>© {currentYear} Hide Hub Guest Apartments. Всички права запазени.</p>
            <p>Велико Търново, България</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
