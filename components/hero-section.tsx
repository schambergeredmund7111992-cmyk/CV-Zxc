import { assetPath } from "@/lib/site-path"
import { User, FolderOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { HomePhotoAlbum } from "@/components/home-photo-album"
import styles from "./hero-section.module.css"

export function HeroSection() {
  return (
    <section id="main-content" tabIndex={-1} className={styles.hero}>
      <div className={styles.layout}>
        <div className={styles.copy}>
          <h1 className={styles.heading}>
            <span className={styles.intro}>我是<span className={styles.name}>赵希宸</span>，</span>
            <span className={styles.role}>生物科学 × AI 实践，</span>
            <span className={styles.practice}>探索生命的<span className={styles.duration}>更多可能</span></span>
          </h1>
          <p className={styles.description}>
            就读于深圳北理莫斯科大学生物科学（英语）专业，GPA 3.94/4.0，综合成绩排名 2/87。
            有 AI 产品开发、黑客松和模型研究经历，开发《拾物日记》、妆伴与 DDC-Audit；两篇第一作者论文获 Bioinformatics 与 IEEE/ACM TCBB 录用。曾在华大基因与深圳湾实验室实习。
          </p>
          <div className={styles.actions}>
            <Button asChild className="bg-black text-white hover:bg-black/90">
              <Link href="/about"><User aria-hidden="true" className="w-5 h-5" />关于我</Link>
            </Button>
            <Button asChild variant="outline" className="bg-white hover:bg-[#FFF7D6]">
              <Link href="/portfolio"><FolderOpen aria-hidden="true" className="w-5 h-5" />作品与研究</Link>
            </Button>
          </div>
          <a className="resume-link" href={assetPath("/resume.pdf")} download="赵希宸-个人简历.pdf">下载我的简历 PDF</a>
        </div>
        <div className={styles.art}>
          <span className={styles.tape} aria-hidden="true" />
          <HomePhotoAlbum />
          <svg className={styles.star} viewBox="0 0 80 80" fill="none" aria-hidden="true">
            <path d="m40 3 10 24 25-4-15 21 13 22-25-7-16 18-1-27L6 41l25-12Z" fill="#FF6B7A" stroke="black" strokeWidth="3" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </section>
  )
}
