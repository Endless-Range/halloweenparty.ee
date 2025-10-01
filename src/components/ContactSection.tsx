import { Button } from "@/components/ui/button";
import { Mail, Phone, MessageSquare, Globe } from "lucide-react";
import { FaTiktok, FaInstagram, FaFacebook } from "react-icons/fa";
import { useLanguage } from "@/contexts/LanguageContext";
import spiderSm from "@/assets/Spider-sm.png";
const ContactSection = () => {
  const { t, language } = useLanguage();
  
  // Newsletter signup URLs - different for each language
  const newsletterUrls = {
    en: 'https://halloween.sendsmaily.net/landing-pages/89477e95-d7b4-4f1d-9d97-0cd3842f271e/html/',
    ee: 'https://halloween.sendsmaily.net/landing-pages/67ff1669-5168-4855-9126-9d3031b0ab02/html/' // Replace with actual Estonian newsletter link
  };
  
  const socialLinks = [{
    icon: FaInstagram,
    name: "Instagram",
    handle: "@halloweenpartyee",
    url: "https://www.instagram.com/halloweenparty.ee",
    color: "text-halloween-pink"
  }, {
    icon: FaTiktok,
    name: "TikTok",
    handle: "@halloweenparty.ee",
    url: "https://www.tiktok.com/@halloweenparty.ee",
    color: "text-foreground"
  }, {
    icon: FaFacebook,
    name: "Facebook",
    handle: "Monster Ball Tallinn",
    url: "https://www.facebook.com/profile.php?id=61580112790982",
    color: "text-primary"
  }, {
    icon: Globe,
    name: "Website",
    handle: "HalloweenParty.ee",
    url: "https://halloweenparty.ee",
    color: "text-halloween-green"
  }];
  const faqItems = [{
    question: t('contact.faq.familyFriendly.question'),
    answer: t('contact.faq.familyFriendly.answer')
  }, {
    question: t('contact.faq.costumes.question'),
    answer: t('contact.faq.costumes.answer')
  }, {
    question: t('contact.faq.food.question'),
    answer: t('contact.faq.food.answer')
  }];
  return <section className="py-20 section-spooky relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="absolute top-10 right-10 text-8xl animate-float-spooky">💬</div>
        <div className="absolute bottom-20 left-10 text-6xl animate-bounce-halloween">📧</div>
        <div className="absolute top-1/3 left-10 text-5xl animate-float-spooky" style={{
        animationDelay: '1s'
      }}>📱</div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-halloween gradient-text mb-6 py-[10px]">
            {t('contact.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="activity-card">
              <h3 className="text-2xl font-bold gradient-text mb-6">{t('contact.getInTouch')}</h3>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/20 p-3 rounded-full">
                    <Mail className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{t('contact.email')}</h4>
                    <a href="mailto:hello@halloweenparty.ee" className="nav-link">
                      hello@halloweenparty.ee
                    </a>
                  </div>
                </div>

                

                
              </div>
            </div>

            {/* Social Media */}
            <div className="activity-card">
              <h3 className="text-2xl font-bold gradient-text mb-6">{t('contact.social.title')}</h3>
              <div className="space-y-4">
                {socialLinks.map((social, index) => <a key={index} href={social.url} className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors group">
                    <social.icon className={`${social.color} group-hover:animate-bounce-halloween`} size={28} />
                    <div>
                      <h4 className="font-semibold text-foreground">{social.name}</h4>
                      <p className="text-muted-foreground text-sm">{social.handle}</p>
                    </div>
                  </a>)}
              </div>
              <p className="text-muted-foreground text-sm mt-4">
                {t('contact.social.description')}
              </p>
            </div>

          </div>

          {/* FAQ Section */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold gradient-text text-center mb-8">
              {t('contact.faq.title')}
            </h3>
            
            {faqItems.map((faq, index) => <div key={index} className="activity-card animate-fade-in-up" style={{
            animationDelay: `${index * 0.1}s`
          }}>
                <h4 className="text-lg font-semibold text-foreground mb-3">
                  {faq.question}
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </div>)}

            {/* Special Accommodations */}
            
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16">
          <div className="bg-gradient-accent rounded-xl p-8 text-center max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center justify-center gap-3">
              <img src={spiderSm} alt="Spider" className="w-12 h-auto" />
              {t('contact.newsletter.title')}
            </h3>
            <p className="text-white/90 mb-6">
              {t('contact.newsletter.description')}
            </p>
            <Button className="bg-white text-background hover:bg-white/90" onClick={() => window.open(newsletterUrls[language], '_blank')}>
              {t('contact.newsletter.subscribe')}
            </Button>
          </div>
        </div>

        {/* Community Partners */}
        <div className="mt-20 text-center">
          <h3 className="text-3xl font-bold gradient-text mb-8">
            {t('contact.community.title')}
          </h3>
          <div className="bg-card rounded-2xl p-8 max-w-4xl mx-auto">
            <p className="text-muted-foreground mb-6">{t('contact.community.description')}</p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <a
                href="https://www.q-space.ee/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-muted px-4 py-2 rounded-full hover:bg-muted/80 transition-colors nav-link"
              >
                QSpace
              </a>
              <a
                href="https://www.gammapeople.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-muted px-4 py-2 rounded-full hover:bg-muted/80 transition-colors nav-link"
              >
                Gamma Tallinn
              </a>
              <a
                href="https://www.facebook.com/karutalu.chocolate/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-muted px-4 py-2 rounded-full hover:bg-muted/80 transition-colors nav-link"
              >
                Karu Talu Chocolate
              </a>
              <a
                href="https://www.instagram.com/pixiepotion.store"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-muted px-4 py-2 rounded-full hover:bg-muted/80 transition-colors nav-link"
              >
                Pixie Potions
              </a>
              <a 
                href="https://www.facebook.com/groups/371908268626449" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-muted px-4 py-2 rounded-full hover:bg-muted/80 transition-colors nav-link"
              >
                Rainbow Family & Friends Tallinn
              </a>
              <a 
                href="https://www.instagram.com/heartmatch_events" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-muted px-4 py-2 rounded-full hover:bg-muted/80 transition-colors nav-link"
              >
                HeartMatch
              </a>
              <a 
                href="https://funbox.ee/?utm_source=partner&utm_medium=halloweenpartyee" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-muted px-4 py-2 rounded-full hover:bg-muted/80 transition-colors nav-link"
              >
                FunBox.ee
              </a>
              <a 
                href="https://www.instagram.com/jmantson/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-muted px-4 py-2 rounded-full hover:bg-muted/80 transition-colors nav-link"
              >
                Joelle Marcelle Antson
              </a>
              <a 
                href="https://www.linkedin.com/in/diostrat/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-muted px-4 py-2 rounded-full hover:bg-muted/80 transition-colors nav-link"
              >
                Di Ostrat
              </a>
              <a 
                href="https://www.instagram.com/helmehirmutis/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-muted px-4 py-2 rounded-full hover:bg-muted/80 transition-colors nav-link"
              >
                Helmehirmutis
              </a>
                           <a 
                href="https://www.behance.net/helenvakker" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-muted px-4 py-2 rounded-full hover:bg-muted/80 transition-colors nav-link"
              >
                Helen Vakker
              </a>
            </div>
            <p className="text-muted-foreground text-sm mt-6">
              <button className="nav-link">{t('contact.community.sponsor')}</button>
            </p>
          </div>
        </div>
      </div>
    </section>;
};
export default ContactSection;