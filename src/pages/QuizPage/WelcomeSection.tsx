import { useState } from 'react';
import { motion } from 'framer-motion';
import { Scroll, Sparkles, Users, BookOpen, Moon, Sun, History, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { TestHistory, TestMode } from './QuizPage';

const HERO_IMAGE = '/spark/app/app_17cm1zb6jz8/runtime/api/v1/storage/object/bucket_aadkreqcylmkq_static/static%2Faadkreiawygms_ve_miaoda';
interface Props { onStart: (name: string, mode: TestMode) => void; history: TestHistory[]; dark: boolean; onTheme: () => void }

export default function WelcomeSection({ onStart, history, dark, onTheme }: Props) {
  const [name, setName] = useState(''); const [mode, setMode] = useState<TestMode>('normal');
  return <div className={dark ? 'relative min-h-screen w-full overflow-hidden bg-slate-950 text-slate-100' : 'relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/10'}>
    <div className="absolute inset-0"><img src={HERO_IMAGE} alt="古风山水" className="h-full w-full object-cover opacity-35" /><div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/65 to-background" /></div>
    <button onClick={onTheme} className="absolute right-5 top-5 z-20 rounded-full border border-border/50 bg-card/70 p-2" aria-label="切换主题">{dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}</button>
    <div className="relative z-10 mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-5 py-12 text-center">
      <motion.div initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }} className="mb-5 flex items-center gap-2"><Scroll className="h-5 w-5 text-primary" /><span className="text-sm tracking-[0.35em] text-muted-foreground">国风性格测试</span><Scroll className="h-5 w-5 text-primary" /></motion.div>
      <motion.h1 initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-bold leading-tight md:text-6xl">你的性格最像<br /><span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">哪位历史人物？</span></motion.h1>
      <p className="mt-5 max-w-xl text-muted-foreground">随机抽取 10 题，生成多维性格画像、前三匹配人物与专属古风签名。</p>
      <div className="mt-8 grid w-full max-w-xl gap-3 sm:grid-cols-3"><Feature icon={<BookOpen />} text="随机题库" /><Feature icon={<Users />} text="20+ 人物" /><Feature icon={<Sparkles />} text="雷达画像" /></div>
      <div className="mt-7 flex w-full max-w-xl flex-col gap-3 sm:flex-row"><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="输入昵称（可选）" className="h-12 bg-card/70" /><Button variant={mode === 'normal' ? 'default' : 'outline'} className="h-12 gap-2" onClick={() => setMode('normal')}><BookOpen className="h-4 w-4" />标准测试</Button><Button variant={mode === 'intuition' ? 'default' : 'outline'} className="h-12 gap-2" onClick={() => setMode('intuition')}><Timer className="h-4 w-4" />直觉 10 秒</Button></div>
      <Button size="lg" onClick={() => onStart(name, mode)} className="mt-6 h-14 px-12 text-base shadow-lg">开始测试 <span className="ml-2">→</span></Button>
      {history.length > 0 && <div className="mt-8 w-full max-w-xl rounded-xl border border-border/40 bg-card/65 p-4 text-left backdrop-blur"><div className="mb-2 flex items-center gap-2 font-medium"><History className="h-4 w-4 text-primary" />最近测试</div><div className="flex flex-wrap gap-2">{history.slice(0, 3).map((h) => <span key={h.id} className="rounded-full bg-primary/10 px-3 py-1 text-xs">{h.nickname} · {h.character} {h.percent}%</span>)}</div></div>}
      <p className="mt-8 text-xs text-muted-foreground">如果有bug请反馈 · 本测试仅供娱乐</p>
    </div>
  </div>;
}
function Feature({ icon, text }: { icon: React.ReactNode; text: string }) { return <div className="flex flex-col items-center gap-2 rounded-xl border border-border/40 bg-card/60 p-4 backdrop-blur-sm"><span className="text-primary">{icon}</span><span className="text-xs text-muted-foreground">{text}</span></div>; }
