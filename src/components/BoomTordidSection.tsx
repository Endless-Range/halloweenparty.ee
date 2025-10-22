import { useLanguage } from "@/contexts/LanguageContext";
import pumpkinSm from "@/assets/Pumpkin-sm.png";
import ghostSm from "@/assets/Ghost-sm.png";
import spiderSm from "@/assets/Spider-sm.png";
import BoomHalloween from "@/assets/boomtordid-final.png";
import { Instagram } from "lucide-react";

const FoodSection = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-gradient-to-b from-card/30 to-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <img 
          src={pumpkinSm} 
          alt="Floating pumpkin" 
          className="absolute top-10 right-10 w-16 h-auto animate-float-spooky"
        />
        <img 
          src={ghostSm} 
          alt="Floating ghost" 
          className="absolute bottom-20 left-16 w-14 h-auto animate-float-spooky" 
          style={{animationDelay: '1s'}}
        />
        <img 
          src={spiderSm} 
          alt="Floating spider" 
          className="absolute top-1/3 right-1/4 w-10 h-auto animate-bounce-halloween" 
          style={{animationDelay: '2s'}}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-halloween gradient-text mb-6 py-[10px]">
            {t('boom.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('boom.subtitle')}
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Main Food Vendor Card */}
          <div className="activity-card mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              {/* Content */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <h3 className="text-3xl font-bold gradient-text">
                    {t('boom.name')}
                  </h3>
                  <a
                    href="https://www.instagram.com/boomtordid"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-halloween-purple transition-colors"
                    title="@boomtordid on Instagram"
                  >
                    <Instagram size={24} />
                  </a>
                </div>

                <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                  {t('boom.description')}
                </p>
              </div>

              {/* Vendor Image */}
              <div className="order-first lg:order-last">
                <div className="rounded-xl overflow-hidden shadow-lg">
                  <img
                    src={BoomHalloween}
                    alt="Boom Tordid Halloween"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

 
        </div>
      </div>
    </section>
  );
};

export default FoodSection;