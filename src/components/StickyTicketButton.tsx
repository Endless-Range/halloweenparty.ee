import { useEffect, useState } from "react";

interface Props {
  ticketUrl: string;
  buttonText: string;
  spiderImage: string;
}

const StickyTicketButton = ({ ticketUrl, buttonText, spiderImage }: Props) => {
  const [showStickyButton, setShowStickyButton] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const heroEntry = entries.find(entry => entry.target.id === 'hero');
        const isOnHero = heroEntry?.isIntersecting;
        setShowStickyButton(!isOnHero);
      },
      {
        threshold: 0.5,
        rootMargin: '0px 0px 50% 0px'
      }
    );

    const heroSection = document.getElementById('hero');

    if (heroSection) {
      observer.observe(heroSection);
    }

    return () => {
      if (heroSection) {
        observer.unobserve(heroSection);
      }
    };
  }, []);

  if (!showStickyButton) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 md:hidden">
      <a
        href={ticketUrl}
        className="w-full btn-hero text-lg py-6 animate-glow-pulse shadow-2xl plausible-event-name=Get+Tickets+Sticky inline-flex items-center justify-center gap-2"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img src={spiderImage} alt="Spider" className="w-6 h-auto mr-2" />
        {buttonText}
      </a>
    </div>
  );
};

export default StickyTicketButton;
