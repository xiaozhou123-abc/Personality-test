import { useCallback, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MOCK_QUESTIONS, type IQuestion, type Trait } from '@/data/questions';
import { MOCK_CHARACTERS, type ICharacter } from '@/data/characters';
import WelcomeSection from './WelcomeSection';
import QuizSection from './QuizSection';
import ResultSection from './ResultSection';

type ViewState = 'welcome' | 'playing' | 'result';
export type TestMode = 'normal' | 'intuition';
export interface TestHistory { id: number; nickname: string; character: string; percent: number; at: string }
const shuffle = <T,>(items: T[]) => [...items].sort(() => Math.random() - 0.5);

export default function QuizPage() {
  const [viewState, setViewState] = useState<ViewState>('welcome');
  const [questions, setQuestions] = useState<IQuestion[]>(MOCK_QUESTIONS);
  const [resultCharacter, setResultCharacter] = useState<ICharacter | null>(null);
  const [ranked, setRanked] = useState<ICharacter[]>([]);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [matchScore, setMatchScore] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [traitScores, setTraitScores] = useState<Partial<Record<Trait, number>>>({});
  const [nickname, setNickname] = useState('');
  const [mode, setMode] = useState<TestMode>('normal');
  const [dark, setDark] = useState(false);
  const history: TestHistory[] = useMemo(() => { try { return JSON.parse(localStorage.getItem('history-personality') || '[]'); } catch { return []; } }, [viewState]);

  const handleStart = useCallback((name: string, selectedMode: TestMode) => {
    setNickname(name.trim() || '无名'); setMode(selectedMode); setQuestions(shuffle(MOCK_QUESTIONS)); setViewState('playing');
  }, []);

  const calculateResult = useCallback((answers: string[]) => {
    const nextScores: Record<string, number> = Object.fromEntries(MOCK_CHARACTERS.map((c) => [c.id, 0]));
    const nextTraits: Partial<Record<Trait, number>> = {};
    answers.forEach((optionId, questionIndex) => {
      const option = questions[questionIndex]?.options.find((o) => o.id === optionId);
      if (option) {
        Object.entries(option.weights).forEach(([id, weight]) => { nextScores[id] = (nextScores[id] || 0) + weight; });
        Object.entries(option.traits).forEach(([trait, value]) => { nextTraits[trait as Trait] = (nextTraits[trait as Trait] || 0) + value; });
      }
    });
    const ordered = [...MOCK_CHARACTERS].sort((a, b) => (nextScores[b.id] || 0) - (nextScores[a.id] || 0));
    const total = Object.values(nextScores).reduce((sum, value) => sum + value, 0);
    const winner = ordered[0] || MOCK_CHARACTERS[0]; const score = nextScores[winner.id] || 0; const percent = total ? Math.round(score / total * 100) : 0;
    setScores(nextScores); setTraitScores(nextTraits); setRanked(ordered); setResultCharacter(winner); setMatchScore(score); setTotalScore(total); setViewState('result');
    const old: TestHistory[] = (() => { try { return JSON.parse(localStorage.getItem('history-personality') || '[]'); } catch { return []; } })();
    localStorage.setItem('history-personality', JSON.stringify([{ id: Date.now(), nickname: nickname || '无名', character: winner.name, percent, at: new Date().toLocaleDateString('zh-CN') }, ...old].slice(0, 10)));
  }, [nickname, questions]);

  const handleRestart = useCallback(() => { setResultCharacter(null); setRanked([]); setScores({}); setTraitScores({}); setViewState('welcome'); }, []);
  const content = useMemo(() => {
    if (viewState === 'welcome') return <WelcomeSection onStart={handleStart} history={history} dark={dark} onTheme={() => setDark((v) => !v)} />;
    if (viewState === 'playing') return <QuizSection questions={questions} mode={mode} onComplete={calculateResult} />;
    return resultCharacter ? <ResultSection character={resultCharacter} ranked={ranked} scores={scores} matchScore={matchScore} totalScore={totalScore} traitScores={traitScores} nickname={nickname} onRestart={handleRestart} /> : null;
  }, [viewState, questions, mode, resultCharacter, ranked, scores, matchScore, totalScore, traitScores, nickname, history, dark, handleStart, calculateResult, handleRestart]);
  return <div className={dark ? 'dark' : ''}><AnimatePresence mode="wait"><motion.div key={viewState} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>{content}</motion.div></AnimatePresence></div>;
}
