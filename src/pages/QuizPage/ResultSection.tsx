import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Copy, Download, RotateCcw, Share2, Sparkles, Target, Trophy, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { ICharacter } from '@/data/characters';
import type { Trait } from '@/data/questions';
import { toast } from 'sonner';

interface Props {
  character: ICharacter
  ranked: ICharacter[]
  scores: Record<string, number>
  matchScore: number
  totalScore: number
  traitScores: Partial<Record<Trait, number>>
  nickname: string
  onRestart: () => void
}

const RESULT_PORTRAIT = `${import.meta.env.BASE_URL}images/portrait.svg`;
const traitMeta: Array<{ key: Trait; label: string; description: string }> = [
  { key: 'decisiveness', label: '决断', description: '面对分岔时的行动力度' },
  { key: 'insight', label: '洞察', description: '理解复杂问题的倾向' },
  { key: 'empathy', label: '共情', description: '感知人与关系的能力' },
  { key: 'expression', label: '表达', description: '创造与传递观点的冲动' },
  { key: 'resilience', label: '坚韧', description: '在压力下持续投入的能力' },
  { key: 'openness', label: '开拓', description: '走进未知并尝试新路径' },
];

function Radar({ values }: { values: number[] }) {
  const points = values.map((value, index) => {
    const angle = -Math.PI / 2 + index * Math.PI / 3;
    const radius = 72 * value / 100;
    return `${100 + Math.cos(angle) * radius},${100 + Math.sin(angle) * radius}`;
  }).join(' ');
  return <svg viewBox="0 0 200 200" className="h-64 w-64 max-w-full text-[#7b4a33]" aria-label="性格向量图">
    <polygon points="100,20 169,60 169,140 100,180 31,140 31,60" fill="none" stroke="currentColor" strokeOpacity=".2" />
    <polygon points="100,46 147,73 147,127 100,154 53,127 53,73" fill="none" stroke="currentColor" strokeOpacity=".15" />
    <polygon points={points} fill="rgba(183,59,45,.22)" stroke="#b73b2d" strokeWidth="2" />
    {traitMeta.map((trait, index) => <text key={trait.key} x={100 + Math.cos(-Math.PI / 2 + index * Math.PI / 3) * 90} y={104 + Math.sin(-Math.PI / 2 + index * Math.PI / 3) * 90} textAnchor="middle" fontSize="10" fill="currentColor">{trait.label}</text>)}
  </svg>;
}

