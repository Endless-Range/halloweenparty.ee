
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import pumpkinSm from "@/assets/Pumpkin-sm.png";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: t('nav.home'), href: '#hero' },
    { name: t('nav.activities'), href: '#activities' },
    { name: t('nav.tickets'), href: '#tickets' },
    { name: t('nav.venue'), href: '#venue' },
    { name: t('nav.contact'), href: '#contact' }
  ];

  const getFientaUrl = () => {
    return language === 'ee'
      ? 'https://fienta.com/et/halloween-party-tallinn-2025'
      : 'https://fienta.com/halloween-party-tallinn-2025';
  };

  const handleNavClick = (item: typeof navItems[0]) => {
    if (item.href === '#tickets') {
      window.open(getFientaUrl(), '_blank');
    } else {
      scrollToSection(item.href);
    }
    setIsMobileMenuOpen(false);
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* Fixed Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-md shadow-purple-glow border-b border-border' 
          : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('#hero')}>
              <img 
                src={pumpkinSm} 
                alt="Monster Ball logo" 
                className="w-8 h-auto animate-bounce-halloween"
              />
              <div>
                <h1 className="text-xl font-halloween gradient-text">Monster Ball</h1>
                <p className="text-xs text-muted-foreground">HalloweenParty.ee</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item)}
                  className="nav-link"
                  style={{ color: '#a431dd' }}
                >
                  {item.name}
                </button>
              ))}
              
              {/* Desktop Language Toggle */}
              <div className="flex items-center bg-card/80 backdrop-blur-sm rounded-full p-1">
                <button
                  onClick={() => setLanguage('ee')}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 ${
                    language === 'ee' 
                      ? 'bg-primary text-primary-foreground shadow-orange-glow' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  EE
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 ${
                    language === 'en' 
                      ? 'bg-primary text-primary-foreground shadow-orange-glow' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  EN
                </button>
              </div>

              <a
                href={getFientaUrl()}
                className="btn-hero px-6 py-2 text-sm plausible-event-name=Get+Tickets+Nav inline-flex items-center justify-center"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('nav.getTickets')}
              </a>
            </div>

            {/* Mobile Language Toggle & Menu Button */}
            <div className="md:hidden flex items-center gap-3">
              {/* Mobile Language Toggle */}
              <div className="flex items-center bg-card/80 backdrop-blur-sm rounded-full p-1">
                <button
                  onClick={() => setLanguage('ee')}
                  className={`px-2 py-1 rounded-full text-xs font-medium transition-all duration-300 ${
                    language === 'ee' 
                      ? 'bg-primary text-primary-foreground shadow-orange-glow' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  EE
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-2 py-1 rounded-full text-xs font-medium transition-all duration-300 ${
                    language === 'en' 
                      ? 'bg-primary text-primary-foreground shadow-orange-glow' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  EN
                </button>
              </div>
              
              {/* Mobile Menu Button */}
              <button
                className="p-2 text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-background/95 backdrop-blur-md border-t border-border">
            <div className="container mx-auto px-4 py-4">
              <div className="flex flex-col space-y-4">
                {navItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => handleNavClick(item)}
                    className="nav-link text-left py-2"
                  >
                    {item.name}
                  </button>
                ))}

                <a
                  href={getFientaUrl()}
                  className="btn-hero mt-4 plausible-event-name=Get+Tickets+Mobile+Nav inline-flex items-center justify-center"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t('nav.getTickets')}
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Spacer for fixed nav */}
      <div className="h-16" />
    </>
  );
};

export default Navigation;
