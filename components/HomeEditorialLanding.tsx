import React, { useEffect } from 'react';
import { ArrowUpRight, Bot, CalendarDays, Megaphone, MessageCircle, Video } from 'lucide-react';
import type { Language } from '../lib/translations';
import PortfolioGallery from './PortfolioGallery';
import RecallForm from './RecallForm';

type EditorialCopy = {
  eyebrow: string;
  title: string;
  accent: string;
  body: string;
};

type HomeEditorialLandingProps = {
  language: Language;
  translations: any;
  onOpenPolicy: () => void;
};

const copy: Record<Language, {
  problems: { eyebrow: string; title: string; accent: string; intro: string; cards: Array<{ title: string; body: string; icon: React.ComponentType<{ size?: number; strokeWidth?: number; 'aria-hidden'?: boolean }> }> };
  services: { eyebrow: string; title: string; accent: string; intro: string; cards: Array<{ title: string; body: string; icon: React.ComponentType<{ size?: number; strokeWidth?: number; 'aria-hidden'?: boolean }> }>; cta: string };
  assistant: { eyebrow: string; title: string; accent: string; body: string; available: string; languages: string; demo: string; prospect: string; reply: string; note: string };
  process: { eyebrow: string; title: string; accent: string; steps: Array<{ title: string; body: string }> };
  faq: { eyebrow: string; title: string; accent: string; items: Array<{ question: string; answer: string }> };
  recall: { eyebrow: string; title: string; accent: string; body: string; privacy: string };
}> = {
  fr: {
    problems: {
      eyebrow: 'UN PLAN, PAS DES ACTIONS ISOLÉES',
      title: 'Votre marketing peut avancer',
      accent: 'dans la même direction.',
      intro: 'Contenus, réseaux, publicité et premières réponses : les leviers du quotidien réunis dans une offre claire.',
      cards: [
        { title: 'Garder un rythme de publication', body: 'Un calendrier éditorial, des textes et la publication sur Facebook et Instagram.', icon: CalendarDays },
        { title: 'Produire des contenus suivis', body: 'Préparation, tournage et montage de vidéos adaptés à votre identité et à vos besoins.', icon: Video },
        { title: 'Ne pas laisser les demandes en attente', body: 'Un assistant IA aide à répondre aux questions courantes, qualifier les demandes et faciliter leur suivi.', icon: MessageCircle },
      ],
    },
    services: {
      eyebrow: 'NOS SERVICES',
      title: 'Des services complémentaires.',
      accent: 'à vos objectifs.',
      intro: 'Un accompagnement qui réunit création, diffusion et suivi selon vos priorités.',
      cards: [
        { title: 'Vidéo & design', body: 'Création de vidéos et de visuels en accord avec votre identité, vos canaux et vos objectifs.', icon: Video },
        { title: 'Gestion des réseaux', body: 'Calendrier éditorial, rédaction et publication sur Facebook et Instagram, selon votre organisation.', icon: CalendarDays },
        { title: 'Publicité Meta', body: 'Création, suivi et optimisation de vos campagnes selon vos objectifs et le budget convenu.', icon: Megaphone },
        { title: 'Assistant IA', body: 'Réponses en darija, français et arabe, qualification et suivi des demandes.', icon: Bot },
      ],
      cta: 'Demander un rappel',
    },
    assistant: {
      eyebrow: 'RÉPONSES AUTOMATISÉES',
      title: 'Des réponses utiles,',
      accent: 'pour vos demandes.',
      body: 'L’assistant IA répond aux questions courantes en darija, français et arabe, qualifie les demandes et facilite leur suivi.',
      available: 'RÉPONSES AUX QUESTIONS COURANTES',
      languages: 'DARIJA · FRANÇAIS · العربية',
      demo: 'APERÇU ILLUSTRATIF',
      prospect: 'Bonjour, je voudrais en savoir plus sur votre offre.',
      reply: 'Avec plaisir. Dites-moi ce que vous souhaitez développer en priorité.',
      note: 'Exemple de conversation fictif, présenté à titre illustratif.',
    },
    process: {
      eyebrow: 'NOTRE MÉTHODE',
      title: 'Un cadre simple,',
      accent: 'un suivi régulier.',
      steps: [
        { title: 'On cadre', body: 'Nous échangeons sur votre activité, vos priorités et les demandes auxquelles répondre.' },
        { title: 'On crée & diffuse', body: 'Les contenus sont préparés pour les canaux convenus. Les campagnes Meta font l’objet d’un suivi.' },
        { title: 'On fait le point', body: 'Nous examinons les retours disponibles et le suivi des demandes pour ajuster les prochaines actions.' },
      ],
    },
    faq: {
      eyebrow: 'QUESTIONS FRÉQUENTES',
      title: 'Les réponses',
      accent: 'en clair.',
      items: [
        { question: 'Quels services peut-on intégrer à l’accompagnement ?', answer: 'Selon vos priorités, l’accompagnement peut inclure la création de vidéos et de visuels, la gestion des réseaux sociaux, la publicité Meta et l’assistant IA pour le suivi des demandes.' },
        { question: 'Comment le budget publicitaire est-il défini ?', answer: 'Le budget des campagnes est discuté avec vous selon vos objectifs et vos moyens. Il est distingué des honoraires de l’accompagnement avant le lancement.' },
        { question: 'Quels contenus pouvez-vous créer ?', answer: 'Des vidéos et des visuels conçus autour de votre identité, de vos canaux et des besoins de votre activité.' },
        { question: 'En quelles langues l’assistant IA peut-il répondre ?', answer: 'L’assistant est prévu pour répondre en darija, en français et en arabe. Il qualifie et suit les demandes.' },
      ],
    },
    recall: {
      eyebrow: 'PARLONS DE VOTRE ENTREPRISE',
      title: 'Quelle est',
      accent: 'votre priorité ?',
      body: 'Laissez vos coordonnées et choisissez la wilaya et le sujet à aborder. Votre demande sera transmise après validation du formulaire.',
      privacy: 'Vos informations servent à répondre à votre demande et à vous recontacter à ce sujet.',
    },
  },
  en: {
    problems: {
      eyebrow: 'ONE PLAN, NOT ISOLATED TASKS',
      title: 'Bring your marketing',
      accent: 'in the same direction.',
      intro: 'Content, social channels, advertising and first replies — the everyday essentials, brought together in one clear offer.',
      cards: [
        { title: 'Keep a steady publishing rhythm', body: 'An editorial calendar, copywriting and publishing on Facebook and Instagram.', icon: CalendarDays },
        { title: 'Create content with a clear plan', body: 'Video planning, filming and editing shaped around your brand and needs.', icon: Video },
        { title: 'Keep requests moving', body: 'An AI assistant can help answer common questions, qualify requests and support follow-up.', icon: MessageCircle },
      ],
    },
    services: {
      eyebrow: 'OUR SERVICES',
      title: 'A flexible mix',
      accent: 'built around your goals.',
      intro: 'An adaptable service bringing video, design, social media and advertising together around your priorities.',
      cards: [
        { title: 'Video & design', body: 'Video and visual content tailored to your brand, channels and goals.', icon: Video },
        { title: 'Social media management', body: 'An editorial calendar, copywriting and publishing on Facebook and Instagram, shaped around your organization.', icon: CalendarDays },
        { title: 'Meta advertising', body: 'Campaign setup, monitoring and optimization based on your goals and agreed budget.', icon: Megaphone },
        { title: 'AI assistant', body: 'Replies in Darija, French and Arabic, with request qualification and follow-up.', icon: Bot },
      ],
      cta: 'Request a call',
    },
    assistant: {
      eyebrow: 'AUTOMATED FIRST REPLIES',
      title: 'Helpful first replies,',
      accent: 'for your customers.',
      body: 'The AI assistant replies in Darija, French and Arabic, qualifies requests and supports follow-up.',
      available: 'AUTOMATED FIRST REPLIES',
      languages: 'DARIJA · FRENCH · العربية',
      demo: 'ILLUSTRATIVE PREVIEW',
      prospect: 'Hello, I’d like to learn more about your offer.',
      reply: 'Of course. What would you most like to improve first?',
      note: 'Fictional sample conversation, shown for illustration.',
    },
    process: {
      eyebrow: 'HOW WE WORK',
      title: 'A simple framework,',
      accent: 'regular follow-up.',
      steps: [
        { title: 'Set the brief', body: 'We discuss your business, priorities and the requests your team needs to handle.' },
        { title: 'Create & publish', body: 'Content is prepared for your channels. Meta campaigns are monitored against your goals.' },
        { title: 'Review together', body: 'Available feedback and qualified requests help guide the next actions.' },
      ],
    },
    faq: {
      eyebrow: 'FREQUENTLY ASKED QUESTIONS',
      title: 'The details,',
      accent: 'made clear.',
      items: [
        { question: 'Which services can be part of the support?', answer: 'Depending on your priorities, support can include video and design, social media management, Meta advertising and AI-assisted follow-up on incoming requests.' },
        { question: 'How is the advertising budget set?', answer: 'We discuss the campaign budget with you based on your goals and resources, separately from service fees and before launch.' },
        { question: 'What kind of content can you create?', answer: 'Video and visual content shaped around your brand, channels and business needs.' },
        { question: 'Which languages can the AI assistant use?', answer: 'The assistant is set up to reply in Darija, French and Arabic. It qualifies and follows up on requests.' },
      ],
    },
    recall: {
      eyebrow: 'TELL US ABOUT YOUR BUSINESS',
      title: 'What matters',
      accent: 'most right now?',
      body: 'Share your contact details, wilaya and the topic you would like to discuss. Your request is sent after you submit the form.',
      privacy: 'Your information is used to respond to your request and contact you about it.',
    },
  },
  ar: {
    problems: {
      eyebrow: 'خطة واحدة بدل مهام متفرقة',
      title: 'لنجعل تسويقك يسير',
      accent: 'في اتجاه واحد.',
      intro: 'المحتوى وشبكات التواصل والإعلانات والردود الأولى، ضمن عرض واضح يجمع احتياجاتك اليومية.',
      cards: [
        { title: 'حافظ على وتيرة النشر', body: 'تقويم تحريري وكتابة المنشورات ونشرها على فيسبوك وإنستغرام.', icon: CalendarDays },
        { title: 'أنشئ محتوى بخطة واضحة', body: 'إعداد وتصوير ومونتاج فيديوهات تناسب هوية نشاطك واحتياجاته.', icon: Video },
        { title: 'تابع الطلبات الواردة', body: 'مساعد ذكاء اصطناعي للرد على الأسئلة وتصنيف الطلبات ومتابعتها.', icon: MessageCircle },
      ],
    },
    services: {
      eyebrow: 'خدماتنا',
      title: 'خدمات متكاملة',
      accent: 'لأهدافك.',
      intro: 'مرافقة تجمع بين صناعة المحتوى والنشر والمتابعة وفق أولوياتك.',
      cards: [
        { title: 'الفيديو والتصميم', body: 'فيديوهات وتصاميم تراعي هوية نشاطك وقنواته واحتياجاته.', icon: Video },
        { title: 'إدارة شبكات التواصل', body: 'تقويم تحريري وكتابة المنشورات ونشرها على فيسبوك وإنستغرام بما يناسب نشاطك.', icon: CalendarDays },
        { title: 'إعلانات ميتا', body: 'إعداد الحملات ومتابعتها وتحسينها وفق أهدافك والميزانية المتفق عليها.', icon: Megaphone },
        { title: 'مساعد ذكي', body: 'يرد بالدارجة والفرنسية والعربية، ويصنف الطلبات ويسهل متابعتها.', icon: Bot },
      ],
      cta: 'اطلب مكالمة',
    },
    assistant: {
      eyebrow: 'الردود الأولى الآلية',
      title: 'ردود أولية مفيدة',
      accent: 'لمتابعة طلباتك.',
      body: 'يرد المساعد بالدارجة والفرنسية والعربية، ويصنف الطلبات ويدعم متابعتها.',
      available: 'للرد على الأسئلة الأولية',
      languages: 'الدارجة · الفرنسية · العربية',
      demo: 'معاينة توضيحية',
      prospect: 'مرحباً، أود معرفة المزيد عن العرض.',
      reply: 'بكل سرور. ما الأولوية التي ترغب في تطويرها؟',
      note: 'محادثة افتراضية للتوضيح فقط.',
    },
    process: {
      eyebrow: 'طريقة العمل',
      title: 'خطوات بسيطة،',
      accent: 'ومتابعة منتظمة.',
      steps: [
        { title: 'نحدد الأولويات', body: 'نتحدث عن نشاطك وأهدافك والطلبات التي تحتاج إلى متابعتها.' },
        { title: 'ننتج وننشر', body: 'نجهز المحتوى للقنوات المتفق عليها، ونتابع حملات ميتا وفق أهدافك.' },
        { title: 'نراجع النتائج', body: 'نراجع المؤشرات المتاحة والطلبات المصنفة لتحديد الخطوات القادمة.' },
      ],
    },
    faq: {
      eyebrow: 'أسئلة متكررة',
      title: 'التفاصيل',
      accent: 'بوضوح.',
      items: [
        { question: 'ما الخدمات التي يمكن أن يشملها التعاون؟', answer: 'بحسب أولوياتك، يمكن أن يشمل التعاون صناعة الفيديو والتصميم، وإدارة الشبكات الاجتماعية، وإعلانات ميتا ومتابعة الطلبات بمساعدة الذكاء الاصطناعي.' },
        { question: 'كيف يتم تحديد ميزانية الإعلانات؟', answer: 'نناقش ميزانية الحملات معك وفق أهدافك وإمكاناتك، ونوضحها بشكل منفصل عن أتعاب الخدمة قبل البدء.' },
        { question: 'ما نوع المحتوى الذي يمكن إنتاجه؟', answer: 'فيديوهات وتصاميم تراعي هوية نشاطك والقنوات التي يستخدمها واحتياجاته.' },
        { question: 'ما اللغات التي يستخدمها المساعد الذكي؟', answer: 'يرد المساعد بالدارجة والفرنسية والعربية، ويصنف الطلبات ويتابعها.' },
      ],
    },
    recall: {
      eyebrow: 'لنتحدث عن نشاطك',
      title: 'ما هي',
      accent: 'أولويتك الآن؟',
      body: 'اترك معلومات التواصل والولاية والموضوع الذي ترغب في مناقشته. يتم إرسال الطلب بعد تأكيد النموذج.',
      privacy: 'تُستخدم معلوماتك للرد على طلبك والتواصل معك بخصوصه.',
    },
  },
};

