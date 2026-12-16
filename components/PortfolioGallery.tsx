import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, X } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import type { Language } from '../lib/translations';

interface Project {
  id: number;
  name: string;
  sector: { fr: string; en: string; ar: string };
  summary: string;
  media: string;
  website: string;
}

interface ReelProject {
  id: string;
  type: Record<Language, string>;
  context: Record<Language, string>;
  title: Record<Language, string>;
}

const projects: Project[] = [
  { id: 1, name: 'DC16 X WYN', sector: { fr: 'E-commerce · streetwear', en: 'E-commerce · streetwear', ar: 'تجارة إلكترونية · ستريت وير' }, summary: 'Une boutique pensée autour du produit et de la culture streetwear.', media: '/images/project-dc16.webp', website: 'https://dc16.shop/' },
  { id: 2, name: 'MoveSmart', sector: { fr: 'Immobilier · Dubai', en: 'Real Estate · Dubai', ar: 'عقارات · دبي' }, summary: 'Une expérience premium pour présenter les opportunités aux Émirats.', media: '/images/project-movesmart.webp', website: 'https://movesmart-ecru.vercel.app/' },
  { id: 3, name: 'Fidali', sector: { fr: 'SaaS · fidélité digitale', en: 'SaaS · digital loyalty', ar: 'منتج رقمي · ولاء الزبائن' }, summary: 'Un produit digital clair pour transformer la fidélité des commerçants.', media: '/images/project-fidali.webp', website: 'https://fidali.vercel.app/' },
  { id: 4, name: 'White Aura', sector: { fr: 'Cosmétiques · e-commerce', en: 'Cosmetics · e-commerce', ar: 'تجميل · متجر إلكتروني' }, summary: 'Une boutique beauté immersive pour une marque premium.', media: '/images/project-white-aura.webp', website: 'https://white-aura.vercel.app/' },
];

// Ces extraits et leurs aperçus sont déjà utilisés dans le portfolio vidéo public.
const reels: ReelProject[] = [
  {
    id: '1Av_YYq_H8Ur0CbyGiyg6B0N1EDx2ZJA-',
    type: { fr: 'Spot Ads', en: 'Ad spot', ar: 'إعلان' },
    context: { fr: 'Agence iVISION · Spot officiel', en: 'iVISION Agency · Brand spot', ar: 'وكالة iVISION · إعلان تعريفي' },
    title: { fr: 'iVISION Ads — Présentation', en: 'iVISION Ads — Introduction', ar: 'iVISION Ads — تقديم' },
  },
  {
    id: '1xs1u7YaUMqrtLxdnnz9N-sUnH1U3eC6p',
    type: { fr: 'Vidéo', en: 'Video', ar: 'فيديو' },
    context: { fr: 'Extrait vidéo · 00:28', en: 'Video clip · 00:28', ar: 'مقطع فيديو · 00:28' },
    title: { fr: 'Vidéo 1011', en: 'Video 1011', ar: 'فيديو 1011' },
  },
  {
    id: '1xwmqUfxhQ_lj8NC7X98P2fcssiHR7k4j',
    type: { fr: 'Présentation', en: 'Brand story', ar: 'تقديم' },
    context: { fr: 'Brand content · La Payette', en: 'Brand content · La Payette', ar: 'محتوى العلامة · La Payette' },
    title: { fr: 'La Payette — Présentation vidéo', en: 'La Payette — Brand video', ar: 'La Payette — فيديو تعريفي' },
  },
  {
    id: '1hLdRrKt3u7QeYoDZNiHGBg_jvzxZz4dp',
    type: { fr: 'Vidéo', en: 'Video', ar: 'فيديو' },
    context: { fr: 'Extrait vidéo · 00:30', en: 'Video clip · 00:30', ar: 'مقطع فيديو · 00:30' },
    title: { fr: 'Vidéo 0926 (2)', en: 'Video 0926 (2)', ar: 'فيديو 0926 (2)' },
  },
];

