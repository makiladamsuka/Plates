import { supabase } from './supabase';

const STORAGE_PREFIX = 'plates_hidden_bills_';

/**
 * Returns the list of bill IDs hidden by the specified user.
 */
export function getHiddenBillIds(userId?: string): string[] {
  if (!userId) return [];
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${userId}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Hides a bill for the specified user, persisting to localStorage and user_metadata.
 * Preserves the actual bill and its participants in Supabase so other contributors are not affected.
 */
export function hideBillForUser(userId: string, billId: string): string[] {
  if (!userId || !billId) return [];
  try {
    const current = getHiddenBillIds(userId);
    if (!current.includes(billId)) {
      const updated = [...current, billId];
      localStorage.setItem(`${STORAGE_PREFIX}${userId}`, JSON.stringify(updated));

      // Asynchronously sync to Supabase user_metadata so hidden preference persists across devices
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session?.user?.id === userId) {
          const metaList: string[] = session.user.user_metadata?.hidden_bill_ids || [];
          if (!metaList.includes(billId)) {
            supabase.auth.updateUser({
              data: { hidden_bill_ids: [...metaList, billId] },
            }).catch(console.warn);
          }
        }
      }).catch(console.warn);

      return updated;
    }
    return current;
  } catch (e) {
    console.error('Error hiding bill for user:', e);
    return [];
  }
}

/**
 * Syncs hidden bill IDs from user_metadata into localStorage.
 */
export function syncHiddenBillsFromUserMetadata(userId: string, metaHiddenIds?: string[]) {
  if (!userId || !Array.isArray(metaHiddenIds) || metaHiddenIds.length === 0) return;
  try {
    const local = getHiddenBillIds(userId);
    const merged = Array.from(new Set([...local, ...metaHiddenIds]));
    localStorage.setItem(`${STORAGE_PREFIX}${userId}`, JSON.stringify(merged));
  } catch (e) {
    console.warn('Error syncing hidden bills from metadata:', e);
  }
}
