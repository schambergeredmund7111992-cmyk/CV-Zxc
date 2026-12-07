import Link from "next/link"
import { BookOpen, Sparkles, ScanSearch, Gauge } from "lucide-react"

export const aiProjects = [
  { id: "shiwu-diary", title: "拾物日记", category: "AI 辅助开发 · 生活手账", award: "TRAE on Campus AI Coding Hackathon · 三等奖", color: "#FEF08A", icon: BookOpen, description: "从日常记录的需求出发，通过 AI 辅助开发完成生活手账网页，设计记录页面与交互，并上线可访问版本。", steps: ["日常记录场景", "页面与交互设计", "网页开发与上线"], href: "https://37l90mwdf8olwznx4j1.traesite.cn/", linkLabel: "在线体验" },
  { id: "zhuangban", title: "妆伴 · AI 唇部化妆助手", category: "无障碍产品 · Web 原型", award: "欧莱雅第二届美妆科技黑客松 · 初赛入围", color: "#FCE7F3", icon: Sparkles, description: "面向视障与低视力用户开发 Web 原型，围绕口红确认、分步引导和妆后复核设计流程，关注无障碍交互与实际使用需求。", steps: ["口红确认", "分步引导", "妆后复核"], href: "https://github.com/schambergeredmund7111992-cmyk/zhuangban-ai-lip-assistant", linkLabel: "项目代码与介绍" },
  { id: "ddc-audit", title: "DDC-Audit", category: "模型评估 · 生物信息工具", award: "国际生物信息工程竞赛 · 初赛一等奖", color: "#DBEAFE", icon: ScanSearch, description: "开发模型预测结果审计工具，通过统计对照、校准和可视化报告，检查单细胞扰动模型中的预测坍塌和虚假区分信号。", steps: ["统计对照", "结果校准", "可视化审计报告"], href: "https://github.com/schambergeredmund7111992-cmyk/ddc-audit", linkLabel: "项目代码与介绍" },
]

export function AIProjects() {
  return <section id="ai-projects" className="portfolio-section-block">
    <div className="portfolio-block-heading"><p className="eyebrow">BUILD · TEST · ITERATE</p><h2>AI 产品与代表作品</h2><p>把日常需求、无障碍体验与模型评估，转化为可使用、可检查的作品。</p></div>
    <div className="research-list">{aiProjects.map(p=>{const Icon=p.icon;return <article id={p.id} key={p.id} className="research-card">
      <div className="research-copy"><span className="pill" style={{background:p.color}}>{p.category}</span><h3 className="project-title">{p.title}</h3><p className="project-award">{p.award}</p><p>{p.description}</p><a className="project-link" href={p.href} target="_blank" rel="noopener noreferrer">{p.linkLabel}</a></div>
      <div className="research-visual" style={{backgroundColor:p.color}}><Icon size={86} strokeWidth={1.6} aria-hidden="true"/><div className="process-steps">{p.steps.map(s=><span key={s}>{s}</span>)}</div><p>项目流程概览</p></div>
    </article>})}</div>
    <article className="model-study" id="model-research"><div className="model-study-icon"><Gauge size={46} aria-hidden="true"/></div><div><span className="pill" style={{background:"#D1FAE5"}}>中俄联合学术竞赛 · 一等奖</span><h3>图像质量评价模型：精度与推理成本的权衡</h3><p>开展图像质量评价模型的精度与推理成本对比研究，关注模型效果和运行成本之间的取舍。</p><div className="study-tags"><span>图像质量评价</span><span>精度对比</span><span>推理成本</span></div><a className="project-link" href="https://github.com/schambergeredmund7111992-cmyk/project-2-pareto-iqa-zhao" target="_blank" rel="noopener noreferrer">GitHub 源码</a></div></article>
  </section>
}

export function FeaturedProjects() {
  return <section className="home-featured" aria-labelledby="featured-projects-title"><div className="featured-heading"><div><p className="eyebrow">SELECTED WORK</p><h2 id="featured-projects-title">从想法，到可以使用的作品。</h2></div><Link href="/portfolio/#ai-projects">查看作品与研究</Link></div><div className="featured-grid">{aiProjects.map(p=>{const Icon=p.icon;return <Link className="featured-card" href={`/portfolio/#${p.id}`} key={p.id} style={{background:p.color}}><Icon size={34} aria-hidden="true"/><p>{p.category}</p><h3>{p.title}</h3><span>{p.award}</span></Link>})}</div><Link className="visual-home-link" href="/portfolio/#visual-works">探索我的视觉设计与视频剪辑作品</Link></section>
}
