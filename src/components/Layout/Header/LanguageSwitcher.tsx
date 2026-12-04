'use client';

import { useEffect, useTransition } from 'react';
import { setLocale } from '@/lib/i18n/actions';
import { t, type Locale } from '@/lib/i18n';

const LOCALES: { value: Locale; short: string; label: string }[] = [
  { value: 'fr', short: 'FR', label: 'Français' },
  { value: 'en', short: 'EN', label: 'English' },
];

type LanguageSwitcherProps = {
  locale: Locale;
  variant?: 'segmented' | 'compact';
  className?: string;
};

const LanguageSwitcher = ({
  locale,
  variant = 'segmented',
  className = '',
}: LanguageSwitcherProps) => {
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const change = (next: Locale) => {
    if (next === locale || isPending) return;

    document.documentElement.lang = next;
    startTransition(async () => {
      await setLocale(next);
    });
  };

  const ariaLabel = t(locale, 'Changer de langue');

  if (variant === 'compact') {
    const target: Locale = locale === 'fr' ? 'en' : 'fr';

    return (
      <button
        type="button"
        onClick={() => change(target)}
        disabled={isPending}
        aria-label={ariaLabel}
        title={ariaLabel}
        className={`flex h-9 min-w-9 items-center justify-center rounded-full border border-border px-2 text-xs font-bold text-midnight_text transition-colors hover:border-primary hover:text-primary disabled:opacity-60 dark:border-dark_border dark:text-white ${className}`}
      >
        {target.toUpperCase()}
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`inline-flex items-center rounded-full border border-border bg-white p-0.5 dark:border-dark_border dark:bg-darklight ${className}`}
    >
      {LOCALES.map((item) => {
        const active = locale === item.value;

        return (
          <button
            key={item.value}
            type="button"
            onClick={() => change(item.value)}
            disabled={isPending}
            aria-pressed={active}
            aria-label={item.label}
            className={`rounded-full px-2.5 py-1 text-[0.7rem] font-bold tracking-[0.08em] transition-colors disabled:opacity-60 ${
              active
                ? 'bg-primary text-white'
                : 'text-grey hover:text-primary dark:text-white/60 dark:hover:text-primary'
            }`}
          >
            {item.short}
          </button>
        );
      })}
    </div>
  );
};

export default LanguageSwitcher;
