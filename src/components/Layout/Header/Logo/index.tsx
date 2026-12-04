import { getImgPath } from '@/utils/image';
import Image from 'next/image';
import Link from 'next/link';
import { t, type Locale } from '@/lib/i18n';
import type { site as siteContent } from '@/content/site';

const Logo = ({ site, locale = 'fr' }: { site: typeof siteContent; locale?: Locale }) => {
  return (
    <Link href="/" aria-label={t(locale, 'BIBA — Retour à l’accueil')}>
      <Image
        src={getImgPath(site.logoPath)}
        alt={site.brand}
        width={150}
        height={48}
        className="h-9 w-auto dark:hidden"
        priority
      />
      <Image
        src={getImgPath(site.logoWhitePath)}
        alt={site.brand}
        width={150}
        height={48}
        className="hidden h-9 w-auto dark:block"
        priority
      />
    </Link>
  );
};

export default Logo;