const copy: Record<Language, {
  label: string;
  heading: string;
  accent: string;
  intro: string;
  siteLabel: string;
  siteTitle: string;
  siteBody: string;
  siteLink: string;
  visitSite: string;
  previousSites: string;
  nextSites: string;
  videoLabel: string;
  videoTitle: string;
  videoBody: string;
  videoLink: string;
  play: string;
  closeVideo: string;
  openVideo: string;
  openSite: string;
  quote: string;
  previousVideos: string;
  nextVideos: string;
}> = {
  fr: {
    label: 'PORTFOLIO SÉLECTIONNÉ',
    heading: 'Web & vidéo',
    accent: 'en mouvement.',
    intro: 'Deux univers créatifs réunis dans un même aperçu.',
    siteLabel: 'SITES WEB',
    siteTitle: 'Des sites qui bougent.',
    siteBody: 'Boutiques, sites vitrines et produits numériques pensés autour de chaque projet.',
    siteLink: 'Voir tous les sites',
    visitSite: 'Voir le site',
    previousSites: 'Sites précédents',
    nextSites: 'Sites suivants',
    videoLabel: 'VIDÉOS PORTFOLIO',
    videoTitle: 'Quelques créations à découvrir.',
    videoBody: 'Spots, présentations de marque et Reels réalisés par le studio iVISION.',
    videoLink: 'Voir toutes les vidéos',
    play: 'Lire la vidéo',
    closeVideo: 'Fermer la vidéo',
    openVideo: 'Ouvrir la vidéo dans un nouvel onglet',
    openSite: 'Ouvrir le site dans un nouvel onglet',
    quote: 'Parler de mon projet',
    previousVideos: 'Vidéos précédentes',
    nextVideos: 'Vidéos suivantes',
  },
  en: {
    label: 'SELECTED PORTFOLIO',
    heading: 'Web & video',
    accent: 'in motion.',
    intro: 'Two creative worlds, brought together in one preview.',
    siteLabel: 'WEBSITES',
    siteTitle: 'Websites that move.',
    siteBody: 'Shops, business websites and digital products shaped around each project.',
    siteLink: 'Explore all websites',
    visitSite: 'Visit site',
    previousSites: 'Previous websites',
    nextSites: 'Next websites',
    videoLabel: 'VIDEO PORTFOLIO',
    videoTitle: 'A few projects to explore.',
    videoBody: 'Brand spots, introductions and Reels created by the iVISION studio.',
    videoLink: 'Explore all videos',
    play: 'Play video',
    closeVideo: 'Close video',
    openVideo: 'Open video in a new tab',
    openSite: 'Open website in a new tab',
    quote: 'Tell us about your project',
    previousVideos: 'Previous videos',
    nextVideos: 'Next videos',
  },
  ar: {
    label: 'نماذج مختارة من أعمالنا',
    heading: 'المواقع والفيديو',
    accent: 'في حركة.',
    intro: 'عالم المواقع وعالم الفيديو، في عرض واحد.',
    siteLabel: 'مواقع إلكترونية',
    siteTitle: 'مواقع تتحرك.',
    siteBody: 'متاجر ومواقع تعريفية ومنتجات رقمية مصممة بما يناسب كل مشروع.',
    siteLink: 'استكشف جميع المواقع',
    visitSite: 'زيارة الموقع',
    previousSites: 'المواقع السابقة',
    nextSites: 'المواقع التالية',
    videoLabel: 'أعمال الفيديو',
    videoTitle: 'نماذج فيديو لاكتشافها.',
    videoBody: 'إعلانات ومقاطع تعريفية وريلز من إنتاج استوديو iVISION.',
    videoLink: 'استكشف جميع الفيديوهات',
    play: 'شاهد الفيديو',
    closeVideo: 'إغلاق الفيديو',
    openVideo: 'فتح الفيديو في نافذة جديدة',
    openSite: 'فتح الموقع في نافذة جديدة',
    quote: 'لنتحدث عن مشروعي',
    previousVideos: 'الفيديوهات السابقة',
    nextVideos: 'الفيديوهات التالية',
  },
};

interface PortfolioGalleryProps { language: Language }

