import React, { useState } from 'react';
import { LogOut, ShieldCheck, X } from 'lucide-react';
import { doc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { User } from 'firebase/auth';
import {
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutUser,
} from '../firebase';
import { Language } from '../types';
import { LANGUAGE_LABELS, UI_TEXT } from '../i18n/translations';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  user: User | null;
  isAdmin: boolean;
  quizCount: number;
  storiesCount: number;
  onOpenAdmin: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  open,
  onClose,
  language,
  onLanguageChange,
  user,
  isAdmin,
  quizCount,
  storiesCount,
  onOpenAdmin,
}) => {
  const t = UI_TEXT[language];
  const [authError, setAuthError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [prefLang, setPrefLang] = useState<Language>(language);
  const [savedNotice, setSavedNotice] = useState(false);

  if (!open) return null;

  const handleGoogleLogin = async () => {
    setAuthError(null);
    setBusy(true);
    try {
      await signInWithGoogle();
      onClose();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to sign in with Google.';
      setAuthError(msg);
    } finally {
      setBusy(false);
    }
  };

  const handleSavePrefs = async () => {
    if (!user || !user.email) return;
    setBusy(true);
    setSavedNotice(false);
    const userRef = doc(db, 'users', user.uid);
    try {
      await updateDoc(userRef, {
        preferredLanguage: prefLang,
        updatedAt: serverTimestamp(),
      }).catch(async () => {
        await setDoc(userRef, {
          uid: user.uid,
          displayName: user.displayName || 'Community Member',
          email: user.email,
          preferredLanguage: prefLang,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });
      onLanguageChange(prefLang);
      setSavedNotice(true);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}`);
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    setBusy(true);
    try {
      await signOutUser();
      onClose();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-stone-950/50 flex items-center justify-center p-4"
    >
      <div className="max-w-md w-full bg-white border border-stone-200 rounded-xl p-6 sm:p-8 relative">
        <button
          type="button"
          aria-label={t.auth.close}
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-stone-500 hover:text-stone-900 rounded-lg cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {!user ? (
          <div>
            <p className="text-xs text-stone-500 font-medium mb-1">{t.brand}</p>
            <h2 className="font-display text-2xl font-semibold text-stone-900 mb-3">
              {t.auth.titleSignIn}
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed mb-6">
              {t.auth.signInDesc}
            </p>

            {authError && (
              <p className="text-xs text-[#9A3412] bg-[#9A3412]/10 border border-[#9A3412]/20 rounded-lg p-3 mb-4">
                {authError}
              </p>
            )}

            <button
              type="button"
              disabled={busy}
              onClick={handleGoogleLogin}
              className="w-full py-2.5 px-4 bg-[#9A3412] text-white text-sm font-medium rounded-lg hover:bg-[#7C2D12] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {t.auth.continueWithGoogle}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <p className="text-xs text-[#14532D] font-medium flex items-center gap-1.5 mb-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{t.auth.verifiedAccount}</span>
              </p>
              <h2 className="font-display text-xl font-semibold text-stone-900">
                {user.displayName || user.email}
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">{user.email}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 bg-[#FBF9F5] border border-stone-200 rounded-lg">
                <p className="text-xs text-stone-500">{t.auth.quizHistoryCount}</p>
                <p className="font-mono-tabular text-lg font-semibold text-stone-900">
                  {quizCount}
                </p>
              </div>
              <div className="p-3.5 bg-[#FBF9F5] border border-stone-200 rounded-lg">
                <p className="text-xs text-stone-500">{t.auth.storiesSubmittedCount}</p>
                <p className="font-mono-tabular text-lg font-semibold text-stone-900">
                  {storiesCount}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-stone-200 space-y-3">
              <label className="block text-xs font-medium text-stone-700">
                {t.auth.preferredLanguage}
              </label>
              <div className="flex items-center gap-2">
                <select
                  value={prefLang}
                  onChange={(e) => setPrefLang(e.target.value as Language)}
                  className="flex-1 px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-200 rounded-lg focus:outline-none focus:border-[#9A3412]"
                >
                  {(['en', 'te', 'hi'] as Language[]).map((l) => (
                    <option key={l} value={l}>
                      {LANGUAGE_LABELS[l]}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleSavePrefs}
                  className="px-4 py-2 text-xs font-medium bg-stone-900 text-white rounded-lg hover:bg-stone-800 cursor-pointer"
                >
                  {t.auth.savePreferences}
                </button>
              </div>
              {savedNotice && (
                <p className="text-xs text-[#14532D] font-medium">{t.auth.preferencesSaved}</p>
              )}
            </div>

            {isAdmin && (
              <div className="pt-4 border-t border-stone-200">
                <p className="text-xs text-stone-500 mb-2">{t.auth.adminAccessLabel}</p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenAdmin();
                  }}
                  className="w-full py-2.5 px-4 bg-[#9A3412] text-white text-sm font-medium rounded-lg hover:bg-[#7C2D12] cursor-pointer"
                >
                  {t.auth.openAdmin}
                </button>
              </div>
            )}

            <div className="pt-4 border-t border-stone-200 flex justify-end">
              <button
                type="button"
                disabled={busy}
                onClick={handleLogout}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-stone-300 text-stone-700 rounded-lg hover:bg-stone-50 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t.auth.signOut}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
