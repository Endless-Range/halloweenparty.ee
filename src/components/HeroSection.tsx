import { Button } from "@/components/ui/button";
import heroImage from "@/assets/monster-ball-hero.jpg";
import { Calendar, Clock, MapPin } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Monster Ball Halloween celebration with friendly monsters and decorations"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/90" />
      </div>

      {/* Floating Halloween Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 text-6xl animate-float-spooky">🎃</div>
        <div className="absolute top-32 right-16 text-4xl animate-bounce-halloween">🦇</div>
        <div className="absolute bottom-40 left-20 text-5xl animate-float-spooky" style={{animationDelay: '1s'}}>👻</div>
        <div className="absolute top-40 left-1/3 text-3xl animate-bounce-halloween" style={{animationDelay: '2s'}}>🕷️</div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto px-4 animate-fade-in-up">
        {/* Event Logo/Title */}
        <div className="mb-8">
          <h1 className="text-7xl md:text-9xl font-halloween gradient-text mb-4 animate-glow-pulse">
            Monster Ball
          </h1>
          <p className="text-3xl md:text-4xl text-secondary font-semibold mb-2">
            KolliBall 2025
          </p>
          <p className="text-xl md:text-2xl text-foreground/90 italic">
            A Fang-tastic Family Halloween Celebration
          </p>
        </div>

        {/* Event Details */}
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-12 text-lg">
          <div className="flex items-center gap-2 bg-card/80 backdrop-blur-sm px-6 py-3 rounded-full">
            <Calendar className="text-primary" size={24} />
            <span className="font-semibold">November 1st, 2025</span>
          </div>
          <div className="flex items-center gap-2 bg-card/80 backdrop-blur-sm px-6 py-3 rounded-full">
            <Clock className="text-primary" size={24} />
            <span className="font-semibold">13:00 - 17:30</span>
          </div>
          <div className="flex items-center gap-2 bg-card/80 backdrop-blur-sm px-6 py-3 rounded-full">
            <MapPin className="text-primary" size={24} />
            <span className="font-semibold">The Krypt Spooky Bar</span>
          </div>
        </div>

        {/* Primary CTA */}
        <div className="space-y-4">
          <Button 
            size="lg"
            className="btn-hero text-2xl px-12 py-6 animate-glow-pulse"
            onClick={() => window.open('https://fienta.com/monster-ball-2025', '_blank')}
          >
            🎟️ Get Your Tickets Now!
          </Button>
          <p className="text-muted-foreground">
            Early Bird Prices Available • Family-Friendly • LGBTQ+ Inclusive
          </p>
        </div>

        {/* Language Toggle */}
        <div className="mt-8 flex justify-center gap-4">
          <button className="nav-link text-lg font-medium">English</button>
          <span className="text-muted-foreground">|</span>
          <button className="nav-link text-lg font-medium">Eesti</button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-halloween">
        <div className="text-primary text-2xl">👇</div>
        <p className="text-sm text-muted-foreground mt-2">Scroll for more spooky details</p>
      </div>
    </section>
  );
};

export default HeroSection;