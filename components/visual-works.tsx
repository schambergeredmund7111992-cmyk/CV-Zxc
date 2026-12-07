"use client"

import { assetPath } from "@/lib/site-path"

import * as Dialog from "@radix-ui/react-dialog"
import { Palette, Expand, X } from "lucide-react"

const works = [
  { title: "平面设计作品集", tag: "艺术海报 · 活动海报 · 节日海报 · 主视觉", src: "/visual-works/graphic-design.png", width: 2168, height: 1236, layout: "wide", description: "围绕不同主题与场景完成海报和主视觉设计，探索色彩、字体与版式的组合表达。", alt: "艺术灯塔海报、招聘活动海报、清明节海报与紫色科技主题主视觉作品合集" },
  { title: "海报制作视频剪辑", tag: "视频剪辑 · 制作过程展示", src: "/visual-works/video-editing.png", width: 2161, height: 1232, layout: "wide", description: "将节日海报制作过程剪辑成视频，结合文案、制作画面与时间线呈现创作过程。当前展示为作品页截图。", alt: "清明海报制作视频的展示页和视频剪辑时间线截图" },
  { title: "科幻场景视觉", tag: "场景创作 · 科幻与古典意象", src: "/visual-works/science-fiction.png", width: 466, height: 833, layout: "portrait", description: "以环形空间结构、星舰与古典人物形成视觉对照，呈现具有叙事感的科幻场景。", alt: "古典人物站在巨型环形空间结构前，远处可见星舰和太空光线的科幻场景作品" },
  { title: "东方美学主题海报", tag: "海报设计 · 传统文化元素", src: "/visual-works/oriental-poster.png", width: 548, height: 800, layout: "portrait", description: "以云纹、古典人物与流动线条组织画面，探索传统文化元素的现代视觉表达。", alt: "以深蓝底色、彩色云纹和古典人物构成的东方美学主题海报" },
]

export function VisualWorks() {
  return <section id="visual-works" className="content-block visual-works">
    <h2><Palette aria-hidden="true"/> 视觉设计与视频剪辑</h2>
    <p className="section-note">从海报、主视觉到视频剪辑，用画面表达想法。点击作品可查看大图。</p>
    <div className="visual-grid">{works.map(work=><article key={work.src} className={`visual-card visual-card-${work.layout}`}>
      <Dialog.Root>
        <Dialog.Trigger asChild><button type="button" className={`visual-preview visual-preview-${work.layout}`} aria-label={`查看${work.title}大图`}>
          <img src={assetPath(work.src)} alt={work.alt} width={work.width} height={work.height} loading="lazy"/>
          <span className="visual-enlarge"><Expand size={17} aria-hidden="true"/>查看大图</span>
        </button></Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="artwork-overlay"/>
          <Dialog.Content className="artwork-dialog">
            <div className="artwork-dialog-header"><Dialog.Title>{work.title}</Dialog.Title><Dialog.Close className="artwork-close" aria-label="关闭作品大图"><X size={24} aria-hidden="true"/></Dialog.Close></div>
            <Dialog.Description className="artwork-dialog-description">{work.tag}{work.layout==="wide"&&work.title.includes("视频") ? " · 作品页截图" : ""}</Dialog.Description>
            <img className="artwork-full-image" src={assetPath(work.src)} alt={work.alt} width={work.width} height={work.height}/>
            <a href={assetPath(work.src)} target="_blank" rel="noopener noreferrer" className="artwork-original">打开原图</a>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <div className="visual-caption"><p className="visual-tag">{work.tag}</p><h3>{work.title}</h3><p>{work.description}</p></div>
    </article>)}</div><div className="creative-practice-note"><h3>主题文创与项目转化</h3><p>参与项目融资计划编制与主题文创设计，已形成设计方案，推动创意向产品开发迈进；相关项目获首届金丝路大赛二等奖。</p></div>
  </section>
}
