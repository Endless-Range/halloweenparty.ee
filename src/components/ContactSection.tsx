import { Button } from "@/components/ui/button";
import { Mail, Phone, MessageSquare, Instagram, Facebook, Globe } from "lucide-react";

const ContactSection = () => {
  const socialLinks = [
    {
      icon: Instagram,
      name: "Instagram",
      handle: "@monsterball.ee",
      url: "#",
      color: "text-halloween-pink"
    },
    {
      icon: Facebook,
      name: "Facebook",
      handle: "Monster Ball Tallinn",
      url: "#",
      color: "text-primary"
    },
    {
      icon: Globe,
      name: "Website",
      handle: "HalloweenParty.ee",
      url: "#",
      color: "text-halloween-green"
    }
  ];

  const faqItems = [
    {
      question: "Is this event really family-friendly?",
      answer: "Absolutely! All activities are designed for all ages. Our drag performances are family-appropriate, and we have dedicated quiet spaces for anyone who needs a break."
    },
    {
      question: "Do we need to wear costumes?",
      answer: "Costumes are encouraged but not required! Whether you dress up or not, you're welcome. We just ask that costumes remain family-friendly."
    },
    {
      question: "Is the venue accessible?",
      answer: "Yes! The Krypt has wheelchair accessible entrances, family restrooms, and we provide quiet spaces for sensory breaks."
    },
    {
      question: "Can we bring our own food?",
      answer: "The venue will have snacks and drinks available for purchase. Outside food is not permitted, but we accommodate dietary restrictions - just let us know!"
    }
  ];

  return (
    <section className="py-20 section-spooky relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="absolute top-10 right-10 text-8xl animate-float-spooky">💬</div>
        <div className="absolute bottom-20 left-10 text-6xl animate-bounce-halloween">📧</div>
        <div className="absolute top-1/3 left-10 text-5xl animate-float-spooky" style={{animationDelay: '1s'}}>📱</div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-halloween gradient-text mb-6">
            Questions? We&apos;re Here!
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Have questions about Monster Ball? Need special accommodations? 
            Want to become a sponsor? We&apos;d love to hear from you!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="activity-card">
              <h3 className="text-2xl font-bold gradient-text mb-6">Get In Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/20 p-3 rounded-full">
                    <Mail className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Email Us</h4>
                    <a href="mailto:hello@halloweenparty.ee" className="nav-link">
                      hello@halloweenparty.ee
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-secondary/20 p-3 rounded-full">
                    <MessageSquare className="text-secondary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Quick Questions</h4>
                    <p className="text-muted-foreground text-sm">
                      DM us on social media for quick responses
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-halloween-green/20 p-3 rounded-full">
                    <Phone className="text-halloween-green" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Event Day Support</h4>
                    <p className="text-muted-foreground text-sm">
                      Emergency contact available November 1st
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="activity-card">
              <h3 className="text-2xl font-bold gradient-text mb-6">Follow Our Journey</h3>
              <div className="space-y-4">
                {socialLinks.map((social, index) => (
                  <a 
                    key={index} 
                    href={social.url} 
                    className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors group"
                  >
                    <social.icon className={`${social.color} group-hover:animate-bounce-halloween`} size={28} />
                    <div>
                      <h4 className="font-semibold text-foreground">{social.name}</h4>
                      <p className="text-muted-foreground text-sm">{social.handle}</p>
                    </div>
                  </a>
                ))}
              </div>
              <p className="text-muted-foreground text-sm mt-4">
                Follow for updates, behind-the-scenes content, and community highlights!
              </p>
            </div>

            {/* Newsletter Signup */}
            <div className="bg-gradient-accent rounded-xl p-6 text-center">
              <h3 className="text-xl font-bold text-background mb-3">
                🎃 Join Our Spooky Newsletter
              </h3>
              <p className="text-background/90 text-sm mb-4">
                Be the first to know about future Monster Ball events and special announcements!
              </p>
              <Button 
                className="bg-background text-foreground hover:bg-background/90"
                onClick={() => window.open('mailto:hello@halloweenparty.ee?subject=Newsletter Signup', '_blank')}
              >
                Subscribe to Updates
              </Button>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold gradient-text text-center mb-8">
              Frequently Asked Questions
            </h3>
            
            {faqItems.map((faq, index) => (
              <div 
                key={index} 
                className="activity-card animate-fade-in-up"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <h4 className="text-lg font-semibold text-foreground mb-3">
                  {faq.question}
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}

            {/* Special Accommodations */}
            <div className="bg-card border-2 border-halloween-green/30 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">♿</span>
                <h4 className="text-lg font-bold text-foreground">Need Special Accommodations?</h4>
              </div>
              <p className="text-muted-foreground text-sm mb-4">
                We want everyone to enjoy Monster Ball! Contact us about:
              </p>
              <ul className="text-sm text-muted-foreground space-y-1 mb-4">
                <li>• Dietary restrictions or allergies</li>
                <li>• Accessibility needs</li>
                <li>• Sensory accommodations</li>
                <li>• Large group bookings</li>
              </ul>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => window.open('mailto:accessibility@halloweenparty.ee', '_blank')}
              >
                Contact Accessibility Team
              </Button>
            </div>
          </div>
        </div>

        {/* Community Partners */}
        <div className="mt-20 text-center">
          <h3 className="text-3xl font-bold gradient-text mb-8">
            Proudly Supported By Our Community
          </h3>
          <div className="bg-card rounded-2xl p-8 max-w-4xl mx-auto">
            <p className="text-muted-foreground mb-6">
              Monster Ball is made possible by the incredible support of Tallinn&apos;s 
              LGBTQ+ organizations, family groups, and local businesses who believe in 
              inclusive community celebration.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-muted px-4 py-2 rounded-full">Tallinn Pride</span>
              <span className="bg-muted px-4 py-2 rounded-full">Rainbow Families Estonia</span>
              <span className="bg-muted px-4 py-2 rounded-full">Expat Community Network</span>
              <span className="bg-muted px-4 py-2 rounded-full">Local Business Partners</span>
            </div>
            <p className="text-muted-foreground text-sm mt-6">
              <button className="nav-link">Interested in becoming a sponsor?</button> We&apos;d love to chat!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;