import { ChartNoAxesCombined, ClipboardList, FileSearch } from "lucide-react"

export function ResearchPractice() {
  return <section id="research-practice" className="content-block"><h2><ChartNoAxesCombined aria-hidden="true"/> 研究与数据实践</h2><div className="practice-grid">
    <article className="practice-card"><FileSearch size={32} aria-hidden="true"/><span className="pill blue">华大基因 · 2025.06—2025.09</span><h3>专题研究与行业分析</h3><p>完成 3 份专题研究报告，通过资料检索、数据整理、信息核验与综合分析形成研究判断，报告质量获实习导师认可。</p><ul><li><strong>ADC 药物：</strong>市场规模、技术特点、研发进展与竞争格局。</li><li><strong>癫痫疾病：</strong>疾病机制、分子靶点、临床管线与竞争格局。</li><li><strong>生物试剂：</strong>行业发展、主要企业及产品布局。</li></ul></article>
    <article className="practice-card"><ClipboardList size={32} aria-hidden="true"/><span className="pill" style={{background:"#D1FAE5"}}>中国人民大学中国调查与数据中心 · 数据蜂平台</span><h3>社会调查实习与规范化数据采集</h3><p>作为实习生参与 4 项社会调查，接受项目培训，依照问卷开展电话访问、信息核实与规范记录，从原始采集环节理解数据质量。</p><ul><li>全国高校毕业生就业状况核查</li><li>武汉市“新冠”疫情综合调查</li><li>北上广深四城市住房租赁状况年度调查</li><li>慧育中国项目评估调查</li></ul></article>
  </div></section>
}
