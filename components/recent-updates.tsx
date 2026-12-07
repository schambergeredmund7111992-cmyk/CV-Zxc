"use client"
import { Dna, ChartScatter, Code2, Plus, Minus, Sparkles } from "lucide-react"
import { useState } from "react"
import styles from "./recent-updates.module.css"
type Update = { title: string; content: string; href?: string }
const descriptions = ["以 Co-IP、质谱与 Western Blot 研究蛋白互作，从实验中理解病毒相关调控机制。", "使用 DESeq2 与 Seurat 分析转录组数据，并开发 DDC-Audit 检查预测坍塌和虚假区分信号。", "结合 Python 与 AI 辅助开发完成手账网页、无障碍化妆助手原型，并比较图像质量评价模型的精度与推理成本。"]
export function RecentUpdates({ items }: { items: Update[] }) {
  const [expanded, setExpanded] = useState<number | null>(null)
  const icons = [Dna, ChartScatter, Code2]
  return <section className={styles.section} aria-labelledby="recent-updates-title">
    <header className={styles.header}><h3 id="recent-updates-title">研究兴趣 <span>| KEEP EXPLORING</span></h3><div className={styles.headerDoodle} aria-hidden="true"><span/><Sparkles size={26}/></div></header>
    <div className={styles.board}><div className={styles.grid}>{items.map((item,index)=>{const Icon=icons[index] || Dna; const open=expanded===index; return <button key={item.title} type="button" className={`${styles.card} ${[styles.reading,styles.playing,styles.learning][index]}`} aria-expanded={open} onClick={()=>setExpanded(open?null:index)}>
      <div className={styles.cardTop}><span className={styles.icon}><Icon size={21}/></span><span className={styles.title}>{item.title}</span></div>
      <div className={styles.scene} style={{minHeight:165,display:"grid",placeItems:"center"}}><Icon size={92} strokeWidth={1.3} aria-hidden="true"/><span className={styles.tape} aria-hidden="true"/></div>
      <div className={styles.cardBottom}><p>{item.content}</p><span className={styles.action} aria-hidden="true">{open?<Minus size={20}/>:<Plus size={20}/>}</span></div>
      {open && <p style={{fontSize:16,lineHeight:1.8,marginTop:20}}>{descriptions[index]}</p>}
    </button>})}</div></div>
  </section>
}
