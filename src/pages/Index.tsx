import HeroSection from "@/components/HeroSection";
import ActivitiesSection from "@/components/ActivitiesSection";
import TicketSection from "@/components/TicketSection";
import VenueSection from "@/components/VenueSection";
import ContactSection from "@/components/ContactSection";
import Navigation from "@/components/Navigation";
import SEO from "@/components/SEO";
import { useLanguage } from "@/contexts/LanguageContext";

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
            <span className="text-4xl animate-float-spooky">🎃</span>
            <div>
              <h2 className="text-2xl font-halloween gradient-text">Monster Ball 2025</h2>
              <p className="text-muted-foreground">HalloweenParty.ee</p>
            </div>
            <span className="text-4xl animate-float-spooky" style={{animationDelay: '1s'}}>👻</span>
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
