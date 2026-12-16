import React from 'react';
import type { Language } from '../lib/translations';

interface FloatingLanguageSwitcherProps {
  language: Language;
  onChangeLanguage: (language: Language) => void;
}

const options: Array<{ code: Language; label: string }> = [
  { code: 'fr', label: 'Français' },
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'العربية' },
];

const FloatingLanguageSwitcher: React.FC<FloatingLanguageSwitcherProps> = ({ language, onChangeLanguage }) => (
  <div
    className="iv-floating-language-switch"
    role="group"
    aria-label={language === 'ar' ? 'تغيير اللغة' : language === 'en' ? 'Change language' : 'Changer de langue'}
  >
    {options.map((option) => (
      <button
        key={option.code}
        type="button"
        className={`iv-floating-language-btn${language === option.code ? ' is-active' : ''}`}
        onClick={() => onChangeLanguage(option.code)}
        aria-pressed={language === option.code}
        aria-label={option.label}
        title={option.label}
        lang={option.code}
      >
        {option.code.toUpperCase()}
      </button>
    ))}
  </div>
);

export default FloatingLanguageSwitcher;
