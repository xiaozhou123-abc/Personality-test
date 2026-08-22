import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import type { IQuestion, IQuestionOption } from '@/data/questions';
import type { TestMode } from './QuizPage';

interface Props { questions: IQuestion[]; mode: TestMode; onComplete: (answers: string[]) => void }
export default function QuizSection({ questions, mode, onComplete }: Props) {
  const [index, setIndex] = useState(0); const [answers, setAnswers] = useState<string[]>(Array(questions.length).fill('')); const [selected, setSelected] = useState<string | null>(null); const [seconds, setSeconds] = useState(10); const [locked, setLocked] = useState(false);
  const answersRef = useRef(answers); const lockedRef = useRef(false); const completedRef = useRef(false); const advanceTimerRef = useRef<number | null>(null);
  const question = questions[index];
  const clearAdvanceTimer = useCallback(() => { if (advanceTimerRef.current !== null) { window.clearTimeout(advanceTimerRef.current); advanceTimerRef.current = null; } }, []);
  useEffect(() => { setSeconds(10); lockedRef.current = false; setLocked(false); setSelected(answersRef.current[index] || null); }, [index]);
  useEffect(() => () => clearAdvanceTimer(), [clearAdvanceTimer]);
  const choose = useCallback((option: IQuestionOption) => {
    if (lockedRef.current || completedRef.current) return;
    lockedRef.current = true; setLocked(true);
    const next = [...answersRef.current]; next[index] = option.id; answersRef.current = next;
    setAnswers(next); setSelected(option.id); clearAdvanceTimer();
    advanceTimerRef.current = window.setTimeout(() => {
      advanceTimerRef.current = null;
      if (index < questions.length - 1) setIndex(index + 1);
      else if (!completedRef.current) { completedRef.current = true; onComplete(next); }
    }, 220);
  }, [clearAdvanceTimer, index, onComplete, questions.length]);
  useEffect(() => { if (mode !== 'intuition') return; const timer = window.setInterval(() => setSeconds((s) => { if (s <= 1) { choose(question.options[0]); return 10; } return s - 1; }), 1000); return () => window.clearInterval(timer); }, [mode, index, choose, question.options]);
  const prev = () => { if (index > 0 && !lockedRef.current) { clearAdvanceTimer(); setIndex((v) => v - 1); } };
  return <div className="flex min-h-screen w-full flex-col bg-gradient-to-br from-primary/5 via-background to-secondary/10"><div className="sticky top-0 z-20 border-b border-border/30 bg-background/85 px-4 py-4 backdrop-blur-md"><div className="mx-auto flex max-w-2xl items-center justify-between"><Button variant="ghost" size="sm" onClick={prev} disabled={index === 0 || locked}><ChevronLeft className="h-4 w-4" />上一题</Button><div className="text-sm"><span className="font-semibold text-primary">{index + 1}</span><span className="text-muted-foreground"> / {questions.length}</span></div>{mode === 'intuition' ? <span className={seconds <= 3 ? 'flex items-center gap-1 text-red-600' : 'flex items-center gap-1 text-primary'}><Timer className="h-4 w-4" />{seconds}s</span> : <span className="w-12" />}</div><div className="mx-auto mt-3 max-w-2xl"><Progress value={(index + (selected ? 1 : 0)) / questions.length * 100} className="h-1.5" /></div></div><div className="flex flex-1 items-center justify-center px-4 py-10"><div className="w-full max-w-2xl"><AnimatePresence mode="wait"><motion.div key={question.id} initial={{ opacity: 0, x: 25 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -25 }} className="space-y-8"><div className="text-center"><div className="mb-3 text-xs tracking-widest text-primary/80">第 {index + 1} 题</div><h2 className="text-2xl font-semibold leading-relaxed md:text-3xl">{question.text}</h2></div><div className="space-y-3">{question.options.map((option, i) => { const active = selected === option.id; return <motion.button key={option.id} whileHover={locked ? undefined : { scale: 1.01, x: 3 }} whileTap={locked ? undefined : { scale: .99 }} onClick={() => choose(option)} disabled={locked} className={`w-full rounded-xl border p-5 text-left transition-all disabled:cursor-not-allowed disabled:opacity-70 ${active ? 'border-primary bg-primary/10 shadow-md' : 'border-border/50 bg-card/60 hover:border-primary/40'}`}><div className="flex items-center gap-4"><span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold ${active ? 'border-primary bg-primary text-primary-foreground' : 'border-border/60 text-muted-foreground'}`}>{String.fromCharCode(65 + i)}</span><span className="flex-1">{option.text}</span>{active && <span className="text-primary">✓</span>}</div></motion.button>; })}</div></motion.div></AnimatePresence></div></div><p className="px-4 py-4 text-center text-xs text-muted-foreground/70">凭第一感觉作答，结果会更接近你的真实画像</p></div>;
}