export default function ResultSection({ character, ranked, scores, matchScore, totalScore, traitScores, nickname, onRestart }: Props) {
  const traits = useMemo(() => {
    const raw = traitMeta.map((trait) => traitScores[trait.key] || 0);
    const maximum = Math.max(...raw, 1);
    return traitMeta.map((trait, index) => ({ ...trait, raw: raw[index], value: Math.round(28 + raw[index] / maximum * 70) }));
  }, [traitScores]);
  const dominantTraits = [...traits].sort((a, b) => b.raw - a.raw).slice(0, 2);
  const runnerUp = ranked[1];
  const runnerScore = runnerUp ? scores[runnerUp.id] || 0 : 0;
  const archiveIndex = Math.min(94, Math.max(68, Math.round(50 + matchScore * 0.8 + Math.max(0, matchScore - runnerScore))));
  const displayName = nickname || '无名';
  const signature = `${character.name}式人物签：${dominantTraits.map((trait) => trait.label).join('、')}是你最鲜明的底色；把${character.tags[0]}留给漫长的路。`;
  const share = async () => {
    try {
      await navigator.clipboard?.writeText(`我在人物志中匹配到：${character.name}\n${signature}`);
      toast.success('结果文案已复制');
    } catch {
      toast.error('当前浏览器不支持复制');
    }
  };
  const poster = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 900;
    canvas.height = 1200;
    const context = canvas.getContext('2d');
    if (!context) return;
    context.fillStyle = '#efe3cf';
    context.fillRect(0, 0, 900, 1200);
    context.fillStyle = '#b73b2d';
    context.fillRect(66, 70, 10, 1060);
    context.fillStyle = '#76533e';
    context.font = '600 26px sans-serif';
    context.fillText('人物志 / 匹配档案', 110, 130);
    context.fillStyle = '#251d18';
    context.font = 'bold 96px serif';
    context.fillText(character.name, 110, 280);
    context.font = '32px sans-serif';
    context.fillText(`${displayName} 的历史人物档案`, 112, 340);
    context.fillStyle = '#b73b2d';
    context.font = 'bold 36px sans-serif';
    context.fillText(`档案指数 ${archiveIndex}`, 112, 450);
    context.fillStyle = '#4b4039';
    context.font = '30px sans-serif';
    context.fillText(`主导特征：${dominantTraits.map((trait) => trait.label).join(' / ')}`, 112, 535);
    context.font = '28px sans-serif';
    context.fillText(signature.slice(0, 21), 112, 660);
    context.fillText(signature.slice(21), 112, 710);
    const link = document.createElement('a');
    link.download = `${character.name}-人物志档案.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    toast.success('档案海报已生成');
  };

  return <main className="min-h-screen bg-[#ede3d2] px-4 py-6 text-[#251d18] sm:px-6 sm:py-9">
    <div className="mx-auto max-w-5xl">
      <header className="flex items-center justify-between border-b border-[#4a2c22]/15 pb-4 text-xs font-semibold tracking-[0.15em] text-[#76533e]"><span>人物志 · 匹配档案</span><span>ARCHIVE / COMPLETE</span></header>
      <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mt-6 overflow-hidden border border-[#4a2c22]/15 bg-[#faf7f0] shadow-[0_18px_45px_rgba(65,39,24,0.12)]">
        <div className="h-1.5 bg-[#b73b2d]" />
        <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
          <div className="relative min-h-72 border-b border-[#4a2c22]/10 bg-[#e4d4bd] lg:border-b-0 lg:border-r"><img src={RESULT_PORTRAIT} alt={character.name} className="absolute inset-0 h-full w-full object-cover opacity-90" /><div className="absolute inset-0 bg-[#4a2c22]/10" /><div className="absolute bottom-5 left-5 border border-white/50 bg-[#251d18]/85 px-4 py-3 text-white"><p className="text-[10px] tracking-[0.18em] text-white/60">PRIMARY ARCHIVE</p><p className="mt-1 text-sm font-semibold">{character.dynasty} · 人物档案</p></div></div>
          <div className="p-6 sm:p-9"><p className="text-xs font-bold tracking-[0.18em] text-[#b73b2d]">{displayName}，你的主匹配人物</p><h1 className="mt-2 text-5xl font-bold sm:text-6xl">{character.name}</h1><div className="mt-4 flex flex-wrap gap-2">{character.tags.map((tag) => <Badge key={tag} variant="secondary" className="rounded-none bg-[#eee2cf] text-[#76533e]">{tag}</Badge>)}</div><blockquote className="mt-6 border-l-2 border-[#b73b2d] pl-4 text-lg italic leading-8 text-[#5d4a3d]">“{character.quote}”</blockquote><div className="mt-8 grid grid-cols-3 border-y border-[#4a2c22]/10"><Metric label="档案指数" value={`${archiveIndex}`} /><Metric label="完成题目" value="24" /><Metric label="候选排名" value="#01" /></div></div>
        </div>
      </motion.section>

      <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.95fr]">
        <div className="border border-[#4a2c22]/15 bg-[#faf7f0] p-6 sm:p-8"><SectionTitle icon={<Sparkles className="h-4 w-4" />} title="六维性格向量" subtitle="来自本次 24 道情境选择" /><div className="mt-4 flex justify-center"><Radar values={traits.map((trait) => trait.value)} /></div><div className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#4a2c22]/10 pt-5 sm:grid-cols-3">{traits.map((trait) => <div key={trait.key}><div className="flex items-center justify-between text-sm"><span className="font-semibold">{trait.label}</span><span className="text-[#b73b2d]">{trait.value}</span></div><div className="mt-2 h-1.5 bg-[#e5d8c5]"><div className="h-full bg-[#b73b2d]" style={{ width: `${trait.value}%` }} /></div><p className="mt-1 text-[11px] leading-4 text-muted-foreground">{trait.description}</p></div>)}</div></div>
        <div className="border border-[#4a2c22]/15 bg-[#faf7f0] p-6 sm:p-8"><SectionTitle icon={<Users className="h-4 w-4" />} title="相近人物档案" subtitle="按本局人物权重排序" /><div className="mt-5 divide-y divide-[#4a2c22]/10">{ranked.slice(0, 4).map((candidate, index) => <div key={candidate.id} className="flex items-center gap-4 py-4"><span className="w-7 text-sm font-bold text-[#b73b2d]">0{index + 1}</span><div className="min-w-0 flex-1"><div className="flex items-center justify-between gap-3"><b>{candidate.name}</b><span className="text-sm text-[#b73b2d]">{scores[candidate.id] || 0} 权重</span></div><p className="mt-1 truncate text-xs text-muted-foreground">{index === 0 ? '主导人物档案' : candidate.tags.slice(0, 2).join(' · ')}</p></div></div>)}</div><div className="mt-5 border-l-2 border-[#b73b2d] bg-[#f5ecdf] px-4 py-3 text-sm leading-6 text-[#5d4a3d]">你最突出的倾向是<strong className="mx-1 text-[#251d18]">{dominantTraits.map((trait) => trait.label).join('与')}</strong>，因此与 {character.name} 的人物路径最接近。</div></div>
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-2"><div className="border border-[#4a2c22]/15 bg-[#faf7f0] p-6 sm:p-8"><SectionTitle icon={<BookOpen className="h-4 w-4" />} title="人物解读" subtitle="本次档案的文字摘要" /><p className="mt-5 leading-8 text-[#51443a]">{character.personality} 你的选择里，{dominantTraits[0]?.label}与{dominantTraits[1]?.label}反复出现：你不只在意结果，也在意以什么方式抵达结果。</p><div className="mt-5 bg-[#f5ecdf] p-4 text-sm leading-6"><b className="text-[#b73b2d]">人物签</b><p className="mt-1">{signature}</p><button type="button" onClick={() => navigator.clipboard?.writeText(signature)} className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#76533e] hover:text-[#b73b2d]"><Copy className="h-3.5 w-3.5" />复制人物签</button></div></div><div className="border border-[#4a2c22]/15 bg-[#faf7f0] p-6 sm:p-8"><SectionTitle icon={<Trophy className="h-4 w-4" />} title="人物坐标" subtitle="这位人物留下的轨迹" /><div className="mt-5 space-y-4">{character.achievements.map((achievement) => <div key={achievement} className="flex gap-3 text-sm leading-6"><span className="mt-2 h-2 w-2 shrink-0 bg-[#b73b2d]" /><span>{achievement}</span></div>)}</div><div className="mt-6 border-t border-[#4a2c22]/10 pt-5 text-sm text-muted-foreground">本局共累积 {totalScore} 个候选人物权重，主档案权重为 {matchScore}。</div></div></section>
      <div className="mt-7 flex flex-wrap justify-center gap-3"><Button size="lg" onClick={onRestart} className="rounded-none bg-[#b73b2d] text-white hover:bg-[#962f24]"><RotateCcw className="mr-2 h-4 w-4" />重新读取</Button><Button size="lg" variant="outline" onClick={share} className="rounded-none border-[#76533e]/35 bg-transparent"><Share2 className="mr-2 h-4 w-4" />分享档案</Button><Button size="lg" variant="outline" onClick={poster} className="rounded-none border-[#76533e]/35 bg-transparent"><Download className="mr-2 h-4 w-4" />生成海报</Button></div>
      <p className="mt-8 flex items-center justify-center gap-1 text-center text-xs text-[#8b7463]"><Target className="h-3.5 w-3.5" />人物匹配用于娱乐与自我观察，不构成心理测评。</p>
    </div>
  </main>;
}

function Metric({ label, value }: { label: string; value: string }) { return <div className="py-4 text-center"><p className="text-[11px] tracking-[0.1em] text-muted-foreground">{label}</p><p className="mt-1 text-2xl font-bold text-[#b73b2d]">{value}</p></div>; }
function SectionTitle({ icon, title, subtitle }: { icon: React.ReactNode; title: string; subtitle: string }) { return <div><div className="flex items-center gap-2 font-semibold text-[#251d18]">{icon}{title}</div><p className="mt-1 text-xs text-muted-foreground">{subtitle}</p></div>; }
