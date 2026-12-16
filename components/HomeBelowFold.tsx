import React, { useRef, useState } from 'react';
import PortfolioGallery from './PortfolioGallery';
import Services from './Services';
import Testimonials from './Testimonials';
import type { Language } from '../lib/translations';
import { PHONE_NUMBERS } from '../lib/config';
import { featuredWebProjects } from '../data/featured-projects';

type HomeBelowFoldProps = { language: Language; translations: any };

const localCopy = {
  fr: {
    smm: { label: 'RÉSEAUX SOCIAUX', title: 'RÉSEAUX SOCIAUX\n& CONTENU', body: 'Une présence régulière qui attire, rassure et transforme l’attention en demandes.', points: ['Ligne éditoriale', 'Direction artistique', 'Publication & suivi'], cta: 'Voir nos créations', offer: 'Découvrir l’offre de contenu', deliverables: [['Calendrier éditorial', 'Une ligne claire et un planning mensuel prêt à publier.'], ['Modèles de marque', 'Des visuels réutilisables pour garder vos réseaux cohérents.'], ['Animation de communauté', 'Réponses, modération et veille au quotidien.'], ['Bilan mensuel', 'Des résultats lisibles et les décisions du mois suivant.']] },
    proof: { label: 'DÉMARCHE', title: 'Une méthode\nà partager.', body: 'Découvrez les projets web présentés ici et la façon dont nous cadrons les objectifs, les livrables et le suivi de chaque nouveau projet.', stats: [['Clarifier', 'l’objectif et le public'], ['Créer', 'des contenus et des parcours utiles'], ['Mesurer', 'les signaux disponibles']] },
    faq: { label: 'QUESTIONS', title: 'Les réponses\nclaires.', body: 'Les informations essentielles avant de lancer votre prochaine étape.', guide: 'SEO ou Ads : lire le guide' },
    contact: { label: 'CONTACT', title: 'On parle de\nvotre prochaine étape.', body: 'Un projet, une idée ou simplement besoin d’un regard extérieur ? Écrivez-nous.' },
  },
  en: {
    smm: { label: 'SOCIAL MEDIA', title: 'SOCIAL MEDIA\nMANAGEMENT', body: 'A social presence that attracts, reassures and turns attention into demand.', points: ['Editorial strategy', 'Art direction', 'Publishing & optimisation'], cta: 'Explore our work', offer: 'Explore content services', deliverables: [['Editorial calendar', 'A clear line and a monthly plan ready to publish.'], ['Brand templates', 'Reusable visuals that keep your channels consistent.'], ['Community management', 'Daily replies, moderation and listening.'], ['Monthly report', 'Readable results and next month’s decisions.']] },
    proof: { label: 'APPROACH', title: 'A process\nyou can follow.', body: 'Explore the web projects featured here and how we define goals, deliverables and follow-up for each new project.', stats: [['Define', 'the goal and audience'], ['Create', 'useful content and journeys'], ['Measure', 'what can be observed']] },
    faq: { label: 'QUESTIONS', title: 'Clear\nanswers.', body: 'The essential information before your next move.', guide: 'SEO or Ads: read the guide' },
    contact: { label: 'CONTACT', title: 'Let’s talk about\nwhat comes next.', body: 'A project, an idea or simply need an outside perspective? Write to us.' },
  },
  ar: {
    smm: { label: 'إدارة التواصل', title: 'إدارة حسابات\nالتواصل', body: 'حضور اجتماعي يجذب ويطمئن ويحوّل الانتباه إلى طلبات.', points: ['استراتيجية تحريرية', 'إخراج فني', 'نشر وتحسين'], cta: 'تصفح أعمالنا', offer: 'اكتشف خدمة المحتوى', deliverables: [['تقويم تحريري', 'خط واضح وخطة شهرية جاهزة للنشر.'], ['قوالب العلامة', 'تصاميم قابلة لإعادة الاستخدام لتجانس الحساب.'], ['إدارة المجتمع', 'الردود والإشراف والمتابعة اليومية.'], ['تقرير شهري', 'نتائج واضحة وقرارات الشهر التالي.']] },
    proof: { label: 'المنهجية', title: 'طريقة\nواضحة.', body: 'استكشف مشاريع الويب المعروضة هنا وكيف نحدد الأهداف والمخرجات والمتابعة لكل مشروع جديد.', stats: [['نحدد', 'الهدف والجمهور'], ['ننتج', 'محتوى ومسارات مفيدة'], ['نقيس', 'ما تسمح به البيانات']] },
    faq: { label: 'أسئلة', title: 'إجابات\nواضحة.', body: 'المعلومات الأساسية قبل خطوتك القادمة.', guide: 'دليل SEO والإعلانات' },
    contact: { label: 'تواصل', title: 'لنتحدث عن\nخطوتك القادمة.', body: 'مشروع أو فكرة أو تحتاج إلى رأي خارجي؟ اكتب لنا.' },
  },
};

