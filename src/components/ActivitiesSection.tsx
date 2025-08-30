import { Gamepad2, Sparkles, Palette, Star } from "lucide-react";
import activitiesImage from "@/assets/halloween-activities.jpg";

const ActivitiesSection = () => {
  const activities = [
    {
      icon: "🎯",
      title: "Eyeball Pong",
      description: "Test your aim with our spooky twist on beer pong! Family-friendly version with halloween prizes.",
      color: "text-halloween-orange"
    },
    {
      icon: "🔮",
      title: "Witches Brew Fortunes",
      description: "Discover your Halloween destiny with mystical fortune telling and magical brew tastings.",
      color: "text-halloween-purple"
    },
    {
      icon: "🎨",
      title: "Halloween Tattoo Station",
      description: "Get temporary spooky tattoos! Friendly monsters, pumpkins, and magical designs for all ages.",
      color: "text-halloween-green"
    },
    {
      icon: "🧟",
      title: "Monster Making Station",
      description: "Create your own friendly monster! Craft activities where imagination comes to life.",
      color: "text-halloween-pink"
    }
  ];

  const entertainment = [
    {
      icon: "🎭",
      title: "Family-Friendly Drag Performances",
      description: "Spectacular shows that celebrate creativity and diversity - appropriate for all ages!"
    },
    {
      icon: "🏆",
      title: "Epic Costume Contest",
      description: "Multiple categories and amazing prizes! From scariest to most creative - everyone wins!"
    },
    {
      icon: "🎵",
      title: "Halloween Dance Party",
      description: "Monster mash music for all ages! From classic Halloween hits to family favorites."
    }
  ];

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 text-8xl animate-float-spooky">🎃</div>
        <div className="absolute bottom-20 right-20 text-6xl animate-float-spooky" style={{animationDelay: '1s'}}>👻</div>
        <div className="absolute top-1/2 left-1/4 text-7xl animate-float-spooky" style={{animationDelay: '2s'}}>🦇</div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-halloween gradient-text mb-6">
            Spook-tacular Activities
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From crafty monster-making to mystical fortune telling - we&apos;ve got thrills and chills for every age!
          </p>
        </div>

        {/* Featured Activities Image */}
        <div className="mb-20 text-center">
          <div className="relative inline-block rounded-2xl overflow-hidden shadow-purple-glow">
            <img 
              src={activitiesImage} 
              alt="Halloween activities including eyeball pong, fortune telling, tattoo station, and monster making crafts"
              className="w-full max-w-4xl h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
          </div>
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {activities.map((activity, index) => (
            <div key={index} className="group animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
              <div className="activity-card text-center h-full">
                <div className="text-6xl mb-4 group-hover:animate-bounce-halloween">
                  {activity.icon}
                </div>
                <h3 className={`text-xl font-bold mb-3 ${activity.color}`}>
                  {activity.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {activity.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Entertainment Section */}
        <div className="section-spooky rounded-3xl p-12 mb-16">
          <h3 className="text-4xl font-halloween gradient-text text-center mb-12">
            Live Entertainment
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {entertainment.map((item, index) => (
              <div key={index} className="text-center group">
                <div className="text-5xl mb-4 group-hover:animate-bounce-halloween">
                  {item.icon}
                </div>
                <h4 className="text-xl font-bold text-foreground mb-3">
                  {item.title}
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Costume Contest Highlight */}
        <div className="bg-gradient-accent rounded-2xl p-8 text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <Star className="text-background" size={32} />
            <h3 className="text-3xl font-bold text-background">
              Costume Contest Categories
            </h3>
            <Star className="text-background" size={32} />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-background/90 font-medium">
            <div className="bg-background/20 rounded-lg p-3">
              <div className="text-2xl mb-2">👶</div>
              Little Monster<br/>(0-7 years)
            </div>
            <div className="bg-background/20 rounded-lg p-3">
              <div className="text-2xl mb-2">🧒</div>
              Young Monster<br/>(8-17 years)
            </div>
            <div className="bg-background/20 rounded-lg p-3">
              <div className="text-2xl mb-2">😱</div>
              Scariest<br/>Costume
            </div>
            <div className="bg-background/20 rounded-lg p-3">
              <div className="text-2xl mb-2">😂</div>
              Funniest<br/>Costume
            </div>
            <div className="bg-background/20 rounded-lg p-3">
              <div className="text-2xl mb-2">🏆</div>
              Best Overall<br/>Winner
            </div>
          </div>
          <p className="text-background/80 mt-6 text-lg">
            Amazing prizes for all categories! Every participant gets a special Monster Ball treat 🎁
          </p>
        </div>
      </div>
    </section>
  );
};

export default ActivitiesSection;