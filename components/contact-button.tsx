"use client"

import * as Dialog from "@radix-ui/react-dialog"
import { useState } from "react"
import type { ReactNode } from "react"
import { Copy, Mail, X } from "lucide-react"

const email = "392845610@qq.com"

export function ContactButton({ children, className, label }: { children: ReactNode; className?: string; label?: string }) {
  const [status, setStatus] = useState("")
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus("邮箱已复制，可以粘贴到收件人一栏。")
    } catch {
      setStatus("复制未成功，请选中上方邮箱地址后手动复制。")
    }
  }
  return <Dialog.Root onOpenChange={() => setStatus("")}>
    <Dialog.Trigger asChild><button type="button" className={className} aria-label={label}>{children}</button></Dialog.Trigger>
    <Dialog.Portal>
      <Dialog.Overlay className="contact-overlay" />
      <Dialog.Content className="contact-dialog">
        <Dialog.Close className="contact-close" aria-label="关闭联系窗口"><X size={22} aria-hidden="true" /></Dialog.Close>
        <span className="contact-icon" aria-hidden="true"><Mail size={30} /></span>
        <Dialog.Title className="contact-title">邮件联系我</Dialog.Title>
        <Dialog.Description className="contact-description">欢迎交流科研、项目与合作。复制邮箱，在你常用的邮箱中给我写信。</Dialog.Description>
        <label className="contact-label" htmlFor="contact-email-address">邮箱地址</label>
        <input id="contact-email-address" className="contact-address" value={email} readOnly onFocus={(event) => event.currentTarget.select()} />
        <div className="contact-actions">
          <button type="button" className="contact-copy" onClick={copyEmail}><Copy size={18} aria-hidden="true" />复制邮箱</button>
          <a className="contact-client" href={`mailto:${email}`}><Mail size={18} aria-hidden="true" />用邮件客户端打开</a>
        </div>
        <p role="status" className="contact-status">{status}</p>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
}
