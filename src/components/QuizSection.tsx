import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { collection, doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { User } from 'firebase/auth';
import { db, handleFirestoreError, isVerifiedUser, OperationType } from '../firebase';
import { Language, QuizAttemptItem } from '../types';
import { UI_TEXT } from '../i18n/translations';
import { QUIZ_QUESTIONS } from '../data/awarenessData';

interface QuizSectionProps {
  language: Language;
  user: User | null;
  quizHistory: QuizAttemptItem[];
  onRefreshQuizHistory: () => Promise<void>;
  onOpenAuth: () => void;
}

export const QuizSection: React.FC<QuizSectionProps> = ({
  language,
  user,
  quizHistory,
  onRefreshQuizHistory,
  onOpenAuth,
}) => {
  const t = UI_TEXT[language];
  const [topic, setTopic] = useState<'all' | 'anti-dowry' | 'equality' | 'superstition'>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const questions = useMemo(() => {
    if (topic === 'all') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.category === topic);
  }, [topic]);

  const currentQuestion = questions[currentIndex];

  const handleTopicChange = (newTopic: 'all' | 'anti-dowry' | 'equality' | 'superstition') => {
    setTopic(newTopic);
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
    setSaved(false);
  };

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const handleRetake = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
    setSaved(false);
  };

  const handleSaveScore = async () => {
    if (!isVerifiedUser(user)) {
      onOpenAuth();
      return;
    }
    setSaving(true);
    const attemptRef = doc(collection(db, 'quizAttempts'));
    try {
      await setDoc(attemptRef, {
        uid: user.uid,
        topic,
        score,
        totalQuestions: questions.length,
        language,
        createdAt: serverTimestamp(),
      });
      setSaved(true);
      await onRefreshQuizHistory();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `quizAttempts/${attemptRef.id}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section id="quiz" className="py-16 lg:py-24 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-xs text-stone-500 font-medium mb-2">{t.quiz.sectionIndex}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 mb-4">
            {t.quiz.title}
          </h2>
          <p className="text-base text-stone-600 leading-relaxed">{t.quiz.subtitle}</p>
        </div>

        {/* Topic Selector */}
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <span className="text-xs font-medium text-stone-500">{t.quiz.topicLabel}:</span>
          <div
            role="tablist"
            aria-label="Quiz Topics"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F5F1EA] border border-stone-200 rounded-lg"
          >
            {(['all', 'anti-dowry', 'equality', 'superstition'] as const).map((tp) => (
              <button
                key={tp}
                type="button"
                role="tab"
                aria-selected={topic === tp}
                onClick={() => handleTopicChange(tp)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  topic === tp
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {t.quiz.topics[tp]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Quiz Card */}
          <div className="lg:col-span-8 bg-[#FBF9F5] border border-stone-200 rounded-xl p-6 sm:p-8">
            {!finished && currentQuestion ? (
              <div>
                <div className="flex items-center justify-between text-xs text-stone-500 pb-4 mb-6 border-b border-stone-200">
                  <span className="font-mono-tabular">
                    {t.quiz.questionOf} {currentIndex + 1} / {questions.length}
                  </span>
                  <span className="font-mono-tabular font-medium text-stone-800">
                    {t.quiz.scoreLabel}: {score}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-medium text-stone-900 leading-snug mb-6">
                  {currentQuestion.question[language]}
                </h3>

                <div className="space-y-3 mb-6">
                  {currentQuestion.options[language].map((optionText, idx) => {
                    const isAnswered = selectedOption !== null;
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === currentQuestion.correctIndex;

                    let styleClass =
                      'bg-white border-stone-200 text-stone-800 hover:border-stone-400';
                    if (isAnswered) {
                      if (isCorrect) {
                        styleClass = 'bg-[#14532D]/10 border-[#14532D] text-stone-900';
                      } else if (isSelected && !isCorrect) {
                        styleClass = 'bg-[#9A3412]/10 border-[#9A3412] text-stone-900';
                      } else {
                        styleClass = 'bg-white border-stone-200 text-stone-400';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(idx)}
                        className={`w-full text-left p-4 rounded-lg border text-sm transition-colors flex items-start justify-between gap-3 cursor-pointer ${styleClass}`}
                      >
                        <span className="leading-relaxed">{optionText}</span>
                        {isAnswered && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-[#14532D] shrink-0 mt-0.5" />
                        )}
                        {isAnswered && isSelected && !isCorrect && (
                          <XCircle className="w-4 h-4 text-[#9A3412] shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="p-5 bg-white border border-stone-200 rounded-lg mb-6">
                    <p
                      className={`text-xs font-semibold mb-1.5 ${
                        selectedOption === currentQuestion.correctIndex
                          ? 'text-[#14532D]'
                          : 'text-[#9A3412]'
                      }`}
                    >
                      {selectedOption === currentQuestion.correctIndex
                        ? t.quiz.correctLabel
                        : t.quiz.incorrectLabel}
                    </p>
                    <p className="text-sm text-stone-700 leading-relaxed">
                      {currentQuestion.explanation[language]}
                    </p>
                  </div>
                )}

                <div className="flex justify-end">
                  {selectedOption !== null && (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-5 py-2.5 text-sm font-medium bg-[#9A3412] text-white rounded-lg hover:bg-[#7C2D12] transition-colors cursor-pointer"
                    >
                      {currentIndex + 1 < questions.length
                        ? t.quiz.nextQuestion
                        : t.quiz.finishQuiz}
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="py-4">
                <p className="text-xs text-stone-500 mb-2">{t.quiz.topics[topic]}</p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900 mb-2">
                  {t.quiz.resultTitle}
                </h3>
                <p className="text-sm text-stone-600 mb-6">{t.quiz.resultSubtitle}</p>

                <div className="p-6 bg-white border border-stone-200 rounded-xl mb-6 flex items-center justify-between">
                  <span className="text-sm font-medium text-stone-700">{t.quiz.scoreLabel}</span>
                  <span className="font-display text-3xl font-semibold text-[#9A3412] font-mono-tabular">
                    {score} / {questions.length}
                  </span>
                </div>

                {saved && (
                  <p className="text-sm font-medium text-[#14532D] mb-4">{t.quiz.savedSuccess}</p>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleRetake}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-stone-300 text-stone-800 bg-white rounded-lg hover:bg-stone-50 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{t.quiz.retakeQuiz}</span>
                  </button>

                  {!saved && (
                    <button
                      type="button"
                      disabled={saving}
                      onClick={handleSaveScore}
                      className="px-5 py-2.5 text-sm font-medium bg-[#9A3412] text-white rounded-lg hover:bg-[#7C2D12] disabled:opacity-60 cursor-pointer"
                    >
                      {user ? t.quiz.saveAttempt : t.quiz.signInToSave}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Saved History Sidebar */}
          <div className="lg:col-span-4 bg-[#F5F1EA] border border-stone-200 rounded-xl p-6">
            <h3 className="text-sm font-semibold text-stone-900 mb-4">{t.quiz.historyTitle}</h3>
            {!user ? (
              <div className="space-y-3">
                <p className="text-xs text-stone-600 leading-relaxed">{t.quiz.signInToSave}</p>
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="px-4 py-2 text-xs font-medium bg-white border border-stone-300 text-stone-800 rounded-lg hover:bg-stone-50 cursor-pointer"
                >
                  {t.nav.signIn}
                </button>
              </div>
            ) : quizHistory.length === 0 ? (
              <p className="text-xs text-stone-600 leading-relaxed">
                {language === 'en'
                  ? 'Complete a quiz and click Save Score to track your progress here.'
                  : language === 'te'
                  ? 'క్విజ్ పూర్తి చేసి మీ స్కోరును ఇక్కడ సేవ్ చేసుకోండి.'
                  : 'प्रश्नोत्तरी पूरी करके अपना स्कोर यहाँ सहेजें।'}
              </p>
            ) : (
              <div className="space-y-2.5">
                {quizHistory.slice(0, 6).map((attempt) => (
                  <div
                    key={attempt.id}
                    className="flex items-center justify-between bg-white border border-stone-200 rounded-lg px-3.5 py-2.5 text-xs"
                  >
                    <span className="text-stone-700 font-medium">
                      {t.quiz.topics[attempt.topic]}
                    </span>
                    <span className="font-mono-tabular font-semibold text-stone-900">
                      {attempt.score} / {attempt.totalQuestions}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
