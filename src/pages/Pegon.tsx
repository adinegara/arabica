import Header from '@/components/Header';
import PegonConverter from '@/components/PegonConverter';
import PegonBakuSection from '@/components/PegonBakuSection';
import { useLanguage } from '@/contexts/LanguageContext';
import { useSEO, SITE_URL } from '@/lib/seo';

const SEO_META = {
  id: {
    title: 'Arabica Pegon — Konversi & Transliterasi Aksara Pegon',
    description:
      'Arabica Pegon: konversi huruf Latin Indonesia ke aksara Arab Pegon dan sebaliknya. Alat transliterasi Pegon online gratis, cepat, dan mudah.',
  },
  en: {
    title: 'Arabica Pegon — Pegon Script Converter & Transliteration',
    description:
      'Arabica Pegon: convert Latin Indonesian to Arabic Pegon script and back. A free, fast online Pegon transliteration tool.',
  },
} as const;

const Pegon = () => {
  const { t, language } = useLanguage();
  const meta = SEO_META[language];

  useSEO({
    title: meta.title,
    description: meta.description,
    path: '/pegon',
    lang: language,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Arabica Pegon',
        url: `${SITE_URL}/pegon`,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Web',
        description: meta.description,
        inLanguage: language,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'IDR' },
        keywords:
          'arabica pegon, aksara Pegon, konversi Pegon, Pegon ke Latin, transliterasi Pegon, Arabic Pegon',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name:
              language === 'id' ? 'Apa itu aksara Pegon?' : 'What is Pegon script?',
            acceptedAnswer: {
              '@type': 'Answer',
              text:
                language === 'id'
                  ? 'Aksara Pegon adalah tulisan Arab yang digunakan untuk menuliskan bahasa Jawa, Sunda, dan Indonesia. Arabica Pegon membantu mengonversi teks Latin ke aksara Pegon dan sebaliknya.'
                  : 'Pegon is an Arabic-based script used to write Javanese, Sundanese, and Indonesian. Arabica Pegon helps convert Latin text to Pegon script and back.',
            },
          },
          {
            '@type': 'Question',
            name:
              language === 'id'
                ? 'Bagaimana cara mengubah tulisan Latin ke Pegon?'
                : 'How do I convert Latin text to Pegon?',
            acceptedAnswer: {
              '@type': 'Answer',
              text:
                language === 'id'
                  ? 'Ketik atau tempel teks Latin bahasa Indonesia pada Arabica Pegon, lalu hasil konversi ke aksara Arab Pegon muncul secara otomatis.'
                  : 'Type or paste Latin Indonesian text into Arabica Pegon, and the Arabic Pegon conversion appears automatically.',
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
            <span className="text-primary">Pegon</span>
          </h1>
          <p className="text-muted-foreground max-w-md mx-auto text-sm sm:text-base px-4">
            {t('pegonTagline')}
          </p>
          <p className="sr-only">{t('pegonIntro')}</p>
        </div>

        <PegonConverter />

        <PegonBakuSection />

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

export default Pegon;
