import React from 'react';
import type { Language } from '../lib/translations';
import { featuredWebProjects } from '../data/featured-projects';

const labels: Record<Language, string> = {
  fr: 'ILS NOUS FONT CONFIANCE',
  en: 'TRUSTED BY BRANDS WITH AMBITION',
  ar: 'شركاء يثقون بنا',
};

const HomePartners: React.FC<{ language: Language }> = ({ language }) => (
  <section className="iv-home-partners" aria-label={labels[language]}>
    <div className="iv-home-partners-label">
      <span className="iv-section-pill"><i aria-hidden="true" />{labels[language]}</span>
    </div>
    <div className="iv-home-partners-viewport" dir="ltr">
      <div className="iv-home-partners-track">
        {[0, 1].map((set) => (
          <div className="iv-home-partners-set" key={set} aria-hidden={set === 1}>
            {featuredWebProjects.map((project) => (
              <span className="iv-home-partner-name" key={`${set}-${project.name}`}>{project.name}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HomePartners;
