import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import QRCode from 'qrcode'
import { Check, ChevronLeft, Clipboard, Copy, KeyRound, LockKeyhole, QrCode, RefreshCw, Send, ShieldCheck, Sparkles, UsersRound } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { MUTUAL_QUESTIONS, type MutualQuestion } from '@/data/mutualQuestions'
import { mutualApi, type AdminRoom, type PublicRoom, type SubmitResult, type UnlockResult } from '@/lib/mutual-api'

const questionMap = new Map(MUTUAL_QUESTIONS.map((question) => [question.id, question]))
const MAX_ANSWER_LENGTH = 160
const randomQuestions = (count: number, includeSensitive: boolean) => [...MUTUAL_QUESTIONS]
  .filter((question) => includeSensitive || !question.sensitive)
  .sort(() => Math.random() - 0.5)
  .slice(0, count)
  .map((question) => question.id)

function Shell({ children }: { children: ReactNode }) {
  return <main className="min-h-screen bg-[#f4f0e9] text-[#28221d]">
    <header className="border-b border-[#28221d]/10 bg-[#f9f6f0]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/" className="flex items-center gap-2 font-semibold tracking-wide"><span className="grid h-8 w-8 place-items-center bg-[#b73b2d] text-white"><UsersRound className="h-4 w-4" /></span>默契挑战</Link>
        <div className="flex items-center gap-4 text-sm text-[#6e6258]"><Link className="hover:text-[#b73b2d]" to="/">历史测试</Link><Link className="hover:text-[#b73b2d]" to="/admin">管理</Link></div>
      </div>
    </header>
    {children}
  </main>
}

function PageTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <div className="max-w-2xl"><p className="text-xs font-bold tracking-[0.2em] text-[#b73b2d]">{eyebrow}</p><h1 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">{title}</h1><p className="mt-3 leading-7 text-[#6e6258]">{description}</p></div>
}

function Notice({ children, error = false }: { children: React.ReactNode; error?: boolean }) {
  return <div className={`border px-4 py-3 text-sm leading-6 ${error ? 'border-[#b73b2d]/30 bg-[#fff0ec] text-[#8d3024]' : 'border-[#315f5d]/25 bg-[#e9f0ed] text-[#315f5d]'}`}>{children}</div>
}

function AnswerFields({ questions, answers, onChange, disabled = false }: { questions: MutualQuestion[]; answers: Record<string, string>; onChange: (id: string, value: string) => void; disabled?: boolean }) {
  return <div className="space-y-4">
    {questions.map((question, index) => <section key={question.id} className="border border-[#28221d]/10 bg-[#fcfaf6] p-4 sm:p-5">
      <div className="flex items-start gap-3"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#315f5d] text-xs font-bold text-white">{index + 1}</span><label className="min-w-0 flex-1 text-base font-semibold leading-6" htmlFor={question.id}>{question.text}</label></div>
      <textarea id={question.id} disabled={disabled} value={answers[question.id] || ''} maxLength={MAX_ANSWER_LENGTH} onChange={(event) => onChange(question.id, event.target.value)} placeholder="写下你的答案" className="mt-4 min-h-24 w-full resize-y border border-[#28221d]/15 bg-white px-3 py-3 text-sm leading-6 outline-none transition focus:border-[#315f5d] focus:ring-2 focus:ring-[#315f5d]/15 disabled:bg-[#f2eee7]" />
      <p className="mt-1 text-right text-xs text-[#897d72]">{(answers[question.id] || '').length}/{MAX_ANSWER_LENGTH}</p>
    </section>)}
  </div>
}

