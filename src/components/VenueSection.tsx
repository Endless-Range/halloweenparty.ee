
import { MapPin, Clock, Car, Train, Users, Accessibility } from "lucide-react";

const VenueSection = () => {
  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-5xl md:text-6xl font-halloween gradient-text mb-6">
            The Krypt Spooky Bar
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            The perfect spooky venue for our family-friendly Halloween celebration in the heart of Tallinn!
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
                  <h3 className="text-2xl font-bold text-foreground mb-2">Location</h3>
                  <p className="text-lg text-muted-foreground mb-2">
                    The Krypt Spooky Bar<br />
                    Tallinn, Estonia
                  </p>
                  <p className="text-muted-foreground">
                    Located in the heart of Tallinn, easily accessible by public transport and car.
                  </p>
                </div>
              </div>
            </div>

            {/* Event Times */}
            <div className="activity-card">
              <div className="flex items-start gap-4">
                <Clock className="text-secondary flex-shrink-0 mt-1" size={28} />
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">Event Schedule</h3>
                  <div className="space-y-3 text-muted-foreground">
                    <div className="flex justify-between items-center py-2 border-b border-border">
                      <span>🚪 Doors Open</span>
                      <span className="font-semibold">13:00</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-border">
                      <span>🎃 Activities Begin</span>
                      <span className="font-semibold">13:30</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-border">
                      <span>🎭 Live Entertainment</span>
                      <span className="font-semibold">15:00</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-border">
                      <span>🏆 Costume Contest</span>
                      <span className="font-semibold">16:00</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span>👋 Event Ends</span>
                      <span className="font-semibold">17:30</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Venue Capacity */}
            <div className="bg-gradient-accent rounded-xl p-6 text-center">
              <div className="flex items-center justify-center gap-2 mb-3">
                <Users className="text-white" size={24} />
                <h3 className="text-xl font-bold text-white">Perfect Size for Families</h3>
              </div>
              <p className="text-white/90 text-sm leading-relaxed">
                Intimate venue size ensures everyone can participate in activities while 
                maintaining a cozy, community atmosphere. Space for 150+ monster families!
              </p>
            </div>
          </div>

          {/* Transportation & Map */}
          <div className="space-y-8">
            {/* Transportation */}
            <div className="activity-card">
              <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Train className="text-primary" size={28} />
                Getting There
              </h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Train className="text-halloween-green" size={20} />
                    Public Transport
                  </h4>
                  <p className="text-muted-foreground text-sm mb-2">
                    Easily accessible by tram and bus lines. Check TLT.ee for real-time schedules.
                  </p>
                  <div className="text-sm text-muted-foreground">
                    <span className="font-medium">Recommended:</span> Tram lines 1, 2, 3 or Bus 5, 17
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Car className="text-halloween-purple" size={20} />
                    By Car
                  </h4>
                  <p className="text-muted-foreground text-sm mb-2">
                    Street parking available nearby. Paid parking zones in city center.
                  </p>
                  <div className="text-sm text-muted-foreground">
                    <span className="font-medium">Tip:</span> Arrive early for better parking options
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Map */}
            <div className="activity-card">
              <h3 className="text-2xl font-bold text-foreground mb-4">Find Us</h3>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2029.0767673641792!2d24.74336577716389!3d59.431794202814594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46929538842b621d%3A0xc901337b226919cb!2sThe%20Krypt%20Spooky%20Bar%20%26%20Stage!5e0!3m2!1sen!2see!4v1756564875363!5m2!1sen!2see"
                width="100%"
                height="300"
                style={{ border: 0, borderRadius: '8px' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full rounded-lg"
              />

              <div className="mt-4 text-center">
                <p className="text-sm text-muted-foreground mb-2">
                  Click for detailed directions and real-time navigation
                </p>
                <button 
                  className="nav-link text-sm"
                  onClick={() => window.open('https://maps.app.goo.gl/BTYgJGhDec8Pdv5a6', '_blank')}
                >
                  Open in Google Maps →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Safety Notice */}
      </div>
    </section>
  );
};

export default VenueSection;
