import React, { useState } from 'react';
import { PhoneCall, Scale, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { UI_TEXT } from '../i18n/translations';
import { PILLAR_DOSSIERS } from '../data/awarenessData';

interface PillarsSectionProps {
  language: Language;
}

export const PillarsSection: React.FC<PillarsSectionProps> = ({ language }) => {
  const t = UI_TEXT[language];
  const [activeTab, setActiveTab] = useState<'equality' | 'anti-dowry' | 'superstition'>('equality');
  const [dowryAmount, setDowryAmount] = useState<number>(500000);
  const [loanYears, setLoanYears] = useState<number>(5);

  const dossier = PILLAR_DOSSIERS[activeTab];

  // Compound rural credit cost comparison (14% annual interest)
  const totalRepayment = Math.round(dowryAmount * Math.pow(1.14, loanYears));
  const educationYears = Math.max(1, Math.round(totalRepayment / 120000));

  return (
    <section id="pillars" className="py-16 lg:py-24 bg-[#F5F1EA] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs text-stone-500 font-medium mb-2">{t.pillars.sectionIndex}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 mb-4">
            {t.pillars.title}
          </h2>
          <p className="text-base text-stone-600 leading-relaxed">{t.pillars.subtitle}</p>
        </div>

        {/* Pillar Segmented Tabs */}
        <div
          role="tablist"
          aria-label="Awareness Pillars"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-stone-200/70 rounded-lg mb-10"
        >
          {(['equality', 'anti-dowry', 'superstition'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-700 hover:text-stone-900'
              }`}
            >
              {t.pillars.tabs[tab]}
            </button>
          ))}
        </div>

        {/* Editorial Two-Column Reading Canvas */}
        <div className="bg-white border border-stone-200 rounded-xl p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900 leading-snug mb-4">
                {dossier.headline[language]}
              </h3>
              <p className="text-base text-stone-700 leading-relaxed mb-8">
                {dossier.lead[language]}
              </p>

              {/* Pull Quote without thick left accent stripe */}
              <blockquote className="py-6 my-6 border-y border-stone-200">
                <p className="font-display text-xl italic text-stone-800 leading-relaxed">
                  “{dossier.pullQuote[language]}”
                </p>
              </blockquote>

              <div>
                <h4 className="text-sm font-semibold text-stone-900 mb-4 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#9A3412]" />
                  <span>{t.pillars.actionHeading}</span>
                </h4>
                <ol className="space-y-3">
                  {dossier.actions.map((action, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-stone-700 leading-relaxed"
                    >
                      <span className="font-mono-tabular text-xs font-semibold text-[#9A3412] pt-0.5 shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{action[language]}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Legal & Constitutional Protections */}
              <div className="p-6 bg-[#FBF9F5] border border-stone-200 rounded-xl">
                <h4 className="text-sm font-semibold text-stone-900 mb-4 flex items-center gap-2">
                  <Scale className="w-4 h-4 text-[#9A3412]" />
                  <span>{t.pillars.rightsHeading}</span>
                </h4>
                <ul className="space-y-4">
                  {dossier.rights.map((right, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-stone-700 leading-relaxed pb-3 border-b border-stone-200 last:border-b-0 last:pb-0"
                    >
                      {right[language]}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interactive Dowry Cost Explorer when Anti-Dowry tab active, or Helplines */}
              {activeTab === 'anti-dowry' ? (
                <div className="p-6 bg-[#FBF9F5] border border-stone-200 rounded-xl">
                  <h4 className="font-display text-lg font-semibold text-stone-900 mb-2">
                    {t.pillars.dowryToolTitle}
                  </h4>
                  <p className="text-xs text-stone-600 leading-relaxed mb-5">
                    {t.pillars.dowryToolDesc}
                  </p>

                  <div className="space-y-4 mb-5">
                    <div>
                      <div className="flex justify-between text-xs text-stone-700 mb-1">
                        <label htmlFor="dowry-amount">{t.pillars.dowryAmountLabel}</label>
                        <span className="font-mono-tabular font-semibold">
                          ₹{dowryAmount.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <input
                        id="dowry-amount"
                        type="range"
                        min={100000}
                        max={2500000}
                        step={50000}
                        value={dowryAmount}
                        onChange={(e) => setDowryAmount(Number(e.target.value))}
                        className="w-full accent-[#9A3412] cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs text-stone-700 mb-1">
                        <label htmlFor="loan-years">{t.pillars.dowryLoanYearsLabel}</label>
                        <span className="font-mono-tabular font-semibold">{loanYears}</span>
                      </div>
                      <input
                        id="loan-years"
                        type="range"
                        min={1}
                        max={12}
                        step={1}
                        value={loanYears}
                        onChange={(e) => setLoanYears(Number(e.target.value))}
                        className="w-full accent-[#9A3412] cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-stone-500 mb-1">{t.pillars.dowryCalculatedLoss}</p>
                      <p className="font-mono-tabular text-lg font-semibold text-[#9A3412]">
                        ₹{totalRepayment.toLocaleString('en-IN')}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-stone-500 mb-1">
                        {t.pillars.dowryEducationEquivalent}
                      </p>
                      <p className="font-mono-tabular text-lg font-semibold text-[#14532D]">
                        {educationYears} {language === 'en' ? 'yrs' : language === 'te' ? 'సం.' : 'वर्ष'}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-6 bg-[#FBF9F5] border border-stone-200 rounded-xl">
                  <h4 className="text-sm font-semibold text-stone-900 mb-3 flex items-center gap-2">
                    <PhoneCall className="w-4 h-4 text-[#9A3412]" />
                    <span>{t.pillars.helplineHeading}</span>
                  </h4>
                  <ul className="space-y-2 text-sm text-stone-700">
                    {t.footer.helplines.map((line, idx) => (
                      <li key={idx} className="font-mono-tabular text-xs sm:text-sm">
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
