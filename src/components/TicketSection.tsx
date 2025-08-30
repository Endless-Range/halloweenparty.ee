import { Button } from "@/components/ui/button";
import { Check, Clock, Star } from "lucide-react";
import { useState } from "react";

const TicketSection = () => {
  const [withCostume, setWithCostume] = useState(true);

  const pricingData = {
    "Early Bird": {
      adults: { with: "€12", without: "€15" },
      kids: { with: "€10", without: "€12" }
    },
    "Regular": {
      adults: { with: "€15", without: "€18" },
      kids: { with: "€13", without: "€15" }
    },
    "Door": {
      adults: { with: "€20", without: "€25" },
      kids: { with: "€15", without: "€20" }
    }
  };

  const getTicketTypes = () => [
    {
      name: "Early Bird",
      description: "Limited time offer",
      popular: true,
      savings: withCostume ? "Best Value!" : "Save Early!"
    },
    {
      name: "Regular",
      description: "Standard pricing",
      popular: false,
      savings: withCostume ? "Great Deal!" : ""
    },
    {
      name: "Door",
      description: "Day of event",
      popular: false,
      savings: ""
    }
  ];
  return <section className="py-20 section-spooky relative overflow-hidden">
      {/* Floating Halloween Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="absolute top-20 right-10 text-6xl animate-float-spooky">🎫</div>
        <div className="absolute bottom-20 left-10 text-5xl animate-bounce-halloween">💰</div>
        <div className="absolute top-1/2 right-1/4 text-4xl animate-float-spooky" style={{
        animationDelay: '1s'
      }}>⭐</div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-halloween gradient-text mb-6 px-0 py-[10px]">
            Get Your Tickets
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Secure your spot at Tallinn&apos;s most magical Halloween celebration! 
            Early bird pricing available for a limited time.
          </p>
          
          {/* Costume Toggle */}
          <div className="bg-card rounded-xl p-6 max-w-md mx-auto mb-8">
            <div className="flex items-center justify-center gap-4">
              <span className="text-lg font-semibold">Costume Discount:</span>
              <button
                onClick={() => setWithCostume(!withCostume)}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                  withCostume ? 'bg-halloween-orange' : 'bg-muted'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    withCostume ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
              <span className={`text-lg ${withCostume ? 'text-halloween-green font-bold' : 'text-muted-foreground'}`}>
                {withCostume ? 'With Costume' : 'No Costume'}
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {getTicketTypes().map((ticket, index) => (
            <div key={index} className={`pricing-card group animate-fade-in-up ${ticket.popular ? 'featured' : ''}`} style={{
              animationDelay: `${index * 0.2}s`
            }}>
              {ticket.popular && (
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="bg-gradient-to-r from-halloween-orange to-primary text-white px-8 py-3 rounded-full flex items-center gap-2 font-bold text-sm md:text-base shadow-lg border-2 border-white/20">
                    <Star size={18} className="animate-pulse" />
                    Most Popular
                    <Star size={18} className="animate-pulse" />
                  </div>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-foreground mb-2">{ticket.name}</h3>
                <p className="text-muted-foreground mb-4">{ticket.description}</p>
                
                {/* Adult Pricing */}
                <div className="mb-4">
                  <h4 className="text-lg font-semibold text-foreground mb-2">Adults (18+)</h4>
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-4xl font-bold text-primary">
                      {withCostume ? pricingData[ticket.name as keyof typeof pricingData].adults.with : pricingData[ticket.name as keyof typeof pricingData].adults.without}
                    </span>
                  </div>
                </div>

                {/* Kids Pricing */}
                <div className="mb-4">
                  <h4 className="text-lg font-semibold text-foreground mb-2">Kids (4-17)</h4>
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-3xl font-bold text-primary">
                      {withCostume ? pricingData[ticket.name as keyof typeof pricingData].kids.with : pricingData[ticket.name as keyof typeof pricingData].kids.without}
                    </span>
                  </div>
                </div>

                {ticket.savings && (
                  <div className="text-halloween-green font-semibold text-sm">{ticket.savings}</div>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <Check className="text-halloween-green flex-shrink-0 mt-0.5" size={18} />
                  <span className="text-muted-foreground">All activities included</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="text-halloween-green flex-shrink-0 mt-0.5" size={18} />
                  <span className="text-muted-foreground">Costume contest entry</span>
                </li>
              </ul>

              <Button 
                className={`w-full ${ticket.popular ? 'btn-hero' : 'bg-secondary hover:bg-secondary/80'} group-hover:scale-105 transition-transform`} 
                size="lg" 
                onClick={() => window.open('https://fienta.com/monster-ball-2025', '_blank')}
              >
                Choose This Ticket 🎃
              </Button>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="bg-card rounded-2xl p-8 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-6 gradient-text">
            Important Ticket Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-muted-foreground">
            <div>
              <h4 className="font-semibold text-foreground mb-3">🎭 Costume Policy</h4>
              <ul className="space-y-2 text-sm">
                <li>• Discount when wearing a costume</li>
                <li>• Family-friendly themes only</li>
                
                <li>• Costume contest prizes available!</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">👶 Age Guidelines</h4>
              <ul className="space-y-2 text-sm">
                <li>• Kids under 4: FREE admission</li>
                <li>• Ages 4-17: Kids pricing</li>
                <li>• Adults must accompany children under 12</li>
                
              </ul>
            </div>
          </div>
          
          <div className="mt-8 p-6 bg-gradient-accent rounded-xl text-center">
            <h4 className="font-bold text-white text-xl mb-2">
              🎟️ Secure Online Ticketing
            </h4>
            <p className="text-white/90">
              Safe, secure payment processing. Tickets delivered instantly via email. 
              Mobile tickets accepted at the door.
            </p>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center mt-12">
          <Button size="lg" className="btn-hero text-xl px-10 py-4" onClick={() => window.open('https://fienta.com/monster-ball-2025', '_blank')}>
            🎃 Buy Monster Ball Tickets Now!
          </Button>
          <p className="text-muted-foreground mt-4">
            Questions about tickets? <button className="nav-link">Contact us here!</button>
          </p>
        </div>
      </div>
    </section>;
};
export default TicketSection;