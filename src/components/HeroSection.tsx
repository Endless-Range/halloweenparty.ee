import { Button } from "@/components/ui/button";
import heroImage from "@/assets/monster-ball-hero-monsters.png";
import pumpkinSm from "@/assets/Pumpkin-sm.png";
import ghostSm from "@/assets/Ghost-sm-1.png";
import ravenSm from "@/assets/Raven-sm.png";
import spiderSm from "@/assets/Spider-sm.png";
import { Calendar, Clock, MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useEffect, useState } from "react";
const HeroSection = () => {
  const { t } = useLanguage();
  const [showStickyButton, setShowStickyButton] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const ticketsEntry = entries.find(entry => entry.target.id === 'tickets');
        const heroEntry = entries.find(entry => entry.target.id === 'hero');

        const isOnTickets = ticketsEntry?.isIntersecting;
        const isOnHero = heroEntry?.isIntersecting;

        setShowStickyButton(!isOnTickets && !isOnHero);
      },
      {
        threshold: 0.5,
        rootMargin: '0px 0px 50% 0px'
      }
    );

    const ticketsSection = document.getElementById('tickets');
    const heroSection = document.getElementById('hero');

    if (ticketsSection) {
      observer.observe(ticketsSection);
    }
    if (heroSection) {
      observer.observe(heroSection);
    }

    return () => {
      if (ticketsSection) {
        observer.unobserve(ticketsSection);
      }
      if (heroSection) {
        observer.unobserve(heroSection);
      }
    };
  }, []);

  return <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img src={heroImage} alt="Monster Ball Halloween celebration with friendly monsters and decorations" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/90" />
      </div>

      {/* Floating Halloween Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img 
          src={pumpkinSm} 
          alt="Floating pumpkin" 
          className="absolute top-20 left-10 w-16 h-auto animate-float-spooky"
        />
        <img 
          src={ravenSm} 
          alt="Floating raven" 
          className="absolute top-32 right-16 w-24 h-auto animate-bounce-halloween -scale-x-100"
        />
        <img 
          src={ghostSm} 
          alt="Floating ghost" 
          className="absolute bottom-40 left-20 w-14 h-auto animate-float-spooky" 
          style={{animationDelay: '1s'}}
        />
        <img 
          src={spiderSm} 
          alt="Floating spider" 
          className="absolute top-40 left-1/3 w-10 h-auto animate-bounce-halloween" 
          style={{animationDelay: '2s'}}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto px-4 animate-fade-in-up">
        {/* Event Logo/Title */}
        <div className="mb-8">
          <h1 className="text-7xl md:text-9xl font-halloween gradient-text mb-4 animate-glow-pulse">
            {t('hero.title')}
          </h1>
          <p className="text-3xl md:text-4xl text-secondary font-semibold mb-2">2025</p>
          <p className="text-xl md:text-2xl text-foreground/90 italic">
            {t('hero.subtitle')}
          </p>
        </div>

        {/* Event Details */}
        <div className="flex flex-col md:flex-row gap-2 md:gap-6 justify-center items-center mb-4 md:mb-12 text-lg">
          <div className="flex items-center gap-2 bg-card/80 backdrop-blur-sm px-4 md:px-6 py-2 md:py-3 rounded-full">
            <Calendar className="text-primary" size={20} />
            <span className="font-semibold">{t('hero.date')}</span>
          </div>
          <div className="flex items-center gap-2 bg-card/80 backdrop-blur-sm px-4 md:px-6 py-2 md:py-3 rounded-full">
            <Clock className="text-primary" size={20} />
            <span className="font-semibold">{t('hero.time')}</span>
          </div>
          <div className="flex items-center gap-2 bg-card/80 backdrop-blur-sm px-4 md:px-6 py-2 md:py-3 rounded-full">
            <MapPin className="text-primary" size={20} />
            <span className="font-semibold">{t('hero.venue')}</span>
          </div>
        </div>

        {/* Primary CTA */}
        <div className="space-y-4">
          <Button
            size="lg"
            className="btn-hero text-2xl px-12 py-6 animate-glow-pulse"
            onClick={() => document.getElementById('tickets')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <img src={spiderSm} alt="Spider" className="w-12 h-auto mr-2" />
{t('hero.cta')}
          </Button>
          <p className="text-muted-foreground plausible-event-name=Get+Tickets">{t('hero.earlyBird')}</p>
        </div>

        {/* Language Toggle */}
        
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-halloween flex items-center gap-2 hidden md:flex">
        <div className="text-primary text-2xl">👇</div>
        <p className="text-sm text-muted-foreground">{t('hero.scroll')}</p>
      </div>

      {/* Sticky Mobile Ticket Button */}
      {showStickyButton && (
        <div className="fixed bottom-4 left-4 right-4 z-50 md:hidden">
          <Button
            className="w-full btn-hero text-lg py-6 animate-glow-pulse shadow-2xl plausible-event-name=Get+Tickets+Sticky"
            onClick={() => document.getElementById('tickets')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <img src={spiderSm} alt="Spider" className="w-6 h-auto mr-2" />
            {t('hero.cta')}
          </Button>
        </div>
      )}
    </section>;
};
export default HeroSection;