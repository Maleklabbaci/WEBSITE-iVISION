import React, { useState, useEffect, useLayoutEffect, useRef, useTransition, Suspense, lazy } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import MobileConversionBar from './components/MobileConversionBar';
import ScrollToTopButton from './components/ScrollToTopButton';
import FloatingLanguageSwitcher from './components/FloatingLanguageSwitcher';
import { translations, Language } from './lib/translations';
import { getLegacyServicePage, parseRoute } from './lib/router';
import { updateSEO } from './lib/seo-utils';
import { initReveal } from './lib/reveal';
import { WHATSAPP_NUMBER } from './lib/config';
import { getScrollBehavior } from './lib/scroll';

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

// ===== LAZY LOADING (Performance) =====
// Les loaders sont partagés avec le préchargement au survol / focus : un clic
// sur une route interne peut ainsi réutiliser un module déjà en téléchargement.
const loadBlogList = () => import('./components/BlogList');
const loadBlogPostPage = () => import('./components/BlogPostPage');
const loadServicePage = () => import('./components/ServicePage');
const loadInteractiveToolsPage = () => import('./components/InteractiveToolsPage');
const loadHomeEditorialLanding = () => import('./components/HomeEditorialLanding');
const loadQuoteForm = () => import('./components/QuoteForm');
const loadWebProjectQuoteForm = () => import('./components/WebProjectQuoteForm');
const loadTrainingCenterLanding = () => import('./components/TrainingCenterLanding');

const BlogList = lazy(loadBlogList);
const BlogPostPage = lazy(loadBlogPostPage);
const ServicePage = lazy(loadServicePage);
const InteractiveToolsPage = lazy(loadInteractiveToolsPage);
const HomeEditorialLanding = lazy(loadHomeEditorialLanding);
const QuoteForm = lazy(loadQuoteForm);
const WebProjectQuoteForm = lazy(loadWebProjectQuoteForm);
const TrainingCenterLanding = lazy(loadTrainingCenterLanding);
const LanguageSelector = lazy(() => import('./components/LanguageSelector'));
const GuideOverlay = lazy(() => import('./components/GuideOverlay'));

const prefetchedRoutes = new Set<string>();

const prefetchRouteChunk = (href: string) => {
  if (typeof window === 'undefined') return;

  let url: URL;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return;
  }
  if (url.origin !== window.location.origin || !url.hash.startsWith('#/')) return;

  const [path, query = ''] = url.hash.slice(1).split('?');
  const params = new URLSearchParams(query);
  let key = '';
  let loader: (() => Promise<unknown>) | undefined;

  if (path === '/blog') {
    key = 'blog';
    loader = loadBlogList;
  } else if (path.startsWith('/blog/')) {
    key = 'blog-post';
    loader = loadBlogPostPage;
  } else if (path.startsWith('/services/')) {
    key = 'service';
    loader = loadServicePage;
  } else if (path === '/devis' && params.get('service') === 'site-web') {
    key = 'web-quote';
    loader = loadWebProjectQuoteForm;
  } else if (path === '/devis') {
    key = 'quote';
    loader = loadQuoteForm;
  } else if (path === '/outils') {
    key = 'tools';
    loader = loadInteractiveToolsPage;
  } else if (path === '/centres' || path === '/academiq') {
    key = 'centres';
    loader = loadTrainingCenterLanding;
  }

  if (!key || !loader || prefetchedRoutes.has(key)) return;
  prefetchedRoutes.add(key);
  void loader().catch(() => prefetchedRoutes.delete(key));
};

// ===== PAGE LOADER =====
const PageLoader: React.FC<{ language?: Language }> = ({ language = 'fr' }) => (
  <div className="iv-route-loader-shell" role="status" aria-live="polite" aria-busy="true">
    <span className="iv-route-loader" aria-hidden="true" />
    <p>{language === 'ar' ? 'جارٍ التحميل...' : language === 'en' ? 'Loading…' : 'Chargement…'}</p>
  </div>
);

