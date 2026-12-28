import { toast } from '@components/common/ui/Sonner.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';

/** Ends the session, then goes home. Shared by the header menu and the account menu. */
export async function signOut(logout: () => Promise<void>): Promise<void> {
  try {
    await logout();
    window.location.href = '/';
  } catch (e: any) {
    toast.error(e?.message || _('Logout failed'));
  }
}