export function MutualHomePage() {
  const [count, setCount] = useState(15)
  const [includeSensitive, setIncludeSensitive] = useState(false)
  const [selectedIds, setSelectedIds] = useState<string[]>(() => randomQuestions(15, false))
  const [showPicker, setShowPicker] = useState(false)
  const [stage, setStage] = useState<'pick' | 'answer' | 'share'>('pick')
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [roomId, setRoomId] = useState('')
  const [qrDataUrl, setQrDataUrl] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const selectedQuestions = useMemo(() => selectedIds.map((id) => questionMap.get(id)).filter((question): question is MutualQuestion => Boolean(question)), [selectedIds])
  const shareUrl = roomId ? `${window.location.origin}${window.location.pathname}#/mutual/${roomId}` : ''

  useEffect(() => { if (shareUrl) void QRCode.toDataURL(shareUrl, { width: 320, margin: 1, color: { dark: '#28221d', light: '#fcfaf6' } }).then(setQrDataUrl) }, [shareUrl])
  const resetSelection = (nextCount = count, nextSensitive = includeSensitive) => { setSelectedIds(randomQuestions(nextCount, nextSensitive)); setAnswers({}); setError('') }
  const setQuestionCount = (next: number) => { setCount(next); resetSelection(next, includeSensitive) }
  const setSensitive = (next: boolean) => { setIncludeSensitive(next); resetSelection(count, next) }
  const toggleQuestion = (id: string) => {
    setSelectedIds((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id)
      return current.length >= count ? current : [...current, id]
    })
  }
  const startAnswering = () => {
    if (selectedIds.length !== count) { setError(`请先选满 ${count} 道题`); return }
    setAnswers(Object.fromEntries(selectedIds.map((id) => [id, answers[id] || ''])))
    setError(''); setStage('answer')
  }
  const createRoom = async () => {
    if (selectedIds.some((id) => !answers[id]?.trim())) { setError('每一题都要填写答案后才能建房'); return }
    setLoading(true); setError('')
    try {
      const ownerAnswers = Object.fromEntries(selectedIds.map((id) => [id, answers[id].trim()]))
      const result = await mutualApi.create(ownerAnswers)
      setRoomId(result.roomId); setStage('share')
    } catch (requestError) { setError(requestError instanceof Error ? requestError.message : '建房失败') } finally { setLoading(false) }
  }
  const copy = async (value: string) => { await navigator.clipboard.writeText(value); setError('链接已复制，可以直接发给朋友') }

  return <Shell><div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
    {stage === 'pick' && <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div><PageTitle eyebrow="TWO PERSONS / ONE ANSWER" title="你有多懂朋友？" description="先由你选题并写下真实答案。朋友完成作答后，系统自动给出默契分数。你的答案默认锁定，不会直接展示。" />
        <div className="mt-8 border border-[#28221d]/10 bg-[#fcfaf6] p-5 sm:p-7"><h2 className="text-lg font-bold">选择本次题目</h2><div className="mt-5 flex gap-3"><button onClick={() => setQuestionCount(15)} className={`min-h-12 flex-1 border text-sm font-semibold ${count === 15 ? 'border-[#b73b2d] bg-[#b73b2d] text-white' : 'border-[#28221d]/15 bg-white'}`}>15 题</button><button onClick={() => setQuestionCount(20)} className={`min-h-12 flex-1 border text-sm font-semibold ${count === 20 ? 'border-[#b73b2d] bg-[#b73b2d] text-white' : 'border-[#28221d]/15 bg-white'}`}>20 题</button></div>
          <label className="mt-5 flex cursor-pointer items-center justify-between border-t border-[#28221d]/10 pt-5 text-sm"><span><b className="block">加入私密题</b><span className="mt-1 block text-xs text-[#75695e]">默认关闭，避免敏感问题被随机选入</span></span><input type="checkbox" checked={includeSensitive} onChange={(event) => setSensitive(event.target.checked)} className="h-4 w-4 accent-[#b73b2d]" /></label>
          <div className="mt-5 flex flex-wrap gap-2">{selectedQuestions.map((question, index) => <span key={question.id} className="border border-[#315f5d]/25 bg-[#eef4f2] px-2 py-1 text-xs text-[#315f5d]">{index + 1}. {question.text}</span>)}</div>
          <div className="mt-6 flex flex-wrap gap-3"><Button onClick={() => resetSelection()} variant="outline" className="border-[#28221d]/15 bg-white"><RefreshCw />换一组题</Button><Button onClick={() => setShowPicker((value) => !value)} variant="outline" className="border-[#28221d]/15 bg-white">{showPicker ? '收起自选题' : '自选题目'}</Button></div>
          {showPicker && <div className="mt-5 border-t border-[#28221d]/10 pt-5"><div className="mb-3 flex items-center justify-between text-sm"><b>已选 {selectedIds.length}/{count}</b><span className="text-xs text-[#75695e]">点击题目可增减</span></div><div className="grid max-h-96 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">{MUTUAL_QUESTIONS.filter((question) => includeSensitive || !question.sensitive).map((question) => { const active = selectedIds.includes(question.id); return <button key={question.id} type="button" onClick={() => toggleQuestion(question.id)} className={`flex min-h-12 items-start gap-2 border p-3 text-left text-sm leading-5 ${active ? 'border-[#315f5d] bg-[#eef4f2]' : 'border-[#28221d]/10 bg-white hover:border-[#315f5d]/50'}`}><span className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center border ${active ? 'border-[#315f5d] bg-[#315f5d] text-white' : 'border-[#28221d]/25'}`}>{active && <Check className="h-3 w-3" />}</span>{question.text}</button> })}</div></div>}
        </div>
        {error && <div className="mt-4"><Notice error={error !== '链接已复制，可以直接发给朋友'}>{error}</Notice></div>}
      </div>
      <aside className="self-start border-t-4 border-[#315f5d] bg-[#28221d] p-6 text-[#f8f3ea]"><Sparkles className="h-6 w-6 text-[#dbb55a]" /><h2 className="mt-5 text-xl font-bold">默契不是选择题</h2><p className="mt-3 text-sm leading-6 text-[#d4c8bb]">同一题的答案完全一致得 1 分；答案彼此包含得 0.5 分。写得越具体，结果越接近真实。</p><Button onClick={startAnswering} className="mt-7 w-full rounded-none bg-[#b73b2d] text-white hover:bg-[#982f24]">填写我的答案<Send /></Button></aside>
    </div>}
    {stage === 'answer' && <div className="mx-auto max-w-3xl"><button onClick={() => setStage('pick')} className="mb-6 inline-flex items-center gap-1 text-sm text-[#6e6258] hover:text-[#b73b2d]"><ChevronLeft className="h-4 w-4" />返回选题</button><PageTitle eyebrow="HOST ANSWERS" title="写下你的真实答案" description="这些答案只会保存到房间中。朋友作答后，必须输入你发出的解锁码才能看到。" /><div className="mt-8"><AnswerFields questions={selectedQuestions} answers={answers} onChange={(id, value) => setAnswers((current) => ({ ...current, [id]: value }))} /></div>{error && <div className="mt-4"><Notice error>{error}</Notice></div>}<Button disabled={loading} onClick={createRoom} size="lg" className="mt-6 w-full rounded-none bg-[#b73b2d] text-white hover:bg-[#982f24]">{loading ? '正在创建房间...' : '创建房间并生成链接'}<QrCode /></Button></div>}
    {stage === 'share' && <div className="mx-auto max-w-3xl"><PageTitle eyebrow="ROOM CREATED" title="把链接发给朋友" description="朋友打开链接完成作答后会立刻看到得分。房间有效期为 7 天。" /><div className="mt-8 grid gap-6 border border-[#28221d]/10 bg-[#fcfaf6] p-5 sm:grid-cols-[1fr_220px] sm:p-7"><div><p className="text-xs font-bold tracking-[0.16em] text-[#b73b2d]">房间号</p><p className="mt-1 font-mono text-3xl font-bold tracking-wider">{roomId}</p><label className="mt-6 block text-sm font-semibold" htmlFor="share-url">挑战链接</label><Input id="share-url" readOnly value={shareUrl} className="mt-2 h-11 border-[#28221d]/15 bg-white font-mono text-xs" /><Button onClick={() => void copy(shareUrl)} className="mt-3 w-full rounded-none bg-[#315f5d] text-white hover:bg-[#254a48]"><Copy />复制链接</Button><p className="mt-5 text-sm leading-6 text-[#6e6258]">朋友想看你的真实答案时，让对方添加 QQ：1022294259，并发送房间号。你可以在管理页生成一次性解锁码。</p></div><div className="flex flex-col items-center justify-center border-t border-[#28221d]/10 pt-6 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">{qrDataUrl ? <img src={qrDataUrl} alt="挑战链接二维码" className="h-44 w-44 border border-[#28221d]/10 bg-white p-2" /> : <div className="h-44 w-44 animate-pulse bg-[#eee8de]" />}<p className="mt-3 text-xs text-[#75695e]">扫描二维码作答</p></div></div>{error && <div className="mt-4"><Notice>{error}</Notice></div>}<div className="mt-6 flex gap-3"><Button asChild variant="outline" className="border-[#28221d]/15 bg-white"><Link to="/mutual">再建一个房间</Link></Button><Button asChild className="bg-[#b73b2d] text-white hover:bg-[#982f24]"><Link to="/admin">进入管理页</Link></Button></div></div>}
  </div></Shell>
}

function ScoreView({ result }: { result: SubmitResult }) {
  const percent = Math.round((result.score / result.total) * 100)
  return <section className="border-t-4 border-[#b73b2d] bg-[#28221d] p-6 text-center text-[#f8f3ea] sm:p-9"><p className="text-xs font-bold tracking-[0.2em] text-[#dbb55a]">MATCH SCORE</p><p className="mt-3 text-6xl font-bold">{result.score}<span className="ml-2 text-lg font-normal text-[#d4c8bb]">/ {result.total}</span></p><p className="mt-3 text-xl font-bold">{result.label}</p><p className="mt-2 text-sm text-[#d4c8bb]">默契度 {percent}%</p></section>
}

export function MutualRoomPage() {
  const { roomId: rawRoomId = '' } = useParams()
  const roomId = rawRoomId.trim().toUpperCase()
  const [room, setRoom] = useState<PublicRoom | null>(null)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [result, setResult] = useState<SubmitResult | null>(null)
  const [unlocked, setUnlocked] = useState<UnlockResult | null>(null)
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const questions = useMemo(() => room?.questionIds.map((id) => questionMap.get(id)).filter((question): question is MutualQuestion => Boolean(question)) || [], [room])
  useEffect(() => { let active = true; setLoading(true); mutualApi.publicRoom(roomId).then((data) => { if (!active) return; setRoom(data); if (data.status === 'completed' && data.score !== undefined && data.total && data.label) setResult({ score: data.score, total: data.total, label: data.label }) }).catch((requestError) => active && setError(requestError instanceof Error ? requestError.message : '房间加载失败')).finally(() => active && setLoading(false)); return () => { active = false } }, [roomId])
  const submit = async () => { if (!room || room.questionIds.some((id) => !answers[id]?.trim())) { setError('请完成全部题目'); return }; setLoading(true); setError(''); try { const nextResult = await mutualApi.submit(room.roomId, Object.fromEntries(room.questionIds.map((id) => [id, answers[id].trim()]))); setResult(nextResult); setRoom({ ...room, status: 'completed' }) } catch (requestError) { setError(requestError instanceof Error ? requestError.message : '提交失败') } finally { setLoading(false) } }
  const unlock = async () => { if (!room || !code.trim()) { setError('请输入解锁码'); return }; setLoading(true); setError(''); try { setUnlocked(await mutualApi.unlock(room.roomId, code.trim())); setCode('') } catch (requestError) { setError(requestError instanceof Error ? requestError.message : '解锁失败') } finally { setLoading(false) } }
  return <Shell><div className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">{loading && !room ? <div className="py-20 text-center text-[#75695e]">正在读取挑战房间...</div> : !room ? <div><PageTitle eyebrow="ROOM NOT AVAILABLE" title="这个房间无法打开" description={error || '链接可能已失效。'} /><Button asChild className="mt-6 bg-[#b73b2d] text-white"><Link to="/mutual">创建新的挑战</Link></Button></div> : <><PageTitle eyebrow={`ROOM ${room.roomId}`} title={result ? '挑战已完成' : '回答你眼中的朋友'} description={result ? '分数已经生成。真实答案仍处于锁定状态。' : '按你对朋友的了解填写。提交后不能修改。'} />{!result ? <><div className="mt-8"><AnswerFields questions={questions} answers={answers} onChange={(id, value) => setAnswers((current) => ({ ...current, [id]: value }))} /></div><Button disabled={loading} onClick={submit} size="lg" className="mt-6 w-full rounded-none bg-[#b73b2d] text-white hover:bg-[#982f24]">{loading ? '正在核对答案...' : '提交答案，查看得分'}<Check /></Button></> : <><div className="mt-8"><ScoreView result={result} /></div>{!unlocked ? <section className="mt-6 border border-[#28221d]/10 bg-[#fcfaf6] p-5 sm:p-7"><div className="flex gap-3"><LockKeyhole className="mt-1 h-5 w-5 shrink-0 text-[#b73b2d]" /><div><h2 className="font-bold">真实答案已锁定</h2><p className="mt-2 text-sm leading-6 text-[#6e6258]">查看朋友 1 的真实答案，请添加 QQ：1022294259，并发送房间号 <b className="font-mono text-[#28221d]">{room.roomId}</b>。</p></div></div><div className="mt-5 flex gap-2"><Input value={code} maxLength={6} onChange={(event) => setCode(event.target.value.replace(/\D/g, ''))} inputMode="numeric" placeholder="输入 6 位解锁码" className="h-11 border-[#28221d]/15 bg-white font-mono" /><Button disabled={loading} onClick={unlock} className="h-11 shrink-0 rounded-none bg-[#315f5d] text-white hover:bg-[#254a48]">解锁</Button></div><p className="mt-3 text-xs text-[#75695e]">解锁码有效期 24 小时，验证成功后立即失效。</p></section> : <section className="mt-6 space-y-4"><div className="flex items-center gap-2 border-l-4 border-[#315f5d] pl-3"><ShieldCheck className="h-5 w-5 text-[#315f5d]" /><h2 className="font-bold">已解锁真实答案</h2></div>{questions.map((question, index) => { const points = unlocked.scoreDetails.find((detail) => detail.id === question.id)?.points || 0; return <article key={question.id} className="border border-[#28221d]/10 bg-[#fcfaf6] p-5"><p className="font-semibold">{index + 1}. {question.text}</p><div className="mt-4 grid gap-3 text-sm sm:grid-cols-2"><div className="border-l-2 border-[#b73b2d] bg-[#fff4f1] p-3"><b className="block text-xs text-[#b73b2d]">朋友 1 的答案</b><p className="mt-1 leading-6">{unlocked.ownerAnswers[question.id]}</p></div><div className="border-l-2 border-[#315f5d] bg-[#eef4f2] p-3"><b className="block text-xs text-[#315f5d]">你的答案</b><p className="mt-1 leading-6">{unlocked.guestAnswers[question.id]}</p></div></div><p className="mt-3 text-xs font-semibold text-[#75695e]">本题得分：{points}</p></article> })}</section>}</>}{error && <div className="mt-4"><Notice error>{error}</Notice></div>}</>}</div></Shell>
}

export function MutualAdminPage() {
  const [roomId, setRoomId] = useState('')
  const [password, setPassword] = useState('')
  const [room, setRoom] = useState<AdminRoom | null>(null)
  const [issued, setIssued] = useState<{ code: string; expiresAt: number } | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const lookup = async () => { if (!roomId.trim() || !password) { setError('请输入房间号和管理密码'); return }; setLoading(true); setError(''); setIssued(null); try { setRoom(await mutualApi.adminLookup(roomId.trim().toUpperCase(), password)) } catch (requestError) { setRoom(null); setError(requestError instanceof Error ? requestError.message : '查询失败') } finally { setLoading(false) } }
  const issue = async () => { if (!room) return; setLoading(true); setError(''); try { setIssued(await mutualApi.issueUnlock(room.roomId, password)) } catch (requestError) { setError(requestError instanceof Error ? requestError.message : '生成失败') } finally { setLoading(false) } }
  const copyCode = async () => { if (!issued) return; await navigator.clipboard.writeText(issued.code); setError('解锁码已复制') }
  return <Shell><div className="mx-auto max-w-xl px-5 py-10 sm:px-8 sm:py-14"><PageTitle eyebrow="ADMIN ONLY" title="房间解锁码管理" description="输入朋友发来的房间号，确认挑战完成后生成一次性解锁码。管理密码只发送到云函数验证，不会保存在浏览器或 Git 仓库。" /><section className="mt-8 border border-[#28221d]/10 bg-[#fcfaf6] p-5 sm:p-7"><label className="block text-sm font-semibold" htmlFor="admin-room">房间号</label><Input id="admin-room" value={roomId} onChange={(event) => setRoomId(event.target.value.toUpperCase())} maxLength={10} placeholder="例如 A1B2C3D4E5" className="mt-2 h-11 border-[#28221d]/15 bg-white font-mono" /><label className="mt-5 block text-sm font-semibold" htmlFor="admin-password">管理密码</label><Input id="admin-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="输入管理密码" className="mt-2 h-11 border-[#28221d]/15 bg-white" /><Button disabled={loading} onClick={lookup} className="mt-6 w-full rounded-none bg-[#28221d] text-white hover:bg-[#433a32]">{loading ? '查询中...' : '查询房间'}<KeyRound /></Button></section>{room && <section className="mt-5 border-t-4 border-[#315f5d] bg-[#eef4f2] p-5"><p className="text-xs font-bold tracking-[0.16em] text-[#315f5d]">ROOM FOUND</p><p className="mt-2 font-mono text-2xl font-bold">{room.roomId}</p><div className="mt-4 grid grid-cols-2 gap-3 text-sm"><p>题目数：<b>{room.questionCount}</b></p><p>状态：<b>{room.status === 'completed' ? '已完成' : '等待作答'}</b></p>{room.score !== undefined && <p>得分：<b>{room.score}</b></p>}<p>已有有效码：<b>{room.unlockIssued ? '是' : '否'}</b></p></div><Button disabled={loading || room.status !== 'completed'} onClick={issue} className="mt-5 w-full rounded-none bg-[#315f5d] text-white hover:bg-[#254a48]">生成新的解锁码<KeyRound /></Button>{room.status !== 'completed' && <p className="mt-3 text-xs text-[#75695e]">朋友尚未完成作答，暂时不能发码。</p>}</section>}{issued && <section className="mt-5 border border-[#b73b2d]/30 bg-[#fff4f1] p-5"><p className="text-sm font-bold text-[#b73b2d]">解锁码仅显示这一次</p><p className="mt-3 font-mono text-4xl font-bold tracking-[0.2em]">{issued.code}</p><p className="mt-3 text-sm text-[#6e6258]">有效至 {new Date(issued.expiresAt).toLocaleString('zh-CN')}，使用一次后立即失效。</p><Button onClick={() => void copyCode()} variant="outline" className="mt-4 border-[#b73b2d]/30 bg-white text-[#b73b2d]"><Clipboard />复制解锁码</Button></section>}{error && <div className="mt-4"><Notice error={error !== '解锁码已复制'}>{error}</Notice></div>}</div></Shell>
}