const policyCopy = {
  fr: {
    closeAria: 'Fermer la fenêtre',
    understood: 'Compris',
    privacyTitle: 'Politique de Confidentialité',
    privacyIntro: 'Chez iVISION Agency, nous accordons une importance primordiale à la protection de vos données personnelles. Cette politique détaille comment nous collectons et utilisons vos informations.',
    privacyItems: [
      ['1. Collecte des données', 'Nous collectons les informations que vous nous fournissez via nos formulaires (nom, téléphone, e-mail, entreprise et informations de projet) uniquement pour traiter vos demandes de devis.'],
      ['2. Utilisation', 'Vos données servent à répondre à votre demande et à vous contacter par WhatsApp ou e-mail. Les formulaires utilisent le service Formspark pour transmettre les demandes à iVISION ; ne saisissez jamais de données bancaires ou de mots de passe.'],
      ['3. Sécurité', 'Nous limitons l’accès aux demandes reçues et appliquons des mesures raisonnables de sécurité. Les données peuvent être traitées par Formspark selon ses propres conditions et sa politique de confidentialité.'],
    ],
    termsTitle: 'Conditions Générales',
    termsIntro: 'En utilisant les services d’iVISION Agency, vous acceptez les conditions suivantes :',
    termsItems: [
      ['1. Services', 'iVISION Agency fournit des services de marketing digital, de création de contenu et de développement web haute performance.'],
      ['2. Engagement', 'Toute collaboration fait l’objet d’un contrat spécifique détaillant les objectifs, les délais et les modalités de paiement.'],
      ['3. Propriété', 'Sauf mention contraire, tous les éléments créés restent la propriété intellectuelle de l’agence jusqu’au paiement intégral de la prestation.'],
    ],
  },
  en: {
    closeAria: 'Close window',
    understood: 'Got it',
    privacyTitle: 'Privacy Policy',
    privacyIntro: 'At iVISION Agency, we attach primary importance to protecting your personal data. This policy details how we collect and use your information.',
    privacyItems: [
      ['1. Data collection', 'We collect the information you provide via our forms (name, phone, email, company and project details) solely to process your quote requests.'],
      ['2. Use of data', 'Your data is used to answer your request and contact you via WhatsApp or email. Forms use Formspark to transmit requests to iVISION; never enter banking data or passwords.'],
      ['3. Security', 'We limit access to received requests and apply reasonable security measures. Data may be processed by Formspark under its own terms and privacy policy.'],
    ],
    termsTitle: 'Terms & Conditions',
    termsIntro: 'By using iVISION Agency services, you agree to the following conditions:',
    termsItems: [
      ['1. Services', 'iVISION Agency provides digital marketing, content creation and web development services.'],
      ['2. Commitment', 'Every collaboration is covered by a specific agreement detailing goals, timelines and payment terms.'],
      ['3. Ownership', 'Unless stated otherwise, created assets remain the intellectual property of the agency until full payment.'],
    ],
  },
  ar: {
    closeAria: 'إغلاق النافذة',
    understood: 'مفهوم',
    privacyTitle: 'سياسة الخصوصية',
    privacyIntro: 'في وكالة iVISION، نولي أهمية قصوى لحماية بياناتك الشخصية. توضح هذه السياسة كيفية جمع معلوماتك واستخدامها.',
    privacyItems: [
      ['1. جمع البيانات', 'نجمع المعلومات التي تقدمها عبر نماذجنا (الاسم، الهاتف، البريد الإلكتروني، الشركة ومعلومات المشروع) فقط لمعالجة طلبات العروض الخاصة بك.'],
      ['2. الاستخدام', 'تُستخدم بياناتك للرد على طلبك والتواصل معك عبر واتساب أو البريد الإلكتروني. تستخدم النماذج خدمة Formspark لإرسال الطلبات إلى iVISION؛ لا تُدخل أبداً بيانات بنكية أو كلمات مرور.'],
      ['3. الأمان', 'نقيّد الوصول إلى الطلبات المستلمة ونطبق إجراءات أمان مناسبة. قد تتم معالجة البيانات بواسطة Formspark وفقاً لشروطها وسياسة الخصوصية الخاصة بها.'],
    ],
    termsTitle: 'الشروط العامة',
    termsIntro: 'باستخدامك لخدمات وكالة iVISION، فإنك توافق على الشروط التالية:',
    termsItems: [
      ['1. الخدمات', 'تقدم وكالة iVISION خدمات التسويق الرقمي، وصناعة المحتوى، وتطوير مواقع الويب.'],
      ['2. الالتزام', 'يخضع كل تعاون لاتفاق خاص يوضح الأهداف والآجال وشروط الدفع.'],
      ['3. الملكية الفكرية', 'ما لم يُذكر خلاف ذلك، تظل جميع العناصر المنجزة ملكاً فكرياً للوكالة حتى سداد كامل مستحقات الخدمة.'],
    ],
  },
} as const;

