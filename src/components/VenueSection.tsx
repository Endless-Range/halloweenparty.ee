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
                    The Krypt Spooky Bar<br/>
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

            {/* Accessibility */}
            <div className="activity-card">
              <div className="flex items-start gap-4">
                <Accessibility className="text-halloween-green flex-shrink-0 mt-1" size={28} />
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Accessibility & Family Features</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <span className="text-halloween-green">✓</span>
                      Wheelchair accessible entrance and facilities
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-halloween-green">✓</span>
                      Family restrooms with changing facilities
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-halloween-green">✓</span>
                      Quiet space available for sensory breaks
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-halloween-green">✓</span>
                      High chairs and family seating available
                    </li>
                  </ul>
                </div>
              </div>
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

            {/* Interactive Map Placeholder */}
            <div className="activity-card">
              <h3 className="text-2xl font-bold text-foreground mb-4">Find Us</h3>
              <div className="bg-muted rounded-lg h-64 flex items-center justify-center relative overflow-hidden">
                <div className="text-center">
                  <MapPin className="text-primary mx-auto mb-2" size={48} />
                  <p className="text-muted-foreground font-medium">Interactive Map</p>
                  <p className="text-sm text-muted-foreground">The Krypt Spooky Bar, Tallinn</p>
                </div>
                {/* Map overlay effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 pointer-events-none" />
              </div>
              <div className="mt-4 text-center">
                <p className="text-sm text-muted-foreground mb-2">
                  Click for detailed directions and real-time navigation
                </p>
                <button className="nav-link text-sm">Open in Google Maps →</button>
              </div>
            </div>

            {/* Venue Capacity */}
            <div className="bg-gradient-accent rounded-xl p-6 text-center">
              <div className="flex items-center justify-center gap-2 mb-3">
                <Users className="text-background" size={24} />
                <h3 className="text-xl font-bold text-background">Perfect Size for Families</h3>
              </div>
              <p className="text-background/90 text-sm leading-relaxed">
                Intimate venue size ensures everyone can participate in activities while 
                maintaining a cozy, community atmosphere. Space for 150+ monster families!
              </p>
            </div>
          </div>
        </div>

        {/* Safety Notice */}
        <div className="mt-16 bg-card rounded-2xl p-8 text-center max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold gradient-text mb-4">
            🛡️ Safety & Comfort First
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-muted-foreground">
            <div>
              <div className="text-2xl mb-2">🏥</div>
              <h4 className="font-semibold text-foreground mb-2">First Aid Available</h4>
              <p className="text-sm">Trained staff on-site for any minor bumps or scares</p>
            </div>
            <div>
              <div className="text-2xl mb-2">👨‍👩‍👧‍👦</div>
              <h4 className="font-semibold text-foreground mb-2">Family-Supervised</h4>
              <p className="text-sm">Adults must accompany children under 12 at all times</p>
            </div>
            <div>
              <div className="text-2xl mb-2">🚭</div>
              <h4 className="font-semibold text-foreground mb-2">Family-Friendly Environment</h4>
              <p className="text-sm">Smoke-free space during event hours</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VenueSection;