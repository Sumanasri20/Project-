import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Language } from '../types';
import { LANGUAGE_LABELS, UI_TEXT } from '../i18n/translations';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  userEmail: string | null;
  isAdmin: boolean;
  activeView: 'public' | 'admin';
  onSetView: (view: 'public' | 'admin') => void;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  onLanguageChange,
  userEmail,
  isAdmin,
  activeView,
  onSetView,
  onOpenAuth,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = UI_TEXT[language];

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    if (activeView !== 'public') {
      onSetView('public');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#FBF9F5] border-b border-stone-200">
      {/* 3-Zone Top Bar Contract */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSetView('public');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0"
        >
          {t.brand}
        </a>

        {/* Zone 2: 5 Concise Single-Line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-stone-600"
        >
          <button
            type="button"
            onClick={() => handleNavClick('myths')}
            className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.myths}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('pillars')}
            className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.pillars}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('stories')}
            className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.stories}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('campaigns')}
            className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.campaigns}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('quiz')}
            className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.quiz}
          </button>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenAuth}
            className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#9A3412] rounded-lg hover:bg-[#7C2D12] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
          >
            {userEmail ? t.nav.account : t.nav.signIn}
          </button>

          <button
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 text-stone-700 hover:text-stone-900 border border-stone-200 rounded-lg cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Operational Utility Ribbon (Language Switcher, Motto & Admin Entry) */}
      <div className="border-t border-stone-200/80 bg-[#F5F1EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-stone-600 font-medium">
            {t.motto}
          </p>

          <div className="flex items-center gap-4 flex-wrap">
            {isAdmin && (
              <button
                type="button"
                onClick={() => onSetView(activeView === 'admin' ? 'public' : 'admin')}
                className="text-xs font-semibold text-[#9A3412] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {activeView === 'admin' ? t.admin.backToSite : t.nav.admin}
              </button>
            )}

            <div
              role="group"
              aria-label="Language Selector"
              className="inline-flex items-center gap-1 p-0.5 bg-stone-200/70 rounded-lg"
            >
              {(['en', 'te', 'hi'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onLanguageChange(lang)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    language === lang
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {LANGUAGE_LABELS[lang]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-stone-200 bg-[#FBF9F5] px-4 py-4 flex flex-col gap-2"
        >
          {[
            ['myths', t.nav.myths],
            ['pillars', t.nav.pillars],
            ['stories', t.nav.stories],
            ['campaigns', t.nav.campaigns],
            ['quiz', t.nav.quiz],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => handleNavClick(id)}
              className="text-left px-3 py-2.5 text-sm font-medium text-stone-800 hover:bg-stone-100 rounded-lg cursor-pointer"
            >
              {label}
            </button>
          ))}
        </nav>
      )}
    </div>
  );
};
