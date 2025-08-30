import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ActivitiesSection from "@/components/ActivitiesSection";
import TicketSection from "@/components/TicketSection";
import VenueSection from "@/components/VenueSection";
import ContactSection from "@/components/ContactSection";
import Navigation from "@/components/Navigation";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <Navigation />
      
      {/* Hero Section */}
      <section id="hero">
        <HeroSection />
      </section>

      {/* About Section */}
      <section id="about">
        <AboutSection />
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
              <p className="text-muted-foreground">KolliBall • HalloweenParty.ee</p>
            </div>
            <span className="text-4xl animate-float-spooky" style={{animationDelay: '1s'}}>👻</span>
          </div>
          
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            A fang-tastic family Halloween celebration bringing together Tallinn&apos;s most 
            inclusive communities for spooky fun that everyone can enjoy.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground mb-6">
            <span>November 1st, 2025</span>
            <span>•</span>
            <span>13:00-17:30</span>
            <span>•</span>
            <span>The Krypt Spooky Bar</span>
            <span>•</span>
            <span>Family-Friendly</span>
            <span>•</span>
            <span>LGBTQ+ Inclusive</span>
          </div>
          
          <div className="border-t border-border pt-6 mt-6">
            <p className="text-xs text-muted-foreground">
              © 2025 Monster Ball Team. Made with 🧡 for Tallinn&apos;s rainbow families and community.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
