import React, { useEffect, useState, useRef } from 'react';
import { Language } from '../lib/translations';
import { getScrollBehavior } from '../lib/scroll';

interface HeaderProps {
  translations: {
    links: string[];
    cta: string;
  };
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  language: Language;
  forceScrolled?: boolean;
}

type DropdownKey = 'services' | 'portfolio' | 'pages' | null;

const Header: React.FC<HeaderProps> = ({
  translations,
  language,
  forceScrolled = false,
}) => {
  const [scrolled, setScrolled] = useState(forceScrolled);
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<DropdownKey>(null);
  const [mobileSection, setMobileSection] = useState<DropdownKey>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const isAr = language === 'ar';
  const navLabels = {
    home: translations.links[0],
    about: language === 'en' ? 'About us' : translations.links[1],
    services: translations.links[2],
    projects: isAr ? 'المشاريع' : language === 'en' ? 'Projects' : 'Projets',
    pages: isAr ? 'الصفحات' : 'Pages',
    testimonials: isAr ? 'آراء العملاء' : language === 'en' ? 'Reviews' : 'Avis',
    blog: translations.links[5],
    contact: translations.links[6],
  };

  useEffect(() => {
    const onScroll = () => setScrolled(forceScrolled || window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [forceScrolled]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    document.body.classList.toggle('iv-menu-open', open);
    if (!open) {
      setMobileSection(null);
    }
    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('iv-menu-open');
    };
  }, [open]);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveDropdown(null);
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const openDropdown = (key: DropdownKey) => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveDropdown(key);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = window.setTimeout(() => {
      setActiveDropdown(null);
    }, 160);
  };

  const toggleDropdown = (key: Exclude<DropdownKey, null>) => {
    setActiveDropdown((prev) => (prev === key ? null : key));
  };

  const navigateToSection = (href: string) => {
    setOpen(false);
    setActiveDropdown(null);
    if (href.startsWith('/')) {
      window.location.href = href;
      return;
    }
    const targetSelector = href === '#work' ? '#etudes-de-cas' : href;
    const scrollToTarget = (attempt = 0) => {
      if (targetSelector === '#home' || targetSelector === '#accueil') {
        window.scrollTo({ top: 0, behavior: getScrollBehavior() });
        return;
      }
      const el = document.querySelector(targetSelector);
      if (el) {
        el.scrollIntoView({ behavior: getScrollBehavior() });
      } else if (attempt < 5) {
        window.setTimeout(() => scrollToTarget(attempt + 1), 120);
      }
    };
    const currentHash = window.location.hash;
    const isSubRoute = currentHash.startsWith('#/') && currentHash !== '#/';
    if (isSubRoute) {
      window.location.hash = '/';
      window.setTimeout(scrollToTarget, 160);
      window.setTimeout(scrollToTarget, 420);
      return;
    }
    window.setTimeout(scrollToTarget, 40);
  };

  const serviceColumns = isAr
    ? [
        {
          heading: '01 / الاستراتيجية والاستحواذ',
          items: [
            {
              title: 'التسويق الرقمي 360°',
              desc: 'استراتيجية الحضور، التموقع وخطة القنوات في الجزائر',
              href: '/agence-marketing-digital-algerie.html',
              tag: 'STRATÉGIE',
            },
            {
              title: 'إعلانات Meta & Google Ads',
              desc: 'حملات ممولة مرتبطة بصفحات هبوط وقياس الطلبات',
              href: '/publicite-meta-google-ads-algerie.html',
              tag: 'ADS',
            },
            {
              title: 'دليل SEO أو Google & Meta Ads',
              desc: 'مقارنة عملية لاختيار القناة الأنسب لميزانيتك',
              href: '/choisir-seo-google-ads-meta-algerie.html',
              tag: 'GUIDE SEO',
            },
          ],
        },
        {
          heading: '02 / صناعة المحتوى والتواصل',
          items: [
            {
              title: 'صناعة المحتوى والاستوديو',
              desc: 'إخراج فني، فيديوهات Reels، تصوير ونصوص إعلانية',
              href: '/creation-contenu-algerie.html',
              tag: 'STUDIO',
            },
            {
              title: 'معرض أعمال التواصل الاجتماعي',
              desc: 'صيغ النشر، التصاميم والفيديوهات القصيرة',
              href: '/portfolio-social-media-algerie.html',
              tag: 'SOCIAL',
            },
            {
              title: 'One Offer',
              desc: 'باقة شهرية للمحتوى',
              href: '/one-offer.html',
              tag: 'ONE OFFER',
            },
            {
              title: 'مرافقة مراكز التدريب والمدارس',
              desc: 'حلول مخصصة لملء الأفواج واستقطاب المسجلين',
              href: '/#/centres',
              tag: 'ACADÉMIQ',
            },
          ],
        },
        {
          heading: '03 / مواقع الويب والتحويل',
          items: [
            {
              title: 'إنشاء وتطوير مواقع الويب',
              desc: 'مواقع تعريفية، متاجر إلكترونية وتجديد مواقع',
              href: '/creation-site-web-algerie.html',
              tag: 'SITES WEB',
            },
            {
              title: 'معرض مواقع الويب المنجزة',
              desc: 'تصفح 8 مشاريع ويب ومتاجر إلكترونية مباشرة',
              href: '/portfolio-sites-web-algerie.html',
              tag: 'PORTFOLIO',
            },
            {
              title: 'طلب عرض سعر خاص بموقع ويب',
              desc: 'استمارة مخصصة لمشاريع الويب بدون التزام إعلاني',
              href: '/#/devis?service=site-web',
              tag: 'DEVIS WEB',
            },
          ],
        },
      ]
    : [
        {
          heading: '01 / STRATÉGIE & ACQUISITION',
          items: [
            {
              title: 'Marketing Digital 360°',
              desc: 'Positionnement, plan d’action multicanal & suivi en Algérie',
              href: '/agence-marketing-digital-algerie.html',
              tag: 'STRATÉGIE',
            },
            {
              title: 'Publicité Meta & Google Ads',
              desc: 'Campagnes sponsorisées, créas & génération de demandes',
              href: '/publicite-meta-google-ads-algerie.html',
              tag: 'ADS',
            },
            {
              title: 'Guide SEO vs Google & Meta Ads',
              desc: 'Comparatif clair pour prioriser vos investissements',
              href: '/choisir-seo-google-ads-meta-algerie.html',
              tag: 'GUIDE SEO',
            },
          ],
        },
        {
          heading: '02 / CRÉATION & RÉSEAUX SOCIAUX',
          items: [
            {
              title: 'Création de contenu & studio',
              desc: 'Direction artistique, vidéos courtes, visuels de marque et rédaction',
              href: '/creation-contenu-algerie.html',
              tag: 'STUDIO',
            },
            {
              title: 'Créations pour les réseaux sociaux',
              desc: 'Formats éditoriaux, vidéos courtes et univers de marque',
              href: '/portfolio-social-media-algerie.html',
              tag: 'RÉSEAUX',
            },
            {
              title: 'One Offer',
              desc: language === 'en'
                ? 'A monthly content package'
                : 'Une formule mensuelle de contenu',
              href: '/one-offer.html',
              tag: 'ONE OFFER',
            },
            {
              title: 'Offre Centres de Formation',
              desc: 'Système d’acquisition dédié aux écoles & instituts',
              href: '/#/centres',
              tag: 'ACADÉMIQ',
            },
          ],
        },
        {
          heading: '03 / SITES WEB & EXPÉRIENCE',
          items: [
            {
              title: 'Création de Sites Web',
              desc: 'Sites vitrines, boutiques e-commerce & refonte SEO',
              href: '/creation-site-web-algerie.html',
              tag: 'SITES WEB',
            },
            {
              title: 'Sites web réalisés',
              desc: 'Sites vitrines, boutiques en ligne et produits numériques',
              href: '/portfolio-sites-web-algerie.html',
              tag: 'SITES',
            },
            {
              title: 'Devis pour un site web',
              desc: 'Formulaire dédié aux sites web sans budget pub imposé',
              href: '/#/devis?service=site-web',
              tag: 'DEVIS WEB',
            },
          ],
        },
      ];

  const portfolioItems = isAr
    ? [
        {
          num: '01',
          title: 'معرض مواقع الويب',
          desc: 'متاجر إلكترونية، مواقع تعريفية ومنتجات رقمية (8 مشاريع)',
          href: '/portfolio-sites-web-algerie.html',
        },
        {
          num: '02',
          title: 'معرض التواصل الاجتماعي',
          desc: 'مختارات المحتوى البصري، Reels وإدارة العلامات',
          href: '/portfolio-social-media-algerie.html',
        },
        {
          num: '03',
          title: 'مختارات الصفحة الرئيسية',
          desc: 'استعراض تفاعلي لأهم المشاريع على الرئيسية',
          href: '#work',
        },
        {
          num: '04',
          title: 'العملاء والمشاريع',
          desc: 'علامات ومشاريع ويب مختارة من iVISION',
          href: '#projets-clients',
        },
        {
          num: '05',
          title: 'مجالات خبرتنا',
          desc: 'التصميم والتسويق والمحتوى والتطوير',
          href: '#secteurs',
        },
        {
          num: '06',
          title: 'منهجية العمل',
          desc: 'من الاكتشاف إلى الإطلاق والمتابعة',
          href: '#processus',
        },
      ]
    : [
        {
          num: '01',
            title: 'Sites web réalisés',
            desc: 'Boutiques en ligne, sites vitrines et produits numériques',
          href: '/portfolio-sites-web-algerie.html',
        },
        {
          num: '02',
            title: 'Créations pour les réseaux sociaux',
            desc: 'Visuels, vidéos courtes et direction artistique',
          href: '/portfolio-social-media-algerie.html',
        },
        {
          num: '03',
          title: 'Études de cas (Accueil)',
          desc: 'Parcourir la galerie interactive sur la page d’accueil',
          href: '#work',
        },
        {
          num: '04',
          title: 'Clients & projets',
          desc: 'Une sélection de marques et de projets iVISION',
          href: '#projets-clients',
        },
        {
          num: '05',
          title: 'Nos expertises',
          desc: 'Design, marketing, contenu et développement',
          href: '#secteurs',
        },
        {
          num: '06',
          title: 'Notre méthode',
          desc: 'Du cadrage au lancement et au suivi',
          href: '#processus',
        },
      ];

  const toolsItems = isAr
    ? [
        {
          num: '01',
          title: 'التشخيص الرقمي (Digital Score)',
          desc: 'قيّم نضج حضورك الرقمي من 100 في 60 ثانية',
          href: '/#/outils?tool=diagnostic',
        },
        {
          num: '02',
          title: 'حاسبة الفرص الضائعة',
          desc: 'احسب الزوار والطلبات المهدرة بسبب بطء الموقع بالدينار',
          href: '/#/outils?tool=pertes',
        },
        {
          num: '03',
          title: 'فحص SEO المجاني (الجزائر)',
          desc: 'قائمة فحص شاملة لجاهزية موقعك على محرك جوجل',
          href: '/#/outils?tool=audit-seo',
        },
        {
          num: '04',
          title: 'مصمم ومحاكي الموقع الإلكتروني',
          desc: 'اختر الصيغة والصفحات الأنسب لمشروعك القادم',
          href: '/#/outils?tool=simulateur-web',
        },
        {
          num: '05',
          title: 'حاسبة عرض السعر الفورية',
          desc: 'كوّن أقطاب مشروعك وأرسل الملخص مباشرة للفريق',
          href: '/#/outils?tool=calculateur',
        },
      ]
    : [
        {
          num: '01',
          title: 'Diagnostic Digital Score',
          desc: 'Évaluez votre maturité digitale sur 100 en 60 secondes',
          href: '/#/outils?tool=diagnostic',
        },
        {
          num: '02',
          title: 'Compteur de Pertes & Trafic',
          desc: 'Simulez les demandes et le CA manqués avec un site lent',
          href: '/#/outils?tool=pertes',
        },
        {
          num: '03',
          title: 'Audit SEO Gratuit',
          desc: 'Vérifiez les 8 piliers de visibilité Google en Algérie',
          href: '/#/outils?tool=audit-seo',
        },
        {
          num: '04',
          title: 'Simulateur de Site Web',
          desc: 'Trouvez l’architecture et le format adaptés à votre cible',
          href: '/#/outils?tool=simulateur-web',
        },
        {
          num: '05',
          title: 'Calculateur de Devis',
          desc: 'Configurez vos pôles sur mesure avant chiffrage',
          href: '/#/outils?tool=calculateur',
        },
      ];

  const pagesItems = [
    ...toolsItems,
    {
      num: '06',
      title: isAr ? 'الأسئلة المتكررة' : language === 'en' ? 'Frequently asked questions' : 'Questions fréquentes',
      desc: isAr ? 'تفاصيل العرض وطريقة العمل' : language === 'en' ? 'Offer details and how we work' : 'Les détails de l’offre et notre méthode',
      href: '#faq',
    },
    {
      num: '07',
      title: navLabels.blog,
      desc: isAr
        ? 'مقالات ونصائح حول التسويق الرقمي في الجزائر'
        : language === 'en'
          ? 'Articles and insights on digital growth in Algeria'
          : 'Conseils et actualités autour du digital en Algérie',
      href: '/blog/',
    },
    {
      num: '08',
      title: translations.cta,
      desc: isAr
        ? 'شارك أولويات نشاطك مع فريق iVISION'
        : language === 'en'
          ? 'Tell the iVISION team what matters most to your business'
          : 'Échangez avec l’équipe iVISION sur votre priorité',
      href: '#rappel',
    },
  ];

  const mobileServiceItems = isAr
    ? [
        {
          title: 'التسويق الرقمي 360°',
          desc: 'استراتيجية الحضور والقنوات في الجزائر',
          href: '/agence-marketing-digital-algerie.html',
          tag: 'STRATÉGIE',
        },
        {
          title: 'صناعة المحتوى والاستوديو',
          desc: 'إخراج فني، فيديوهات Reels وتصاميم',
          href: '/creation-contenu-algerie.html',
          tag: 'STUDIO',
        },
        {
          title: 'One Offer',
          desc: 'باقة شهرية للمحتوى',
          href: '/one-offer.html',
          tag: 'ONE OFFER',
        },
        {
          title: 'إعلانات Meta & Google Ads',
          desc: 'حملات ممولة وقياس التحويلات',
          href: '/publicite-meta-google-ads-algerie.html',
          tag: 'ADS',
        },
        {
          title: 'إنشاء وتطوير مواقع الويب',
          desc: 'مواقع تعريفية ومتاجر إلكترونية',
          href: '/creation-site-web-algerie.html',
          tag: 'SITES WEB',
        },
        {
          title: 'دليل SEO أو Google & Meta Ads',
          desc: 'مقارنة لاختيار القناة الأنسب لميزانيتك',
          href: '/choisir-seo-google-ads-meta-algerie.html',
          tag: 'GUIDE',
        },
        {
          title: 'مرافقة مراكز التدريب والمدارس',
          desc: 'حلول مخصصة لملء الأفواج واستقطاب المسجلين',
          href: '/#/centres',
          tag: 'ACADÉMIQ',
        },
      ]
    : [
        {
          title: 'Marketing Digital 360°',
          desc: 'Positionnement, plan multicanal & suivi',
          href: '/agence-marketing-digital-algerie.html',
          tag: 'STRATÉGIE',
        },
        {
          title: 'Création de Contenu & Studio',
          desc: 'Direction artistique, Reels & visuels',
          href: '/creation-contenu-algerie.html',
          tag: 'STUDIO',
        },
        {
          title: 'One Offer',
          desc: language === 'en'
            ? 'A monthly content package'
            : 'Une formule mensuelle de contenu',
          href: '/one-offer.html',
          tag: 'ONE OFFER',
        },
        {
          title: 'Publicité Meta & Google Ads',
          desc: 'Campagnes sponsorisées & génération de leads',
          href: '/publicite-meta-google-ads-algerie.html',
          tag: 'ADS',
        },
        {
          title: 'Création de Sites Web',
          desc: 'Sites vitrines, e-commerce & refonte SEO',
          href: '/creation-site-web-algerie.html',
          tag: 'SITES WEB',
        },
        {
          title: 'Guide SEO vs Ads',
          desc: 'Comparatif pour choisir le bon levier',
          href: '/choisir-seo-google-ads-meta-algerie.html',
          tag: 'GUIDE',
        },
        {
          title: 'Offre Centres de Formation',
          desc: 'Système d’acquisition dédié aux écoles',
          href: '/#/centres',
          tag: 'ACADÉMIQ',
        },
      ];

  return (
    <>
      <header className={`iv-header ${scrolled || open || activeDropdown ? 'is-scrolled' : ''}`}>
        <div className="iv-header-inner">
          <div className="iv-header-brand-group">
            <a
              href="#accueil"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('#accueil');
              }}
              className="iv-logo"
              aria-label="iVISION"
            >
              <img src="/images/ivision-brand/logo-ivision-slate.png" alt="iVISION" width={126} height={34} />
            </a>

          </div>

          <nav
            ref={navRef}
            className="iv-nav"
            aria-label={isAr ? 'التنقل الرئيسي' : 'Navigation principale'}
          >
            <a
              href="#accueil"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('#accueil');
              }}
            >
              {navLabels.home}
            </a>

            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('#about');
              }}
            >
              {navLabels.about}
            </a>

            {/* MENU DÉROULANT : PORTFOLIO */}
            <div
              className={`iv-nav-item has-dropdown ${activeDropdown === 'portfolio' ? 'is-open' : ''}`}
              onMouseEnter={() => openDropdown('portfolio')}
              onMouseLeave={scheduleCloseDropdown}
            >
              <button
                type="button"
                className="iv-nav-trigger"
                aria-expanded={activeDropdown === 'portfolio'}
                onClick={() => toggleDropdown('portfolio')}
              >
                <span>{navLabels.projects}</span>
                <i className="iv-caret" aria-hidden="true">⌄</i>
              </button>

              <div className="iv-dropdown iv-dropdown-list" role="region" aria-label={navLabels.projects}>
                <span className="iv-mega-heading">
                  {isAr
                    ? 'أعمالنا ومشاريعنا المعروضة'
                    : language === 'en'
                      ? 'SELECTED iVISION PROJECTS'
                      : 'SÉLECTION DE RÉALISATIONS iVISION'}
                </span>
                <div className="iv-mega-list">
                  {portfolioItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="iv-dropdown-link"
                      onClick={(e) => {
                        if (item.href.startsWith('#')) {
                          e.preventDefault();
                          navigateToSection(item.href);
                        } else {
                          setActiveDropdown(null);
                        }
                      }}
                    >
                      <div className="iv-dropdown-link-top">
                        <strong>{item.title}</strong>
                        <em>{item.num}</em>
                      </div>
                      <span>{item.desc}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* MENU DÉROULANT : SERVICES (MEGA-MENU 3 COLONNES) */}
            <div
              className={`iv-nav-item has-dropdown ${activeDropdown === 'services' ? 'is-open' : ''}`}
              onMouseEnter={() => openDropdown('services')}
              onMouseLeave={scheduleCloseDropdown}
            >
              <button
                type="button"
                className="iv-nav-trigger"
                aria-expanded={activeDropdown === 'services'}
                onClick={() => toggleDropdown('services')}
              >
                <span>{navLabels.services}</span>
                <i className="iv-caret" aria-hidden="true">⌄</i>
              </button>

              <div className="iv-dropdown iv-dropdown-mega" role="region" aria-label={navLabels.services}>
                <div className="iv-mega-grid">
                  {serviceColumns.map((col) => (
                    <div key={col.heading} className="iv-mega-col">
                      <span className="iv-mega-heading">{col.heading}</span>
                      <div className="iv-mega-list">
                        {col.items.map((item) => (
                          <a
                            key={item.href}
                            href={item.href}
                            className="iv-dropdown-link"
                            onClick={() => setActiveDropdown(null)}
                          >
                            <div className="iv-dropdown-link-top">
                              <strong>{item.title}</strong>
                              <em>{item.tag}</em>
                            </div>
                            <span>{item.desc}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="iv-dropdown-footer">
                  <span>
                    {isAr
                      ? 'كل مشروع يبدأ بتشخيص واضح لأهدافك في السوق الجزائري.'
                      : 'Chaque accompagnement est calibré sur mesure pour le marché algérien.'}
                  </span>
                  <a href="#services" onClick={(e) => { e.preventDefault(); navigateToSection('#services'); }}>
                    {isAr ? 'استعراض جميع الخدمات ↓' : 'Voir le résumé des services ↓'}
                  </a>
                </div>
              </div>
            </div>

            {/* MENU DÉROULANT : PAGES & RESSOURCES */}
            <div
              className={`iv-nav-item has-dropdown ${activeDropdown === 'pages' ? 'is-open' : ''}`}
              onMouseEnter={() => openDropdown('pages')}
              onMouseLeave={scheduleCloseDropdown}
            >
              <button
                type="button"
                className="iv-nav-trigger"
                aria-expanded={activeDropdown === 'pages'}
                onClick={() => toggleDropdown('pages')}
              >
                <span>{navLabels.pages}</span>
                <i className="iv-caret" aria-hidden="true">⌄</i>
              </button>

              <div className="iv-dropdown iv-dropdown-list iv-dropdown-pages" role="region" aria-label={navLabels.pages}>
                <span className="iv-mega-heading">
                  {isAr ? 'صفحات وموارد iVISION' : language === 'en' ? 'PAGES & RESOURCES' : 'PAGES & RESSOURCES'}
                </span>
                <div className="iv-mega-list">
                  {pagesItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="iv-dropdown-link"
                      onClick={(e) => {
                        if (item.href.startsWith('#')) {
                          e.preventDefault();
                          navigateToSection(item.href);
                        } else {
                          setActiveDropdown(null);
                        }
                      }}
                    >
                      <div className="iv-dropdown-link-top">
                        <strong>{item.title}</strong>
                        <em>{item.num}</em>
                      </div>
                      <span>{item.desc}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          <div className="iv-header-actions">
            <a
              className="iv-header-cta"
              href="#rappel"
              aria-label={isAr ? 'اطلب مكالمة من iVISION' : language === 'en' ? 'Request a call from iVISION' : 'Demander un rappel à iVISION'}
              onClick={(event) => { event.preventDefault(); navigateToSection('#rappel'); }}
            >
              <span>{translations.cta}</span>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                <path d="M4.5 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className={`iv-menu-button ${open ? 'is-open' : ''}`}
              aria-expanded={open}
              aria-label={
                open
                  ? isAr
                    ? 'إغلاق القائمة'
                    : 'Fermer le menu'
                  : isAr
                    ? 'فتح القائمة'
                    : 'Ouvrir le menu'
              }
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`iv-mobile-backdrop ${open ? 'is-open' : ''}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <div className={`iv-mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav className="iv-mobile-nav" aria-label={isAr ? 'قائمة الهاتف' : 'Navigation mobile'}>
          <a
            href="#accueil"
            className="iv-mobile-row"
            onClick={(e) => {
              e.preventDefault();
              navigateToSection('#accueil');
            }}
          >
            <span>{navLabels.home}</span>
          </a>

          <a
            href="#about"
            className="iv-mobile-row"
            onClick={(e) => {
              e.preventDefault();
              navigateToSection('#about');
            }}
          >
            <span>{navLabels.about}</span>
          </a>

          {/* ACCORDÉON MOBILE : SERVICES */}
          <div className={`iv-mobile-group ${mobileSection === 'services' ? 'is-open' : ''}`}>
            <button
              type="button"
              className="iv-mobile-row iv-mobile-accordion-btn"
              aria-expanded={mobileSection === 'services'}
              onClick={() => setMobileSection((prev) => (prev === 'services' ? null : 'services'))}
            >
              <span>{navLabels.services}</span>
              <i className="iv-caret" aria-hidden="true">⌄</i>
            </button>
            {mobileSection === 'services' && (
              <div className="iv-mobile-sublist">
                {mobileServiceItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="iv-mobile-sublink"
                    onClick={() => setOpen(false)}
                  >
                    <div className="iv-mobile-sublink-top">
                      <strong>{item.title}</strong>
                      <em>{item.tag}</em>
                    </div>
                    <small>{item.desc}</small>
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* ACCORDÉON MOBILE : PORTFOLIO */}
          <div className={`iv-mobile-group ${mobileSection === 'portfolio' ? 'is-open' : ''}`}>
            <button
              type="button"
              className="iv-mobile-row iv-mobile-accordion-btn"
              aria-expanded={mobileSection === 'portfolio'}
              onClick={() => setMobileSection((prev) => (prev === 'portfolio' ? null : 'portfolio'))}
            >
              <span>{navLabels.projects}</span>
              <i className="iv-caret" aria-hidden="true">⌄</i>
            </button>
            {mobileSection === 'portfolio' && (
              <div className="iv-mobile-sublist">
                {portfolioItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="iv-mobile-sublink"
                    onClick={(e) => {
                      if (item.href.startsWith('#')) {
                        e.preventDefault();
                        navigateToSection(item.href);
                      } else {
                        setOpen(false);
                      }
                    }}
                  >
                    <div className="iv-mobile-sublink-top">
                      <strong>{item.title}</strong>
                      <em>{item.num}</em>
                    </div>
                    <small>{item.desc}</small>
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* ACCORDÉON MOBILE : PAGES & RESSOURCES */}
          <div className={`iv-mobile-group ${mobileSection === 'pages' ? 'is-open' : ''}`}>
            <button
              type="button"
              className="iv-mobile-row iv-mobile-accordion-btn"
              aria-expanded={mobileSection === 'pages'}
              onClick={() => setMobileSection((prev) => (prev === 'pages' ? null : 'pages'))}
            >
              <span>{navLabels.pages}</span>
              <i className="iv-caret" aria-hidden="true">⌄</i>
            </button>
            {mobileSection === 'pages' && (
              <div className="iv-mobile-sublist">
                {pagesItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="iv-mobile-sublink"
                    onClick={(e) => {
                      if (item.href.startsWith('#')) {
                        e.preventDefault();
                        navigateToSection(item.href);
                      } else {
                        setOpen(false);
                      }
                    }}
                  >
                    <div className="iv-mobile-sublink-top">
                      <strong>{item.title}</strong>
                      <em>{item.num}</em>
                    </div>
                    <small>{item.desc}</small>
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            className="iv-mobile-cta-btn"
            href="#rappel"
            aria-label={isAr ? 'اطلب مكالمة من iVISION' : language === 'en' ? 'Request a call from iVISION' : 'Demander un rappel à iVISION'}
            onClick={(event) => { event.preventDefault(); navigateToSection('#rappel'); }}
          >
            <span>{translations.cta}</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
              <path d="M4.5 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </nav>
      </div>
    </>
  );
};

export default Header;
