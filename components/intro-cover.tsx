"use client"

import { useEffect, useRef, useState } from "react"
import type { ReactNode } from "react"
import { Dna } from "lucide-react"

export function IntroCover({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(true)
  const [leaving, setLeaving] = useState(false)
  const skipRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    // Root layout persists during internal navigation; reloads replay the cover.
    skipRef.current?.focus({ preventScroll: true })
    const fade = window.setTimeout(() => setLeaving(true), 1700)
    const done = window.setTimeout(() => {
      setVisible(false)
    }, 2000)
    return () => { window.clearTimeout(fade); window.clearTimeout(done) }
  }, [])
  useEffect(() => {
    if (visible || !window.location.hash) return
    // Restore deep-link placement after the cover reveals the page.
    try {
      const id = decodeURIComponent(window.location.hash.slice(1))
      document.getElementById(id)?.scrollIntoView()
    } catch {}
  }, [visible])
  function enter() {
    setVisible(false)
  }
  return <>
    {visible && <div className={`intro-cover ${leaving ? "intro-leaving" : ""}`} role="dialog" aria-modal="true" aria-labelledby="intro-title">
      <p className="intro-kicker">A CURIOUS MIND. A WORLD OF POSSIBILITIES.</p>
      <h1 id="intro-title" className="intro-type"><span>MY</span><span>RESUME</span></h1>
      <div className="intro-collage" aria-hidden="true">
        <div className="intro-paper"><div className="intro-paper-top">PERSONAL PROFILE <span>2026</span></div><div className="intro-paper-symbol"><Dna size={150} strokeWidth={0.9}/></div><div className="intro-paper-name">赵希宸</div><p>XICHEN ZHAO</p><div className="intro-paper-rule"/><p>BIOSCIENCE & BIOINFORMATICS</p><div className="intro-paper-lines"><i/><i/><i/></div><div className="intro-paper-seal"><Dna size={42}/></div></div>
      </div>
      <span className="intro-note intro-note-one">生命的答案，<br/>藏在每一次探索里。</span>
      <span className="intro-note intro-note-two">DNA · RNA<br/>EXPLORE / DISCOVER</span>
      <span className="intro-coordinate">SHENZHEN<br/>22° N · 114° E</span>
      <div className="intro-caption"><span>我的简历</span><i>by</i><strong>赵希宸</strong></div>
      <button ref={skipRef} onClick={enter} className="intro-enter">点击进入 · 2 秒后自动开启</button>
      <div className="intro-progress" aria-hidden="true"><span/></div>
    </div>}
    <div hidden={visible}>{children}</div>
  </>
}