type StoryCopy = { fr: string; en: string; ar: string };
type HomeStory = { slug: string; image: string; category: StoryCopy; title: StoryCopy; excerpt: StoryCopy };

const sectionCopy: Record<Language, {
  clientsLabel: string;
  clientsTitle: string;
  clientsBody: string;
  projectType: string;
  portfolioLink: string;
  journalLabel: string;
  journalTitle: string;
  journalBody: string;
  journalLink: string;
  readArticle: string;
  industriesLabel: string;
  industriesTitle: string;
  industriesBody: string;
  processLabel: string;
  processTitle: string;
  processBody: string;
  previous: string;
  next: string;
}> = {
  fr: {
    clientsLabel: 'CLIENTS & PROJETS',
    clientsTitle: 'Des marques accompagnées sur le web.',
    clientsBody: 'Quelques collaborations réalisées avec des marques aux univers différents.',
    projectType: 'Réalisation web',
    portfolioLink: 'Explorer le portfolio',
    journalLabel: 'LE JOURNAL IVISION',
    journalTitle: 'Lire nos derniers articles.',
    journalBody: 'Des repères pratiques pour faire avancer votre stratégie digitale.',
    journalLink: 'Tous les articles',
    readArticle: 'Lire l’article',
    industriesLabel: 'NOS EXPERTISES',
    industriesTitle: 'Un studio, plusieurs terrains de jeu.',
    industriesBody: 'Choisissez le bon levier pour faire avancer votre activité.',
    processLabel: 'NOTRE MÉTHODE',
    processTitle: 'De la première idée à la mise en ligne.',
    processBody: 'Un processus lisible, construit autour de vos objectifs et de votre rythme.',
    previous: 'Précédent',
    next: 'Suivant',
  },
  en: {
    clientsLabel: 'CLIENTS & WORK',
    clientsTitle: 'Brands building their next chapter.',
    clientsBody: 'A selection of collaborations with brands that have distinct identities.',
    projectType: 'Web project',
    portfolioLink: 'Explore the portfolio',
    journalLabel: 'THE IVISION JOURNAL',
    journalTitle: 'Read our latest articles.',
    journalBody: 'Practical insights to help move your digital strategy forward.',
    journalLink: 'All articles',
    readArticle: 'Read article',
    industriesLabel: 'OUR EXPERTISE',
    industriesTitle: 'One studio, many ways to move forward.',
    industriesBody: 'Choose the right creative and digital levers for your business.',
    processLabel: 'OUR PROCESS',
    processTitle: 'From first idea to launch.',
    processBody: 'A clear process shaped around your goals, your audience and your pace.',
    previous: 'Previous',
    next: 'Next',
  },
  ar: {
    clientsLabel: 'عملاؤنا ومشاريعنا',
    clientsTitle: 'علامات تجارية نرافقها على الويب.',
    clientsBody: 'مجموعة من التعاونات المنجزة لعلامات ذات هويات متنوعة.',
    projectType: 'مشروع ويب',
    portfolioLink: 'اكتشف معرض الأعمال',
    journalLabel: 'مجلة IVISION',
    journalTitle: 'أحدث مقالاتنا.',
    journalBody: 'إرشادات عملية تساعدك على تطوير استراتيجيتك الرقمية.',
    journalLink: 'جميع المقالات',
    readArticle: 'اقرأ المقال',
    industriesLabel: 'خبراتنا',
    industriesTitle: 'فريق واحد ومجالات متعددة.',
    industriesBody: 'اختر الحل الإبداعي والرقمي الأنسب لنشاطك.',
    processLabel: 'منهجيتنا',
    processTitle: 'من الفكرة الأولى إلى الإطلاق.',
    processBody: 'خطوات واضحة تراعي أهدافك وجمهورك وإيقاع عملك.',
    previous: 'السابق',
    next: 'التالي',
  },
};

