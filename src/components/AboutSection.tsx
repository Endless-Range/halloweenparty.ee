import { Heart, Users, Sparkles } from "lucide-react";

const AboutSection = () => {
  return (
    <section className="py-20 section-spooky">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-halloween gradient-text mb-6">
            Join Our Spook-tacular Family
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Welcome to Tallinn&apos;s most inclusive Halloween celebration! Monster Ball brings together 
            expat families, rainbow families, and the entire LGBTQ+ community for an unforgettable 
            day of spooky fun that everyone can enjoy.
          </p>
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
                <h3 className="text-2xl font-bold text-foreground">Family-Friendly</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Activities designed for all ages, from tiny monsters to grown-up ghouls. 
                Safe, welcoming environment where families can create magical memories together.
              </p>
            </div>
          </div>

          {/* Inclusive Community */}
          <div className="text-center group">
            <div className="activity-card">
              <div className="text-6xl mb-6 group-hover:animate-bounce-halloween">
                🏳️‍🌈
              </div>
              <div className="flex items-center justify-center gap-2 mb-4">
                <Users className="text-halloween-green" size={24} />
                <h3 className="text-2xl font-bold text-foreground">Proudly Inclusive</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Celebrating diversity in all its forms. LGBTQ+ families, expat communities, 
                and rainbow families are at the heart of our Monster Ball magic.
              </p>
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
                <h3 className="text-2xl font-bold text-foreground">Bilingual Celebration</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Connecting communities through English and Estonian, creating bridges 
                between cultures while we celebrate Halloween together.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 animate-fade-in-up">
          <div className="bg-gradient-accent p-8 rounded-2xl max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-background mb-4">
              Ready to Join Our Monster Family?
            </h3>
            <p className="text-lg text-background/90 mb-6">
              Whether you&apos;re new to Tallinn or a longtime resident, whether you have little ones 
              or are young at heart yourself - there&apos;s a place for you at Monster Ball!
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm font-medium text-background/80">
              <span className="flex items-center gap-1">
                ✨ All Ages Welcome
              </span>
              <span className="flex items-center gap-1">
                🏳️‍🌈 LGBTQ+ Friendly
              </span>
              <span className="flex items-center gap-1">
                🌍 Expat Community
              </span>
              <span className="flex items-center gap-1">
                🎭 Costume Optional
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;