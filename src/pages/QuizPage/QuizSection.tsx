import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Compass, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { IQuestion, IQuestionOption } from '@/data/questions';
import type { TestMode } from './QuizPage';

interface Props { questions: IQuestion[]; mode: TestMode; onComplete: (answers: string[]) => void }
const notes = ['先选择更接近本能的反应', '没有标准答案，只记录倾向', '你的答案会形成一组人物向量'];

export default function QuizSection({ questions, mode, onComplete }: Props) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>(Array(questions.length).fill(''));
  const [selected, setSelected] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(10);
  const [locked, setLocked] = useState(false);
  const answersRef = useRef(answers);
  const lockedRef = useRef(false);
  const completedRef = useRef(false);
  const advanceTimerRef = useRef<number | null>(null);
  const question = questions[index];
  const progress = Math.round(((index + (selected ? 1 : 0)) / questions.length) * 100);

  const clearAdvanceTimer = useCallback(() => { if (advanceTimerRef.current !== null) { window.clearTimeout(advanceTimerRef.current); advanceTimerRef.current = null; } }, []);
  useEffect(() => { setSeconds(10); lockedRef.current = false; setLocked(false); setSelected(answersRef.current[index] || null); }, [index]);
  useEffect(() => () => clearAdvanceTimer(), [clearAdvanceTimer]);
  const choose = useCallback((option: IQuestionOption) => {
    if (lockedRef.current || completedRef.current) return;
    lockedRef.current = true;
    setLocked(true);
    const next = [...answersRef.current];
    next[index] = option.id;
    answersRef.current = next;
    setAnswers(next);
    setSelected(option.id);
    clearAdvanceTimer();
    advanceTimerRef.current = window.setTimeout(() => {
      advanceTimerRef.current = null;
      if (index < questions.length - 1) setIndex(index + 1);
      else if (!completedRef.current) { completedRef.current = true; onComplete(next); }
    }, 260);
  }, [clearAdvanceTimer, index, onComplete, questions.length]);
  useEffect(() => {
    if (mode !== 'intuition') return;
    const timer = window.setInterval(() => setSeconds((value) => { if (value <= 1) { choose(question.options[0]); return 10; } return value - 1; }), 1000);
    return () => window.clearInterval(timer);
  }, [mode, index, choose, question.options]);
  const previous = () => { if (index > 0 && !lockedRef.current) { clearAdvanceTimer(); setIndex((value) => value - 1); } };

  return <main className="min-h-screen bg-[#ede3d2] px-4 py-5 text-[#251d18] sm:px-6 sm:py-8">
    <div className="mx-auto max-w-3xl">
      <header className="flex items-center justify-between border-b border-[#4a2c22]/15 pb-4 text-xs tracking-[0.14em] text-[#76533e]"><span className="inline-flex items-center gap-2 font-semibold"><Compass className="h-4 w-4 text-[#b73b2d]" />人物志 · 档案阅读</span><span>SESSION {String(index + 1).padStart(2, '0')}</span></header>
      <section className="mt-5 border border-[#4a2c22]/15 bg-[#faf7f0] shadow-[0_16px_40px_rgba(65,39,24,0.10)]">
        <div className="flex items-end justify-between border-b border-[#4a2c22]/10 px-5 py-5 sm:px-8"><div><p className="text-xs font-bold tracking-[0.16em] text-[#b73b2d]">{question.dimension}</p><p className="mt-1 text-sm text-muted-foreground">第 {index + 1} 题 / 共 {questions.length} 题</p></div>{mode === 'intuition' && <div className={`inline-flex items-center gap-2 text-sm font-semibold ${seconds <= 3 ? 'text-red-700' : 'text-[#76533e]'}`}><Timer className="h-4 w-4" />{seconds}s</div>}</div>
        <div className="h-1 bg-[#e7dac7]"><div className="h-full bg-[#b73b2d] transition-[width] duration-300" style={{ width: `${progress}%` }} /></div>
        <div className="px-5 py-9 sm:px-10 sm:py-12">
          <AnimatePresence mode="wait"><motion.div key={question.id} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.2 }}>
            <div className="flex items-start gap-4"><span className="mt-1 grid h-9 w-9 shrink-0 place-items-center border border-[#b73b2d] text-sm font-bold text-[#b73b2d]">{String(index + 1).padStart(2, '0')}</span><h1 className="max-w-2xl text-2xl font-bold leading-relaxed sm:text-3xl">{question.text}</h1></div>
            <div className="mt-9 space-y-3">{question.options.map((option, optionIndex) => {
              const active = selected === option.id;
              return <motion.button key={option.id} whileHover={locked ? undefined : { x: 4 }} whileTap={locked ? undefined : { scale: 0.995 }} onClick={() => choose(option)} disabled={locked} className={`group flex w-full items-center gap-4 border p-4 text-left transition-colors sm:p-5 ${active ? 'border-[#b73b2d] bg-[#f7e5df]' : 'border-[#4a2c22]/15 bg-white/50 hover:border-[#b73b2d]/60 hover:bg-white'}`}><span className={`grid h-9 w-9 shrink-0 place-items-center border text-sm font-bold ${active ? 'border-[#b73b2d] bg-[#b73b2d] text-white' : 'border-[#4a2c22]/20 text-[#8b5a3c] group-hover:border-[#b73b2d]'}`}>{String.fromCharCode(65 + optionIndex)}</span><span className="flex-1 text-base leading-6 sm:text-lg">{option.text}</span><span className={`h-2 w-2 rounded-full ${active ? 'bg-[#b73b2d]' : 'bg-[#dbcdbb]'}`} /></motion.button>;
            })}</div>
          </motion.div></AnimatePresence>
          <div className="mt-9 flex items-center justify-between border-t border-[#4a2c22]/10 pt-5"><Button type="button" variant="ghost" size="icon" onClick={previous} disabled={index === 0 || locked} title="上一题" className="rounded-none text-[#76533e]"><ArrowLeft className="h-4 w-4" /></Button><p className="max-w-xs text-right text-xs leading-5 text-muted-foreground">{notes[index % notes.length]}</p></div>
        </div>
      </section>
    </div>
  </main>;
}
