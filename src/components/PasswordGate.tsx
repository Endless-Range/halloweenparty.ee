import { useState } from 'react';
import { validatePassword, unlockGallery } from '@/utils/galleryAuth';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Lock, Eye, EyeOff } from 'lucide-react';

interface PasswordGateProps {
  isOpen: boolean;
  onUnlock: () => void;
  onClose: () => void;
  translations: {
    title: string;
    description: string;
    placeholder: string;
    submit: string;
    error: string;
  };
}

export default function PasswordGate({ isOpen, onUnlock, onClose, translations }: PasswordGateProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isValidating, setIsValidating] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsValidating(true);

    try {
      const isValid = await validatePassword(password);

      if (isValid) {
        unlockGallery();
        setPassword('');
        onUnlock();
      } else {
        setError(translations.error);
        setPassword('');
      }
    } catch (err) {
      setError(translations.error);
    } finally {
      setIsValidating(false);
    }
  };

  const handleClose = () => {
    setPassword('');
    setError('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl gradient-text">
            <Lock className="w-6 h-6" />
            {translations.title}
          </DialogTitle>
          <DialogDescription className="text-base">
            {translations.description}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="relative">
            <Input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              placeholder={translations.placeholder}
              className="pr-10"
              autoFocus
              disabled={isValidating}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {error && (
            <p className="text-sm text-destructive">
              {error}
            </p>
          )}

          <Button
            type="submit"
            className="w-full btn-hero"
            disabled={!password || isValidating}
          >
            {isValidating ? '...' : translations.submit}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
