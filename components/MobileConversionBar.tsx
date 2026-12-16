import React, { useEffect, useState } from 'react';
import { trackEvent } from '../lib/analytics';
import type { Language } from '../lib/translations';

const labels = {
  fr: { quote: 'Demander un rappel', aria: 'Accès rapide au formulaire de rappel' },
  en: { quote: 'Request a call', aria: 'Quick access to the callback form' },
  ar: { quote: 'اطلب مكالمة', aria: 'الوصول السريع إلى نموذج طلب مكالمة' },
};

type MobileConversionBarProps = { language: Language };

const MobileConversionBar: React.FC<MobileConversionBarProps> = ({ language }) => {
  const t = labels[language];
  const [recallVisible, setRecallVisible] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    let observedSection: HTMLElement | null = null;
    const sectionObserver = new IntersectionObserver(([entry]) => {
      setRecallVisible(entry.isIntersecting);
    }, { rootMargin: '0px 0px -12% 0px' });
    let contentObserver: MutationObserver | null = null;

    const observeRecallSection = () => {
      const section = document.getElementById('rappel');
      if (!section || section === observedSection) return Boolean(section);
      observedSection = section;
      sectionObserver.observe(section);
      return true;
    };

    if (!observeRecallSection()) {
      contentObserver = new MutationObserver(() => {
        if (observeRecallSection()) contentObserver?.disconnect();
      });
      contentObserver.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      sectionObserver.disconnect();
      contentObserver?.disconnect();
    };
  }, []);

  return (
    <nav
      aria-label={t.aria}
      aria-hidden={recallVisible || undefined}
      className={`mobile-conversion-bar pointer-events-auto fixed bottom-6 left-4 right-24 z-[80] rounded-xl border border-[#D2E6FA] bg-white/95 p-2 shadow-xl backdrop-blur-xl pb-[calc(0.5rem+env(safe-area-inset-bottom))] touch-manipulation lg:hidden${recallVisible ? ' is-recall-visible' : ''}`}
    >
      <a
        href="/#rappel"
        onClick={() => trackEvent('quick_quote_click', { location: 'mobile_bar' })}
        className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#0554F9] px-3 text-xs font-semibold text-white transition-transform active:scale-[0.98]"
      >
        {t.quote}
      </a>
    </nav>
  );
};

export default MobileConversionBar;
