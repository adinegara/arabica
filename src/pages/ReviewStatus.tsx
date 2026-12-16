import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, XCircle, AlertTriangle, AlertOctagon, SearchX, type LucideIcon } from 'lucide-react';
import Header from '@/components/Header';
import { useLanguage } from '@/contexts/LanguageContext';
import type { TranslationKey } from '@/lib/translations';

// Landing page for the approve-pegon-baku edge function, which redirects here
// with ?state=approved|rejected|notfound|invalid|error after an admin clicks an
// email link. Approved/rejected redirects also carry the word as ?latin=&arabic=.
type ReviewState = 'approved' | 'rejected' | 'notfound' | 'invalid' | 'error';

const STATES: Record<ReviewState, { icon: LucideIcon; color: string; title: TranslationKey; desc: TranslationKey }> = {
  approved: { icon: CheckCircle2, color: 'text-green-500', title: 'reviewApprovedTitle', desc: 'reviewApprovedDesc' },
  rejected: { icon: XCircle, color: 'text-muted-foreground', title: 'reviewRejectedTitle', desc: 'reviewRejectedDesc' },
  notfound: { icon: SearchX, color: 'text-yellow-500', title: 'reviewNotFoundTitle', desc: 'reviewNotFoundDesc' },
  invalid: { icon: AlertTriangle, color: 'text-yellow-500', title: 'reviewInvalidTitle', desc: 'reviewInvalidDesc' },
  error: { icon: AlertOctagon, color: 'text-destructive', title: 'reviewErrorTitle', desc: 'reviewErrorDesc' },
};

function isReviewState(value: string | null): value is ReviewState {
  return value !== null && value in STATES;
}

const ReviewStatus = () => {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const param = searchParams.get('state');
  const state: ReviewState = isReviewState(param) ? param : 'invalid';
  const { icon: Icon, color, title, desc } = STATES[state];
  const latin = searchParams.get('latin')?.trim();
  const arabic = searchParams.get('arabic')?.trim();
  const showWord = (state === 'approved' || state === 'rejected') && (latin || arabic);

  // Internal admin page: keep it out of search results.
  useEffect(() => {
    document.title = `${t(title)} — Arabica`;
    const robots = document.createElement('meta');
    robots.setAttribute('name', 'robots');
    robots.setAttribute('content', 'noindex, nofollow');
    document.head.appendChild(robots);
    return () => robots.remove();
  }, [t, title]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container px-8 sm:px-6 py-16 sm:py-20">
        <div className="max-w-md mx-auto text-center animate-fade-in" role="status">
          <Icon className={`w-14 h-14 mx-auto mb-4 ${color}`} aria-hidden="true" />
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">{t(title)}</h1>
          <p className="text-muted-foreground text-sm sm:text-base mb-8">{t(desc)}</p>
          {showWord && (
            <div
              className={`mb-8 rounded-xl border bg-card px-6 py-5 ${state === 'rejected' ? 'opacity-60' : ''}`}
            >
              {arabic && (
                <p className="arabic-text text-center text-3xl sm:text-4xl leading-relaxed" dir="rtl" lang="ar">
                  {arabic}
                </p>
              )}
              {latin && (
                <p className={`mt-1 text-sm text-muted-foreground ${state === 'rejected' ? 'line-through' : ''}`}>
                  {latin}
                </p>
              )}
            </div>
          )}
          <Link to="/pegon" className="pill-btn pill-btn-primary text-sm">
            {t('reviewBackToPegon')}
          </Link>
        </div>
      </main>
    </div>
  );
};

export default ReviewStatus;
