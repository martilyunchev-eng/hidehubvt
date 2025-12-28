import { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { BookingButton } from "./BookingButton";

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16 md:pt-20">
        {children}
      </main>
      <Footer />
      
      {/* Fixed Mobile Booking Button */}
      <div className="fixed bottom-4 left-4 right-4 z-40 lg:hidden">
        <BookingButton className="w-full shadow-elevated" />
      </div>
    </div>
  );
};
