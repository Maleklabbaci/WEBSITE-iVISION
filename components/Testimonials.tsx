import React, { useState } from 'react';
import type { Language } from '../lib/translations';

interface TestimonialItem {
  quote: string;
  author: string;
  position: string;
  avatar: string;
}

interface TestimonialsProps {
  translations: {
    title: string;
    subtitle: string;
    items: TestimonialItem[];
  };
  language?: Language;
}

const labels: Record<Language, { eyebrow: string; previous: string; next: string; page: string }> = {
  fr: { eyebrow: 'TÉMOIGNAGES', previous: 'Avis précédents', next: 'Avis suivants', page: 'Groupe d’avis' },
  en: { eyebrow: 'TESTIMONIALS', previous: 'Previous testimonials', next: 'Next testimonials', page: 'Testimonial group' },
  ar: { eyebrow: 'آراء العملاء', previous: 'الآراء السابقة', next: 'الآراء التالية', page: 'مجموعة الآراء' },
};

const Testimonials: React.FC<TestimonialsProps> = ({ translations, language = 'fr' }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const items = translations?.items || [];
  if (items.length === 0) return null;

  const pageCount = Math.max(1, Math.ceil(items.length / 2));
  const startIndex = (currentPage % pageCount) * 2;
  const featuredIndexes = [startIndex, (startIndex + 1) % items.length].slice(0, Math.min(2, items.length));
  const featuredItems = featuredIndexes.map((index) => items[index]);
  const supportingItems = items.filter((_, index) => !featuredIndexes.includes(index));
  const t = labels[language];

  const movePage = (direction: number) => {
    setCurrentPage((page) => (page + direction + pageCount) % pageCount);
  };

  return (
    <section id="temoignages" className="iv-home-testimonials" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="iv-home-testimonials-inner">
        <header className="iv-home-testimonials-heading">
          <span className="iv-section-pill"><i aria-hidden="true" />{t.eyebrow}</span>
          <h2>{translations.title}</h2>
          <p>{translations.subtitle}</p>
        </header>

        <div className="iv-testimonial-featured-grid" aria-live="polite">
          {featuredItems.map((testimonial) => (
            <article className="iv-testimonial-card" key={testimonial.author}>
              <header className="iv-testimonial-author">
                <img src={testimonial.avatar} alt="" width={48} height={48} loading="lazy" decoding="async" />
                <span><strong>{testimonial.author}</strong><small>{testimonial.position}</small></span>
                <b className="iv-testimonial-quote-mark" aria-hidden="true">“</b>
              </header>
              <blockquote>{testimonial.quote}</blockquote>
            </article>
          ))}
        </div>

        {supportingItems.length > 0 && (
          <div className="iv-testimonial-supporting-grid">
            {supportingItems.map((testimonial) => (
              <article className="iv-testimonial-note" key={testimonial.author}>
                <span className="iv-testimonial-note-author"><img src={testimonial.avatar} alt="" width={36} height={36} loading="lazy" decoding="async" /><strong>{testimonial.author}</strong></span>
                <p>{testimonial.quote}</p>
              </article>
            ))}
          </div>
        )}

        {pageCount > 1 && (
          <nav className="iv-testimonial-controls" aria-label={t.page}>
            <button type="button" onClick={() => movePage(-1)} aria-label={t.previous}>←</button>
            <div>
              {Array.from({ length: pageCount }, (_, index) => (
                <button
                  type="button"
                  key={index}
                  className={currentPage === index ? 'is-active' : ''}
                  aria-label={`${t.page} ${index + 1}`}
                  aria-current={currentPage === index ? 'true' : undefined}
                  onClick={() => setCurrentPage(index)}
                />
              ))}
            </div>
            <button type="button" onClick={() => movePage(1)} aria-label={t.next}>→</button>
          </nav>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
