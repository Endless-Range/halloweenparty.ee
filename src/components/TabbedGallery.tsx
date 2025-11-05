import { useState, useEffect, useRef } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Lock } from 'lucide-react';
import GalleryGrid from './GalleryGrid';
import PasswordGate from './PasswordGate';
import { isGalleryUnlocked } from '@/utils/galleryAuth';

interface Photo {
  src: {
    src: string;
  };
  filename: string;
}

interface Metadata {
  professional: {
    photographer: string;
    website: string;
    kofi: string;
  };
  community: Array<{
    name: string;
    link?: string;
  }>;
}

interface GalleryTranslations {
  professionalTitle: string;
  professionalBy: string;
  visitWebsite: string;
  buyMeCoffee: string;
  supportTitle: string;
  supportDescription: string;
  supportCTA: string;
  communityTitle: string;
  communitySharedBy: string;
}

interface TabbedGalleryProps {
  publicProfessionalPhotos: Photo[];
  publicCommunityPhotos: Photo[];
  privateProfessionalPhotos: Photo[];
  privateCommunityPhotos: Photo[];
  metadata: Metadata;
  translations: GalleryTranslations & {
    tabPublic: string;
    tabPrivate: string;
    passwordTitle: string;
    passwordDescription: string;
    passwordPlaceholder: string;
    passwordSubmit: string;
    passwordError: string;
  };
}

export default function TabbedGallery({
  publicProfessionalPhotos,
  publicCommunityPhotos,
  privateProfessionalPhotos,
  privateCommunityPhotos,
  metadata,
  translations,
}: TabbedGalleryProps) {
  const [activeTab, setActiveTab] = useState('public');
  const [isPrivateUnlocked, setIsPrivateUnlocked] = useState(false);
  const [showPasswordDialog, setShowPasswordDialog] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if already unlocked on mount
    setIsPrivateUnlocked(isGalleryUnlocked());
  }, []);

  const handlePrivateTabClick = () => {
    if (!isPrivateUnlocked) {
      setShowPasswordDialog(true);
    } else {
      setActiveTab('private');
    }
  };

  const handleUnlock = () => {
    setIsPrivateUnlocked(true);
    setShowPasswordDialog(false);
    setActiveTab('private');

    // Scroll to top of page after unlocking with longer delay to ensure rendering completes
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
  };

  const handlePasswordDialogClose = () => {
    setShowPasswordDialog(false);
    setActiveTab('public');
  };

  return (
    <>
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div ref={tabsRef} className="bg-background/95 backdrop-blur-sm sticky top-0 z-10 border-b border-border/50">
          <div className="container mx-auto px-4">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 h-14">
              <TabsTrigger value="public" className="text-base">
                {translations.tabPublic}
              </TabsTrigger>
              <TabsTrigger
                value="private"
                className="text-base"
                onClick={(e) => {
                  if (!isPrivateUnlocked) {
                    e.preventDefault();
                    handlePrivateTabClick();
                  }
                }}
              >
                <span className="flex items-center gap-2">
                  {translations.tabPrivate}
                  {!isPrivateUnlocked && <Lock className="w-4 h-4" />}
                </span>
              </TabsTrigger>
            </TabsList>
          </div>
        </div>

        <TabsContent value="public" className="mt-0">
          <GalleryGrid
            professionalPhotos={publicProfessionalPhotos}
            communityPhotos={publicCommunityPhotos}
            metadata={metadata}
            translations={translations}
          />
        </TabsContent>

        <TabsContent value="private" className="mt-0">
          {isPrivateUnlocked ? (
            <GalleryGrid
              professionalPhotos={privateProfessionalPhotos}
              communityPhotos={privateCommunityPhotos}
              metadata={metadata}
              translations={translations}
            />
          ) : (
            <div className="py-16 text-center">
              <p className="text-muted-foreground">Please unlock to view private photos.</p>
            </div>
          )}
        </TabsContent>
      </Tabs>

      <PasswordGate
        isOpen={showPasswordDialog}
        onUnlock={handleUnlock}
        onClose={handlePasswordDialogClose}
        translations={{
          title: translations.passwordTitle,
          description: translations.passwordDescription,
          placeholder: translations.passwordPlaceholder,
          submit: translations.passwordSubmit,
          error: translations.passwordError,
        }}
      />
    </>
  );
}
