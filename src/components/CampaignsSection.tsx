import React, { useMemo, useState } from 'react';
import { Check, HandHeart } from 'lucide-react';
import { doc, getDoc, serverTimestamp, writeBatch } from 'firebase/firestore';
import { User } from 'firebase/auth';
import { db, handleFirestoreError, isVerifiedUser, OperationType } from '../firebase';
import { CampaignItem, Language } from '../types';
import { UI_TEXT } from '../i18n/translations';
import { STARTER_CAMPAIGNS } from '../data/awarenessData';

interface CampaignsSectionProps {
  language: Language;
  user: User | null;
  firestoreCampaigns: CampaignItem[];
  onRefreshCampaigns: () => Promise<void>;
  onOpenAuth: () => void;
}

export const CampaignsSection: React.FC<CampaignsSectionProps> = ({
  language,
  user,
  firestoreCampaigns,
  onRefreshCampaigns,
  onOpenAuth,
}) => {
  const t = UI_TEXT[language];
  const [selectedCampaign, setSelectedCampaign] = useState<CampaignItem | null>(null);
  const [commitmentNote, setCommitmentNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const [pledgedSlugs, setPledgedSlugs] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem('bb_pledged_campaigns');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [localPledgeDelta, setLocalPledgeDelta] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem('bb_local_pledge_delta');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const displayCampaigns = useMemo(() => {
    const bySlug = new Map<string, CampaignItem>();
    STARTER_CAMPAIGNS.forEach((c) => bySlug.set(c.slug, c));
    firestoreCampaigns.forEach((fc) => {
      const starterMatch = bySlug.get(fc.slug);
      bySlug.set(fc.slug, {
        ...fc,
        imageUrl: fc.imageUrl || starterMatch?.imageUrl,
        isFirestoreBacked: true,
      });
    });
    return Array.from(bySlug.values());
  }, [firestoreCampaigns]);

  const handleConfirmPledge = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCampaign) return;

    if (!selectedCampaign.isFirestoreBacked) {
      // Local fallback for starter preview before Admin initializes Firestore campaigns
      const nextPledged = { ...pledgedSlugs, [selectedCampaign.slug]: true };
      const nextDelta = {
        ...localPledgeDelta,
        [selectedCampaign.slug]: (localPledgeDelta[selectedCampaign.slug] || 0) + 1,
      };
      setPledgedSlugs(nextPledged);
      setLocalPledgeDelta(nextDelta);
      localStorage.setItem('bb_pledged_campaigns', JSON.stringify(nextPledged));
      localStorage.setItem('bb_local_pledge_delta', JSON.stringify(nextDelta));
      setCommitmentNote('');
      setSelectedCampaign(null);
      return;
    }

    if (!isVerifiedUser(user)) {
      onOpenAuth();
      return;
    }

    setSubmitting(true);
    const pledgeRef = doc(db, 'campaigns', selectedCampaign.id, 'pledges', user.uid);
    const campaignRef = doc(db, 'campaigns', selectedCampaign.id);

    try {
      const existing = await getDoc(pledgeRef);
      if (existing.exists()) {
        const nextPledged = { ...pledgedSlugs, [selectedCampaign.slug]: true };
        setPledgedSlugs(nextPledged);
        localStorage.setItem('bb_pledged_campaigns', JSON.stringify(nextPledged));
        setSelectedCampaign(null);
        return;
      }

      const cleanNote = commitmentNote.trim().slice(0, 240);
      const batch = writeBatch(db);
      batch.set(pledgeRef, {
        uid: user.uid,
        campaignId: selectedCampaign.id,
        language,
        ...(cleanNote ? { commitmentNote: cleanNote } : {}),
        createdAt: serverTimestamp(),
      });
      batch.update(campaignRef, {
        pledgeCount: selectedCampaign.pledgeCount + 1,
        updatedAt: serverTimestamp(),
      });
      await batch.commit();

      const nextPledged = { ...pledgedSlugs, [selectedCampaign.slug]: true };
      setPledgedSlugs(nextPledged);
      localStorage.setItem('bb_pledged_campaigns', JSON.stringify(nextPledged));
      setCommitmentNote('');
      setSelectedCampaign(null);
      await onRefreshCampaigns();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `campaigns/${selectedCampaign.id}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="campaigns" className="py-16 lg:py-24 bg-[#F5F1EA] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs text-stone-500 font-medium mb-2">{t.campaigns.sectionIndex}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 mb-4">
            {t.campaigns.title}
          </h2>
          <p className="text-base text-stone-600 leading-relaxed">{t.campaigns.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayCampaigns.map((camp) => {
            const count =
              camp.pledgeCount +
              (!camp.isFirestoreBacked ? localPledgeDelta[camp.slug] || 0 : 0);
            const pct = Math.min(100, Math.round((count / camp.goalPledges) * 100));
            const hasPledged = Boolean(pledgedSlugs[camp.slug]);

            return (
              <article
                key={camp.id}
                className="bg-white border border-stone-200 rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] bg-[#EBE6DF] overflow-hidden border-b border-stone-200">
                    {camp.imageUrl && !imageErrors[camp.id] ? (
                      <img
                        src={camp.imageUrl}
                        alt={camp.title[language]}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImageErrors((prev) => ({ ...prev, [camp.id]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6 text-center bg-gradient-to-br from-[#EBE6DF] to-[#F5F1EA]">
                        <p className="font-display text-lg text-stone-700">
                          {camp.title[language]}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <h3 className="font-display text-xl font-semibold text-stone-900 leading-snug mb-2">
                      {camp.title[language]}
                    </h3>
                    <p className="text-sm text-stone-600 leading-relaxed mb-6">
                      {camp.summary[language]}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <div className="mb-4">
                    <div className="flex items-baseline justify-between text-xs text-stone-600 mb-1.5">
                      <span className="font-mono-tabular font-semibold text-stone-900">
                        {count.toLocaleString()} {t.campaigns.pledgesUnit}
                      </span>
                      <span className="font-mono-tabular">
                        {t.campaigns.goalLabel}: {camp.goalPledges.toLocaleString()}
                      </span>
                    </div>
                    <div className="h-2 w-full bg-stone-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#9A3412] transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={hasPledged}
                    onClick={() => setSelectedCampaign(camp)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                      hasPledged
                        ? 'bg-[#14532D]/10 text-[#14532D] border border-[#14532D]/20'
                        : 'bg-[#9A3412] text-white hover:bg-[#7C2D12]'
                    }`}
                  >
                    {hasPledged ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>{t.campaigns.pledgedAlready}</span>
                      </>
                    ) : (
                      <>
                        <HandHeart className="w-4 h-4" />
                        <span>{t.campaigns.takePledge}</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Pledge Modal */}
      {selectedCampaign && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-stone-950/50 flex items-center justify-center p-4"
        >
          <div className="max-w-lg w-full bg-white border border-stone-200 rounded-xl p-6 sm:p-8">
            <h3 className="font-display text-2xl font-semibold text-stone-900 mb-3">
              {selectedCampaign.title[language]}
            </h3>

            <div className="p-4 bg-[#FBF9F5] border border-stone-200 rounded-lg mb-5">
              <p className="text-xs text-stone-500 mb-1">{t.campaigns.pledgeStatementLabel}</p>
              <p className="text-sm text-stone-800 leading-relaxed font-medium">
                “{selectedCampaign.pledgeStatement[language]}”
              </p>
            </div>

            {selectedCampaign.isFirestoreBacked && !user ? (
              <div className="space-y-4">
                <p className="text-sm text-stone-700">{t.campaigns.signInToPledge}</p>
                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedCampaign(null)}
                    className="px-4 py-2 text-sm font-medium border border-stone-300 text-stone-700 rounded-lg hover:bg-stone-50 cursor-pointer"
                  >
                    {t.campaigns.cancel}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCampaign(null);
                      onOpenAuth();
                    }}
                    className="px-4 py-2 text-sm font-medium bg-[#9A3412] text-white rounded-lg hover:bg-[#7C2D12] cursor-pointer"
                  >
                    {t.nav.signIn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConfirmPledge} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    {t.campaigns.commitmentLabel}
                  </label>
                  <textarea
                    rows={3}
                    maxLength={240}
                    value={commitmentNote}
                    onChange={(e) => setCommitmentNote(e.target.value)}
                    placeholder={t.campaigns.commitmentPlaceholder}
                    className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg focus:outline-none focus:border-[#9A3412]"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCampaign(null)}
                    className="px-4 py-2 text-sm font-medium border border-stone-300 text-stone-700 rounded-lg hover:bg-stone-50 cursor-pointer"
                  >
                    {t.campaigns.cancel}
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2 text-sm font-medium bg-[#9A3412] text-white rounded-lg hover:bg-[#7C2D12] disabled:opacity-60 cursor-pointer"
                  >
                    {t.campaigns.confirmPledge}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
