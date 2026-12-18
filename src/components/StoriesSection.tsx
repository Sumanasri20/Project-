import React, { useMemo, useState } from 'react';
import { Heart, MessageSquarePlus, Trash2, Lock } from 'lucide-react';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  serverTimestamp,
  writeBatch,
  setDoc,
} from 'firebase/firestore';
import { User } from 'firebase/auth';
import { db, handleFirestoreError, isVerifiedUser, OperationType } from '../firebase';
import { Language, StoryItem } from '../types';
import { LANGUAGE_LABELS, UI_TEXT } from '../i18n/translations';
import { CURATED_STORIES } from '../data/awarenessData';

interface StoriesSectionProps {
  language: Language;
  user: User | null;
  isAdmin: boolean;
  firestoreStories: StoryItem[];
  myStories: StoryItem[];
  onRefreshStories: () => Promise<void>;
  onOpenAuth: () => void;
}

export const StoriesSection: React.FC<StoriesSectionProps> = ({
  language,
  user,
  isAdmin,
  firestoreStories,
  myStories,
  onRefreshStories,
  onOpenAuth,
}) => {
  const t = UI_TEXT[language];
  const [filterCategory, setFilterCategory] = useState<'all' | 'anti-dowry' | 'equality' | 'superstition' | 'general'>('all');
  const [showForm, setShowForm] = useState(false);

  // Story Submission Form State
  const [alias, setAlias] = useState('');
  const [category, setCategory] = useState<'anti-dowry' | 'equality' | 'superstition' | 'general'>('anti-dowry');
  const [storyLang, setStoryLang] = useState<Language>(language);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Local solidarity state for instant UX & curated stories
  const [supportedIds, setSupportedIds] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem('bb_supported_stories');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });
  const [curatedSupportDelta, setCuratedSupportDelta] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem('bb_curated_support_delta');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });
  const [busySupportId, setBusySupportId] = useState<string | null>(null);

  const combinedApprovedStories = useMemo(() => {
    const merged = [...firestoreStories, ...CURATED_STORIES];
    return merged.filter((s) => filterCategory === 'all' || s.category === filterCategory);
  }, [firestoreStories, filterCategory]);

  const handleSubmitStory = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!isVerifiedUser(user)) {
      onOpenAuth();
      return;
    }

    const cleanAlias = alias.trim();
    const cleanTitle = title.trim();
    const cleanContent = content.trim();

    if (cleanAlias.length < 2 || cleanAlias.length > 60) {
      setFeedback({ type: 'error', text: 'Alias must be between 2 and 60 characters.' });
      return;
    }
    if (cleanTitle.length < 5 || cleanTitle.length > 140) {
      setFeedback({ type: 'error', text: 'Headline must be between 5 and 140 characters.' });
      return;
    }
    if (cleanContent.length < 20 || cleanContent.length > 3000) {
      setFeedback({ type: 'error', text: 'Story must be between 20 and 3000 characters.' });
      return;
    }

    setSubmitting(true);
    const storyRef = doc(collection(db, 'stories'));
    const path = `stories/${storyRef.id}`;

    try {
      await setDoc(storyRef, {
        authorUid: user.uid,
        alias: cleanAlias,
        category,
        language: storyLang,
        title: cleanTitle,
        content: cleanContent,
        status: isAdmin ? 'approved' : 'pending',
        supportCount: 0,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setAlias('');
      setTitle('');
      setContent('');
      setFeedback({ type: 'success', text: t.stories.submitSuccess });
      await onRefreshStories();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    } finally {
      setSubmitting(false);
    }
  };

  const handleStandWith = async (story: StoryItem) => {
    if (supportedIds[story.id]) return;

    if (story.authorUid === 'curated') {
      const nextSupported = { ...supportedIds, [story.id]: true };
      const nextDelta = {
        ...curatedSupportDelta,
        [story.id]: (curatedSupportDelta[story.id] || 0) + 1,
      };
      setSupportedIds(nextSupported);
      setCuratedSupportDelta(nextDelta);
      localStorage.setItem('bb_supported_stories', JSON.stringify(nextSupported));
      localStorage.setItem('bb_curated_support_delta', JSON.stringify(nextDelta));
      return;
    }

    if (!isVerifiedUser(user)) {
      onOpenAuth();
      return;
    }

    setBusySupportId(story.id);
    const supportDocRef = doc(db, 'stories', story.id, 'supports', user.uid);
    const storyDocRef = doc(db, 'stories', story.id);

    try {
      const existingSupport = await getDoc(supportDocRef);
      if (existingSupport.exists()) {
        const nextSupported = { ...supportedIds, [story.id]: true };
        setSupportedIds(nextSupported);
        localStorage.setItem('bb_supported_stories', JSON.stringify(nextSupported));
        return;
      }

      const batch = writeBatch(db);
      batch.set(supportDocRef, {
        uid: user.uid,
        storyId: story.id,
        createdAt: serverTimestamp(),
      });
      batch.update(storyDocRef, {
        supportCount: story.supportCount + 1,
        updatedAt: serverTimestamp(),
      });
      await batch.commit();

      const nextSupported = { ...supportedIds, [story.id]: true };
      setSupportedIds(nextSupported);
      localStorage.setItem('bb_supported_stories', JSON.stringify(nextSupported));
      await onRefreshStories();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `stories/${story.id}`);
    } finally {
      setBusySupportId(null);
    }
  };

  const handleDeleteOwnDraft = async (storyId: string) => {
    if (!isVerifiedUser(user)) return;
    try {
      await deleteDoc(doc(db, 'stories', storyId));
      await onRefreshStories();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `stories/${storyId}`);
    }
  };

  return (
    <section id="stories" className="py-16 lg:py-24 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <p className="text-xs text-stone-500 font-medium mb-2">{t.stories.sectionIndex}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 mb-4">
              {t.stories.title}
            </h2>
            <p className="text-base text-stone-600 leading-relaxed">{t.stories.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#9A3412] text-white rounded-lg hover:bg-[#7C2D12] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>{showForm ? t.stories.closeForm : t.stories.shareButton}</span>
          </button>
        </div>

        {/* Submission Drawer */}
        {showForm && (
          <div className="mb-12 bg-[#FBF9F5] border border-stone-200 rounded-xl p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 mb-6 pb-4 border-b border-stone-200">
              <div>
                <h3 className="font-display text-xl font-semibold text-stone-900 mb-1">
                  {t.stories.formTitle}
                </h3>
                <p className="text-xs text-stone-600 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                  <span>{t.stories.formNotice}</span>
                </p>
              </div>
            </div>

            {!user ? (
              <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-stone-700">{t.stories.signInRequired}</p>
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="px-4 py-2 text-sm font-medium bg-[#9A3412] text-white rounded-lg hover:bg-[#7C2D12] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.nav.signIn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitStory} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1.5">
                      {t.stories.aliasLabel}
                    </label>
                    <input
                      type="text"
                      required
                      minLength={2}
                      maxLength={60}
                      value={alias}
                      onChange={(e) => setAlias(e.target.value)}
                      placeholder={t.stories.aliasPlaceholder}
                      className="w-full px-3.5 py-2 text-sm bg-white border border-stone-200 rounded-lg focus:outline-none focus:border-[#9A3412]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1.5">
                      {t.stories.categoryLabel}
                    </label>
                    <select
                      value={category}
                      onChange={(e) =>
                        setCategory(e.target.value as 'anti-dowry' | 'equality' | 'superstition' | 'general')
                      }
                      className="w-full px-3.5 py-2 text-sm bg-white border border-stone-200 rounded-lg focus:outline-none focus:border-[#9A3412]"
                    >
                      <option value="anti-dowry">{t.stories.categories['anti-dowry']}</option>
                      <option value="equality">{t.stories.categories.equality}</option>
                      <option value="superstition">{t.stories.categories.superstition}</option>
                      <option value="general">{t.stories.categories.general}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1.5">
                      {t.stories.languageLabel}
                    </label>
                    <select
                      value={storyLang}
                      onChange={(e) => setStoryLang(e.target.value as Language)}
                      className="w-full px-3.5 py-2 text-sm bg-white border border-stone-200 rounded-lg focus:outline-none focus:border-[#9A3412]"
                    >
                      <option value="en">{LANGUAGE_LABELS.en}</option>
                      <option value="te">{LANGUAGE_LABELS.te}</option>
                      <option value="hi">{LANGUAGE_LABELS.hi}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    {t.stories.storyTitleLabel}
                  </label>
                  <input
                    type="text"
                    required
                    minLength={5}
                    maxLength={140}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={t.stories.storyTitlePlaceholder}
                    className="w-full px-3.5 py-2 text-sm bg-white border border-stone-200 rounded-lg focus:outline-none focus:border-[#9A3412]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    {t.stories.storyBodyLabel}
                  </label>
                  <textarea
                    rows={4}
                    required
                    minLength={20}
                    maxLength={3000}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder={t.stories.storyBodyPlaceholder}
                    className="w-full px-3.5 py-2 text-sm bg-white border border-stone-200 rounded-lg focus:outline-none focus:border-[#9A3412]"
                  />
                </div>

                {feedback && (
                  <p
                    className={`text-sm font-medium ${
                      feedback.type === 'success' ? 'text-[#14532D]' : 'text-[#9A3412]'
                    }`}
                  >
                    {feedback.text}
                  </p>
                )}

                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-4 py-2 text-sm font-medium border border-stone-300 text-stone-700 rounded-lg hover:bg-stone-50 cursor-pointer"
                  >
                    {t.campaigns.cancel}
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2 text-sm font-medium bg-[#9A3412] text-white rounded-lg hover:bg-[#7C2D12] disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? t.stories.submitting : t.stories.submitStory}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* User's Own Submitted Stories Status Bar */}
        {user && myStories.length > 0 && (
          <div className="mb-10 p-5 bg-[#F5F1EA] border border-stone-200 rounded-xl">
            <h3 className="text-sm font-semibold text-stone-900 mb-3">
              {t.stories.myStoriesTitle}
            </h3>
            <div className="space-y-3">
              {myStories.map((st) => (
                <div
                  key={st.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white border border-stone-200 rounded-lg px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-medium text-stone-900">{st.title}</p>
                    <p className="text-xs text-stone-500 mt-0.5">
                      {st.alias}
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span
                        className={
                          st.status === 'approved'
                            ? 'text-[#14532D] font-medium'
                            : st.status === 'rejected'
                            ? 'text-[#9A3412] font-medium'
                            : 'text-stone-600 font-medium'
                        }
                      >
                        {st.status === 'approved'
                          ? t.stories.approvedBadge
                          : st.status === 'rejected'
                          ? t.stories.rejectedBadge
                          : t.stories.pendingBadge}
                      </span>
                      {st.moderatorNote && (
                        <>
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          <span>{st.moderatorNote}</span>
                        </>
                      )}
                    </p>
                  </div>
                  {st.status !== 'approved' && (
                    <button
                      type="button"
                      onClick={() => handleDeleteOwnDraft(st.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#9A3412] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t.stories.deleteDraft}</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Filter Bar */}
        <div className="mb-8">
          <div
            role="tablist"
            aria-label="Story Categories"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F5F1EA] border border-stone-200 rounded-lg"
          >
            {(['all', 'anti-dowry', 'equality', 'superstition', 'general'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filterCategory === cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filterCategory === cat
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {cat === 'all' ? t.stories.filterAll : t.stories.categories[cat]}
              </button>
            ))}
          </div>
        </div>

        {/* Stories Grid */}
        {combinedApprovedStories.length === 0 ? (
          <div className="p-10 bg-[#FBF9F5] border border-stone-200 rounded-xl text-center">
            <p className="text-sm text-stone-600">{t.stories.noStories}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {combinedApprovedStories.map((story) => {
              const isSupported = Boolean(supportedIds[story.id]);
              const count =
                story.supportCount +
                (story.authorUid === 'curated' ? curatedSupportDelta[story.id] || 0 : 0);

              return (
                <article
                  key={story.id}
                  className="bg-[#FBF9F5] border border-stone-200 rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs text-stone-500 mb-3">
                      <span>{t.stories.categories[story.category]}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span>{LANGUAGE_LABELS[story.language]}</span>
                    </p>
                    <h3 className="font-display text-xl font-medium text-stone-900 leading-snug mb-3">
                      {story.title}
                    </h3>
                    <p className="text-sm text-stone-700 leading-relaxed mb-6">
                      {story.content}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-stone-200 flex items-center justify-between gap-3">
                    <p className="text-xs text-stone-600 truncate">— {story.alias}</p>
                    <button
                      type="button"
                      disabled={isSupported || busySupportId === story.id}
                      onClick={() => handleStandWith(story)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSupported
                          ? 'bg-[#14532D]/10 border-[#14532D]/20 text-[#14532D]'
                          : 'bg-white border-stone-200 text-stone-700 hover:border-[#9A3412] hover:text-[#9A3412]'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isSupported ? 'fill-current' : ''}`} />
                      <span className="font-mono-tabular">{count}</span>
                      <span>{isSupported ? t.stories.stoodWithLabel : t.stories.standWithButton}</span>
                    </button>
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
