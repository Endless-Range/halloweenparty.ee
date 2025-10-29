import { MapPin, Clock, Car, Train, Users } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
const VenueSection = () => {
  const { t } = useLanguage();
  return <section className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-halloween gradient-text mb-6 py-[10px]">
            {t('venue.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('venue.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Venue Details */}
          <div className="space-y-8">
            {/* Location Card */}
            <div className="activity-card">
              <div className="flex items-start gap-4 mb-6">
                <MapPin className="text-primary flex-shrink-0 mt-1" size={28} />
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{t('venue.location.title')}</h3>
                  <p className="text-lg text-muted-foreground mb-2">
                    {t('venue.title')}<br />
                    Tallinn, Estonia
                  </p>
                  <p className="text-muted-foreground">
                    {t('venue.location.description')}
                  </p>
                </div>
              </div>
            </div>

            {/* Event Times */}
            <div className="activity-card">
              <div className="flex items-start gap-4">
                <Clock className="text-secondary flex-shrink-0 mt-1" size={28} />
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">{t('venue.schedule.title')}</h3>
                  <div className="space-y-3 text-muted-foreground">
                    <div className="flex justify-between items-center py-2 border-b border-border">
                      <span>{t('venue.schedule.doors')}</span>
                      <span className="font-semibold ml-8">13:00</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-border">
                      <span>{t('venue.schedule.welcome')}</span>
                      <span className="font-semibold ml-8">13:30</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-border">
                      <span>{t('venue.schedule.dragShow')}</span>
                      <span className="font-semibold ml-8">14:00</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-border">
                      <span>{t('venue.schedule.activitiesDJ')}</span>
                      <span className="font-semibold ml-8">15:00</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-border">
                      <span>{t('venue.schedule.contest')}</span>
                      <span className="font-semibold ml-8">16:00</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span>{t('venue.schedule.ends')}</span>
                      <span className="font-semibold ml-8">17:30</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Venue Capacity */}
            <div className="bg-gradient-accent rounded-xl p-6 text-center">
              <div className="flex items-center justify-center gap-2 mb-3">
                <Users className="text-white" size={24} />
                <h3 className="text-xl font-bold text-white">{t('venue.capacity.title')}</h3>
              </div>
              <p className="text-white/90 text-sm leading-relaxed">
                {t('venue.capacity.description')}
              </p>
            </div>
          </div>

          {/* Transportation & Map */}
          <div className="space-y-8">
            {/* Transportation */}
            <div className="activity-card">
              <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Train className="text-primary" size={28} />
                {t('venue.transport.title')}
              </h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Train className="text-halloween-green" size={20} />
                    {t('venue.transport.public.title')}
                  </h4>
                  <p className="text-muted-foreground text-sm mb-2">
                    {t('venue.transport.public.description')}
                  </p>
                  <div className="text-sm text-muted-foreground">
                    {t('venue.transport.public.recommended')}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Car className="text-halloween-purple" size={20} />
                    {t('venue.transport.car.title')}
                  </h4>
                  <p className="text-muted-foreground text-sm mb-2">
                    {t('venue.transport.car.description')}
                  </p>
                  <div className="text-sm text-muted-foreground">
                    {t('venue.transport.car.tip')}
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Map */}
            <div className="activity-card">
              <h3 className="text-2xl font-bold text-foreground mb-4">{t('venue.map.title')}</h3>
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2029.0767673641792!2d24.74336577716389!3d59.431794202814594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46929538842b621d%3A0xc901337b226919cb!2sThe%20Krypt%20Spooky%20Bar%20%26%20Stage!5e0!3m2!1sen!2see!4v1756564875363!5m2!1sen!2see" width="100%" height="300" style={{
              border: 0,
              borderRadius: '8px'
            }} allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="w-full rounded-lg" />

              
            </div>
          </div>
        </div>

        {/* Safety Notice */}
      </div>
    </section>;
};
export default VenueSection;