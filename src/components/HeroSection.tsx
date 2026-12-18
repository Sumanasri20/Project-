import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { UI_TEXT } from '../i18n/translations';

interface HeroSectionProps {
  language: Language;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ language }) => {
  const t = UI_TEXT[language];
  const [imgError, setImgError] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="bg-[#FBF9F5] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        {/* Two-Column Balanced Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs uppercase tracking-widest text-stone-500 font-medium mb-4">
              {t.hero.eyebrow}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-stone-900 leading-[1.15] mb-6">
              {t.hero.headline}
            </h1>
            <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-xl mb-8">
              {t.hero.subcopy}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollTo('myths')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#9A3412] text-white rounded-lg hover:bg-[#7C2D12] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo('stories')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium border border-stone-300 text-stone-800 bg-white rounded-lg hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.hero.secondaryCta}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="flex-1 min-h-[280px] lg:min-h-[400px] rounded-xl overflow-hidden border border-stone-200 bg-[#F5F1EA] relative">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_unity_dignity_1797557501152.jpg"
                  alt={t.hero.imageCaption}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F5F1EA] to-[#EBE6DF]">
                  <p className="font-display text-2xl text-stone-800 mb-2">{t.brand}</p>
                  <p className="text-sm text-stone-600">{t.tagline}</p>
                </div>
              )}
            </div>
            <p className="text-xs italic text-stone-500 mt-3">{t.hero.imageCaption}</p>
          </div>
        </div>

        {/* Full-Width 4-Column Civic Principles Strip Below Hero Split */}
        <div className="mt-12 pt-10 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.hero.stats.map((item, idx) => (
            <div
              key={idx}
              className="p-5 bg-[#F5F1EA] border border-stone-200 rounded-xl"
            >
              <p className="text-xs text-stone-500 mb-1">{item.label}</p>
              <p className="font-display text-xl font-semibold text-stone-900 font-mono-tabular mb-1">
                {item.value}
              </p>
              <p className="text-xs text-stone-600 leading-relaxed">{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
