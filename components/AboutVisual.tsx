import React, { useEffect, useRef, useState } from 'react';
import type { Language } from '../lib/translations';
import { featuredWebProjects } from '../data/featured-projects';

interface AboutVisualProps { language: Language }

type FeatureCopy = { title: string; body: string; label: string; alt: string };

const copy: Record<Language, {
  eyebrow: string;
  kicker: string;
  title: string;
  body: string;
  teamAlt: string;
  teamLabel: string;
  projectCount: string;
  projectCountLabel: string;
  focusLabel: string;
  cards: [FeatureCopy, FeatureCopy];
}> = {
  fr: {
    eyebrow: 'POURQUOI IVISION ?',
    kicker: 'STRATÉGIE / CRÉATION / CROISSANCE',
    title: 'On relie les idées à vos objectifs.',
    body: 'Une idée forte, une image juste et des actions dont on peut suivre les effets : chaque projet commence par une direction claire.',
    teamAlt: 'L’équipe iVISION échange autour d’un projet créatif.',
    teamLabel: 'LE COLLECTIF iVISION',
    projectCount: String(featuredWebProjects.length).padStart(2, '0'),
    projectCountLabel: 'projets web à découvrir',
    focusLabel: 'Stratégie, contenu & expérience web',
    cards: [
      { title: 'Une marque qui se remarque.', body: 'Nous clarifions votre positionnement et créons une identité cohérente, reconnaissable et fidèle à votre activité.', label: 'BOUTIQUE EN LIGNE', alt: 'Mise en scène de création e-commerce.' },
      { title: 'Un digital pensé pour avancer.', body: 'Des contenus utiles et des parcours simples pour guider votre audience de la découverte jusqu’au contact.', label: 'CRÉATION DE CONTENU', alt: 'Mise en scène d’un projet de création de contenu.' },
    ],
  },
  en: {
    eyebrow: 'WHY IVISION?',
    kicker: 'STRATEGY / CREATIVE / GROWTH',
    title: 'We connect ideas to your goals.',
    body: 'A strong idea, a distinctive image and work you can track: every project starts with a clear direction.',
    teamAlt: 'The iVISION team discusses a creative project.',
    teamLabel: 'THE IVISION TEAM',
    projectCount: String(featuredWebProjects.length).padStart(2, '0'),
    projectCountLabel: 'web projects to explore',
    focusLabel: 'Strategy, content & web experiences',
    cards: [
      { title: 'A brand people remember.', body: 'We clarify your positioning and shape a coherent identity that feels recognisable and true to your business.', label: 'E-COMMERCE', alt: 'A creative e-commerce concept.' },
      { title: 'Digital built to move you forward.', body: 'Useful content and simple journeys help guide your audience from discovery to a meaningful conversation.', label: 'CONTENT CREATION', alt: 'A content creation concept.' },
    ],
  },
  ar: {
    eyebrow: 'لماذا IVISION؟',
    kicker: 'استراتيجية / إبداع / نمو',
    title: 'نربط الأفكار بأهدافك.',
    body: 'فكرة قوية وصورة مميزة وخطوات يمكن متابعة أثرها: يبدأ كل مشروع باتجاه واضح.',
    teamAlt: 'يتبادل فريق iVISION الأفكار حول مشروع إبداعي.',
    teamLabel: 'فريق IVISION',
    projectCount: String(featuredWebProjects.length).padStart(2, '0'),
    projectCountLabel: 'مشاريع ويب لاكتشافها',
    focusLabel: 'استراتيجية ومحتوى وتجارب ويب',
    cards: [
      { title: 'علامة تجارية تلفت الانتباه.', body: 'نوضح مكانة علامتك ونبني هوية متناسقة ومميزة تعبر عن نشاطك.', label: 'متجر إلكتروني', alt: 'تصور إبداعي للتجارة الإلكترونية.' },
      { title: 'حلول رقمية تدفعك إلى الأمام.', body: 'يساعد المحتوى المفيد والمسار البسيط جمهورك على الانتقال من الاكتشاف إلى التواصل.', label: 'صناعة المحتوى', alt: 'تصور لمشروع صناعة محتوى.' },
    ],
  },
};

const AboutVisual: React.FC<AboutVisualProps> = ({ language }) => {
  const t = copy[language];
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="about" className={`iv-about ${visible ? 'is-visible' : ''}`} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <figure className="iv-about-showcase">
        <img
          src="/images/ivision-hero-team.webp"
          alt={t.teamAlt}
          width={1200}
          height={800}
          loading="lazy"
          decoding="async"
        />
        <figcaption className="iv-about-showcase-credit">{t.teamLabel}</figcaption>
        <div className="iv-about-insight-card">
          <span>{t.kicker}</span>
          <strong data-count={featuredWebProjects.length}>{t.projectCount}</strong>
          <p>{t.projectCountLabel}</p>
          <small>{t.focusLabel}</small>
        </div>
      </figure>

      <div className="iv-about-story">
        <header className="iv-about-story-heading iv-reveal">
          <span className="iv-section-pill"><i aria-hidden="true" />{t.eyebrow}</span>
          <span className="iv-label">{t.kicker}</span>
          <h2>{t.title}</h2>
          <p>{t.body}</p>
        </header>

        <div className="iv-about-feature-grid">
          {t.cards.map((card, index) => (
            <article className="iv-about-feature-card" key={card.title}>
              <div className="iv-about-feature-copy">
                <span className="iv-about-feature-index">0{index + 1}</span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </div>
              <figure className="iv-about-feature-visual">
                <img
                  src={index === 0 ? '/images/proposal-ecommerce.webp' : '/images/proposal-content.webp'}
                  alt={card.alt}
                  width={1024}
                  height={1536}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>{card.label}</figcaption>
              </figure>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutVisual;
