import { BookOpen, GraduationCap } from "lucide-react"

export function AcademicHighlights() {
  const stats = [{ value:"2 / 87", label:"综合成绩排名" },{ value:"20 门", label:"课程满绩点" },{ value:"4 门 A+", label:"跨校互选课程" },{ value:"595 / 710", label:"英语六级 CET-6" }]
  return <section className="academic-highlights" aria-labelledby="academic-highlights-title"><h2 id="academic-highlights-title"><GraduationCap aria-hidden="true"/> 学习与专业积累</h2><div className="academic-stats">{stats.map(s=><div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}</div><div className="academic-detail"><BookOpen aria-hidden="true"/><p>加入生物系史祥燕教授团队；通过深圳市高校课程互选修读 4 门专业相关课程，成绩均为 A+，并通过中国大学 MOOC 持续学习与获得课程认证。自然科学统计方法、有机化学、物理学等课程取得 100 分。</p></div></section>
}

