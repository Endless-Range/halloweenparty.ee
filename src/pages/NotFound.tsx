import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
      {/* Floating Halloween Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-20 left-10 text-8xl animate-float-spooky">👻</div>
        <div className="absolute bottom-20 right-20 text-6xl animate-bounce-halloween">🎃</div>
        <div className="absolute top-1/2 left-1/4 text-7xl animate-float-spooky" style={{animationDelay: '1s'}}>🦇</div>
        <div className="absolute top-1/3 right-1/3 text-5xl animate-bounce-halloween" style={{animationDelay: '2s'}}>🕷️</div>
      </div>

      <div className="text-center relative z-10 max-w-2xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-8xl md:text-9xl font-halloween gradient-text mb-4 animate-glow-pulse">
            404
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Boo! Page Not Found
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Looks like this page got lost in the spooky shadows! 
            Don&apos;t worry, even our friendliest monsters sometimes take wrong turns.
          </p>
        </div>

        <div className="space-y-4">
          <Button 
            size="lg"
            className="btn-hero text-xl px-8 py-4 mr-4"
            onClick={() => window.location.href = '/'}
          >
            <Home className="mr-2" size={20} />
            Return to Monster Ball
          </Button>
          
          <Button 
            variant="outline"
            size="lg"
            className="text-lg px-6 py-4"
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="mr-2" size={18} />
            Go Back
          </Button>
        </div>

        <div className="mt-12 bg-card rounded-2xl p-6">
          <p className="text-muted-foreground text-sm">
            If you think this page should exist, or if you&apos;re having trouble finding 
            what you&apos;re looking for, please <span className="nav-link cursor-pointer">contact us</span> 
            and we&apos;ll help you navigate to the right spooky destination!
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