const HomeEditorialLanding: React.FC<HomeEditorialLandingProps> = ({ language, translations, onOpenPolicy }) => {
  const t = copy[language];

  useEffect(() => {
    const home = document.querySelector<HTMLElement>('.iv-home-page');
    const motionRoot = home?.closest<HTMLElement>('.iv-site-frame-home') ?? home;
    if (!home || !motionRoot || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const sections = Array.from(home.querySelectorAll<HTMLElement>(
      '.iv-home-primary > .iv-editorial-hero, .iv-editorial-home > section'
    ));
    const footer = motionRoot.querySelector<HTMLElement>('footer.site-footer');
    if (footer) sections.push(footer);

    const cards = Array.from(home.querySelectorAll<HTMLElement>(
      '.iv-home-primary .iv-hero-copy > *, .iv-home-problem-card, .iv-home-offer-card, .iv-home-assistant-copy, .iv-home-ai-demo, .iv-home-process-card, .iv-work-dual-heading > *, .iv-work-dual-panel, .iv-work-site-card, .iv-work-video-card, .iv-home-faq-item, .iv-home-recall-copy, .iv-home-recall .iv-recall-form'
    ));
    const targets = [...new Set([...sections, ...cards])];

    sections.forEach((section, index) => {
      section.classList.add('iv-scroll-section');
      section.style.setProperty('--iv-scroll-entry-angle', index % 2 === 0 ? '1.6deg' : '-1.6deg');
    });
    cards.forEach((card, index) => {
      card.classList.add('iv-scroll-card');
      card.style.setProperty('--iv-scroll-stagger', `${(index % 8) * 58}ms`);
      card.style.setProperty('--iv-scroll-entry-angle', index % 2 === 0 ? '-5deg' : '5deg');
    });

    const isInitiallyVisible = (target: HTMLElement) => {
      const rect = target.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth;
    };
    targets.forEach((target) => {
      if (isInitiallyVisible(target)) target.classList.add('is-scroll-visible');
    });

    let animationFrame = 0;
    const updateParallax = () => {
      animationFrame = 0;
      const viewportCenter = window.innerHeight / 2;
      const mobileFactor = window.innerWidth <= 620 ? .55 : 1;
      sections.forEach((section) => {
        if (!section.classList.contains('is-scroll-visible')) return;
        const rect = section.getBoundingClientRect();
        const range = viewportCenter + Math.min(rect.height, window.innerHeight * 1.5) * .45;
        const progress = Math.max(-1, Math.min(1, (viewportCenter - (rect.top + rect.height / 2)) / range));
        section.style.setProperty('--iv-scroll-parallax', `${(-progress * 30 * mobileFactor).toFixed(1)}px`);
        section.style.setProperty('--iv-scroll-tilt', `${(progress * 1.2 * mobileFactor).toFixed(2)}deg`);
      });
    };
    const requestParallax = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(updateParallax);
    };

    motionRoot.classList.add('iv-scroll-motion-ready');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-scroll-visible');
        observer.unobserve(entry.target);
      });
      requestParallax();
    }, { threshold: .12, rootMargin: '0px 0px -9% 0px' });
    targets.forEach((target) => observer.observe(target));
    window.addEventListener('scroll', requestParallax, { passive: true });
    window.addEventListener('resize', requestParallax);
    requestParallax();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', requestParallax);
      window.removeEventListener('resize', requestParallax);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      motionRoot.classList.remove('iv-scroll-motion-ready');
      targets.forEach((target) => {
        target.classList.remove('iv-scroll-section', 'iv-scroll-card', 'is-scroll-visible');
        target.style.removeProperty('--iv-scroll-entry-angle');
        target.style.removeProperty('--iv-scroll-stagger');
        target.style.removeProperty('--iv-scroll-parallax');
        target.style.removeProperty('--iv-scroll-tilt');
      });
    };
  }, []);

  const serviceIcons = [Video, CalendarDays, Megaphone, Bot];
  const problemIcons = [CalendarDays, Video, MessageCircle];

  return (
    <div className="iv-editorial-home" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <section id="about" className="iv-home-problems">
        <header className="iv-editorial-section-heading">
          <span className="iv-editorial-eyebrow"><i aria-hidden="true" />{t.problems.eyebrow}</span>
          <h2>{t.problems.title} <em>{t.problems.accent}</em></h2>
          <p>{t.problems.intro}</p>
        </header>
        <div className="iv-home-problem-grid">
          {t.problems.cards.map((card, index) => {
            const Icon = problemIcons[index];
            return (
              <article className="iv-home-problem-card" key={card.title}>
                <span className="iv-home-card-index" aria-hidden="true">0{index + 1}</span>
                <span className="iv-home-line-icon"><Icon aria-hidden="true" size={25} strokeWidth={1.7} /></span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="services" className="iv-home-offer">
        <header className="iv-editorial-section-heading">
          <span className="iv-editorial-eyebrow"><i aria-hidden="true" />{t.services.eyebrow}</span>
          <h2>{t.services.title} <em>{t.services.accent}</em></h2>
          <p>{t.services.intro}</p>
        </header>
        <div id="secteurs" className="iv-home-offer-grid">
          {t.services.cards.map((card, index) => {
            const Icon = serviceIcons[index];
            return (
              <article className="iv-home-offer-card" key={card.title}>
                <span className="iv-home-card-index" aria-hidden="true">0{index + 1}</span>
                <span className="iv-home-line-icon"><Icon aria-hidden="true" size={25} strokeWidth={1.7} /></span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </article>
            );
          })}
        </div>
        <a className="iv-editorial-primary-link" href="#rappel">
          <span>{t.services.cta}</span><ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.8} />
        </a>
      </section>

      <section id="assistant-ia" className="iv-home-assistant">
        <div className="iv-home-assistant-copy">
          <span className="iv-editorial-eyebrow"><i aria-hidden="true" />{t.assistant.eyebrow}</span>
          <h2>{t.assistant.title} <em>{t.assistant.accent}</em></h2>
          <p>{t.assistant.body}</p>
          <ul className="iv-home-assistant-facts">
            <li><span className="iv-assistant-status" aria-hidden="true" />{t.assistant.available}</li>
            <li>{t.assistant.languages}</li>
          </ul>
        </div>
        <div className="iv-home-ai-demo" aria-label={t.assistant.demo}>
          <div className="iv-home-ai-demo-heading">
            <div><img src="/images/ivision-brand/blue-glass-messages.webp" alt="" width={180} height={180} loading="lazy" decoding="async" /><span>{t.assistant.demo}</span></div>
            <span className="iv-home-ai-demo-dot" aria-hidden="true" />
          </div>
          <div className="iv-home-ai-chat">
            <p className="iv-home-ai-message is-prospect">{t.assistant.prospect}</p>
            <p className="iv-home-ai-message is-assistant">{t.assistant.reply}</p>
          </div>
          <p className="iv-home-ai-note">{t.assistant.note}</p>
        </div>
      </section>

      <section id="processus" className="iv-home-process-editorial">
        <header className="iv-editorial-section-heading">
          <span className="iv-editorial-eyebrow"><i aria-hidden="true" />{t.process.eyebrow}</span>
          <h2>{t.process.title} <em>{t.process.accent}</em></h2>
        </header>
        <ol className="iv-home-process-grid">
          {t.process.steps.map((step, index) => (
            <li className="iv-home-process-card" key={step.title}>
              <span className="iv-home-process-number" aria-hidden="true">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <PortfolioGallery language={language} />

      <section id="faq" className="iv-home-faq">
        <header className="iv-editorial-section-heading">
          <span className="iv-editorial-eyebrow"><i aria-hidden="true" />{t.faq.eyebrow}</span>
          <h2>{t.faq.title} <em>{t.faq.accent}</em></h2>
        </header>
        <div className="iv-home-faq-list">
          {t.faq.items.map((item, index) => (
            <details className="iv-home-faq-item" key={item.question} open={index === 0}>
              <summary>{item.question}<span aria-hidden="true" /></summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="rappel" className="iv-home-recall">
        <div id="contact" className="iv-home-anchor-alias" aria-hidden="true" />
        <div className="iv-home-recall-copy">
          <span className="iv-editorial-eyebrow"><i aria-hidden="true" />{t.recall.eyebrow}</span>
          <h2>{t.recall.title} <em>{t.recall.accent}</em></h2>
          <p>{t.recall.body}</p>
          <small>{t.recall.privacy}</small>
        </div>
        <RecallForm language={language} onOpenPolicy={onOpenPolicy} />
      </section>
    </div>
  );
};

export default HomeEditorialLanding;