const homeStories: HomeStory[] = [
  {
    slug: 'strategie-marketing-digital-algerie',
    image: '/images/blog-marketing.webp',
    category: { fr: 'Marketing digital', en: 'Digital marketing', ar: 'التسويق الرقمي' },
    title: {
      fr: 'Stratégie marketing digital en Algérie : construire un plan efficace',
      en: 'Digital marketing strategy in Algeria: build a practical plan',
      ar: 'استراتيجية التسويق الرقمي في الجزائر: كيف تبني خطة فعّالة؟',
    },
    excerpt: {
      fr: 'Objectifs, audience, canaux et calcul du coût par demande.',
      en: 'Set clear goals, understand your audience and choose the right channels.',
      ar: 'حدد أهدافك وجمهورك وقنواتك، واحسب تكلفة كل طلب.',
    },
  },
  {
    slug: 'creation-contenu-reseaux-sociaux-algerie',
    image: '/images/blog-contenu.webp',
    category: { fr: 'Réseaux sociaux', en: 'Social media', ar: 'شبكات التواصل' },
    title: {
      fr: 'Création de contenu pour les réseaux sociaux en Algérie',
      en: 'Creating social media content in Algeria',
      ar: 'إنشاء محتوى شبكات التواصل في الجزائر: الطريقة والجدول',
    },
    excerpt: {
      fr: 'Idées de contenu, calendrier éditorial et calcul du taux d’engagement.',
      en: 'Ideas, formats and a clear publishing rhythm for your channels.',
      ar: 'أفكار المحتوى والصيغ والتنظيم وحساب معدل التفاعل.',
    },
  },
  {
    slug: 'seo-site-web-algerie-mots-cles',
    image: '/images/blog-seo.webp',
    category: { fr: 'SEO', en: 'SEO', ar: 'تحسين محركات البحث' },
    title: {
      fr: 'SEO en Algérie : choisir les mots-clés pour son site web',
      en: 'SEO in Algeria: choosing keywords for your website',
      ar: 'SEO في الجزائر: اختيار الكلمات المفتاحية لموقعك',
    },
    excerpt: {
      fr: 'Organiser les mots-clés selon l’intention et mesurer les clics.',
      en: 'Understand search intent, structure keywords and track useful signals.',
      ar: 'طريقة عملية لفهم نية البحث وتنظيم الكلمات وقياس النقرات.',
    },
  },
];

const homeIndustries: Array<{ title: StoryCopy; description: StoryCopy; image: string; href: string }> = [
  {
    title: { fr: 'Design', en: 'Design', ar: 'التصميم' },
    description: { fr: 'Identité & expérience', en: 'Identity & experience', ar: 'الهوية والتجربة' },
    image: '/images/agency-card-content-studio.webp',
    href: '/creation-site-web-algerie.html',
  },
  {
    title: { fr: 'Marketing', en: 'Marketing', ar: 'التسويق' },
    description: { fr: 'Stratégie & acquisition', en: 'Strategy & growth', ar: 'استراتيجية واكتساب' },
    image: '/images/agency-card-growth-new.webp',
    href: '/agence-marketing-digital-algerie.html',
  },
  {
    title: { fr: 'Contenu', en: 'Content', ar: 'المحتوى' },
    description: { fr: 'Social & éditorial', en: 'Social & editorial', ar: 'التواصل والتحرير' },
    image: '/images/blog-contenu.webp',
    href: '/creation-contenu-algerie.html',
  },
  {
    title: { fr: 'Branding', en: 'Branding', ar: 'الهوية' },
    description: { fr: 'Une marque cohérente', en: 'A cohesive brand', ar: 'علامة متناسقة' },
    image: '/images/blog-branding.webp',
    href: '/agence-marketing-digital-algerie.html',
  },
  {
    title: { fr: 'Développement', en: 'Development', ar: 'التطوير' },
    description: { fr: 'Sites & produits web', en: 'Websites & products', ar: 'مواقع ومنتجات رقمية' },
    image: '/images/agency-card-ecommerce-new.webp',
    href: '/creation-site-web-algerie.html',
  },
];

