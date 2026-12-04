import type { Metadata } from 'next';
import Hero from '@/components/Home/Hero';
import Counter from '@/components/Home/Counter';
import About from '@/components/Home/About';
import Services from '@/components/Home/Services';
import Projects from '@/components/Home/Projects';
import Journey from '@/components/Home/Journey';
import Vision from '@/components/Home/Vision';
import Contact from '@/components/Home/Contact';
import { getPortfolioContent, getPortfolioRuntimeSettings } from '@/lib/portfolio/content';
import { getLocale } from '@/lib/i18n/server';
import { localize } from '@/lib/i18n';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { site } = localize(await getPortfolioContent(), locale);
  return {
    title: site.seo.title,
    description: site.seo.description,
    openGraph: {
      type: 'website',
      locale: locale === 'en' ? 'en_US' : 'fr_FR',
      title: site.seo.title,
      description: site.seo.description,
      siteName: site.brand,
      images: site.seo.image ? [site.seo.image] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: site.seo.title,
      description: site.seo.description,
      images: site.seo.image ? [site.seo.image] : undefined,
    },
  };
}

export default async function Home() {
  const locale = await getLocale();
  const [content, runtime] = await Promise.all([
    getPortfolioContent(),
    getPortfolioRuntimeSettings(),
  ]);
  const localizedContent = localize(content, locale);
  const localizedRuntime = localize(runtime, locale);

  return (
    <>
      <Hero
        hero={localizedContent.hero}
        site={localizedContent.site}
        socialLinks={localizedContent.socialLinks}
        profile={localizedRuntime.profile}
        hasProjects={localizedContent.projects.length > 0}
        locale={locale}
      />
      <Counter stats={localizedContent.stats} />
      <About
        about={localizedContent.about}
        site={localizedContent.site}
        skillCategories={localizedContent.skillCategories}
        locale={locale}
      />
      {localizedContent.skillCategories.length > 0 && (
        <Services
          skillCategories={localizedContent.skillCategories}
          hasProjects={localizedContent.projects.length > 0}
          locale={locale}
        />
      )}
      {localizedContent.projects.length > 0 && (
        <Projects projects={localizedContent.projects} locale={locale} />
      )}
      {(localizedContent.journey.length > 0 || localizedRuntime.certifications.length > 0) && (
        <Journey
          journey={localizedContent.journey}
          certifications={localizedRuntime.certifications}
          locale={locale}
        />
      )}
      <Vision about={localizedContent.about} site={localizedContent.site} locale={locale} />
      <Contact
        contact={localizedContent.contact}
        site={localizedContent.site}
        socialLinks={localizedContent.socialLinks}
        skillCategories={localizedContent.skillCategories}
        locale={locale}
      />
    </>
  );
}
