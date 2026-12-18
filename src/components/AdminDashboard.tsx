import React, { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, Check, Plus, Trash2, X } from 'lucide-react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { User } from 'firebase/auth';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { AdminRoleRecord, CampaignItem, Language, MythFactItem, StoryItem } from '../types';
import { LANGUAGE_LABELS, UI_TEXT } from '../i18n/translations';
import { STARTER_CAMPAIGNS } from '../data/awarenessData';

interface AdminDashboardProps {
  language: Language;
  user: User;
  onBackToSite: () => void;
  onRefreshPublicData: () => Promise<void>;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  language,
  user,
  onBackToSite,
  onRefreshPublicData,
}) => {
  const t = UI_TEXT[language];
  const [activeTab, setActiveTab] = useState<'moderation' | 'campaigns' | 'myths' | 'access'>('moderation');
  const [loading, setLoading] = useState(true);

  const [stories, setStories] = useState<StoryItem[]>([]);
  const [campaigns, setCampaigns] = useState<CampaignItem[]>([]);
  const [myths, setMyths] = useState<MythFactItem[]>([]);
  const [admins, setAdmins] = useState<AdminRoleRecord[]>([]);

  const [storyFilter, setStoryFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // New Campaign Form
  const [campSlug, setCampSlug] = useState('');
  const [campCategory, setCampCategory] = useState<'anti-dowry' | 'equality' | 'superstition' | 'education'>('equality');
  const [campTitleEn, setCampTitleEn] = useState('');
  const [campTitleTe, setCampTitleTe] = useState('');
  const [campTitleHi, setCampTitleHi] = useState('');
  const [campSummaryEn, setCampSummaryEn] = useState('');
  const [campSummaryTe, setCampSummaryTe] = useState('');
  const [campSummaryHi, setCampSummaryHi] = useState('');
  const [campPledgeEn, setCampPledgeEn] = useState('');
  const [campPledgeTe, setCampPledgeTe] = useState('');
  const [campPledgeHi, setCampPledgeHi] = useState('');
  const [campGoal, setCampGoal] = useState(1000);

  // New Myth vs Fact Form
  const [mythCategory, setMythCategory] = useState<'anti-dowry' | 'equality' | 'superstition' | 'health'>('superstition');
  const [mythEn, setMythEn] = useState('');
  const [mythTe, setMythTe] = useState('');
  const [mythHi, setMythHi] = useState('');
  const [factEn, setFactEn] = useState('');
  const [factTe, setFactTe] = useState('');
  const [factHi, setFactHi] = useState('');
  const [mythSource, setMythSource] = useState('');

  // New Admin Form
  const [newAdminUid, setNewAdminUid] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');

  const loadAdminData = useCallback(async () => {
    setLoading(true);
    try {
      const [storiesSnap, campSnap, mythsSnap, adminsSnap] = await Promise.all([
        getDocs(collection(db, 'stories')),
        getDocs(collection(db, 'campaigns')),
        getDocs(collection(db, 'myths')),
        getDocs(collection(db, 'admins')),
      ]);

      setStories(
        storiesSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<StoryItem, 'id'>),
        }))
      );

      setCampaigns(
        campSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            slug: data.slug,
            category: data.category,
            title: { en: data.titleEn, te: data.titleTe, hi: data.titleHi },
            summary: { en: data.summaryEn, te: data.summaryTe, hi: data.summaryHi },
            pledgeStatement: {
              en: data.pledgeStatementEn,
              te: data.pledgeStatementTe,
              hi: data.pledgeStatementHi,
            },
            goalPledges: data.goalPledges,
            pledgeCount: data.pledgeCount,
            active: data.active,
            isFirestoreBacked: true,
          };
        })
      );

      setMyths(
        mythsSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            category: data.category,
            myth: { en: data.mythEn, te: data.mythTe, hi: data.mythHi },
            fact: { en: data.factEn, te: data.factTe, hi: data.factHi },
            evidenceSource: data.evidenceSource,
            published: data.published,
            createdBy: data.createdBy,
            isCommunity: true,
          };
        })
      );

      setAdmins(
        adminsSnap.docs.map((d) => ({
          ...(d.data() as AdminRoleRecord),
          uid: d.id,
        }))
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'admin/dashboard');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAdminData();
  }, [loadAdminData]);

  const handleModerateStory = async (storyId: string, nextStatus: 'approved' | 'rejected') => {
    const note = (notes[storyId] || '').trim().slice(0, 300);
    try {
      await updateDoc(doc(db, 'stories', storyId), {
        status: nextStatus,
        ...(note ? { moderatorNote: note } : {}),
        updatedAt: serverTimestamp(),
      });
      await loadAdminData();
      await onRefreshPublicData();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `stories/${storyId}`);
    }
  };

  const handleDeleteStory = async (storyId: string) => {
    try {
      await deleteDoc(doc(db, 'stories', storyId));
      await loadAdminData();
      await onRefreshPublicData();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `stories/${storyId}`);
    }
  };

  const handleInitializeStarterCampaigns = async () => {
    setStatusMessage(null);
    const existingSlugs = new Set(campaigns.map((c) => c.slug));
    let createdCount = 0;

    for (const starter of STARTER_CAMPAIGNS) {
      if (existingSlugs.has(starter.slug)) continue;
      const ref = doc(db, 'campaigns', starter.slug);
      try {
        await setDoc(ref, {
          slug: starter.slug,
          category: starter.category,
          titleEn: starter.title.en,
          titleTe: starter.title.te,
          titleHi: starter.title.hi,
          summaryEn: starter.summary.en,
          summaryTe: starter.summary.te,
          summaryHi: starter.summary.hi,
          pledgeStatementEn: starter.pledgeStatement.en,
          pledgeStatementTe: starter.pledgeStatement.te,
          pledgeStatementHi: starter.pledgeStatement.hi,
          goalPledges: starter.goalPledges,
          pledgeCount: starter.pledgeCount,
          active: true,
          createdBy: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        createdCount += 1;
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `campaigns/${starter.slug}`);
      }
    }

    setStatusMessage(
      createdCount > 0
        ? `Initialized ${createdCount} starter campaigns in Firestore.`
        : 'All starter campaigns are already initialized.'
    );
    await loadAdminData();
    await onRefreshPublicData();
  };

  const handleCreateCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    const cleanSlug = campSlug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '-')
      .replace(/^-+|-+$/g, '');

    if (cleanSlug.length < 2) {
      setStatusMessage('Slug must contain at least 2 lowercase letters or digits.');
      return;
    }

    const ref = doc(collection(db, 'campaigns'));
    try {
      await setDoc(ref, {
        slug: cleanSlug,
        category: campCategory,
        titleEn: campTitleEn.trim(),
        titleTe: (campTitleTe || campTitleEn).trim(),
        titleHi: (campTitleHi || campTitleEn).trim(),
        summaryEn: campSummaryEn.trim(),
        summaryTe: (campSummaryTe || campSummaryEn).trim(),
        summaryHi: (campSummaryHi || campSummaryEn).trim(),
        pledgeStatementEn: campPledgeEn.trim(),
        pledgeStatementTe: (campPledgeTe || campPledgeEn).trim(),
        pledgeStatementHi: (campPledgeHi || campPledgeEn).trim(),
        goalPledges: Number(campGoal),
        pledgeCount: 0,
        active: true,
        createdBy: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setCampSlug('');
      setCampTitleEn('');
      setCampTitleTe('');
      setCampTitleHi('');
      setCampSummaryEn('');
      setCampSummaryTe('');
      setCampSummaryHi('');
      setCampPledgeEn('');
      setCampPledgeTe('');
      setCampPledgeHi('');
      setStatusMessage('Campaign published.');
      await loadAdminData();
      await onRefreshPublicData();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `campaigns/${ref.id}`);
    }
  };

  const handleToggleCampaign = async (camp: CampaignItem) => {
    try {
      await updateDoc(doc(db, 'campaigns', camp.id), {
        active: !camp.active,
        updatedAt: serverTimestamp(),
      });
      await loadAdminData();
      await onRefreshPublicData();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `campaigns/${camp.id}`);
    }
  };

  const handleCreateMyth = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    const ref = doc(collection(db, 'myths'));
    try {
      await setDoc(ref, {
        category: mythCategory,
        mythEn: mythEn.trim(),
        mythTe: (mythTe || mythEn).trim(),
        mythHi: (mythHi || mythEn).trim(),
        factEn: factEn.trim(),
        factTe: (factTe || factEn).trim(),
        factHi: (factHi || factEn).trim(),
        evidenceSource: mythSource.trim(),
        published: true,
        createdBy: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setMythEn('');
      setMythTe('');
      setMythHi('');
      setFactEn('');
      setFactTe('');
      setFactHi('');
      setMythSource('');
      setStatusMessage('Myth vs Fact entry published.');
      await loadAdminData();
      await onRefreshPublicData();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `myths/${ref.id}`);
    }
  };

  const handleToggleMyth = async (item: MythFactItem) => {
    try {
      await updateDoc(doc(db, 'myths', item.id), {
        published: !item.published,
        updatedAt: serverTimestamp(),
      });
      await loadAdminData();
      await onRefreshPublicData();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `myths/${item.id}`);
    }
  };

  const handleDeleteMyth = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'myths', id));
      await loadAdminData();
      await onRefreshPublicData();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `myths/${id}`);
    }
  };

  const handleGrantAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    const uid = newAdminUid.trim();
    const email = newAdminEmail.trim();
    if (!uid || !email) return;
    try {
      await setDoc(doc(db, 'admins', uid), {
        uid,
        email,
        grantedBy: user.uid,
        createdAt: serverTimestamp(),
      });
      setNewAdminUid('');
      setNewAdminEmail('');
      setStatusMessage(`Admin role granted to ${email}.`);
      await loadAdminData();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `admins/${uid}`);
    }
  };

  const handleRevokeAdmin = async (uid: string) => {
    try {
      await deleteDoc(doc(db, 'admins', uid));
      await loadAdminData();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `admins/${uid}`);
    }
  };

  const pendingCount = stories.filter((s) => s.status === 'pending').length;
  const approvedCount = stories.filter((s) => s.status === 'approved').length;
  const activeCampaignsCount = campaigns.filter((c) => c.active).length;
  const publishedMythsCount = myths.filter((m) => m.published).length;
  const filteredStories = stories.filter((s) => storyFilter === 'all' || s.status === storyFilter);

  return (
    <main className="min-h-screen bg-[#FBF9F5] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-stone-200 mb-8">
          <div>
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9A3412] hover:underline mb-3 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t.admin.backToSite}</span>
            </button>
            <h1 className="font-display text-3xl font-semibold text-stone-900">
              {t.admin.title}
            </h1>
            <p className="text-sm text-stone-600 mt-1">{t.admin.subtitle}</p>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            [t.admin.metrics.pendingStories, pendingCount],
            [t.admin.metrics.approvedStories, approvedCount],
            [t.admin.metrics.liveCampaigns, activeCampaignsCount],
            [t.admin.metrics.communityMyths, publishedMythsCount],
          ].map(([label, val], idx) => (
            <div key={idx} className="p-5 bg-white border border-stone-200 rounded-xl">
              <p className="text-xs text-stone-500 mb-1">{label}</p>
              <p className="font-display text-2xl font-semibold text-stone-900 font-mono-tabular">
                {val}
              </p>
            </div>
          ))}
        </div>

        {statusMessage && (
          <div className="mb-6 p-4 bg-white border border-stone-200 rounded-lg text-sm font-medium text-[#14532D]">
            {statusMessage}
          </div>
        )}

        {/* Admin Navigation Tabs */}
        <div
          role="tablist"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F5F1EA] border border-stone-200 rounded-lg mb-8"
        >
          {(['moderation', 'campaigns', 'myths', 'access'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {t.admin.tabs[tab]}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="p-10 bg-white border border-stone-200 rounded-xl text-sm text-stone-600">
            Loading workspace data...
          </div>
        ) : (
          <>
            {/* Tab 1: Story Moderation */}
            {activeTab === 'moderation' && (
              <div className="space-y-6">
                <div className="flex flex-wrap gap-2">
                  {(['pending', 'approved', 'rejected', 'all'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStoryFilter(st)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                        storyFilter === st
                          ? 'bg-stone-900 text-white border-stone-900'
                          : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
                      }`}
                    >
                      {st.charAt(0).toUpperCase() + st.slice(1)}
                    </button>
                  ))}
                </div>

                {filteredStories.length === 0 ? (
                  <div className="p-10 bg-white border border-stone-200 rounded-xl text-sm text-stone-600">
                    {t.admin.noPendingStories}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredStories.map((story) => (
                      <div
                        key={story.id}
                        className="bg-white border border-stone-200 rounded-xl p-6 space-y-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
                          <span>
                            {story.alias} · {story.category} · {LANGUAGE_LABELS[story.language]}
                          </span>
                          <span className="font-semibold text-stone-800 uppercase">
                            {story.status}
                          </span>
                        </div>
                        <h3 className="font-display text-xl font-medium text-stone-900">
                          {story.title}
                        </h3>
                        <p className="text-sm text-stone-700 leading-relaxed">{story.content}</p>

                        <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center gap-3">
                          <input
                            type="text"
                            maxLength={300}
                            value={notes[story.id] || ''}
                            onChange={(e) =>
                              setNotes((prev) => ({ ...prev, [story.id]: e.target.value }))
                            }
                            placeholder={t.admin.moderatorNotePlaceholder}
                            className="flex-1 px-3 py-2 text-xs bg-[#FBF9F5] border border-stone-200 rounded-lg"
                          />
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleModerateStory(story.id, 'approved')}
                              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium bg-[#14532D] text-white rounded-lg hover:opacity-90 cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>{t.admin.approve}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleModerateStory(story.id, 'rejected')}
                              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium bg-[#9A3412] text-white rounded-lg hover:opacity-90 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                              <span>{t.admin.reject}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteStory(story.id)}
                              className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium border border-stone-300 text-stone-700 rounded-lg hover:bg-stone-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>{t.admin.delete}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Tab 2: Campaigns Manager */}
            {activeTab === 'campaigns' && (
              <div className="space-y-8">
                <div className="flex flex-wrap items-center justify-between gap-4 p-6 bg-white border border-stone-200 rounded-xl">
                  <div>
                    <h2 className="font-display text-lg font-semibold text-stone-900">
                      Firestore Campaigns ({campaigns.length})
                    </h2>
                    <p className="text-xs text-stone-600 mt-0.5">
                      Sync the 3 flagship campaigns into Firestore to enable live multi-user pledges.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleInitializeStarterCampaigns}
                    className="px-4 py-2 text-xs font-medium bg-[#9A3412] text-white rounded-lg hover:bg-[#7C2D12] cursor-pointer"
                  >
                    {t.admin.initStarterCampaigns}
                  </button>
                </div>

                {campaigns.length > 0 && (
                  <div className="space-y-3">
                    {campaigns.map((camp) => (
                      <div
                        key={camp.id}
                        className="p-5 bg-white border border-stone-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div>
                          <p className="text-xs text-stone-500 font-mono-tabular">
                            {camp.slug} · {camp.pledgeCount} / {camp.goalPledges} ·{' '}
                            {camp.active ? 'Active' : 'Paused'}
                          </p>
                          <p className="font-display text-lg font-medium text-stone-900">
                            {camp.title[language]}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleToggleCampaign(camp)}
                          className="px-3.5 py-2 text-xs font-medium border border-stone-300 text-stone-700 rounded-lg hover:bg-stone-50 shrink-0 cursor-pointer"
                        >
                          {t.admin.toggleActive}
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <form
                  onSubmit={handleCreateCampaign}
                  className="bg-white border border-stone-200 rounded-xl p-6 space-y-4"
                >
                  <h3 className="font-display text-xl font-semibold text-stone-900">
                    {t.admin.createCampaignTitle}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="slug-name (e.g. equal-pay-now)"
                      value={campSlug}
                      onChange={(e) => setCampSlug(e.target.value)}
                      className="px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg"
                    />
                    <select
                      value={campCategory}
                      onChange={(e) =>
                        setCampCategory(
                          e.target.value as 'anti-dowry' | 'equality' | 'superstition' | 'education'
                        )
                      }
                      className="px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg"
                    >
                      <option value="equality">Equality</option>
                      <option value="anti-dowry">Anti-Dowry</option>
                      <option value="superstition">Superstition</option>
                      <option value="education">Education</option>
                    </select>
                    <input
                      type="number"
                      min={10}
                      max={10000000}
                      required
                      value={campGoal}
                      onChange={(e) => setCampGoal(Number(e.target.value))}
                      className="px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                      type="text"
                      required
                      minLength={3}
                      maxLength={140}
                      placeholder="Title (English) *"
                      value={campTitleEn}
                      onChange={(e) => setCampTitleEn(e.target.value)}
                      className="px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg"
                    />
                    <input
                      type="text"
                      maxLength={140}
                      placeholder="Title (Telugu)"
                      value={campTitleTe}
                      onChange={(e) => setCampTitleTe(e.target.value)}
                      className="px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg"
                    />
                    <input
                      type="text"
                      maxLength={140}
                      placeholder="Title (Hindi)"
                      value={campTitleHi}
                      onChange={(e) => setCampTitleHi(e.target.value)}
                      className="px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <textarea
                      rows={2}
                      required
                      minLength={10}
                      maxLength={600}
                      placeholder="Summary (English) *"
                      value={campSummaryEn}
                      onChange={(e) => setCampSummaryEn(e.target.value)}
                      className="px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg"
                    />
                    <textarea
                      rows={2}
                      maxLength={600}
                      placeholder="Summary (Telugu)"
                      value={campSummaryTe}
                      onChange={(e) => setCampSummaryTe(e.target.value)}
                      className="px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg"
                    />
                    <textarea
                      rows={2}
                      maxLength={600}
                      placeholder="Summary (Hindi)"
                      value={campSummaryHi}
                      onChange={(e) => setCampSummaryHi(e.target.value)}
                      className="px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                      type="text"
                      required
                      minLength={10}
                      maxLength={300}
                      placeholder="Pledge Statement (English) *"
                      value={campPledgeEn}
                      onChange={(e) => setCampPledgeEn(e.target.value)}
                      className="px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg"
                    />
                    <input
                      type="text"
                      maxLength={300}
                      placeholder="Pledge Statement (Telugu)"
                      value={campPledgeTe}
                      onChange={(e) => setCampPledgeTe(e.target.value)}
                      className="px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg"
                    />
                    <input
                      type="text"
                      maxLength={300}
                      placeholder="Pledge Statement (Hindi)"
                      value={campPledgeHi}
                      onChange={(e) => setCampPledgeHi(e.target.value)}
                      className="px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium bg-[#9A3412] text-white rounded-lg hover:bg-[#7C2D12] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t.admin.createCampaignTitle}</span>
                  </button>
                </form>
              </div>
            )}

            {/* Tab 3: Myth vs Fact Publisher */}
            {activeTab === 'myths' && (
              <div className="space-y-8">
                <form
                  onSubmit={handleCreateMyth}
                  className="bg-white border border-stone-200 rounded-xl p-6 space-y-4"
                >
                  <h3 className="font-display text-xl font-semibold text-stone-900">
                    {t.admin.createMythTitle}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <select
                      value={mythCategory}
                      onChange={(e) =>
                        setMythCategory(
                          e.target.value as 'anti-dowry' | 'equality' | 'superstition' | 'health'
                        )
                      }
                      className="px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg"
                    >
                      <option value="superstition">Superstition</option>
                      <option value="anti-dowry">Anti-Dowry</option>
                      <option value="equality">Equality</option>
                      <option value="health">Health & Dignity</option>
                    </select>
                    <input
                      type="text"
                      required
                      minLength={3}
                      maxLength={180}
                      placeholder="Evidence Source (e.g. WHO Report / Act 1961) *"
                      value={mythSource}
                      onChange={(e) => setMythSource(e.target.value)}
                      className="px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                      type="text"
                      required
                      minLength={5}
                      maxLength={280}
                      placeholder="Myth (English) *"
                      value={mythEn}
                      onChange={(e) => setMythEn(e.target.value)}
                      className="px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg"
                    />
                    <input
                      type="text"
                      maxLength={280}
                      placeholder="Myth (Telugu)"
                      value={mythTe}
                      onChange={(e) => setMythTe(e.target.value)}
                      className="px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg"
                    />
                    <input
                      type="text"
                      maxLength={280}
                      placeholder="Myth (Hindi)"
                      value={mythHi}
                      onChange={(e) => setMythHi(e.target.value)}
                      className="px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <textarea
                      rows={3}
                      required
                      minLength={10}
                      maxLength={600}
                      placeholder="Verified Fact (English) *"
                      value={factEn}
                      onChange={(e) => setFactEn(e.target.value)}
                      className="px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg"
                    />
                    <textarea
                      rows={3}
                      maxLength={600}
                      placeholder="Verified Fact (Telugu)"
                      value={factTe}
                      onChange={(e) => setFactTe(e.target.value)}
                      className="px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg"
                    />
                    <textarea
                      rows={3}
                      maxLength={600}
                      placeholder="Verified Fact (Hindi)"
                      value={factHi}
                      onChange={(e) => setFactHi(e.target.value)}
                      className="px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium bg-[#9A3412] text-white rounded-lg hover:bg-[#7C2D12] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t.admin.createMythTitle}</span>
                  </button>
                </form>

                {myths.length > 0 && (
                  <div className="space-y-3">
                    {myths.map((item) => (
                      <div
                        key={item.id}
                        className="p-5 bg-white border border-stone-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div>
                          <p className="text-xs text-stone-500">
                            {item.category} · {item.evidenceSource} ·{' '}
                            {item.published ? 'Published' : 'Draft'}
                          </p>
                          <p className="font-display text-base font-medium text-stone-900 mt-1">
                            {item.myth[language]}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleToggleMyth(item)}
                            className="px-3 py-1.5 text-xs font-medium border border-stone-300 rounded-lg hover:bg-stone-50 cursor-pointer"
                          >
                            {t.admin.toggleActive}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteMyth(item.id)}
                            className="px-3 py-1.5 text-xs font-medium text-[#9A3412] border border-stone-300 rounded-lg hover:bg-stone-50 cursor-pointer"
                          >
                            {t.admin.delete}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Tab 4: Admin Access */}
            {activeTab === 'access' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleGrantAdmin}
                  className="bg-white border border-stone-200 rounded-xl p-6 space-y-4 max-w-2xl"
                >
                  <h3 className="font-display text-xl font-semibold text-stone-900">
                    {t.admin.grantAdminTitle}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">
                        {t.admin.uidLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={newAdminUid}
                        onChange={(e) => setNewAdminUid(e.target.value)}
                        placeholder="Firebase UID"
                        className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1">
                        {t.admin.emailLabel}
                      </label>
                      <input
                        type="email"
                        required
                        value={newAdminEmail}
                        onChange={(e) => setNewAdminEmail(e.target.value)}
                        placeholder="moderator@example.com"
                        className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium bg-[#9A3412] text-white rounded-lg hover:bg-[#7C2D12] cursor-pointer"
                  >
                    {t.admin.grantButton}
                  </button>
                </form>

                <div className="bg-white border border-stone-200 rounded-xl p-6">
                  <h4 className="text-sm font-semibold text-stone-900 mb-3">
                    Delegated Admins ({admins.length})
                  </h4>
                  <div className="space-y-2">
                    {admins.map((adm) => (
                      <div
                        key={adm.uid}
                        className="flex items-center justify-between py-2.5 border-b border-stone-100 last:border-b-0 text-sm"
                      >
                        <div>
                          <p className="font-medium text-stone-900">{adm.email}</p>
                          <p className="text-xs font-mono-tabular text-stone-500">{adm.uid}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRevokeAdmin(adm.uid)}
                          className="text-xs font-medium text-[#9A3412] hover:underline cursor-pointer"
                        >
                          {t.admin.delete}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
};
