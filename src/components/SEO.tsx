import { useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

interface SEOProps {
  titleKey?: string;
  descriptionKey?: string;
  customTitle?: string;
  customDescription?: string;
}

const SEO: React.FC<SEOProps> = ({ 
  titleKey,
  descriptionKey,
  customTitle,
  customDescription 
}) => {
  const { language, t } = useLanguage();

  useEffect(() => {
    // Set document language
    document.documentElement.lang = language === 'ee' ? 'et' : 'en';

    // Set title
    const title = customTitle || (titleKey ? t(titleKey) : t('meta.title'));
    document.title = title;

    // Set description
    const description = customDescription || (descriptionKey ? t(descriptionKey) : t('meta.description'));
    
    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);

    // Update Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute('content', description);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      const baseUrl = 'https://halloweenparty.ee';
      const currentUrl = language === 'en' ? `${baseUrl}/en` : `${baseUrl}/et`;
      ogUrl.setAttribute('content', currentUrl);
    }

    // Update OG image based on language
    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) {
      const baseUrl = 'https://halloweenparty.ee';
      const imageName = language === 'ee' ? 'kolliball.png' : 'monster-ball.png';
      ogImage.setAttribute('content', `${baseUrl}/${imageName}`);
    }

    // Update Twitter meta tags
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute('content', title);

    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescription) twitterDescription.setAttribute('content', description);

    // Update Twitter image based on language
    const twitterImage = document.querySelector('meta[name="twitter:image"]');
    if (twitterImage) {
      const baseUrl = 'https://halloweenparty.ee';
      const imageName = language === 'ee' ? 'kolliball.png' : 'monster-ball.png';
      twitterImage.setAttribute('content', `${baseUrl}/${imageName}`);
    }

    // Update canonical URL
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    const baseUrl = 'https://halloweenparty.ee';
    canonical.href = language === 'en' ? `${baseUrl}/en` : `${baseUrl}/et`;

    // Add hreflang tags
    let hreflangEE = document.querySelector('link[hreflang="et"]') as HTMLLinkElement;
    if (!hreflangEE) {
      hreflangEE = document.createElement('link');
      hreflangEE.rel = 'alternate';
      hreflangEE.hreflang = 'et';
      document.head.appendChild(hreflangEE);
    }
    hreflangEE.href = `${baseUrl}/et`;

    let hreflangEN = document.querySelector('link[hreflang="en"]') as HTMLLinkElement;
    if (!hreflangEN) {
      hreflangEN = document.createElement('link');
      hreflangEN.rel = 'alternate';
      hreflangEN.hreflang = 'en';
      document.head.appendChild(hreflangEN);
    }
    hreflangEN.href = `${baseUrl}/en`;

    // Update structured data
    const structuredDataScript = document.querySelector('script[type="application/ld+json"]');
    if (structuredDataScript) {
      const structuredData = {
        "@context": "https://schema.org",
        "@type": "Event",
        "name": language === 'ee' ? "KolliBall 2025" : "Monster Ball 2025",
        "alternateName": language === 'ee' ? "Monster Ball 2025" : "KolliBall 2025",
        "description": description,
        "startDate": "2025-11-01T13:00:00",
        "endDate": "2025-11-01T17:30:00",
        "eventStatus": "https://schema.org/EventScheduled",
        "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
        "location": {
          "@type": "Place",
          "name": "The Krypt Spooky Bar",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Tallinn",
            "addressCountry": "Estonia"
          }
        },
        "organizer": {
          "@type": "Organization",
          "name": "Monster Ball Team"
        },
        "audience": {
          "@type": "Audience",
          "audienceType": language === 'ee' ? "Pered, Lapsed, LGBTQ+ Kogukond, Välismaalased" : "Families, Kids, LGBTQ+ Community, Expats"
        },
        "inLanguage": language === 'ee' ? "et" : "en"
      };
      
      structuredDataScript.textContent = JSON.stringify(structuredData, null, 2);
    }

  }, [language, titleKey, descriptionKey, customTitle, customDescription, t]);

  return null; // This component doesn't render anything
};

export default SEO;