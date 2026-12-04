import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import Aoscompo from "@/utils/aos";
import {
  getPortfolioContent,
  getPortfolioRuntimeSettings,
  getVisiblePortfolioNavigation,
} from "@/lib/portfolio/content";
import { getLocale } from "@/lib/i18n/server";
import { localize, t } from "@/lib/i18n";

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const content = localize(await getPortfolioContent(), locale);
  const runtime = localize(await getPortfolioRuntimeSettings(), locale);
  const navigation = getVisiblePortfolioNavigation(
    content,
    runtime.certifications.length,
  );

  if (runtime.maintenance) {
    return (
      <div className="site-theme flex min-h-screen items-center justify-center bg-white px-5 py-16 text-center dark:bg-darkmode">
        <div className="max-w-xl">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-primary">
            {content.site.brand}
          </p>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-midnight_text dark:text-white sm:text-4xl">
            {t(locale, 'Le portfolio sera bientôt de retour.')}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-grey dark:text-white/60">
            {runtime.message ||
              t(locale, 'Le portfolio est en cours de mise à jour. Revenez très bientôt.')}
          </p>
          <a
            href={`mailto:${content.site.email}`}
            className="mt-7 inline-flex items-center rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            {t(locale, 'Me contacter')}
          </a>
        </div>
      </div>
    );
  }

  return (
    <Aoscompo>
      <a href="#contenu" className="skip-link">
        {t(locale, 'Aller au contenu')}
      </a>
      <div className="site-theme min-h-screen">
        <Header site={content.site} navigation={navigation} locale={locale} />
        <main id="contenu">{children}</main>
        <Footer
          site={content.site}
          navigation={navigation}
          socialLinks={content.socialLinks}
          locale={locale}
        />
        <ScrollToTop locale={locale} />
      </div>
    </Aoscompo>
  );
}
