import 'server-only';

import { cookies } from 'next/headers';
import { LOCALE_COOKIE, normalizeLocale, type Locale } from './index';

/**
 * Lit la langue choisie par le visiteur depuis le cookie.
 * Par défaut, le site reste en français.
 */
export async function getLocale(): Promise<Locale> {
  const store = await cookies();
  return normalizeLocale(store.get(LOCALE_COOKIE)?.value);
}
