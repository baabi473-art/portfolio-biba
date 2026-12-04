'use server';

import { cookies } from 'next/headers';
import { LOCALE_COOKIE, normalizeLocale } from './index';

const ONE_YEAR = 60 * 60 * 24 * 365;

/**
 * Enregistre la langue du visiteur. Modifier un cookie dans une Server Action
 * déclenche automatiquement le rendu de la page courante avec la nouvelle langue.
 */
export async function setLocale(locale: string): Promise<void> {
  const store = await cookies();
  store.set(LOCALE_COOKIE, normalizeLocale(locale), {
    path: '/',
    maxAge: ONE_YEAR,
    sameSite: 'lax',
  });
}
