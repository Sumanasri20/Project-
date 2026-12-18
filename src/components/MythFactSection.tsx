import React, { useMemo, useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, Search, ShieldAlert } from 'lucide-react';
import { Language, MythFactItem } from '../types';
import { UI_TEXT } from '../i18n/translations';
import { STARTER_MYTHS_FACTS } from '../data/awarenessData';

interface MythFactSectionProps {
  language: Language;
  communityMyths: MythFactItem[];
}

export const MythFactSection: React.FC<MythFactSectionProps> = ({
  language,
  communityMyths,
}) => {
  const t = UI_TEXT[language];
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'anti-dowry' | 'equality' | 'superstition' | 'health'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const allItems = useMemo(() => {
    return [...communityMyths, ...STARTER_MYTHS_FACTS];
  }, [communityMyths]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allItems.filter((item) => {
      const catMatch = selectedCategory === 'all' || item.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const mythText = item.myth[language].toLowerCase();
      const factText = item.fact[language].toLowerCase();
      const source = item.evidenceSource.toLowerCase();
      return mythText.includes(q) || factText.includes(q) || source.includes(q);
    });
  }, [allItems, selectedCategory, searchQuery, language]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="myths" className="py-16 lg:py-24 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs text-stone-500 font-medium mb-2">{t.myths.sectionIndex}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 mb-4">
            {t.myths.title}
          </h2>
          <p className="text-base text-stone-600 leading-relaxed">{t.myths.subtitle}</p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div
            role="tablist"
            aria-label="Myth Categories"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F5F1EA] border border-stone-200 rounded-lg"
          >
            {(['all', 'anti-dowry', 'equality', 'superstition', 'health'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {t.myths.categories[cat]}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.myths.searchPlaceholder}
              className="w-full pl-9 pr-4 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#9A3412]"
            />
          </div>
        </div>

        {/* Comparative Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="p-10 bg-[#FBF9F5] border border-stone-200 rounded-xl text-center">
            <p className="text-sm text-stone-600">{t.myths.emptyState}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredItems.map((item) => {
              const isExpanded = expandedIds[item.id] ?? true;
              return (
                <article
                  key={item.id}
                  className="bg-[#FBF9F5] border border-stone-200 rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-stone-500 mb-4">
                      <span>
                        {t.myths.categories[item.category]}
                        <span aria-hidden="true" className="mx-2">·</span>
                        <span>{item.evidenceSource}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleExpand(item.id)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#9A3412] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{isExpanded ? t.myths.hideFact : t.myths.revealFact}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    {/* Myth Block */}
                    <div className="mb-4 pb-4 border-b border-stone-200">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#9A3412] mb-1.5">
                        <ShieldAlert className="w-4 h-4 shrink-0" />
                        <span>{t.myths.mythLabel}</span>
                      </div>
                      <h3 className="font-display text-lg font-medium text-stone-900 leading-snug">
                        “{item.myth[language]}”
                      </h3>
                    </div>

                    {/* Fact Block */}
                    {isExpanded && (
                      <div>
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#14532D] mb-1.5">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>{t.myths.factLabel}</span>
                        </div>
                        <p className="text-sm text-stone-700 leading-relaxed">
                          {item.fact[language]}
                        </p>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