const PolicyModal: React.FC<{ isOpen: boolean; onClose: () => void; type: 'privacy' | 'terms'; language?: Language }> = ({ isOpen, onClose, type, language = 'fr' }) => {
  const closeButton = React.useRef<HTMLButtonElement>(null);
  const onCloseRef = React.useRef(onClose);
  onCloseRef.current = onClose;
  const copy = policyCopy[language] || policyCopy.fr;
  const items = type === 'privacy' ? copy.privacyItems : copy.termsItems;

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseRef.current();
      if (event.key === 'Tab') {
        const buttons = closeButton.current?.closest('[role="dialog"]')?.querySelectorAll<HTMLButtonElement>('button:not([disabled])');
        if (!buttons?.length) return;
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => { window.removeEventListener('keydown', onKeyDown); previousFocus?.focus(); };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md animate-fade-in" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div role="dialog" aria-modal="true" aria-labelledby="policy-title" className="relative bg-white dark:bg-navy border border-navy/10 dark:border-white/10 p-8 md:p-14 max-w-3xl w-full rounded-[2.5rem] shadow-2xl max-h-[80vh] overflow-y-auto scrollbar-none">
        <button ref={closeButton} type="button" aria-label={copy.closeAria} onClick={onClose} className={`absolute top-8 ${language === 'ar' ? 'left-8' : 'right-8'} text-navy/40 dark:text-white/40 hover:text-brand-blue transition-colors`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        
        <div className="space-y-8">
            <h2 id="policy-title" className="text-3xl font-black text-navy dark:text-white uppercase tracking-tighter">
                {type === 'privacy' ? copy.privacyTitle : copy.termsTitle}
            </h2>
            
            <div className="space-y-6 text-brand-gray dark:text-brand-gray/80 font-medium leading-relaxed">
                <p>{type === 'privacy' ? copy.privacyIntro : copy.termsIntro}</p>
                {items.map(([heading, body]) => (
                  <div key={heading}>
                    <h4 className="font-bold text-navy dark:text-white mb-2 uppercase text-xs tracking-widest">{heading}</h4>
                    <p>{body}</p>
                  </div>
                ))}
            </div>
            
            <button onClick={onClose} className="btn-ivision w-full py-4 mt-8">{copy.understood}</button>
        </div>
      </div>
    </div>
  );
};

const StaticBackground: React.FC = () => <div className="source-page-background" aria-hidden="true" />;

type ViewType = 'home' | 'quote' | 'blog' | 'blog-post' | 'service' | 'tools' | 'centres';

// Source unique de routage : lib/router.ts (plus de parseHash dupliqué ici).
const parseHash = (): { view: ViewType; slug?: string } => {
  const route = parseRoute();
  const slug = route.type === 'blog-post' || route.type === 'service'
    ? route.slug
    : route.type === 'quote'
      ? route.service
      : route.type === 'tools'
        ? route.tool
        : undefined;
  return { view: route.type, slug };
};

type HomeSectionsProps = { language: Language; translations: typeof translations.fr; onOpenPolicy: () => void };

// Le pré-rendu peut fournir la même section de manière synchrone ; le navigateur
// conserve l'import lazy afin de ne télécharger le bas de page qu'à la demande.
const App: React.FC<{ homeSections?: React.ComponentType<HomeSectionsProps> }> = ({ homeSections: HomeSections = HomeEditorialLanding }) => {
  const [isLoading] = useState(false);
  const [language, setLanguage] = useState<Language>('fr');
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [isExitingLangSelector, setIsExitingLangSelector] = useState(false);
  const [policyType, setPolicyType] = useState<'privacy' | 'terms' | null>(null);
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [currentSlug, setCurrentSlug] = useState<string>('');
  const [isRoutePending, startRouteTransition] = useTransition();
  const languageChangeAnchorTop = useRef<number | null>(null);

  // L’entrée sur la home reste immédiate, comme sur l’expérience de référence.
  const [showLangSelector, setShowLangSelector] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  

  useEffect(() => {
    const savedLang = localStorage.getItem('ivision-lang-selected') as Language;
    if (savedLang) {
      setLanguage(savedLang);
    }
    initReveal();
  }, []);

  useEffect(() => {
    const prefetchFromLinkIntent = (event: Event) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href]');
      if (link) prefetchRouteChunk(link.href);
    };

    document.addEventListener('pointerover', prefetchFromLinkIntent, true);
    document.addEventListener('pointerdown', prefetchFromLinkIntent, true);
    document.addEventListener('focusin', prefetchFromLinkIntent, true);
    return () => {
      document.removeEventListener('pointerover', prefetchFromLinkIntent, true);
      document.removeEventListener('pointerdown', prefetchFromLinkIntent, true);
      document.removeEventListener('focusin', prefetchFromLinkIntent, true);
    };
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const rawHash = window.location.hash || '';
      const { view, slug } = parseHash();
      if (view === 'service' && slug) {
        const destination = getLegacyServicePage(slug);
        if (destination) {
          window.location.replace(destination);
          return;
        }
      }
      startRouteTransition(() => {
        setCurrentView(view);
        setCurrentSlug(slug || '');
      });
      if (view !== 'home') {
        setShowGuide(false);
        return;
      }
      // Sur la home : si l'ancre pointe vers une section (#about, #contact, #services, #etudes-de-cas, #work...), scroller vers la section
      const sectionHash = rawHash === '#work' ? '#etudes-de-cas' : rawHash;
      if (
        sectionHash.startsWith('#') &&
        !sectionHash.startsWith('#/') &&
        sectionHash !== '#' &&
        sectionHash !== '#home' &&
        sectionHash !== '#accueil'
      ) {
        const scrollToSection = () => {
          const el = document.querySelector(sectionHash);
          if (el) el.scrollIntoView({ behavior: getScrollBehavior() });
        };
        window.setTimeout(scrollToSection, 120);
        window.setTimeout(scrollToSection, 420);
      } else {
        window.scrollTo({ top: 0, behavior: getScrollBehavior() });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (currentView !== 'home') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentView, currentSlug]);

  useIsomorphicLayoutEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';

    const previousAnchorTop = languageChangeAnchorTop.current;
    languageChangeAnchorTop.current = null;
    if (previousAnchorTop === null || currentView !== 'home') return;

    const recallSection = document.getElementById('rappel');
    if (!recallSection) return;

    const anchorShift = recallSection.getBoundingClientRect().top - previousAnchorTop;
    if (Math.abs(anchorShift) > 1) window.scrollBy({ top: anchorShift, behavior: 'instant' });
  }, [language, currentView]);

  useEffect(() => {
    if (currentView !== 'home') return;
    updateSEO({
      title: 'iVISION Agency | Agence digitale & marketing en Algérie',
      fullTitle: true,
      description: 'iVISION accompagne les entreprises en Algérie : stratégie digitale, campagnes Meta et Google, création de contenu, réseaux sociaux et sites web.',
      ogImage: 'https://ivision.agency/images/ivision-hero-analytics.webp',
      canonical: 'https://ivision.agency/',
    });
  }, [currentView]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const handleLanguageChange = (selectedLanguage: Language) => {
    if (selectedLanguage === language) return;

    const recallSection = currentView === 'home' ? document.getElementById('rappel') : null;
    const recallBounds = recallSection?.getBoundingClientRect();
    languageChangeAnchorTop.current = recallBounds && recallBounds.bottom > 0 && recallBounds.top < window.innerHeight
      ? recallBounds.top
      : null;

    setLanguage(selectedLanguage);
    localStorage.setItem('ivision-lang-selected', selectedLanguage);
  };

  const handleSelectLanguage = (selectedLanguage: Language) => {
    handleLanguageChange(selectedLanguage);
    setIsExitingLangSelector(true);
    setTimeout(() => setShowLangSelector(false), 500);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleOpenQuotePage = () => {
    window.location.hash = 'rappel';
  };
  
  const t = translations[language] || translations['fr'];

  const renderContent = () => {
    switch (currentView) {
      case 'blog':
        return (
          <Suspense fallback={<PageLoader language={language} />}>
            <BlogList language={language} />
          </Suspense>
        );

      case 'blog-post':
        return (
          <Suspense fallback={<PageLoader language={language} />}>
            <BlogPostPage slug={currentSlug} language={language} />
          </Suspense>
        );

      case 'service':
        return (
          <Suspense fallback={<PageLoader language={language} />}>
            <ServicePage slug={currentSlug} language={language} />
          </Suspense>
        );

      case 'tools':
        return (
          <Suspense fallback={<PageLoader language={language} />}>
            <InteractiveToolsPage initialTool={currentSlug || 'diagnostic'} language={language} />
          </Suspense>
        );

      case 'centres':
        return (
          <Suspense fallback={<PageLoader language={language} />}>
            <TrainingCenterLanding language={language} />
          </Suspense>
        );

      case 'quote':
        return (
          <Suspense fallback={<PageLoader language={language} />}>
            {currentSlug === 'site-web'
              ? <WebProjectQuoteForm language={language} onOpenPolicy={() => setPolicyType('privacy')} />
              : <QuoteForm translations={{ form: t.contact.form }} />}
          </Suspense>
        );
        
      case 'home':
      default:
        return (
          <div className="iv-home-page" dir={language === 'ar' ? 'rtl' : 'ltr'}>
            <div className="iv-home-primary">
              <Hero translations={t.hero} onQuoteClick={handleOpenQuotePage} language={language} />
            </div>
            <Suspense fallback={null}>
              <HomeSections language={language} translations={t} onOpenPolicy={() => setPolicyType('privacy')} />
            </Suspense>
          </div>
        );
    }
  };

  return (
    <div className="iv-app-shell min-h-screen relative font-sans overflow-x-clip selection:bg-brand-blue selection:text-white">
      <StaticBackground />
      {isRoutePending && (
        <div className="iv-route-progress" role="status">
          <span className="sr-only">
            {language === 'ar' ? 'جارٍ تحميل الصفحة' : language === 'en' ? 'Loading page' : 'Chargement de la page'}
          </span>
        </div>
      )}
      
      {!isLoading && (
        <>
          <WhatsAppButton phoneNumber={WHATSAPP_NUMBER} message={t.whatsapp?.message || ""} />
          {!showLangSelector && !policyType && !showGuide && (
            <FloatingLanguageSwitcher language={language} onChangeLanguage={handleLanguageChange} />
          )}
          <ScrollToTopButton />
        </>
      )}

      {!isLoading && showLangSelector && (
        <div 
          className={`fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md transition-all duration-500 ${isExitingLangSelector ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        >
          <Suspense fallback={null}>
            <div className={`transition-all duration-500 transform ${isExitingLangSelector ? 'scale-110 blur-lg' : 'scale-100 blur-0'}`}>
              <LanguageSelector onSelectLanguage={handleSelectLanguage} />
            </div>
          </Suspense>
        </div>
      )}

      {!isLoading && !showLangSelector && showGuide && currentView === 'home' && (
        <Suspense fallback={null}>
          <GuideOverlay
            language={language}
            onClose={() => {
              setShowGuide(false);
              localStorage.setItem('ivision-guide-shown', 'true');
            }}
          />
        </Suspense>
      )}

      <PolicyModal isOpen={!!policyType} onClose={() => setPolicyType(null)} type={policyType || 'privacy'} language={language} />
      
      <div 
        className={`iv-site-frame relative z-10 flex flex-col min-h-screen transition-all duration-700 ${currentView === 'home' ? 'iv-site-frame-home' : ''} ${isLoading ? 'opacity-0' : 'opacity-100'} ${(showLangSelector || policyType) ? 'filter blur-md' : ''}`}
      >
        <Header 
          translations={t.header} 
          theme={theme}
          onToggleTheme={toggleTheme}
          language={language}
          forceScrolled={currentView !== 'home'}
        />
        
        <main className="flex-grow">
          <div key={currentView + currentSlug} className={`iv-page-enter iv-page-${currentView}`}>
            {renderContent()}
          </div>
        </main>

        <Footer translations={t.footer} onOpenPolicy={(type) => setPolicyType(type)} />
      </div>

      {!isLoading && !showLangSelector && !policyType && currentView !== 'quote' && (
        <MobileConversionBar language={language} />
      )}
    </div>
  );
};

export default App;
