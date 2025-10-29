import { Button } from "@/components/ui/button";
import { Check, Clock, Star } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import pumpkinSm from "@/assets/Pumpkin-sm.png";
import ghostSm from "@/assets/Ghost-sm.png";
import ravenSm from "@/assets/Raven-sm.png";
const TicketSection = () => {
  const {
    t,
    language
  } = useLanguage();
  const [withCostume, setWithCostume] = useState(true);
  
  // Get the correct Fienta URL based on language
  const getFientaUrl = () => {
    return language === 'ee' 
      ? 'https://fienta.com/et/halloween-party-tallinn-2025'
      : 'https://fienta.com/halloween-party-tallinn-2025';
  };
  const pricingData = {
    "Early Bird": {
      adults: {
        with: "€15",
        without: "€18"
      },
      kids: {
        with: "€13",
        without: "€15"
      }
    },
    "Regular": {
      adults: {
        with: "€18",
        without: "€21"
      },
      kids: {
        with: "€15",
        without: "€18"
      }
    },
    "Door": {
      allAges: {
        with: "€20",
        without: "€25"
      }
    }
  };
  const getTicketTypes = () => [{
    key: "Early Bird",
    name: t('tickets.early.name'),
    description: t('tickets.early.description'),
    popular: false,
    savings: "",
    soldOut: true
  }, {
    key: "Regular",
    name: t('tickets.regular.name'),
    description: t('tickets.regular.description'),
    popular: true,
    savings: withCostume ? t('tickets.regular.greatDeal') : ""
  }, {
    key: "Door",
    name: t('tickets.door.name'),
    description: t('tickets.door.description'),
    popular: false,
    savings: ""
  }];
  return <section className="section-spooky relative overflow-hidden py-[40px]">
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
            {t('tickets.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8 font-normal">{t('tickets.subtitle')}</p>
          
          {/* Costume Toggle */}
          <div className="bg-card rounded-xl p-6 max-w-md mx-auto mb-8">
            <div className="flex items-center justify-center gap-4">
              <span className="text-lg font-semibold">{t('tickets.costume.discount')}</span>
              <button onClick={() => setWithCostume(!withCostume)} className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${withCostume ? 'bg-halloween-orange' : 'bg-muted'}`}>
                <span className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${withCostume ? 'translate-x-7' : 'translate-x-1'}`} />
              </button>
              <span className={`text-lg ${withCostume ? 'text-halloween-green font-bold' : 'text-muted-foreground'}`}>
                {withCostume ? t('tickets.costume.with') : t('tickets.costume.without')}
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {getTicketTypes().map((ticket, index) => <div key={index} className={`pricing-card group animate-fade-in-up ${ticket.popular ? 'featured' : ''} ${ticket.soldOut ? 'opacity-60' : ''}`} style={{
          animationDelay: `${index * 0.2}s`
        }}>
              {ticket.popular && <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="bg-gradient-to-r from-halloween-orange to-primary text-white rounded-full flex items-center justify-center gap-2 font-bold text-sm md:text-base shadow-lg border-2 border-white/20 px-8 py-2 whitespace-nowrap">
                    <Star size={18} className="animate-pulse" />
                    {t('tickets.mostPopular')}
                    <Star size={18} className="animate-pulse" />
                  </div>
                </div>}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-foreground mb-2">{ticket.name}</h3>
                <p className="text-muted-foreground mb-4">{ticket.description}</p>

                {ticket.key === "Door" ? (
                  /* All Ages Pricing for Door tickets */
                  <div className="mb-4">
                    <h4 className="text-lg font-semibold text-foreground mb-2">{t('tickets.allAges')}</h4>
                    <div className="flex items-center justify-center gap-3">
                      <span className="text-4xl font-bold text-primary">
                        {withCostume ? pricingData.Door.allAges.with : pricingData.Door.allAges.without}
                      </span>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Adult Pricing */}
                    <div className="mb-4">
                      <h4 className="text-lg font-semibold text-foreground mb-2">{t('tickets.adults')}</h4>
                      <div className="flex items-center justify-center gap-3">
                        <span className="text-4xl font-bold text-primary">
                          {withCostume ? pricingData[ticket.key as "Early Bird" | "Regular"].adults.with : pricingData[ticket.key as "Early Bird" | "Regular"].adults.without}
                        </span>
                      </div>
                    </div>

                    {/* Kids Pricing */}
                    <div className="mb-4">
                      <h4 className="text-lg font-semibold text-foreground mb-2">{t('tickets.kids')}</h4>
                      <div className="flex items-center justify-center gap-3">
                        <span className="text-3xl font-bold text-primary">
                          {withCostume ? pricingData[ticket.key as "Early Bird" | "Regular"].kids.with : pricingData[ticket.key as "Early Bird" | "Regular"].kids.without}
                        </span>
                      </div>
                    </div>
                  </>
                )}

                {ticket.savings && <div className="text-halloween-green font-semibold text-sm">{ticket.savings}</div>}
              </div>

              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <Check className="text-halloween-green flex-shrink-0 mt-0.5" size={18} />
                  <span className="text-muted-foreground">{t('tickets.allActivities')}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="text-halloween-green flex-shrink-0 mt-0.5" size={18} />
                  <span className="text-muted-foreground">{t('tickets.contestEntry')}</span>
                </li>
              </ul>

            </div>)}
        </div>

        {/* Single CTA Button */}
        <div className="text-center mb-16">
          <a
            href={getFientaUrl()}
            className="btn-hero text-xl px-10 py-4 rounded-xl inline-flex items-center justify-center gap-2 plausible-event-name=Buy+Tickets"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={pumpkinSm} alt="Pumpkin" className="w-12 h-auto" />
            {t('tickets.buy')}
          </a>
        </div>

        {/* Additional Info */}
        <div className="bg-card rounded-2xl p-8 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-6 gradient-text">
            {t('tickets.info.title')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-muted-foreground">
            <div>
              <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <img src={ghostSm} alt="Ghost" className="w-5 h-auto" />
                {t('tickets.info.costume.title')}
              </h4>
              <ul className="space-y-2 text-sm">
                <li>{t('tickets.info.costume.discount')}</li>
                <li>{t('tickets.info.costume.themes')}</li>
                <li>{t('tickets.info.costume.contest')}</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <img src={ravenSm} alt="Raven" className="w-10 h-auto" style={{filter: 'drop-shadow(0 0 12px rgba(50, 205, 50, 0.8))'}} />
                {t('tickets.info.age.title')}
              </h4>
              <ul className="space-y-2 text-sm">
                <li>{t('tickets.info.age.free')}</li>
                <li>{t('tickets.info.age.kids')}</li>
                <li>{t('tickets.info.age.accompany')}</li>
                
              </ul>
            </div>
          </div>
          
          <div className="mt-8 p-6 bg-gradient-accent rounded-xl text-center">
            <h4 className="font-bold text-white text-xl mb-2">
              {t('tickets.secure.title')}
            </h4>
            <p className="text-white/90">
              {t('tickets.secure.description')}
            </p>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center mt-12">
          <a
            href={getFientaUrl()}
            className="btn-hero text-xl px-10 py-4 rounded-xl inline-flex items-center justify-center gap-2 plausible-event-name=Buy+Tickets+Bottom"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={pumpkinSm} alt="Pumpkin" className="w-12 h-auto" />
            {t('tickets.buy')}
          </a>
          <p className="text-muted-foreground mt-4">
            {t('tickets.questions')} <button className="nav-link plausible-event-name=Contact+Question">{t('tickets.contact')}</button>
          </p>
        </div>
      </div>
    </section>;
};
export default TicketSection;