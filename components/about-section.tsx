"use client"

import { assetPath } from "@/lib/site-path"

import { AcademicHighlights } from "@/components/career-profile"

import { User, Flag, Target, Pause, Play } from "lucide-react"
import { ContactButton } from "@/components/contact-button"
import { RecentUpdates } from "@/components/recent-updates"
import { useEffect, useState } from "react"

const slogans = [
  "用实验理解生命，用代码探索规律",
  "在生命科学与数据之间，寻找新的可能",
  "保持好奇，让每一次探索都有迹可循",
]

export function AboutSection() {
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [activeSlogan, setActiveSlogan] = useState(0)
  const [typedText, setTypedText] = useState("")
  const [expandedProgressIndex, setExpandedProgressIndex] = useState<number | null>(null)
  const recentUpdates = [
    { title: "实验台上的探索", content: "HBV 微小染色质与蛋白互作" },
    { title: "代码里的生命", content: "单细胞转录组与药物扰动模型" },
    { title: "跨学科工具箱", content: "Python · R · MATLAB · 数学建模" },
  ]
  const gameProgress = [
    { track: "main", name: "深圳湾实验室 · 张浩岳课题组", brief: "实习生 | Cohesin 相关研究", date: "2026.07.10 – 2026.08.26", full: "• 在课题组指导下完成个人研究小课题，并进行英文成果汇报。\n• 围绕 Cohesin 相关研究，开展质粒构建、提取、浓度与纯度检测及测序验证。\n• 完成电转染与流式细胞分选（FACS），积累分子构建、质量控制与细胞实验经验。", icon: Flag, cardColor: "bg-[#2F81F7]" },
    { track: "main", name: "华大基因 BGI Genomics", brief: "实习生 | 转录组数据分析", date: "2026.01 – 2026.03", full: "• 参与肿瘤 RNA-seq 数据质控、读段过滤及参考基因组比对。\n• 使用 DESeq2 筛选差异表达基因，为功能富集分析提供基础。\n• 在导师指导下，使用 Seurat 完成单细胞聚类、细胞类型注释和关键基因识别。", icon: Flag, cardColor: "bg-[#4ADE80]" },
    { track: "side", name: "HBV cccDNA 表观遗传调控", brief: "项目总学生负责人 | 微型染色质与抗病毒靶点", date: "2025.03 – 2026.04", full: "• 参与 HBV 微型染色质体外重建，为体外研究提供模型平台。\n• 运用 Co-IP、质谱与 Western Blot 开展效应蛋白筛选、鉴定和互作验证。\n• 中期检查与结题评审均获校级优秀；项目成果获生命科学竞赛广东省三等奖、创新大赛俄罗斯区域赛银奖及 2025 iGEM 银奖。\n• 签订技术开发（合作）合同，推进合作研究；已申报广东省攀登计划与龙岗区创新创业赛事获奖扶持项目。", icon: Target, cardColor: "bg-[#FF6B7A]" },
    { track: "side", name: "Tau 蛋白机制研究", brief: "大创核心成员 | 磷酸化与聚集", date: "2024.09 – 2025.03", full: "• 从细胞样本提取总蛋白，使用亲和层析纯化目标 Tau 蛋白。\n• 优化纯化条件，保障高质量蛋白样本的稳定产出。", icon: Target, cardColor: "bg-[#FFC224]" },
    { track: "main", name: "华大基因 · 专题研究", brief: "实习生 | 行业研究与研究报告", date: "2025.06 – 2025.09", full: "• 完成 ADC 药物、癫痫疾病与生物试剂 3 份专题研究报告。\n• 开展文献检索、数据整理、信息核验与竞争格局分析，报告质量获实习导师认可。", icon: Flag, cardColor: "bg-[#A78BFA]" },
    { track: "main", name: "中国人民大学 · 数据蜂平台", brief: "实习生 | 电话访谈与规范化数据采集", date: "社会调查实习", full: "• 通过中国人民大学中国调查与数据中心数据蜂平台，参与项目培训，按问卷规范开展电话访问、信息核实与记录。\n• 参与 4 项调查项目：全国高校毕业生就业状况核查、武汉市新冠疫情综合调查、北上广深四城市住房租赁状况年度调查、慧育中国项目评估调查。\n• 从原始信息采集环节理解数据质量，积累规范记录、沟通协作与调查执行经验。", icon: Flag, cardColor: "bg-[#FDE047]" },
    { track: "side", name: "单细胞药物扰动预测", brief: "科研助理（RA） | 陈观兴老师指导", date: "科研助理经历", full: "• 开展模型训练与评估研究，积累评估设计、数据排查及科研代码复现经验。\n• 以第一作者完成评估方法研究论文，获 Bioinformatics 录用。\n• 公开 CytoBridge 模型、评估框架及研究复现材料。", icon: Target, cardColor: "bg-[#60A5FA]" },
    { track: "side", name: "微生物与比较基因组研究", brief: "合作研究 | 丁钒老师指导", date: "科研合作经历", full: "• 参与国家自然科学基金项目申请，开展文献梳理、研究思路整理与申请材料撰写。\n• 完成乳酸菌生物活性产物综述、乳酸肠球菌比较基因组及微生物次级代谢产物综述等研究。\n• 相关研究成果为已发表 1 篇、已录用 1 篇、在投 1 篇。", icon: Target, cardColor: "bg-[#86EFAC]" },
  ]

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReducedMotion(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])
  useEffect(() => {
    if (paused || reducedMotion) return
    const current = slogans[activeSlogan]
    let timeout: ReturnType<typeof setTimeout>

    if (typedText.length < current.length) {
      timeout = setTimeout(() => {
        setTypedText(current.slice(0, typedText.length + 1))
      }, 75)
    } else {
      timeout = setTimeout(() => {
        setTypedText("")
        setActiveSlogan((prev) => (prev + 1) % slogans.length)
      }, 1200)
    }

    return () => clearTimeout(timeout)
  }, [activeSlogan, typedText, paused, reducedMotion])

  const renderProgressDetail = (text: string, textSizeClass: string) => {
    return (
      <div className={`mt-2 leading-relaxed text-[#3f3f3f] ${textSizeClass}`}>
        {text.split("\n").map((line, lineIndex) => {
          const trimmedLine = line.trim()

          if (!trimmedLine) {
            return <div key={lineIndex} className="h-2" />
          }

          if (trimmedLine.startsWith("•")) {
            return (
              <p key={lineIndex} className="pl-4 -indent-3 mb-1.5">
                {trimmedLine}
              </p>
            )
          }

          if (trimmedLine.startsWith("成果：")) {
            return (
              <p key={lineIndex} className="font-semibold mt-1.5">
                {trimmedLine}
              </p>
            )
          }

          return (
            <p key={lineIndex} className="mb-1.5">
              {trimmedLine}
            </p>
          )
        })}
      </div>
    )
  }

  return (
    <section id="main-content" tabIndex={-1} className="container mx-auto px-5 py-10 sm:px-6 sm:py-16 lg:py-20">
      <div className="mx-auto grid grid-cols-1 max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex min-w-0 justify-center">
          <div className="relative w-[calc(100%_-_1rem)] max-w-lg rotate-[-1deg] rounded-3xl border-[4px] border-black bg-white p-3 shadow-[-5px_5px_0px_0px_rgba(0,0,0,1)] transition-transform duration-300 sm:w-full sm:p-4 md:p-5 md:rotate-[-2deg] md:shadow-[-8px_8px_0px_0px_rgba(0,0,0,1)] lg:hover:rotate-[-6deg]">
            <div className="relative border-[3px] border-black rounded-2xl overflow-hidden bg-white">
              <div className="border-b-[3px] border-black bg-[#4ADE80] px-3 py-3 pr-20 sm:px-4 sm:pr-24">
                <p className="text-2xl font-black leading-none sm:text-3xl md:text-4xl">ID CARD</p>
                <p className="mt-1 text-sm font-bold tracking-wide sm:text-sm md:text-base">PERSONAL PORTFOLIO</p>
              </div>

              <div className="absolute top-3 right-3 w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full border-[4px] border-black bg-[#FF6BBD] flex items-center justify-center overflow-visible">
                <span className="text-4xl sm:text-5xl md:text-6xl leading-none translate-y-[-2px]">☺</span>
              </div>

              <div className="space-y-4 p-3 sm:p-4 md:p-5">
                <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] items-start gap-2 sm:gap-3 md:gap-4">
                  <div>
                    <div className="aspect-[3/4] rounded-2xl border-[4px] border-black bg-[#F3F0E9] overflow-hidden">
                      <img src={assetPath("/portrait-v2.jpg")} alt="赵希宸头像" width={192} height={200} className="w-full h-full object-cover object-center" />
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5 sm:gap-2">
                      <span className="rounded-xl border-[3px] border-black bg-[#60A5FA] px-1.5 py-1 text-sm font-black sm:px-2 sm:text-sm md:text-sm">生物科学</span>
                      <span className="rounded-xl border-[3px] border-black bg-[#F472B6] px-1.5 py-1 text-sm font-black sm:px-2 sm:text-sm md:text-sm">深圳</span>
                    </div>
                  </div>

                  <div className="min-w-0 space-y-2 sm:space-y-3">
                    <div className="min-w-0 rounded-2xl border-[4px] border-black bg-[#FDE047] px-2 py-2 sm:px-3">
                      <p className="text-xs md:text-sm font-bold text-gray-700">NAME</p>
                      <p className="mt-1 text-2xl font-black leading-none sm:text-3xl md:text-4xl">赵希宸</p>
                    </div>
                    <div className="min-w-0 rounded-2xl border-[4px] border-black bg-[#DBEAFE] px-2 py-2 sm:px-3">
                      <p className="text-xs md:text-sm font-bold text-gray-700">COLLEGE</p>
                      <p className="mt-1 break-words text-lg font-black leading-tight sm:text-xl md:text-xl">深圳北理莫斯科大学</p>
                    </div>
                    <div className="min-w-0 rounded-2xl border-[4px] border-black bg-[#E9D5FF] px-2 py-2 sm:px-3">
                      <p className="text-xs md:text-sm font-bold text-gray-700">ROLE</p>
                      <p className="mt-1 break-words text-lg font-black leading-tight sm:text-xl md:text-xl">生物科学 · 本科</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs md:text-sm font-bold tracking-wide">EDUCATION</p>
                  <p className="break-all text-xl font-black leading-none sm:text-2xl md:text-4xl">2024 — 2028</p>
                </div>

                <div className="flex min-w-0 items-end justify-between gap-2 sm:gap-4">
                  <div className="min-w-0 flex-1 rounded-2xl border-[4px] border-black bg-white px-3 py-4">
                    <div className="h-10 rounded-lg border-[3px] border-black bg-white px-2 flex items-center justify-center overflow-hidden">
                      <span className="whitespace-nowrap text-[clamp(0.48rem,2.3vw,1rem)] font-black uppercase leading-none tracking-wide">
                        STAY CURIOUS
                      </span>
                    </div>
                  </div>
                  <div className="flex h-16 w-16 flex-shrink-0 rotate-[10deg] items-center justify-center rounded-full border-[4px] border-black bg-[#FB7185] sm:h-20 sm:w-20 md:h-24 md:w-24">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-black bg-[#86EFAC] text-center text-sm font-black leading-tight sm:h-14 sm:w-14 sm:text-sm md:h-16 md:w-16 md:text-sm">
                      LIFE
                      <br />
                      SCIENCE
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="min-w-0 space-y-6 md:space-y-8">
          <div>
            <h1 className="mb-4 max-w-full break-words text-3xl font-bold md:text-4xl lg:text-5xl">
              <span className="bg-[#2F81F7] text-white px-3 py-1 inline-block rotate-[-2deg] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-transform duration-300 hover:rotate-[-6deg]">
                教育与能力概览
              </span>
            </h1>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              生物科学（英语）专业本科生，2024.09 — 2028.06。GPA 3.94/4.0，综合成绩排名 2/87，获 2024、2025、2026 年学业一等奖学金。
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <div className="w-5 h-5 bg-[#6366F1] border-2 border-black rounded-[5px] flex-shrink-0 mt-1"></div>
              <div>
                <h3 className="text-lg md:text-xl font-bold mb-2">实验与计算技能</h3>
                <p className="text-gray-600 text-sm md:text-base">
                  能独立完成 Western Blot，具备重组蛋白表达与纯化经验。掌握 Python、R、MATLAB，以及 NumPy、Pandas、RDKit；使用 DESeq2 与 Seurat 分析转录组数据。
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-5 h-5 bg-[#FF6B7A] border-2 border-black rounded-[5px] flex-shrink-0 mt-1"></div>
              <div>
                <h3 className="text-lg md:text-xl font-bold mb-2">AI 实践与跨学科研究</h3>
                <p className="text-gray-600 text-sm md:text-base">
                  开发《拾物日记》、妆伴与 DDC-Audit，参与 AI 开发竞赛和美妆科技黑客松；开展图像质量评价模型精度与推理成本研究。两篇第一作者论文分别获 Bioinformatics 与 IEEE/ACM TCBB 录用。雅思 7.0。
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-5 h-5 bg-[#22C55E] border-2 border-black rounded-[5px] flex-shrink-0 mt-1"></div>
              <div>
                <h3 className="text-lg md:text-xl font-bold mb-2">学业与跨学科学习</h3>
                <p className="text-gray-600 text-base leading-relaxed">学习细胞生物学、生物化学、分子生物学与生物系统建模，并参与北京理工大学、香港大学等访学课程。英语四级 627、六级 595。</p>
              </div>
            </div>
          </div>

          <ContactButton className="flex items-center justify-center gap-2 bg-[#0B0B0B] text-white hover:bg-black/90 rounded-lg py-5 px-8 md:py-[22px] md:px-[62px] text-base md:text-lg font-semibold h-auto w-full sm:w-auto sm:min-w-[240px]">
            <User className="w-5 h-5" aria-hidden="true" />邮件联系
          </ContactButton>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 md:mt-28 flex justify-center">
        <div className="quote-panel">
          <div className="absolute -top-4 left-6 bg-white border-[3px] border-black px-3 py-1 text-sm md:text-base font-bold uppercase tracking-wide">
            words
          </div>
          <p className="quote-text" aria-label={slogans[activeSlogan]}>
            <span aria-hidden="true">{reducedMotion ? slogans[activeSlogan] : typedText}<span className="ml-1">|</span></span>
          </p>
          {!reducedMotion && <button type="button" className="quote-pause" aria-label={paused ? "继续文字轮播" : "暂停文字轮播"} aria-pressed={paused} onClick={() => setPaused(!paused)}>
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>}
        </div>
      </div>

      <AcademicHighlights />
      <RecentUpdates items={recentUpdates} />

      <div className="mx-auto mt-20 w-full max-w-7xl md:mt-24">
        <h3 className="mb-8 text-center text-2xl font-black leading-relaxed md:mb-10 md:text-4xl">
          探索轨迹
          <span className="mt-2 block rotate-[-2deg] border-[3px] border-black bg-[#FF6B7A] px-3 py-1 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] transition-transform duration-300 hover:rotate-[-7deg] sm:ml-2 sm:mt-0 sm:inline-block">
            科研与实习经历
          </span>
        </h3>

        <div className="relative border-[4px] border-black rounded-[28px] p-5 md:p-8 overflow-hidden bg-[#F5F5F5]">
          <div className="absolute inset-0 opacity-40 [background-size:24px_24px] [background-image:linear-gradient(to_right,#cfcfcf_1px,transparent_1px),linear-gradient(to_bottom,#cfcfcf_1px,transparent_1px)]" />
          <div className="hidden md:block absolute top-5 bottom-5 left-1/2 -translate-x-1/2 border-l-[3px] border-dashed border-black" />

          <div className="relative grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-3 md:gap-10 mb-6 md:mb-8">
            <div className="flex justify-center md:justify-start">
              <span className="inline-block bg-white border-[3px] border-black px-4 py-1 font-bold rotate-[-1deg] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">实习经历</span>
            </div>
            <div className="flex justify-center md:justify-end">
              <span className="inline-block bg-white border-[3px] border-black px-4 py-1 font-bold rotate-[1deg] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">项目经历</span>
            </div>
          </div>

          <div className="relative space-y-5 md:space-y-6">
            {gameProgress.map((item, index) => {
              const Icon = item.icon
              const isLeft = item.track === "main"
              const isExpanded = expandedProgressIndex === index

              return (
                <div key={`${item.date}-${index}`} className="relative">
                  <div className="md:hidden">
                    <div className="relative">
                      <div className={`absolute inset-0 translate-x-[6px] translate-y-[6px] rounded-2xl border-[3px] border-black ${item.cardColor}`} />
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => setExpandedProgressIndex(isExpanded ? null : index)}
                        className="experience-toggle relative w-full bg-white border-[3px] border-black rounded-2xl px-4 py-3 text-left cursor-pointer"
                      >
                        <div className="flex items-start gap-3">
                          <span className={`w-10 h-10 rounded-xl border-[3px] border-black ${item.cardColor} flex items-center justify-center flex-shrink-0`}>
                            <Icon className="w-5 h-5" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 mb-1.5">
                              <span className="inline-block shrink-0 whitespace-nowrap bg-black text-white text-xs md:text-sm font-bold px-1.5 py-0.5 rounded-[5px] leading-none">
                                {isLeft ? "[实习]" : "[项目]"}
                              </span>
                              <span className="text-base md:text-xl font-black">{item.name}</span>
                            </div>
                            <p className="text-base md:text-lg font-bold leading-snug">{item.date}</p>
                            <p className="text-base md:text-lg font-bold leading-snug">{item.brief}</p>
                            {isExpanded && renderProgressDetail(item.full, "text-sm md:text-base")}
                          </div>
                        </div>
                      </button>
                    </div>
                    <div className="mt-2 flex justify-center">
                      <span className="w-3.5 h-3.5 rounded-full border-[2px] border-black bg-white" />
                    </div>
                  </div>

                  <div className="hidden md:grid md:grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)] md:items-start">
                    <div className="min-w-0">
                      {isLeft ? (
                        <div className="md:mr-6 relative">
                          <div className={`absolute inset-0 translate-x-[7px] translate-y-[7px] rounded-2xl border-[3px] border-black ${item.cardColor}`} />
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() => setExpandedProgressIndex(isExpanded ? null : index)}
                            className="experience-toggle relative w-full bg-white border-[3px] border-black rounded-2xl px-4 py-3 text-left cursor-pointer"
                          >
                            <div className="flex items-start gap-3">
                              <span className={`w-11 h-11 rounded-xl border-[3px] border-black ${item.cardColor} flex items-center justify-center flex-shrink-0`}>
                                <Icon className="w-5 h-5" />
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2 mb-1.5">
                                  <span className="inline-block shrink-0 whitespace-nowrap bg-black text-white text-sm font-bold px-1.5 py-0.5 rounded-[5px] leading-none">[实习]</span>
                                  <span className="break-words text-xl font-black leading-tight lg:text-2xl">{item.name}</span>
                                </div>
                                <p className="text-lg font-bold leading-snug">{item.date}</p>
                                <p className="text-lg font-bold leading-snug">{item.brief}</p>
                                {isExpanded && renderProgressDetail(item.full, "text-base")}
                              </div>
                            </div>
                          </button>
                        </div>
                      ) : (
                        <div />
                      )}
                    </div>

                    <div className="flex justify-center pt-3">
                      <span className="w-5 h-5 rounded-full border-[3px] border-black bg-white z-10" />
                    </div>

                    <div className="min-w-0">
                      {!isLeft ? (
                        <div className="md:ml-6 relative">
                          <div className={`absolute inset-0 translate-x-[7px] translate-y-[7px] rounded-2xl border-[3px] border-black ${item.cardColor}`} />
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() => setExpandedProgressIndex(isExpanded ? null : index)}
                            className="experience-toggle relative w-full bg-white border-[3px] border-black rounded-2xl px-4 py-3 text-left cursor-pointer"
                          >
                            <div className="flex items-start gap-3">
                              <span className={`w-11 h-11 rounded-xl border-[3px] border-black ${item.cardColor} flex items-center justify-center flex-shrink-0`}>
                                <Icon className="w-5 h-5" />
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2 mb-1.5">
                                  <span className="inline-block shrink-0 whitespace-nowrap bg-black text-white text-sm font-bold px-1.5 py-0.5 rounded-[5px] leading-none">[项目]</span>
                                  <span className="break-words text-xl font-black leading-tight lg:text-2xl">{item.name}</span>
                                </div>
                                <p className="text-lg font-bold leading-snug">{item.date}</p>
                                <p className="text-lg font-bold leading-snug">{item.brief}</p>
                                {isExpanded && renderProgressDetail(item.full, "text-base")}
                              </div>
                            </div>
                          </button>
                        </div>
                      ) : (
                        <div />
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