const processSteps: Record<Language, Array<{ title: string; description: string }>> = {
  fr: [
    { title: 'Découverte', description: 'On écoute votre contexte, votre public et vos priorités.' },
    { title: 'Stratégie', description: 'On transforme les objectifs en plan d’action et en livrables clairs.' },
    { title: 'Direction artistique', description: 'On pose un langage visuel cohérent pour votre marque.' },
    { title: 'Production', description: 'On crée les contenus, campagnes et expériences prévus.' },
    { title: 'Tests', description: 'On vérifie les parcours, les supports et les points de mesure.' },
    { title: 'Lancement', description: 'On met le projet en ligne et on accompagne sa mise en route.' },
    { title: 'Suivi', description: 'On observe les retours et on ajuste les prochaines étapes.' },
  ],
  en: [
    { title: 'Discovery', description: 'We learn about your context, audience and priorities.' },
    { title: 'Strategy', description: 'We turn the brief into a clear plan and set of deliverables.' },
    { title: 'Art direction', description: 'We shape a consistent visual language for your brand.' },
    { title: 'Production', description: 'We create the agreed content, campaigns and experiences.' },
    { title: 'Testing', description: 'We check journeys, devices and the points that need measuring.' },
    { title: 'Launch', description: 'We publish the work and support its first steps.' },
    { title: 'Support', description: 'We review feedback and refine what comes next.' },
  ],
  ar: [
    { title: 'الاكتشاف', description: 'نفهم سياقك وجمهورك وأولوياتك.' },
    { title: 'الاستراتيجية', description: 'نحوّل الأهداف إلى خطة ومخرجات واضحة.' },
    { title: 'التوجيه الفني', description: 'نحدد لغة بصرية متناسقة لعلامتك.' },
    { title: 'الإنتاج', description: 'ننتج المحتوى والحملات والتجارب المتفق عليها.' },
    { title: 'الاختبار', description: 'نتحقق من المسارات والأجهزة وطرق القياس.' },
    { title: 'الإطلاق', description: 'ننشر المشروع ونرافق بدايته.' },
    { title: 'المتابعة', description: 'نراجع النتائج ونحسّن الخطوات التالية.' },
  ],
};

