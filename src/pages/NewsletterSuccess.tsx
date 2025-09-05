import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import SEO from "@/components/SEO";
import Navigation from "@/components/Navigation";
import pumpkinSm from "@/assets/Pumpkin-sm.png";

const NewsletterSuccess = () => {
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  // Auto-redirect after 10 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      const homeUrl = language === 'en' ? '/en' : '/et';
      navigate(homeUrl);
    }, 10000);

    return () => clearTimeout(timer);
  }, [navigate, language]);

  const handleBackHome = () => {
    const homeUrl = language === 'en' ? '/en' : '/et';
    navigate(homeUrl);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* SEO Meta Tags */}
      <SEO 
        customTitle={`${t('newsletter.success.title')} - Monster Ball 2025`}
        customDescription={t('newsletter.success.subtitle')}
      />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Success Content */}
      <div className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon */}
          <div className="mb-8 animate-bounce-halloween">
            <span className="text-8xl">🎉</span>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-6xl font-halloween gradient-text mb-6 animate-fade-in-up">
            {t('newsletter.success.title')}
          </h1>

          {/* Subtitle */}
          <h2 className="text-xl md:text-2xl text-muted-foreground mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            {t('newsletter.success.subtitle')}
          </h2>

          {/* Success Message */}
          <div className="bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-8 mb-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <p className="text-lg leading-relaxed mb-6">
              {t('newsletter.success.message')}
            </p>

            {/* Spooky decorative elements */}
            <div className="flex justify-center items-center gap-4 text-2xl">
              <span className="float-spooky">🎃</span>
              <span className="float-spooky" style={{ animationDelay: '0.5s' }}>👻</span>
              <span className="float-spooky" style={{ animationDelay: '1s' }}>🦇</span>
              <span className="float-spooky" style={{ animationDelay: '1.5s' }}>🕷️</span>
              <span className="float-spooky" style={{ animationDelay: '2s' }}>🎭</span>
            </div>
          </div>

          {/* Back to Home Button */}
          <Button 
            onClick={handleBackHome}
            className="btn-hero px-8 py-4 text-lg animate-fade-in-up flex items-center justify-center gap-2"
            style={{ animationDelay: '0.6s' }}
          >
            <img src={pumpkinSm} alt="Pumpkin" className="w-10 h-auto" />
            {t('newsletter.success.backHome')}
          </Button>

          {/* Auto-redirect notice */}
          <p className="text-sm text-muted-foreground mt-6 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
            {language === 'en' 
              ? "You'll be automatically redirected to the homepage in 10 seconds..."
              : "Sind suunatakse automaatselt avalehele 10 sekundi pärast..."
            }
          </p>
        </div>
      </div>

      {/* Halloween Footer Decoration */}
      <div className="fixed bottom-0 left-0 right-0 pointer-events-none">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end text-4xl opacity-20">
            <span className="float-spooky">🎃</span>
            <span className="float-spooky" style={{ animationDelay: '1s' }}>🕸️</span>
            <span className="float-spooky" style={{ animationDelay: '2s' }}>👻</span>
            <span className="float-spooky" style={{ animationDelay: '0.5s' }}>🦇</span>
            <span className="float-spooky" style={{ animationDelay: '1.5s' }}>🎭</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsletterSuccess;