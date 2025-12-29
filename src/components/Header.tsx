import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/", label: "Начало" },
  { href: "/apartments", label: "Апартаменти" },
  { href: "/spa", label: "Спа & Удобства" },
  { href: "/location", label: "Локация" },
  { href: "/faq", label: "Въпроси" },
  { href: "/contact", label: "Контакти" },
];

const BOOKING_URL = "https://www.booking.com/hotel/bg/hide-hub-guest-apart.bg.html";
const PHONE_NUMBER = "089 676 4655";
const PHONE_LINK = "tel:0896764655";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-effect">
      <nav className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-2 text-xl md:text-2xl font-display font-semibold text-foreground"
          >
            <span className="text-primary">Hide</span>
            <span>Hub</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-medium transition-colors link-underline ${
                  location.pathname === link.href
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Phone & CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a 
              href={PHONE_LINK} 
              className="flex items-center gap-2 text-foreground hover:text-primary transition-colors font-medium"
            >
              <Phone className="w-4 h-4" />
              <span>{PHONE_NUMBER}</span>
            </a>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              <Button className="btn-booking">
                Резервирай в Booking
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-base font-medium transition-colors ${
                    location.pathname === link.href
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a 
                href={PHONE_LINK}
                className="flex items-center justify-center gap-2 py-3 text-primary font-medium"
              >
                <Phone className="w-5 h-5" />
                <span>{PHONE_NUMBER}</span>
              </a>
              <a 
                href={BOOKING_URL} 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-2"
              >
                <Button className="btn-booking w-full">
                  Резервирай в Booking
                </Button>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
