'use client'

import { useState } from 'react'
import {
  ArrowUpRight,
  Bell,
  BookOpen,
  Brain,
  Check,
  ChevronRight,
  CircleHelp,
  Clock3,
  Feather,
  HeartHandshake,
  Home,
  MessageCircle,
  MoreHorizontal,
  NotebookPen,
  Plus,
  Send,
  Sparkles,
  Target,
  Users,
} from 'lucide-react'

const navItems = [
  { label: 'Overview', icon: Home },
  { label: 'My check-ins', icon: HeartHandshake },
  { label: 'Exercises', icon: Brain },
  { label: 'My goals', icon: Target },
]

const checkInOptions = ['Struggling', 'Low', 'Okay', 'Good', 'Great']

export default function Page() {
  const [activeNav, setActiveNav] = useState('Overview')
  const [mood, setMood] = useState('Good')
  const [reflection, setReflection] = useState('')
  const [savedReflection, setSavedReflection] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [chatMessage, setChatMessage] = useState('')
  const [chatReplies, setChatReplies] = useState<string[]>([])

  function saveReflection() {
    if (!reflection.trim()) return
    setSavedReflection(true)
    setReflection('')
  }

  function sendChat() {
    if (!chatMessage.trim()) return
    setChatReplies((current) => [...current, chatMessage.trim()])
    setChatMessage('')
    setChatOpen(true)
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen max-w-[1500px]">
        <aside className="hidden w-[244px] shrink-0 border-r border-border bg-card px-5 py-7 lg:flex lg:flex-col">
          <div className="flex items-center gap-3 px-2">
            <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Feather className="size-5" />
            </div>
            <span className="font-serif text-xl font-semibold tracking-tight">kindred</span>
          </div>

          <div className="mt-12 flex flex-col gap-2">
            <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Your space</p>
            {navItems.map((item) => {
              const Icon = item.icon
              const active = activeNav === item.label
              return (
                <button
                  key={item.label}
                  onClick={() => setActiveNav(item.label)}
                  className={`flex items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition-colors ${active ? 'bg-secondary font-medium text-foreground' : 'text-muted-foreground hover:bg-secondary/70 hover:text-foreground'}`}
                >
                  <Icon className="size-[18px]" />
                  {item.label}
                </button>
              )
            })}
          </div>

          <div className="mt-auto rounded-2xl border border-border bg-secondary/60 p-4">
            <div className="mb-3 flex size-9 items-center justify-center rounded-xl bg-accent text-accent-foreground"><CircleHelp className="size-4" /></div>
            <p className="text-sm font-medium">Need a little support?</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">Your therapist is here when you need them.</p>
            <button className="mt-3 text-xs font-semibold text-primary underline-offset-4 hover:underline">Send a message</button>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="flex items-center justify-between border-b border-border px-5 py-5 sm:px-10 lg:px-12">
            <div>
              <p className="text-xs text-muted-foreground">Tuesday, August 12, 2026</p>
              <h1 className="mt-1 font-serif text-2xl font-semibold tracking-tight sm:text-3xl">Good morning, Maya</h1>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <button aria-label="Notifications" className="rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-foreground"><Bell className="size-5" /></button>
              <div className="flex items-center gap-2 border-l border-border pl-3 sm:pl-4">
                <div className="flex size-9 items-center justify-center rounded-full bg-accent font-serif text-sm font-semibold text-accent-foreground">MC</div>
                <span className="hidden text-sm font-medium sm:inline">Maya Chen</span>
                <ChevronRight className="hidden size-4 rotate-90 text-muted-foreground sm:inline" />
              </div>
            </div>
          </header>

          <div className="px-5 py-7 sm:px-10 sm:py-9 lg:px-12">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">A gentle place to check in with yourself.</p>
                <h2 className="mt-2 font-serif text-2xl font-semibold sm:text-[28px]">Your wellbeing, at a glance</h2>
              </div>
              <button className="hidden items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-semibold hover:bg-secondary sm:flex"><MoreHorizontal className="size-4" /> Customize</button>
            </div>

            <div className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
              <section className="rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-sm font-medium text-primary-foreground/70"><HeartHandshake className="size-4" /> Daily check-in</div>
                    <h3 className="mt-4 max-w-md font-serif text-3xl leading-tight sm:text-[36px]">How are you feeling today?</h3>
                    <p className="mt-3 max-w-sm text-sm leading-6 text-primary-foreground/70">There is no right answer. Just notice what is here.</p>
                  </div>
                  <div className="hidden size-12 items-center justify-center rounded-full border border-primary-foreground/20 sm:flex"><Sparkles className="size-5" /></div>
                </div>
                <div className="mt-8 flex flex-wrap gap-2">
                  {checkInOptions.map((option) => (
                    <button key={option} onClick={() => setMood(option)} className={`rounded-full border px-4 py-2 text-sm transition-colors ${mood === option ? 'border-primary-foreground bg-primary-foreground text-primary' : 'border-primary-foreground/25 text-primary-foreground/80 hover:border-primary-foreground/60'}`}>{option}</button>
                  ))}
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-primary-foreground/15 pt-5">
                  <span className="text-xs text-primary-foreground/60">Your check-ins are private and therapist-approved.</span>
                  <button className="flex items-center gap-1 text-sm font-semibold hover:underline">Save check-in <ArrowUpRight className="size-4" /></button>
                </div>
              </section>

              <section className="rounded-2xl border border-border bg-card p-6 sm:p-7">
                <div className="flex items-center justify-between"><div className="flex items-center gap-2 text-sm font-medium"><Target className="size-4 text-muted-foreground" /> Weekly intention</div><button aria-label="More goal options" className="text-muted-foreground"><MoreHorizontal className="size-5" /></button></div>
                <p className="mt-8 font-serif text-2xl leading-snug">Make more room for rest without feeling guilty.</p>
                <div className="mt-8 flex items-center gap-3"><div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary"><div className="h-full w-[64%] rounded-full bg-accent-foreground/70" /></div><span className="text-xs font-semibold">4 / 7 days</span></div>
                <button className="mt-6 flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground">View goal details <ChevronRight className="size-4" /></button>
              </section>
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
              <section className="rounded-2xl border border-border bg-card p-6 sm:p-7">
                <div className="flex items-center justify-between"><div><div className="flex items-center gap-2 text-sm font-medium"><NotebookPen className="size-4 text-muted-foreground" /> Reflection</div><p className="mt-2 text-xs text-muted-foreground">A few words can help you notice patterns.</p></div><BookOpen className="size-5 text-muted-foreground" /></div>
                <textarea value={reflection} onChange={(event) => { setReflection(event.target.value); setSavedReflection(false) }} placeholder="What is on your mind today?" className="mt-6 min-h-28 w-full resize-none rounded-xl border border-border bg-secondary/40 p-4 text-sm outline-none placeholder:text-muted-foreground focus:border-ring" />
                <div className="mt-3 flex items-center justify-between"><span className="text-xs text-muted-foreground">Only you and your therapist can see this.</span><button onClick={saveReflection} disabled={!reflection.trim()} className="rounded-lg bg-secondary px-3 py-2 text-xs font-semibold transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40">{savedReflection ? <span className="flex items-center gap-1"><Check className="size-3" /> Saved</span> : 'Save reflection'}</button></div>
              </section>

              <section className="rounded-2xl border border-border bg-card p-6 sm:p-7">
                <div className="flex items-center justify-between"><div><div className="flex items-center gap-2 text-sm font-medium"><Brain className="size-4 text-muted-foreground" /> Recommended for you</div><p className="mt-2 text-xs text-muted-foreground">Based on your recent check-ins</p></div><button className="text-xs font-semibold text-muted-foreground hover:text-foreground">See all</button></div>
                <div className="mt-6 flex flex-col divide-y divide-border">
                  {[['5-minute reset', 'A short grounding exercise for busy moments.', Clock3], ['Name the feeling', 'A guided reflection to meet emotions with curiosity.', Feather]].map(([title, description, Icon]) => {
                    const ExerciseIcon = Icon as typeof Clock3
                    return <button key={title as string} className="group flex items-center gap-4 py-4 text-left first:pt-0 last:pb-0"><div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-muted-foreground group-hover:bg-accent group-hover:text-accent-foreground"><ExerciseIcon className="size-4" /></div><div className="min-w-0 flex-1"><p className="text-sm font-semibold">{title as string}</p><p className="mt-1 truncate text-xs text-muted-foreground">{description as string}</p></div><ChevronRight className="size-4 text-muted-foreground" /></button>
                  })}
                </div>
              </section>
            </div>

            <section className="mt-5 rounded-2xl border border-border bg-secondary/50 p-6 sm:p-7">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center"><div className="flex items-start gap-4"><div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-card text-foreground shadow-sm"><MessageCircle className="size-5" /></div><div><p className="text-sm font-semibold">A note from your care team</p><p className="mt-1 max-w-xl text-sm leading-6 text-muted-foreground">“I noticed you have been checking in consistently this week. That kind of attention to yourself matters. We can talk more about your rest goal in our next session.”</p><p className="mt-3 text-xs font-medium text-muted-foreground">Dr. Jordan Lee · Yesterday</p></div></div><button onClick={() => setChatOpen(true)} className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-card px-4 py-2.5 text-sm font-semibold shadow-sm hover:bg-accent">Message Dr. Lee <ArrowUpRight className="size-4" /></button></div>
            </section>
          </div>
        </section>
      </div>

      <button onClick={() => setChatOpen(true)} className="fixed bottom-6 right-6 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl transition-transform hover:scale-105" aria-label="Open Kindred AI support"><Sparkles className="size-5" /></button>
      {chatOpen && <div className="fixed bottom-24 right-6 z-10 flex w-[min(360px,calc(100vw-3rem))] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"><div className="flex items-center justify-between bg-primary px-5 py-4 text-primary-foreground"><div><p className="text-sm font-semibold">Kindred support</p><p className="mt-0.5 text-xs text-primary-foreground/65">A reflective space, not a replacement for care.</p></div><button onClick={() => setChatOpen(false)} className="text-primary-foreground/70 hover:text-primary-foreground">×</button></div><div className="flex max-h-72 flex-col gap-3 overflow-auto p-4 text-sm"><div className="max-w-[88%] rounded-xl bg-secondary p-3 leading-5">I’m here to help you pause and reflect. What feels most present for you right now?</div>{chatReplies.map((reply, index) => <div key={`${reply}-${index}`} className="ml-auto max-w-[88%] rounded-xl bg-accent p-3 leading-5">{reply}</div>)}{chatReplies.length > 0 && <div className="max-w-[88%] rounded-xl bg-secondary p-3 leading-5">Thank you for sharing that. Would it help to name what you need, or simply sit with it for a moment?</div>}</div><div className="flex gap-2 border-t border-border p-3"><input aria-label="Message Kindred support" value={chatMessage} onChange={(event) => setChatMessage(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && !event.nativeEvent.isComposing && event.keyCode !== 229 && sendChat()} placeholder="Write a thought..." className="min-w-0 flex-1 rounded-lg bg-secondary px-3 py-2 text-sm outline-none" /><button onClick={sendChat} aria-label="Send message" className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground"><Send className="size-4" /></button></div></div>}
    </main>
  )
}
