import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

import apartment1 from "@/assets/apartment-1.png";
import apartment2 from "@/assets/apartment-2.png";
import apartment3 from "@/assets/apartment-3.png";
import apartment4 from "@/assets/apartment-4.png";
import apartment5 from "@/assets/apartment-5.png";
import apartment6 from "@/assets/apartment-6.png";
import apartment7 from "@/assets/apartment-7.png";
import apartment8 from "@/assets/apartment-8.png";

const images = [
  { src: apartment1, alt: "Хол с модерна мебелировка в апартамент Hide Hub" },
  { src: apartment2, alt: "Уютна спалня с голямо легло в Hide Hub" },
  { src: apartment3, alt: "Закрит басейн и спа зона в Hide Hub Guest Apartments" },
  { src: apartment4, alt: "Парна баня в спа центъра на Hide Hub" },
  { src: apartment5, alt: "Напълно оборудвана кухня в апартамента" },
  { src: apartment6, alt: "Модерна баня с душ кабина" },
  { src: apartment7, alt: "Трапезария с изглед в Hide Hub" },
  { src: apartment8, alt: "Детайл от интериора на апартамента" },
];

interface ImageGalleryProps {
  className?: string;
}

export const ImageGallery = ({ className }: ImageGalleryProps) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);
  
  const goToPrevious = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === 0 ? images.length - 1 : selectedIndex - 1);
    }
  };
  
  const goToNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === images.length - 1 ? 0 : selectedIndex + 1);
    }
  };

  return (
    <>
      {/* Grid Gallery */}
      <div className={cn("grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4", className)}>
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => openLightbox(index)}
            className="relative aspect-[4/3] overflow-hidden rounded-lg group cursor-pointer hover-lift"
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors" />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-foreground/95 flex items-center justify-center animate-fade-in"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-4 right-4 text-background hover:text-primary transition-colors p-2"
            onClick={closeLightbox}
            aria-label="Затвори галерията"
          >
            <X size={32} />
          </button>

          <button
            className="absolute left-4 text-background hover:text-primary transition-colors p-2"
            onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
            aria-label="Предишна снимка"
          >
            <ChevronLeft size={40} />
          </button>

          <img
            src={images[selectedIndex].src}
            alt={images[selectedIndex].alt}
            className="max-w-[90vw] max-h-[85vh] object-contain animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            className="absolute right-4 text-background hover:text-primary transition-colors p-2"
            onClick={(e) => { e.stopPropagation(); goToNext(); }}
            aria-label="Следваща снимка"
          >
            <ChevronRight size={40} />
          </button>

          <div className="absolute bottom-4 text-background/70 text-sm">
            {selectedIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  );
};
