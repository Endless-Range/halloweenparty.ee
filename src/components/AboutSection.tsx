import { Heart, Users, Sparkles } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
const AboutSection = () => {
  const { t } = useLanguage();
  
  return <section className="py-20 section-spooky">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-halloween gradient-text mb-6 py-[10px]">
            {t('about.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">{t('about.subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {/* Family Friendly */}
          <div className="text-center group">
            <div className="activity-card">
              <div className="text-6xl mb-6 group-hover:animate-bounce-halloween">
                👨‍👩‍👧‍👦
              </div>
              <div className="flex items-center justify-center gap-2 mb-4">
                <Heart className="text-halloween-pink" size={24} />
                <h3 className="text-2xl font-bold text-foreground">{t('about.family.title')}</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {t('about.family.description')}
              </p>
            </div>
          </div>

          {/* Inclusive Community */}
          <div className="text-center group">
            <div className="activity-card">
              <div className="text-6xl mb-6 group-hover:animate-bounce-halloween">
                🫂
              </div>
              <div className="flex items-center justify-center gap-2 mb-4">
                <Users className="text-halloween-green" size={24} />
                <h3 className="text-2xl font-bold text-foreground">{t('about.community.title')}</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">{t('about.community.description')}</p>
            </div>
          </div>

          {/* Bilingual Fun */}
          <div className="text-center group">
            <div className="activity-card">
              <div className="text-6xl mb-6 group-hover:animate-bounce-halloween">
                🗣️
              </div>
              <div className="flex items-center justify-center gap-2 mb-4">
                <Sparkles className="text-halloween-gold" size={24} />
                <h3 className="text-2xl font-bold text-foreground">{t('about.bilingual.title')}</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {t('about.bilingual.description')}
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 animate-fade-in-up">
          <div className="bg-gradient-accent p-8 rounded-2xl max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-4">
              {t('about.cta.title')}
            </h3>
            <p className="text-lg text-white/90 mb-6">
              {t('about.cta.subtitle')}
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm font-medium text-white/90">
              <span className="flex items-center gap-1">
                {t('about.cta.allAges')}
              </span>
              <span className="flex items-center gap-1">
                {t('about.cta.lgbtq')}
              </span>
              <span className="flex items-center gap-1">
                {t('about.cta.expat')}
              </span>
              <span className="flex items-center gap-1">{t('about.cta.costume')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default AboutSection;