import { Instagram } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import georgina from "@/assets/georgina-dj.png";
import pumpkinSm from "@/assets/Pumpkin-sm.png";
import ghostSm from "@/assets/Ghost-sm.png";

const DJSection = () => {
  const { t } = useLanguage();

  return (
    <section className="py-[40px] bg-card/30 relative overflow-hidden">
      {/* Floating Halloween Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <img
          src={pumpkinSm}
          alt="Floating pumpkin"
          className="absolute top-10 left-10 w-16 h-auto animate-float-spooky"
        />
        <img
          src={ghostSm}
          alt="Floating ghost"
          className="absolute bottom-10 right-10 w-14 h-auto animate-float-spooky"
          style={{animationDelay: '1.5s'}}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-halloween gradient-text mb-4 py-[10px]">
            {t('dj.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('dj.subtitle')}
          </p>
        </div>

        {/* DJ Profile */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-border/50 shadow-lg">
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Image */}
              <div className="flex-shrink-0">
                <div className="relative">
                  <img
                    src={georgina}
                    alt="DJ Georgina"
                    className="w-48 h-48 md:w-56 md:h-56 object-cover rounded-full border-4 border-halloween-purple shadow-lg"
                    style={{filter: 'drop-shadow(0 0 20px rgba(147, 51, 234, 0.3))'}}
                  />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                  <h3 className="text-3xl md:text-4xl font-bold text-foreground">
                    DJ Georgina
                  </h3>
                  <a
                    href="https://www.instagram.com/geobalboavibes"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-halloween-purple transition-colors"
                    title="@geobalboavibes on Instagram"
                  >
                    <Instagram size={24} />
                  </a>
                </div>
                <p className="text-xl text-halloween-purple font-semibold mb-4">
                  {t('dj.role')}
                </p>
                <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
                  {t('dj.description')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DJSection;
