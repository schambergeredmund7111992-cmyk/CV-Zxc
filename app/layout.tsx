import { IntroCover } from "@/components/intro-cover"
import type React from "react"
import type { Metadata } from "next"

import "./globals.css"

export const metadata: Metadata = {
  title: "赵希宸｜生物科学与生物信息",
  description: "赵希宸的个人主页：AI 产品开发、黑客松作品、模型研究、生命科学与学术成果。",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-w-0 font-sans antialiased">
        <a href="#main-content" className="skip-link">跳到主要内容</a>
        <IntroCover>{children}</IntroCover>
      </body>
    </html>
  )
}
