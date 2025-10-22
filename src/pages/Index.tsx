import HeroSection from "@/components/HeroSection";
import MCSection from "@/components/MCSection";
import DJSection from "@/components/DJSection";
import ActivitiesSection from "@/components/ActivitiesSection";
import FoodSection from "@/components/FoodSection";
import BoomTordidSection from "@/components/BoomTordidSection";
import TicketSection from "@/components/TicketSection";
import VenueSection from "@/components/VenueSection";
import ContactSection from "@/components/ContactSection";
import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
import { useLanguage } from "@/contexts/LanguageContext";
import pumpkinSm from "@/assets/Pumpkin-sm.png";
import ghostSm from "@/assets/Ghost-sm.png";

const Index = () => {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* SEO Meta Tags */}
      <SEO />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Hero Section */}
      <section id="hero">
        <HeroSection />
      </section>

      {/* Activities Section */}
      <section id="activities">
        <ActivitiesSection />
      </section>

      {/* DJ Section */}
      <section id="dj">
        <DJSection />
      </section>

      {/* MC Section */}
      <section id="mc">
        <MCSection />
      </section>

      {/* Food Section */}
      <section id="food">
        <FoodSection />
      </section>

      {/* Boom Section */}
      <section id="boom">
        <BoomTordidSection />
      </section>

      {/* Ticket Section */}
      <section id="tickets">
        <TicketSection />
      </section>

      {/* Venue Section */}
      <section id="venue">
        <VenueSection />
      </section>

      {/* Contact Section */}
      <section id="contact">
        <ContactSection />
      </section>

      {/* Footer */}
      <footer className="py-12 bg-background border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <img src={pumpkinSm} alt="Pumpkin" className="w-10 h-auto animate-float-spooky" />
            <div>
              <h2 className="text-2xl font-halloween gradient-text">Monster Ball 2025</h2>
              <p className="text-muted-foreground">HalloweenParty.ee</p>
            </div>
            <img src={ghostSm} alt="Ghost" className="w-10 h-auto animate-float-spooky" style={{animationDelay: '1s'}} />
          </div>
          
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            {t('footer.description')}
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground mb-6">
            <span>{t('footer.date')}</span>
            <span>•</span>
            <span>{t('footer.time')}</span>
            <span>•</span>
            <span>{t('footer.venue')}</span>
            <span>•</span>
            <span>{t('footer.familyFriendly')}</span>
            <span>•</span>
            <span>{t('footer.inclusive')}</span>
          </div>
          
          <div className="border-t border-border pt-6 mt-6">
            <p className="text-xs text-muted-foreground mb-2">
              {t('footer.illustratedBy')}{" "}
              <a 
                href="https://www.instagram.com/helmehirmutis/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="nav-link hover:text-primary transition-colors"
              >
                Helmehirmutis
              </a>
            </p>
            <p className="text-xs text-muted-foreground mb-2">
              {t('footer.translatedBy')}{" "}
              <a 
                href="https://www.linkedin.com/in/diostrat/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="nav-link hover:text-primary transition-colors"
              >
                Di Ostrat
              </a>
            </p>
            <p className="text-xs text-muted-foreground">
              {t('footer.copyright')}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
