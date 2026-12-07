import { assetPath } from "@/lib/site-path"
import { AwardCertificates } from "@/components/award-certificates"
import { ResearchPractice } from "@/components/research-practice"
import { VisualWorks } from "@/components/visual-works"
import { AIProjects } from "@/components/ai-projects"
import { ContactButton } from "@/components/contact-button"
import { Dna, FlaskConical, FileText, Trophy, GraduationCap } from "lucide-react"

const projects = [
  { title: "HBV cccDNA 表观遗传调控机制与新型抗病毒靶点", tag: "项目总学生负责人", date: "2025.03 — 2026.04", color: "#DBEAFE", icon: Dna, description: "探索表观遗传修饰与效应蛋白如何调控 HBV 病毒微小染色质。", steps: ["Co-IP 互作筛选", "MS 蛋白鉴定", "Western Blot 验证"], details: "参与 HBV 微型染色质体外重建，结合 Co-IP、质谱与 Western Blot 研究效应蛋白互作。中期检查与结题评审均获校级优秀；项目获生命科学竞赛广东省三等奖、创新大赛俄罗斯区域赛银奖及 2025 iGEM 银奖。已签订技术开发（合作）合同，推进合作研究，并申报广东省攀登计划及龙岗区赛事获奖扶持项目。" },
  { title: "Tau 蛋白磷酸化与聚集", tag: "大创项目 · 核心成员", date: "2024.09 — 2025.03", color: "#FCE7F3", icon: FlaskConical, description: "从高质量蛋白样本出发，参与 Tau 蛋白磷酸化与聚集的机制研究。", steps: ["细胞总蛋白提取", "亲和层析纯化", "纯化条件优化"], details: "负责目标蛋白提取与纯化，优化亲和层析条件，保障后续机制研究所需蛋白样本的质量与稳定产出。" },
]
const awards = [
  { title: "生命科学", color: "#86EFAC", items: ["国际基因工程机器大赛 · 银奖", "全国大学生生命科学竞赛 · 广东省三等奖（科学探究）", "国际生物信息工程竞赛 · 初赛一等奖"] },
  { title: "科创与计算", color: "#FDE047", items: ["第十八届挑战杯 · 广东省二等奖（负责人）", "中国国际大学生创新大赛 · 广东省三等奖 / 俄罗斯区域赛银奖", "全国高校计算机能力挑战赛 · Python 赛道全国一等奖", "第 16 届 MathorCup · 国家二等奖", "全国大学生数学建模竞赛 · 广东省二等奖（两次）", "数维杯数学建模竞赛 · H 奖", "中俄联合学术竞赛 · 一等奖（图像质量评价模型研究）", "TRAE on Campus AI Coding Hackathon · 三等奖", "欧莱雅第二届美妆科技黑客松 · 初赛入围", "2025 计算机能力竞赛暨城市联赛 · Python 赛道三等奖", "首届金丝路大赛 · 二等奖"] },
  { title: "语言与综合", color: "#F9A8D4", items: ["全国大学生外交英语阅读大赛 · 国家级特等奖", "BETT 杯 / 中促杯英语词汇竞赛 · 国家级一等奖", "外研社·国才杯 · 连续三年笔译与综合能力金奖、演讲银奖", "全国大学生英语竞赛（NECCS）· 2026 年 C 类三等奖", "全国大学生单词大赛 · 本科及以上非英专组特等奖", "国际人才英语考试证书", "全国大学生职业规划大赛 · 校一等奖", "智信杯信息素养挑战赛 · 一等奖", "志愿启明星 / 一星级志愿者 · 志愿服务 200h+"] },
]
export function PortfolioSection() {
  return <section id="main-content" tabIndex={-1} className="resume-page">
    <div className="portfolio-intro">
    <header className="section-heading"><p className="eyebrow">PRODUCTS, RESEARCH & ACHIEVEMENTS</p><h1>我的<span className="sticker-title">作品与研究</span></h1><p>从 AI 产品开发、模型研究到生命科学探索，记录跨学科的实践。</p></header>
    <figure className="portfolio-person"><div className="portfolio-person-crop"><img src={assetPath("/portfolio-portrait.png")} alt="赵希宸个人照片" width={1123} height={1693} /></div></figure>
    </div>
    <nav className="portfolio-jump-links" aria-label="作品与研究内容导航"><a href="#ai-projects">AI 产品作品</a><a href="#model-research">模型研究</a><a href="#papers">学术论文</a><a href="#research-practice">研究实践</a><a href="#lab-research">实验科研</a><a href="#visual-works">视觉与剪辑</a></nav>
    <AIProjects />
    <section className="content-block" id="papers"><h2><FileText aria-hidden="true"/> 学术论文</h2><div className="paper-list">
      <article className="paper-card"><span className="pill blue">第一作者 · 已录用</span><p className="paper-journal">Bioinformatics</p><h3 lang="en">Beyond Per-Pair Correlation: A Drug-Discrimination Control Exposes Prediction Collapse in Single-Cell Multi-Drug Perturbation Models.</h3><p>在陈观兴老师指导下担任科研助理，开展模型训练、评估设计与数据排查，公开 CytoBridge 模型及评估复现材料。</p><a className="project-link" href="https://github.com/schambergeredmund7111992-cmyk/cytobridge-benchmark" target="_blank" rel="noopener noreferrer">项目代码与研究介绍</a></article>
      <article className="paper-card"><span className="pill" style={{background:"#D1FAE5"}}>第一作者 · 已录用</span><p className="paper-journal">IEEE/ACM Transactions on Computational Biology and Bioinformatics</p><h3>Enterococcus lactis 比较基因组研究</h3><p>在丁钒老师指导下开展比较基因组研究，比较 194 与 MGU 菌株，分析噬菌体相关元件、染色体状态与长读长证据。</p><a className="project-link" href="https://github.com/schambergeredmund7111992-cmyk/enterococcus-lactis-genome-comparison" target="_blank" rel="noopener noreferrer">项目代码与研究介绍</a></article>
      <article className="paper-card"><span className="pill pink">共同第一作者 · 已发表</span><p className="paper-journal">Frontiers</p><h3 lang="en">Lactic Acid Bacteria: Bioactivity Mechanisms, Evidence Limits, Safety, Translation.</h3><p>乳酸菌 · 生物活性机制与转化</p></article>
      <article className="paper-card"><span className="pill" style={{background:"#FEF08A"}}>已录用 · 会议论文</span><p className="paper-journal">CAMMIC 2027</p><h3>中老年人高脂血症多维风险预警与个性化干预优化</h3><p>开展多维风险预警与个性化干预优化研究，论文进入出版准备阶段；计划于 2027 年 3 月进行线上口头报告。</p></article>
      <article className="paper-card"><span className="pill" style={{background:"#EDE9FE"}}>在投</span><h3>微生物次级代谢产物综述</h3><p>在丁钒老师指导下，系统梳理生物合成调控网络、活性评价方法及应用挑战。</p></article>
    </div></section>
    <ResearchPractice />
    <section className="content-block" id="lab-research"><h2><FlaskConical aria-hidden="true"/> 实验科研</h2><p className="section-note">从蛋白实验与分子机制出发，连接实验研究与计算分析。</p>
    <div className="research-list">{projects.map(p => { const Icon=p.icon; return <article className="research-card" key={p.title}>
      <div className="research-copy"><span className="pill" style={{background:p.color}}>{p.tag}</span><p className="date-label">{p.date}</p><h3 className="project-title">{p.title}</h3><p>{p.description}</p><details><summary>查看研究内容</summary><p>{p.details}</p></details></div>
      <div className="research-visual" style={{backgroundColor:p.color}}><Icon size={86} strokeWidth={1.6} aria-hidden="true"/><div className="process-steps">{p.steps.map(step=><span key={step}>{step}</span>)}</div><p>研究方法概览</p></div>
    </article>})}</div>
    </section>
    <section className="content-block"><h2><Trophy aria-hidden="true"/> 竞赛与荣誉</h2><div className="awards-grid">{awards.map(a=><article className="award-card" key={a.title} id={a.title === "生命科学" ? "life-science-awards" : a.title === "语言与综合" ? "language-awards" : "technology-awards"}><h3 style={{background:a.color}}>{a.title}</h3><ul>{a.items.map(item=><li key={item}>{item}</li>)}</ul>{a.title === "生命科学" && <AwardCertificates />}{a.title === "科创与计算" && <AwardCertificates category="tech" />}{a.title === "语言与综合" && <AwardCertificates category="language" />}</article>)}</div></section>
    <section className="community-card"><GraduationCap size={40} aria-hidden="true"/><div><h2>把探索的热情传递给更多人</h2><p>担任科创基地项目部部长，组织学术讲座、美赛经验分享与科研仪器培训等 20 场活动，累计服务师生超 6000 人次。担任 2024 级生物科学班班长，带领班级获卓越班集体称号。累计志愿服务 200h+、讲解员讲解 500h+，并参与支教、团队社会实践和入户走访。</p></div></section>
    <VisualWorks />
    <div className="page-contact"><h2>一起交流，探索更多可能。</h2><ContactButton className="contact-email-trigger">392845610@qq.com</ContactButton><a className="download-button" href={assetPath("/resume.pdf")} download="赵希宸-个人简历.pdf">下载完整简历</a></div>
  </section>
}
