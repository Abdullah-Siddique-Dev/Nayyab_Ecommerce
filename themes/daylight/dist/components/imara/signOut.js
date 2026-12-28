import { toast } from '@components/common/ui/Sonner.js';
import { _ } from '@evershop/evershop/lib/locale/translate/_';
/** Ends the session, then goes home. Shared by the header menu and the account menu. */
export async function signOut(logout) {
    try {
        await logout();
        window.location.href = '/';
    }
    catch (e) {
        toast.error((e === null || e === void 0 ? void 0 : e.message) || _('Logout failed'));
    }
}
