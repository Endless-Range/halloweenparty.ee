/**
 * Gallery authentication utility for password-protected content
 * Uses client-side password validation with hashed comparison
 */

// Session storage key for authentication state
const AUTH_KEY = 'gallery_private_unlocked';

/**
 * Simple hash function for password comparison
 * Note: This is client-side protection, not cryptographically secure
 * Suitable for casual access control (family/friends sharing)
 */
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Pre-hashed password for the private gallery
 * Change this to your desired password hash
 *
 * To generate a new hash:
 * 1. Open browser console
 * 2. Run: await crypto.subtle.digest('SHA-256', new TextEncoder().encode('your-password'))
 * 3. Convert to hex and update HASHED_PASSWORD below
 *
 * Current password: "noiaelu2025"
 */
const HASHED_PASSWORD = 'ff65ecc8bd04c719b33aaa2104118eae68b1811bfe5161e5d70d0c02570c51b9';

/**
 * Validates the provided password against the stored hash
 */
export async function validatePassword(password: string): Promise<boolean> {
  try {
    const hash = await hashPassword(password);
    return hash === HASHED_PASSWORD;
  } catch (error) {
    console.error('Password validation error:', error);
    return false;
  }
}

/**
 * Checks if the private gallery is currently unlocked in this session
 */
export function isGalleryUnlocked(): boolean {
  if (typeof window === 'undefined') return false;
  return sessionStorage.getItem(AUTH_KEY) === 'true';
}

/**
 * Marks the private gallery as unlocked for this session
 */
export function unlockGallery(): void {
  if (typeof window === 'undefined') return;
  sessionStorage.setItem(AUTH_KEY, 'true');
}

/**
 * Locks the private gallery (clears session)
 */
export function lockGallery(): void {
  if (typeof window === 'undefined') return;
  sessionStorage.removeItem(AUTH_KEY);
}