const HomeBelowFold: React.FC<HomeBelowFoldProps> = ({ language, translations }) => {
  const t = localCopy[language];
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeProcess, setActiveProcess] = useState(0);
  const industriesRef = useRef<HTMLDivElement>(null);
  const faqs = translations.faq?.faqs || [];
  const contact = translations.footer?.contact || {};
  const contactSection = translations.contactSection || {};
  const splitLines = (value: string) =>
    value.split('\n').map((line, idx) => (
      <span key={line}>
        {idx === 1 && language !== 'ar' ? <em>{line.toLowerCase()}</em> : line}
      </span>
    ));

  const highlights = sectionCopy[language];
  const scrollIndustries = (direction: number) => {
    const track = industriesRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>('.iv-home-industry-card');
    track.scrollBy({ left: direction * (card?.offsetWidth || 280) * 1.05, behavior: 'smooth' });
  };

  return (
    <div className="iv-home-sections">
      <div className="iv-home-continuation">
        <Services translations={translations.services} />

      <section className="iv-proof"><div className="iv-section-topline"><span>{t.proof.label}</span></div><div className="iv-proof-grid iv-reveal"><h2>{splitLines(t.proof.title)}</h2><p>{t.proof.body}</p></div><div className="iv-proof-stats iv-reveal-group">{t.proof.stats.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div></section>

        <PortfolioGallery language={language} />

        <section id="secteurs" className="iv-home-industries" dir={language === 'ar' ? 'rtl' : 'ltr'}>
          <header className="iv-home-industries-heading iv-reveal">
            <div>
              <span className="iv-section-pill"><i aria-hidden="true" />{highlights.industriesLabel}</span>
              <h2>{highlights.industriesTitle}</h2>
              <p>{highlights.industriesBody}</p>
            </div>
            <div className="iv-home-industries-controls" dir="ltr">
              <button type="button" onClick={() => scrollIndustries(-1)} aria-label={highlights.previous}>←</button>
              <button type="button" onClick={() => scrollIndustries(1)} aria-label={highlights.next}>→</button>
            </div>
          </header>
          <div className="iv-home-industries-track iv-reveal-group" ref={industriesRef} dir="ltr" tabIndex={0} aria-label={highlights.industriesTitle}>
            {homeIndustries.map((industry) => (
              <a className="iv-home-industry-card" href={industry.href} key={industry.title[language]}>
                <img src={industry.image} alt="" loading="lazy" decoding="async" />
                <span className="iv-home-industry-copy">
                  <small>{industry.description[language]}</small>
                  <strong>{industry.title[language]}</strong>
                </span>
                <b aria-hidden="true">↗</b>
              </a>
            ))}
          </div>
        </section>

      <section id="smm" className="iv-smm">
        <div className="iv-section-topline"><span>{t.smm.label}</span></div>
        <div className="iv-smm-grid"><div className="iv-smm-heading iv-reveal iv-reveal-left"><h2>{splitLines(t.smm.title)}</h2></div><div className="iv-smm-copy iv-reveal iv-reveal-right"><p>{t.smm.body}</p><ol>{t.smm.points.map((point, index) => <li key={point}><span>0{index + 1}</span><b>{point}</b></li>)}</ol><div className="iv-smm-links"><a href="/portfolio-social-media-algerie.html" className="iv-arrow-link"><span>{t.smm.cta}</span><b aria-hidden="true">↗</b></a><a href="/creation-contenu-algerie.html" className="iv-arrow-link"><span>{t.smm.offer}</span><b aria-hidden="true">↗</b></a></div></div></div>
        <div className="iv-smm-cards iv-reveal-group">{t.smm.deliverables.map(([title, desc], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
        <div className="iv-smm-platforms iv-reveal" dir="ltr" aria-label={language === 'ar' ? 'منصات يمكن اعتمادها حسب المشروع' : language === 'en' ? 'Platforms to consider for this project' : 'Plateformes à envisager selon le projet'}><div className="iv-smm-platforms-track">{[0, 1].map((set) => <div key={set} className="iv-smm-platforms-set" aria-hidden={set === 1}><span>Instagram</span><i aria-hidden="true" /><span>TikTok</span><i aria-hidden="true" /><span>Facebook</span><i aria-hidden="true" /><span>LinkedIn</span><i aria-hidden="true" /><span>YouTube</span><i aria-hidden="true" /><span>Snapchat</span><i aria-hidden="true" /></div>)}</div></div>
      </section>

      <Testimonials translations={translations.testimonials} language={language} />

        <section id="processus" className="iv-home-process" dir={language === 'ar' ? 'rtl' : 'ltr'}>
          <header className="iv-home-section-heading iv-home-process-heading iv-reveal">
            <span className="iv-section-pill"><i aria-hidden="true" />{highlights.processLabel}</span>
            <h2>{highlights.processTitle}</h2>
            <p>{highlights.processBody}</p>
          </header>
          <ol className="iv-home-process-list iv-reveal-group">
            {processSteps[language].map((step, index) => {
              const active = activeProcess === index;
              const detailId = `iv-process-detail-${index}`;
              return (
                <li className={active ? 'is-active' : ''} key={step.title}>
                  <button type="button" aria-expanded={active} aria-controls={detailId} onClick={() => setActiveProcess(active ? -1 : index)}>
                    <span className="iv-home-process-index">0{index + 1}</span>
                    <strong>{step.title}</strong>
                    <b aria-hidden="true">{active ? '−' : '+'}</b>
                  </button>
                  <div className="iv-home-process-detail" id={detailId} hidden={!active}>
                    <p>{step.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

      <section id="projets-clients" className="iv-home-clients" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        <header className="iv-home-section-heading">
          <span className="iv-section-pill"><i aria-hidden="true" />{highlights.clientsLabel}</span>
          <h2>{highlights.clientsTitle}</h2>
          <p>{highlights.clientsBody}</p>
        </header>
        <div className="iv-client-project-grid" aria-label={highlights.clientsLabel}>
          {featuredWebProjects.map((project, index) => (
            <a className={`iv-client-project iv-client-project-${index + 1}`} key={project.name} href={project.website} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} — ${highlights.projectType}`}>
              <strong>{project.name}</strong>
              <b aria-hidden="true">↗</b>
            </a>
          ))}
        </div>
        <a className="iv-home-text-link" href="#etudes-de-cas"><span>{highlights.portfolioLink}</span><b aria-hidden="true">↗</b></a>
      </section>

      <section id="journal" className="iv-home-journal" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        <header className="iv-home-section-heading iv-home-journal-heading">
          <div>
            <span className="iv-section-pill"><i aria-hidden="true" />{highlights.journalLabel}</span>
            <h2>{highlights.journalTitle}</h2>
            <p>{highlights.journalBody}</p>
          </div>
          <a className="iv-home-text-link" href="/blog/"><span>{highlights.journalLink}</span><b aria-hidden="true">↗</b></a>
        </header>
        <div className="iv-home-journal-grid">
          {homeStories.map((story) => (
            <a className="iv-home-article-card" key={story.slug} href={`/blog/${story.slug}.html`}>
              <div className="iv-home-article-image"><img src={story.image} alt="" width={1200} height={800} loading="lazy" decoding="async" /></div>
              <div className="iv-home-article-copy">
                <span>{story.category[language]}</span>
                <h3>{story.title[language]}</h3>
                <p>{story.excerpt[language]}</p>
                <b>{highlights.readArticle}<i aria-hidden="true">↗</i></b>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="faq" className="iv-faq"><div className="iv-section-topline"><span>{t.faq.label}</span></div><div className="iv-faq-grid iv-reveal"><div><h2>{splitLines(t.faq.title)}</h2><p>{t.faq.body}</p><a href="/choisir-seo-google-ads-meta-algerie.html" className="iv-arrow-link iv-faq-guide"><span>{t.faq.guide}</span><b aria-hidden="true">↗</b></a></div><div className="iv-faq-list">{faqs.map((item: { question: string; answer: string }, index: number) => { const isOpen = openFaq === index; return <article key={item.question} className={isOpen ? 'is-open' : ''}><button type="button" aria-expanded={isOpen} onClick={() => setOpenFaq(isOpen ? null : index)}><span>{item.question}</span><b>{isOpen ? '−' : '+'}</b></button>{isOpen && <p>{item.answer}</p>}</article>; })}</div></div></section>

      <section id="contact" className="iv-contact"><div className="iv-section-topline"><span>{t.contact.label}</span></div><div className="iv-contact-heading iv-reveal"><h2>{splitLines(t.contact.title)}</h2><p>{contactSection.subtitle || t.contact.body}</p></div><div className="iv-contact-grid iv-reveal-group"><div><span>{contactSection.labels?.contact || 'Contact direct'}</span><a href={`mailto:${contact.email || ''}`} dir="ltr">{contact.email}</a>{PHONE_NUMBERS.map((phone) => <a key={phone.tel} href={`tel:${phone.tel}`} dir="ltr">{phone.display}</a>)}</div><div><span>{contactSection.labels?.follow || 'Suivez-nous'}</span><div className="iv-contact-socials"><a href="https://www.instagram.com/ivision_agency/" target="_blank" rel="noopener noreferrer">Instagram</a><a href="https://web.facebook.com/agencyivision" target="_blank" rel="noopener noreferrer">Facebook</a><a href="https://www.tiktok.com/@ivisionagency1" target="_blank" rel="noopener noreferrer">TikTok</a></div></div></div></section>
      </div>
    </div>
  );
};

export default HomeBelowFold;
