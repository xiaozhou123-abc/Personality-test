import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Clock3, LibraryBig, Moon, ScrollText, Sparkles, Sun, UsersRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { TestHistory, TestMode } from './QuizPage';

const HERO_IMAGE = `${import.meta.env.BASE_URL}images/hero.svg`;
interface Props { onStart: (name: string, mode: TestMode) => void; history: TestHistory[]; dark: boolean; onTheme: () => void }

const archiveFacts = [
  { icon: <UsersRound />, value: '20', label: '历史人物档案' },
  { icon: <Sparkles />, value: '6', label: '性格向量维度' },
  { icon: <Clock3 />, value: '10', label: '情境选择题目' },
];

export default function WelcomeSection({ onStart, history, dark, onTheme }: Props) {
  const [name, setName] = useState('');
  const [mode, setMode] = useState<TestMode>('normal');

  return <main className={dark ? 'archive-shell dark min-h-screen bg-[#16120f] text-[#f7efe2]' : 'archive-shell min-h-screen bg-[#ede3d2] text-[#251d18]'}>
    <div className="pointer-events-none fixed inset-0 opacity-[0.07]" style={{ backgroundImage: `url(${HERO_IMAGE})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
    <div className="relative mx-auto flex min-h-screen max-w-6xl items-center px-4 py-8 sm:px-6 lg:px-10">
      <button type="button" onClick={onTheme} title="切换明暗主题" className="absolute right-7 top-7 z-10 hidden h-10 w-10 place-items-center border border-current/15 bg-background/80 text-muted-foreground transition-colors hover:text-primary sm:grid">
        {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>
      <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="relative mx-auto w-full max-w-4xl overflow-hidden border border-[#4a2c22]/15 bg-[#faf7f0]/95 shadow-[0_20px_70px_rgba(65,39,24,0.16)] dark:border-[#f7efe2]/15 dark:bg-[#211a15]/95">
        <div className="absolute inset-y-0 left-0 w-1 bg-[#b73b2d]" />
        <div className="border-b border-[#4a2c22]/10 px-6 py-4 sm:px-10">
          <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.18em] text-[#8b5a3c]">
            <span className="inline-flex items-center gap-2"><ScrollText className="h-4 w-4" />人物志档案室</span>
            <span className="hidden sm:inline">NO. 2026 / PERSONALITY</span><span className="sm:hidden">NO. 2026</span>
          </div>
        </div>
        <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
          <div className="px-6 py-9 sm:px-10 sm:py-12">
            <div className="mb-7 flex h-14 w-14 items-center justify-center bg-[#b73b2d] text-[#fff8ec] shadow-[5px_5px_0_rgba(86,42,25,0.15)]"><LibraryBig className="h-7 w-7" /></div>
            <p className="text-xs font-bold tracking-[0.22em] text-[#b73b2d]">FIGURE ATLAS · CHINA</p>
            <h1 className="mt-4 max-w-xl text-4xl font-bold leading-[1.18] sm:text-5xl">你与哪位<br /><span className="text-[#b73b2d]">历史人物</span>最相似？</h1>
            <p className="mt-5 max-w-xl leading-7 text-muted-foreground">从抉择、表达、担当和洞察中读取你的性格轮廓，在二十位中国历史人物中匹配一份属于你的档案。</p>
            <div className="mt-9 grid grid-cols-3 border-y border-[#4a2c22]/10">
              {archiveFacts.map((fact, index) => <div key={fact.label} className={`py-4 ${index ? 'border-l border-[#4a2c22]/10 pl-4 sm:pl-6' : 'pr-4 sm:pr-6'}`}>
                <div className="flex items-center gap-2 text-[#b73b2d]">{fact.icon}<b className="text-xl">{fact.value}</b></div>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">{fact.label}</p>
              </div>)}
            </div>
          </div>
          <aside className="border-t border-[#4a2c22]/10 bg-[#f2eadc] px-6 py-9 dark:bg-[#18120f] lg:border-l lg:border-t-0 sm:px-8 sm:py-12">
            <div className="flex items-center gap-2 text-sm font-semibold"><BookOpen className="h-4 w-4 text-[#b73b2d]" />建立你的测试档案</div>
            <label className="mt-7 block text-xs font-semibold tracking-[0.12em] text-muted-foreground" htmlFor="nickname">档案称呼 <span className="font-normal tracking-normal">（可留空）</span></label>
            <Input id="nickname" value={name} onChange={(event) => setName(event.target.value)} maxLength={20} placeholder="例如：青山" className="mt-2 h-12 rounded-none border-[#7f5038]/25 bg-background/70 px-4" />
            <div className="mt-6 text-xs font-semibold tracking-[0.12em] text-muted-foreground">读取方式</div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <ModeButton active={mode === 'normal'} onClick={() => setMode('normal')} title="标准阅读" description="从容作答" />
              <ModeButton active={mode === 'intuition'} onClick={() => setMode('intuition')} title="直觉阅读" description="十秒作答" />
            </div>
            <Button size="lg" onClick={() => onStart(name, mode)} className="mt-7 h-13 w-full rounded-none bg-[#b73b2d] text-base text-white shadow-none hover:bg-[#962f24]">开启人物匹配 <ArrowRight className="ml-2 h-4 w-4" /></Button>
            <p className="mt-4 border-l-2 border-[#b73b2d] pl-3 text-xs leading-5 text-muted-foreground">请按最接近真实自己的反应作答，人物档案会随选择即时计算。</p>
          </aside>
        </div>
        {history.length > 0 && <div className="border-t border-[#4a2c22]/10 px-6 py-4 sm:px-10"><div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs"><span className="font-semibold text-[#8b5a3c]">近期归档</span>{history.slice(0, 3).map((item) => <span key={item.id} className="text-muted-foreground">{item.nickname} · {item.character} · {item.percent}%</span>)}</div></div>}
      </motion.section>
    </div>
  </main>;
}

function ModeButton({ active, onClick, title, description }: { active: boolean; onClick: () => void; title: string; description: string }) {
  return <button type="button" onClick={onClick} className={`border px-3 py-3 text-left transition-colors ${active ? 'border-[#b73b2d] bg-[#b73b2d] text-white' : 'border-[#7f5038]/25 bg-background/60 hover:border-[#b73b2d]/60'}`}><span className="block text-sm font-semibold">{title}</span><span className={`mt-1 block text-xs ${active ? 'text-white/75' : 'text-muted-foreground'}`}>{description}</span></button>;
}
