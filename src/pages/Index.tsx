import Header from '@/components/Header';
import Transliterator from '@/components/Transliterator';
import DocsSection from '@/components/DocsSection';
import { useLanguage } from '@/contexts/LanguageContext';
import { useSEO, SITE_URL } from '@/lib/seo';

const SEO_META = {
  id: {
    title: 'Arabica — Transliterasi Arab ke Latin Online',
    description:
      'Arabica: alat transliterasi Arab ke Latin online gratis. Ubah tulisan Arab menjadi Latin dengan cepat, mudah, dan dapat disesuaikan.',
  },
  en: {
    title: 'Arabica — Arabic to Latin Transliteration Online',
    description:
      'Arabica: free online Arabic-to-Latin transliteration tool. Convert Arabic script into readable Latin text quickly, easily, and customizably.',
  },
} as const;

const Index = () => {
  const { t, language } = useLanguage();
  const meta = SEO_META[language];

  useSEO({
    title: meta.title,
    description: meta.description,
    path: '/',
    lang: language,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Arabica',
        url: `${SITE_URL}/`,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Web',
        description: meta.description,
        inLanguage: language,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'IDR' },
        keywords:
          'arabica, arabica transliteration, transliterasi Arab, Arabic to Latin, aksara Pegon',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name:
              language === 'id'
                ? 'Apa itu transliterasi Arab ke Latin?'
                : 'What is Arabic-to-Latin transliteration?',
            acceptedAnswer: {
              '@type': 'Answer',
              text:
                language === 'id'
                  ? 'Transliterasi Arab ke Latin adalah proses mengubah tulisan beraksara Arab menjadi huruf Latin agar mudah dibaca. Arabica melakukannya secara otomatis dan dapat disesuaikan.'
                  : 'Arabic-to-Latin transliteration is the process of converting Arabic script into Latin letters so it is easy to read. Arabica does this automatically and customizably.',
            },
          },
          {
            '@type': 'Question',
            name:
              language === 'id'
                ? 'Apakah Arabica gratis?'
                : 'Is Arabica free to use?',
            acceptedAnswer: {
              '@type': 'Answer',
              text:
                language === 'id'
                  ? 'Ya, Arabica adalah alat online gratis untuk transliterasi Arab ke Latin dan konversi aksara Pegon.'
                  : 'Yes, Arabica is a free online tool for Arabic-to-Latin transliteration and Pegon script conversion.',
            },
          },
        ],
      },
    ],
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container px-8 sm:px-6 py-16 sm:py-20">
        {/* Hero */}
        <div className="text-center mb-8 sm:mb-10 animate-fade-in">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3">
            <span className="text-primary">Arabica</span>
          </h1>
          <p className="text-muted-foreground max-w-md mx-auto text-sm sm:text-base px-4">
            {t('tagline')}
          </p>
          <p className="sr-only">{t('heroIntro')}</p>
        </div>

        <Transliterator />
        
        <div id="docs">
          <DocsSection />
        </div>

        {/* Footer */}
        <footer className="mt-12 sm:mt-16 text-center text-xs text-muted-foreground space-y-2">
          <p>{t('footer')}</p>
          <p>
            {t('createdBy')}{' '}
            <a href="https://instagram.com/netizenz" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 transition-colors">
              @netizenz
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
};

export default Index;