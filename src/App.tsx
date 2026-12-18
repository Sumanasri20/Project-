import React, { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import {
  ADMIN_BOOTSTRAP_EMAIL,
  auth,
  db,
  handleFirestoreError,
  OperationType,
  testConnection,
} from './firebase';
import { CampaignItem, Language, MythFactItem, QuizAttemptItem, StoryItem } from './types';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MythFactSection } from './components/MythFactSection';
import { PillarsSection } from './components/PillarsSection';
import { StoriesSection } from './components/StoriesSection';
import { CampaignsSection } from './components/CampaignsSection';
import { QuizSection } from './components/QuizSection';
import { AuthModal } from './components/AuthModal';
import { AdminDashboard } from './components/AdminDashboard';
import { Footer } from './components/Footer';

function AppContent() {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('bb_language');
    return saved === 'te' || saved === 'hi' ? saved : 'en';
  });

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeView, setActiveView] = useState<'public' | 'admin'>('public');
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const [firestoreStories, setFirestoreStories] = useState<StoryItem[]>([]);
  const [myStories, setMyStories] = useState<StoryItem[]>([]);
  const [firestoreCampaigns, setFirestoreCampaigns] = useState<CampaignItem[]>([]);
  const [communityMyths, setCommunityMyths] = useState<MythFactItem[]>([]);
  const [quizHistory, setQuizHistory] = useState<QuizAttemptItem[]>([]);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('bb_language', lang);
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Startup connection validation
  useEffect(() => {
    testConnection();
  }, []);

  const loadPublicContent = useCallback(async () => {
    try {
      const [storiesSnap, campaignsSnap, mythsSnap] = await Promise.all([
        getDocs(query(collection(db, 'stories'), where('status', '==', 'approved'), limit(50))),
        getDocs(query(collection(db, 'campaigns'), where('active', '==', true), limit(20))),
        getDocs(query(collection(db, 'myths'), where('published', '==', true), limit(50))),
      ]);

      setFirestoreStories(
        storiesSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<StoryItem, 'id'>),
        }))
      );

      setFirestoreCampaigns(
        campaignsSnap.docs.map((d) => {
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

      setCommunityMyths(
        mythsSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            category: data.category,
            myth: { en: data.mythEn, te: data.mythTe, hi: data.mythHi },
            fact: { en: data.factEn, te: data.factTe, hi: data.factHi },
            evidenceSource: data.evidenceSource,
            published: data.published,
            isCommunity: true,
          };
        })
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'public-content');
    }
  }, []);

  const loadUserContent = useCallback(async (uid: string) => {
    try {
      const [myStoriesSnap, quizSnap] = await Promise.all([
        getDocs(query(collection(db, 'stories'), where('authorUid', '==', uid), limit(25))),
        getDocs(query(collection(db, 'quizAttempts'), where('uid', '==', uid), limit(25))),
      ]);

      setMyStories(
        myStoriesSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<StoryItem, 'id'>),
        }))
      );

      setQuizHistory(
        quizSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<QuizAttemptItem, 'id'>),
        }))
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'user-content');
    }
  }, []);

  // Auth Readiness Gate
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);

      if (!firebaseUser) {
        setIsAdmin(false);
        setMyStories([]);
        setQuizHistory([]);
        setActiveView('public');
        return;
      }

      // Check admin status
      let adminAccess =
        Boolean(firebaseUser.emailVerified) &&
        firebaseUser.email === ADMIN_BOOTSTRAP_EMAIL;

      if (!adminAccess && firebaseUser.emailVerified) {
        try {
          const adminDoc = await getDoc(doc(db, 'admins', firebaseUser.uid));
          adminAccess = adminDoc.exists();
        } catch {
          adminAccess = false;
        }
      }
      setIsAdmin(adminAccess);

      // Ensure user profile exists & sync preferred language
      if (firebaseUser.emailVerified && firebaseUser.email) {
        const userRef = doc(db, 'users', firebaseUser.uid);
        try {
          const snap = await getDoc(userRef);
          if (snap.exists()) {
            const pref = snap.data().preferredLanguage;
            if (pref === 'en' || pref === 'te' || pref === 'hi') {
              handleLanguageChange(pref);
            }
          } else {
            await setDoc(userRef, {
              uid: firebaseUser.uid,
              displayName: firebaseUser.displayName || 'Community Member',
              email: firebaseUser.email,
              preferredLanguage: language,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.GET, `users/${firebaseUser.uid}`);
        }
      }

      await loadUserContent(firebaseUser.uid);
    });

    return () => unsubscribe();
  }, [loadUserContent]);

  useEffect(() => {
    if (authReady) {
      loadPublicContent();
    }
  }, [authReady, loadPublicContent]);

  const handleFooterNavigate = (id: string) => {
    if (activeView !== 'public') {
      setActiveView('public');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      <Navbar
        language={language}
        onLanguageChange={handleLanguageChange}
        userEmail={user?.email || null}
        isAdmin={isAdmin}
        activeView={activeView}
        onSetView={setActiveView}
        onOpenAuth={() => setAuthModalOpen(true)}
      />

      {activeView === 'admin' && isAdmin && user ? (
        <AdminDashboard
          language={language}
          user={user}
          onBackToSite={() => setActiveView('public')}
          onRefreshPublicData={loadPublicContent}
        />
      ) : (
        <main className="flex-1">
          <HeroSection language={language} />
          <MythFactSection language={language} communityMyths={communityMyths} />
          <PillarsSection language={language} />
          <StoriesSection
            language={language}
            user={user}
            isAdmin={isAdmin}
            firestoreStories={firestoreStories}
            myStories={myStories}
            onRefreshStories={async () => {
              await loadPublicContent();
              if (user) await loadUserContent(user.uid);
            }}
            onOpenAuth={() => setAuthModalOpen(true)}
          />
          <CampaignsSection
            language={language}
            user={user}
            firestoreCampaigns={firestoreCampaigns}
            onRefreshCampaigns={loadPublicContent}
            onOpenAuth={() => setAuthModalOpen(true)}
          />
          <QuizSection
            language={language}
            user={user}
            quizHistory={quizHistory}
            onRefreshQuizHistory={async () => {
              if (user) await loadUserContent(user.uid);
            }}
            onOpenAuth={() => setAuthModalOpen(true)}
          />
        </main>
      )}

      <Footer
        language={language}
        onLanguageChange={handleLanguageChange}
        onNavigate={handleFooterNavigate}
      />

      <AuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        language={language}
        onLanguageChange={handleLanguageChange}
        user={user}
        isAdmin={isAdmin}
        quizCount={quizHistory.length}
        storiesCount={myStories.length}
        onOpenAdmin={() => setActiveView('admin')}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
