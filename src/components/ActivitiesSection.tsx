import { Gamepad2, Sparkles, Palette, Star } from "lucide-react";
import activitiesImage from "@/assets/halloween-activities.jpg";
import eyeballPongIcon from "@/assets/eyeball-pong-icon.png";
import crystalBallIcon from "@/assets/crystal-ball-icon.png";
import tattooStationIcon from "@/assets/tattoo-station-icon.png";
import ghostSm from "@/assets/Ghost-sm.png";
import ghostSm1 from "@/assets/Ghost-sm-1.png";
import missgender from "@/assets/miss-gender-2.png";
import joshKidding from "@/assets/josh-kidding.png";
import lisandra from "@/assets/lisandra.png";
import missTiinaBiscuit from "@/assets/miss-tiina-biscuit.png";
import { useLanguage } from "@/contexts/LanguageContext";
import { Instagram } from "lucide-react";
const ActivitiesSection = () => {
  const {
    t
  } = useLanguage();

  const performers = [
    {
      name: "Josh Kidding",
      image: joshKidding,
      instagramUrl: "https://www.instagram.com/josh.pissing/",
      performance: "Lay All Your Love On Me",
      isPlaceholder: false
    },
    {
      name: "Miss Tiina Biscuit",
      image: missTiinaBiscuit,
      instagramUrl: "https://www.instagram.com/misstiinabiscuit",
      performance: "Nõia elu",
      isPlaceholder: false
    },
    {
      name: "Miss Gender",
      image: missgender,
      instagramUrl: "https://www.instagram.com/_hundiratas/",
      performance: "Monster High",
      isPlaceholder: false
    },
    {
      name: "Lisunova",
      image: lisandra,
      instagramUrl: "https://www.instagram.com/lisunova.jpg/",
      performance: "Glenda the Good",
      isPlaceholder: false
    }
  ];

  const activities = [{
    icon: eyeballPongIcon,
    title: t('activities.eyeball.title'),
    description: t('activities.eyeball.description'),
    color: "text-halloween-orange",
    isImage: true
  }, {
    icon: crystalBallIcon,
    title: t('activities.fortune.title'),
    description: t('activities.fortune.description'),
    color: "text-halloween-purple",
    isImage: true
  }, {
    icon: tattooStationIcon,
    title: t('activities.tattoo.title'),
    description: t('activities.tattoo.description'),
    color: "text-halloween-green",
    isImage: true
  }, {
    icon: "👻",
    title: t('activities.ghostToss.title'),
    description: t('activities.ghostToss.description'),
    color: "text-halloween-pink",
    isImage: false
  }];
  const AnnouncingSoon = () => <div className="inline-flex items-center gap-2 bg-gradient-accent px-4 py-2 rounded-full text-white font-semibold animate-pulse">
      <Sparkles className="w-5 h-5" />
      {t('activities.drag.announcingSoon')}
      <Sparkles className="w-5 h-5" />
    </div>;
  return <section className="py-[40px] bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 text-8xl animate-float-spooky">🎃</div>
        <div className="absolute bottom-20 right-20 text-6xl animate-float-spooky" style={{
        animationDelay: '1s'
      }}>👻</div>
        <div className="absolute top-1/2 left-1/4 text-7xl animate-float-spooky" style={{
        animationDelay: '2s'
      }}>🦇</div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-halloween gradient-text mb-6 py-[10px]">
            {t('activities.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('activities.subtitle')}
          </p>
        </div>

        {/* Drag Performances Section - Featured First */}
        <div className="text-center mb-12 p-8">
          <div className="flex items-center justify-center gap-4 mb-6">
            <img src={ghostSm1} alt="Ghost" className="w-12 h-auto" />
            <h3 className="text-4xl font-halloween gradient-text">
              {t('activities.drag.expandedTitle')}
            </h3>
            <img src={ghostSm} alt="Ghost" className="w-12 h-auto" />
          </div>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-8 leading-relaxed">
            {t('activities.drag.expandedDescription')}
          </p>
          
          <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 py-[30px] border border-border/50 shadow-lg">
            <div className="flex items-center justify-center gap-4 mb-8">
              <Star className="text-white" size={32} />
              <h4 className="text-3xl font-bold text-white">
                {t('activities.drag.performersTitle')}
              </h4>
              <Star className="text-white" size={32} />
            </div>

            {/* Featured Performers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
              {performers.map((performer, index) => (
                <div key={index} className="text-center group">
                  <div className="relative mb-6">
                    <img
                      src={performer.image}
                      alt={performer.name}
                      className={`w-48 h-48 md:w-56 md:h-56 rounded-full border-4 border-halloween-orange mx-auto transition-colors ${
                        performer.isPlaceholder ? 'opacity-60 object-top' : 'object-cover'
                      }`}
                      style={{
                        filter: performer.isPlaceholder
                          ? 'drop-shadow(0 0 20px rgba(255, 255, 255, 0.3))'
                          : 'drop-shadow(0 0 20px rgba(255, 165, 0, 0.3))'
                      }}
                    />
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <h5 className="text-white font-bold text-xl">{performer.name}</h5>
                      {performer.instagramUrl && (
                        <a
                          href={performer.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white/70 hover:text-halloween-orange transition-colors"
                          title={`@${performer.name} on Instagram`}
                        >
                          <Instagram size={16} />
                        </a>
                      )}
                    </div>
                    <p className="text-white/80 text-sm italic">{performer.performance}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Costume Contest Section */}
        <div className="text-center mb-12">
          <h3 className="text-4xl font-halloween gradient-text mb-4">
            {t('activities.contest.mainTitle')}
          </h3>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('activities.contest.subtitle')}
          </p>
        </div>
        
        <div className="bg-gradient-accent rounded-2xl p-8 text-center mb-20">
          <div className="flex items-center justify-center gap-4 mb-6">
            <Star className="text-white" size={32} />
            <h4 className="text-3xl font-bold text-white">
              {t('activities.contest.categoriesTitle')}
            </h4>
            <Star className="text-white" size={32} />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 text-white/90 font-medium">
            <div className="bg-white/20 rounded-lg p-3">
              <div className="text-2xl mb-2">👶</div>
              {t('activities.contest.littleMonster')}<br />{t('activities.contest.littleMonsterAge')}
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <div className="text-2xl mb-2">🧒</div>
              {t('activities.contest.youngMonster')}<br />{t('activities.contest.youngMonsterAge')}
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <div className="text-2xl mb-2">😱</div>
              {t('activities.contest.scariest')}<br />{t('activities.contest.scariestType')}
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <div className="text-2xl mb-2">😂</div>
              {t('activities.contest.funniest')}<br />{t('activities.contest.funniestType')}
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <div className="text-2xl mb-2">✨</div>
              {t('activities.contest.bestOriginal')}<br />{t('activities.contest.bestOriginalType')}
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <div className="text-2xl mb-2">👨‍👩‍👧‍👦</div>
              {t('activities.contest.familyCouple')}<br />{t('activities.contest.familyCoupleType')}
            </div>
            <div className="bg-white/20 rounded-lg p-3">
              <div className="text-2xl mb-2">🏆</div>
              {t('activities.contest.bestOverall')}<br />{t('activities.contest.bestOverallType')}
            </div>
          </div>
          <p className="text-white/90 mt-6 text-lg">{t('activities.contest.prizes')}</p>

          <div className="mt-6 pt-6 border-t border-white/20">
            <p className="text-white/70 text-sm mb-3">{t('activities.contest.prizeSponsors')}:</p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="https://www.facebook.com/karutalu.chocolate/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 px-4 py-2 rounded-full text-white/90 text-sm font-medium hover:bg-white/20 transition-colors nav-link"
              >
                Karu Talu
              </a>
              <a
                href="https://helenesdelicacies.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 px-4 py-2 rounded-full text-white/90 text-sm font-medium hover:bg-white/20 transition-colors nav-link"
              >
                Helen's Delicacies
              </a>
              <a
                href="https://funbox.ee/?utm_source=partner&utm_medium=halloweenpartyee"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 px-4 py-2 rounded-full text-white/90 text-sm font-medium hover:bg-white/20 transition-colors nav-link"
              >
                Funbox.ee
              </a>
              <a
                href="https://www.instagram.com/pixiepotion.store"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 px-4 py-2 rounded-full text-white/90 text-sm font-medium hover:bg-white/20 transition-colors nav-link"
              >
                Pixie Potions
              </a>
                            <a
                href="https://www.boomtordid.ee"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 px-4 py-2 rounded-full text-white/90 text-sm font-medium hover:bg-white/20 transition-colors nav-link"
              >
                Boom Tordid
              </a>
            </div>
          </div>
        </div>

        {/* Interactive Activities Section */}
        <div className="text-center mb-12">
          <h3 className="text-4xl font-halloween gradient-text mb-4">
            {t('activities.interactive.title')}
          </h3>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('activities.interactive.subtitle')}
          </p>
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {activities.map((activity, index) => <div key={index} className="group animate-fade-in-up" style={{
          animationDelay: `${index * 0.1}s`
        }}>
              <div className="activity-card text-center h-full">
                <div className="mb-4 group-hover:animate-bounce-halloween">
                  {activity.isImage ? (
                    <img src={activity.icon} alt={`${activity.title} icon`} className="w-16 h-16 mx-auto" style={{filter: 'drop-shadow(0 0 12px rgba(50, 205, 50, 0.8))'}} />
                  ) : (
                    <div className="text-6xl mx-auto w-16 h-16 flex items-center justify-center" style={{filter: 'drop-shadow(0 0 12px rgba(50, 205, 50, 0.8))'}}>{activity.icon}</div>
                  )}
                </div>
                <h3 className={`text-xl font-bold mb-3 ${activity.color}`}>
                  {activity.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {activity.description}
                </p>
              </div>
            </div>)}
        </div>

      </div>
    </section>;
};
export default ActivitiesSection;