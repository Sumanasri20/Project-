import React from 'react';
import { Language } from '../types';
import { LANGUAGE_LABELS, UI_TEXT } from '../i18n/translations';

interface FooterProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  onLanguageChange,
  onNavigate,
}) => {
  const t = UI_TEXT[language];

  return (
    <footer className="bg-[#1C1917] text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-stone-800">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold text-white mb-2">{t.brand}</p>
            <p className="text-sm font-medium text-stone-200 mb-3">{t.tagline}</p>
            <p className="text-xs text-stone-400 leading-relaxed max-w-md mb-5">
              {t.footer.mission}
            </p>
            <div className="inline-flex items-center gap-1 p-1 bg-stone-800 rounded-lg">
              {(['en', 'te', 'hi'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onLanguageChange(lang)}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    language === lang
                      ? 'bg-stone-100 text-stone-900'
                      : 'text-stone-300 hover:text-white'
                  }`}
                >
                  {LANGUAGE_LABELS[lang]}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              {t.footer.sectionsTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                ['myths', t.nav.myths],
                ['pillars', t.nav.pillars],
                ['stories', t.nav.stories],
                ['campaigns', t.nav.campaigns],
                ['quiz', t.nav.quiz],
              ].map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(id)}
                    className="text-stone-300 hover:text-white hover:underline underline-offset-4 cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              {t.footer.helplinesTitle}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-300 font-mono-tabular">
              {t.footer.helplines.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-stone-400">
          <p>{t.footer.copyright}</p>
          <p>© {new Date().getFullYear()} BEYOND BELIEFS</p>
        </div>
      </div>
    </footer>
  );
};