const PortfolioGallery: React.FC<PortfolioGalleryProps> = ({ language }) => {
  const t = copy[language];
  const ref = useRef<HTMLElement>(null);
  const siteRailRef = useRef<HTMLDivElement>(null);
  const videoRailRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  useEffect(() => {
    trackEvent('view_portfolio', { projects: projects.map((project) => project.name).join(', ') });
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setVisible(true); }, { threshold: .05 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const thumbnails = ref.current?.querySelectorAll<HTMLImageElement>('.iv-work-video-stage > img');
    if (!thumbnails) return;

    const markUnavailable = (image: HTMLImageElement) => image.parentElement?.classList.add('is-thumbnail-unavailable');
    const handleError = (event: Event) => {
      if (event.currentTarget instanceof HTMLImageElement) markUnavailable(event.currentTarget);
    };

    thumbnails.forEach((image) => {
      if (image.complete && image.naturalWidth === 0) markUnavailable(image);
      image.addEventListener('error', handleError);
    });

    return () => thumbnails.forEach((image) => image.removeEventListener('error', handleError));
  }, []);

  const scrollRail = (rail: HTMLDivElement | null, selector: string, direction: -1 | 1) => {
    if (!rail) return;
    const firstCard = rail.querySelector<HTMLElement>(selector);
    const step = (firstCard?.offsetWidth || rail.clientWidth * .6) + 16;
    rail.scrollBy({
      left: direction * step,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  const scrollSites = (direction: -1 | 1) => scrollRail(siteRailRef.current, '.iv-work-site-card', direction);
  const scrollVideos = (direction: -1 | 1) => scrollRail(videoRailRef.current, '.iv-work-video-card', direction);

  const startVideo = (video: ReelProject) => {
    setPlayingVideoId(video.id);
    trackEvent('play_portfolio_video', { title: video.title[language] });
  };

  return (
    <section
      ref={ref}
      id="etudes-de-cas"
      className={`iv-work-scene iv-work-dual-scene ${visible ? 'is-visible' : ''}`}
      aria-labelledby="iv-home-portfolio-title"
    >
      <span id="projets-clients" className="iv-home-anchor-alias" aria-hidden="true" />
      <div className="iv-work-dual-inner">
        <header className="iv-work-dual-heading">
          <div>
            <span className="iv-work-dual-eyebrow"><i aria-hidden="true" />{t.label}</span>
            <h2 id="iv-home-portfolio-title">{t.heading} <em>{t.accent}</em></h2>
          </div>
          <div className="iv-work-dual-intro">
            <p>{t.intro}</p>
            <a href="/#rappel" className="iv-work-secondary-cta">{t.quote} <ArrowUpRight aria-hidden="true" size={16} /></a>
          </div>
        </header>

        <div className="iv-work-dual-panels">
          <article className="iv-work-dual-panel iv-work-dual-panel-sites" aria-labelledby="iv-home-sites-title">
            <header className="iv-work-panel-heading">
              <div>
                <span className="iv-work-panel-eyebrow">{t.siteLabel}</span>
                <h3 id="iv-home-sites-title">{t.siteTitle}</h3>
                <p>{t.siteBody}</p>
              </div>
              <a className="iv-work-panel-link" href="/portfolio-sites-web-algerie.html">
                <span>{t.siteLink}</span><ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </header>

            <div className="iv-work-site-rail-wrap">
              <div className="iv-work-site-grid" ref={siteRailRef} role="region" tabIndex={0} dir="ltr" aria-label={t.siteLabel}>
                {projects.map((project) => (
                  <a
                    key={project.id}
                    className="iv-work-site-card"
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} — ${t.openSite}`}
                    onClick={() => trackEvent('view_project', { project: project.name })}
                  >
                    <span className="iv-work-site-image">
                      <span className="iv-work-site-browserbar" aria-hidden="true">
                        <span className="iv-work-site-browser-dots"><i /><i /><i /></span>
                        <span className="iv-work-site-browser-url">{new URL(project.website).hostname.replace(/^www\./, '')}</span>
                        <ArrowUpRight aria-hidden="true" size={12} />
                      </span>
                      <img src={project.media} alt={`${project.name} — aperçu du site`} loading="lazy" decoding="async" />
                      <span className="iv-work-site-open" aria-hidden="true"><ArrowUpRight size={17} /></span>
                    </span>
                    <span className="iv-work-site-meta" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                      <span className="iv-work-site-meta-copy">
                        <span className="iv-work-site-index">{String(project.id).padStart(2, '0')} / 04</span>
                        <strong>{project.name}</strong>
                        <span className="iv-work-site-sector">{project.sector[language]}</span>
                      </span>
                      <span className="iv-work-site-visit">{t.visitSite}<ArrowUpRight aria-hidden="true" size={15} /></span>
                    </span>
                  </a>
                ))}
              </div>
              <div className="iv-work-site-controls" dir="ltr">
                <button type="button" onClick={() => scrollSites(-1)} aria-label={t.previousSites}><ArrowLeft aria-hidden="true" size={17} /></button>
                <button type="button" onClick={() => scrollSites(1)} aria-label={t.nextSites}><ArrowRight aria-hidden="true" size={17} /></button>
              </div>
            </div>
          </article>

          <article className="iv-work-dual-panel iv-work-dual-panel-videos" aria-labelledby="iv-home-videos-title">
            <header className="iv-work-panel-heading">
              <div>
                <span className="iv-work-panel-eyebrow">{t.videoLabel}</span>
                <h3 id="iv-home-videos-title">{t.videoTitle}</h3>
                <p>{t.videoBody}</p>
              </div>
              <a className="iv-work-panel-link" href="/portfolio-social-media-algerie.html#videos">
                <span>{t.videoLink}</span><ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </header>

            <div className="iv-work-video-rail-wrap">
              <div className="iv-work-video-rail" ref={videoRailRef} dir="ltr" aria-label={t.videoLabel}>
                {reels.map((video) => (
                  <article className="iv-work-video-card" key={video.id}>
                    <div className="iv-work-video-stage">
                      {playingVideoId === video.id ? (
                        <>
                          <iframe
                            src={`https://drive.google.com/file/d/${video.id}/preview`}
                            title={video.title[language]}
                            allow="autoplay; fullscreen"
                            allowFullScreen
                          />
                          <button type="button" className="iv-work-video-close" onClick={() => setPlayingVideoId(null)} aria-label={t.closeVideo}>
                            <X aria-hidden="true" size={17} />
                          </button>
                        </>
                      ) : (
                        <>
                          <img
                            src={`https://drive.google.com/thumbnail?id=${video.id}&sz=w800`}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            onError={(event) => event.currentTarget.parentElement?.classList.add('is-thumbnail-unavailable')}
                          />
                          <span className="iv-work-video-fallback" aria-hidden="true" />
                          <span className="iv-work-video-badge">{video.type[language]}</span>
                          <button
                            type="button"
                            className="iv-work-video-play"
                            onClick={() => startVideo(video)}
                            aria-label={`${t.play} — ${video.title[language]}`}
                          >
                            <span className="iv-work-video-play-icon"><Play aria-hidden="true" size={17} fill="currentColor" /></span>
                            <span className="iv-work-video-play-label">{t.play}</span>
                          </button>
                        </>
                      )}
                    </div>
                    <div className="iv-work-video-meta">
                      <span>{video.context[language]}</span>
                      <strong>{video.title[language]}</strong>
                      <a href={`https://drive.google.com/file/d/${video.id}/view`} target="_blank" rel="noopener noreferrer" aria-label={`${t.openVideo} — ${video.title[language]}`}>
                        {language === 'ar' ? 'فتح' : language === 'en' ? 'Open' : 'Ouvrir'} <ArrowUpRight aria-hidden="true" size={13} />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
              <div className="iv-work-video-controls" dir="ltr">
                <button type="button" onClick={() => scrollVideos(-1)} aria-label={t.previousVideos}><ArrowLeft aria-hidden="true" size={17} /></button>
                <button type="button" onClick={() => scrollVideos(1)} aria-label={t.nextVideos}><ArrowRight aria-hidden="true" size={17} /></button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default PortfolioGallery;
