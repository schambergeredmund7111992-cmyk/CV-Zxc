"use client"

import { assetPath } from "@/lib/site-path"

import * as Dialog from "@radix-ui/react-dialog"
import { Expand, X } from "lucide-react"

const lifeCertificates = [
  { title:"全国大学生生命科学竞赛 · 广东省三等奖", src:"/certificates/life-science-award.png", width:347, height:247, alt:"全国大学生生命科学竞赛科学探究类广东赛区三等奖荣誉证书" },
  { title:"2025 iGEM · 银奖", src:"/certificates/igem-2025-silver.png", width:220, height:204, alt:"2025 iGEM Competition 官方证书，SMBU 团队获得 Silver Medal" },
]

const languageCertificates = [
  { title:"国际人才英语考试（初级）· 优秀", src:"/certificates/etic-certificate-redacted.png", width:1024, height:724, alt:"赵希宸国际人才英语考试初级优秀证书，Pass with Distinction" },
]

const techCertificates = [
  { title:"2026 MathorCup · 全国二等奖", src:"/certificates/mathorcup-2026-second-prize.png", width:1534, height:1080, alt:"赵希宸参加2026年第十六届MathorCup数学应用挑战赛获得本科生组全国二等奖的证书" },
]

export function AwardCertificates({ category = "life" }: { category?: "life" | "language" | "tech" }) {
  const certificates = category === "language" ? languageCertificates : category === "tech" ? techCertificates : lifeCertificates
  return <div className="award-certificates" aria-label={category === "language" ? "语言与综合证书" : category === "tech" ? "科创与计算获奖证书" : "生命科学获奖证书"}>{certificates.map(c=><figure className="award-certificate" key={c.src}>
    <Dialog.Root>
      <Dialog.Trigger asChild><button className="certificate-preview" type="button" aria-label={`查看${c.title}证书`}><img src={assetPath(c.src)} alt={c.alt} width={c.width} height={c.height} loading="lazy"/><span><Expand size={16} aria-hidden="true"/>查看证书</span></button></Dialog.Trigger>
      <Dialog.Portal><Dialog.Overlay className="artwork-overlay"/><Dialog.Content className="artwork-dialog certificate-dialog"><div className="artwork-dialog-header"><Dialog.Title>{c.title}</Dialog.Title><Dialog.Close className="artwork-close" aria-label="关闭获奖证书"><X size={24} aria-hidden="true"/></Dialog.Close></div><Dialog.Description className="artwork-dialog-description">获奖证书</Dialog.Description><img className="artwork-full-image" src={assetPath(c.src)} alt={c.alt} width={c.width} height={c.height}/><a className="artwork-original" href={assetPath(c.src)} target="_blank" rel="noopener noreferrer">打开原图</a></Dialog.Content></Dialog.Portal>
    </Dialog.Root>
    <figcaption>{c.title}</figcaption>
  </figure>)}</div>
}
