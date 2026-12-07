"use client"

import { assetPath } from "@/lib/site-path"

import { useState } from "react"
import Image from "next/image"
import styles from "./hero-section.module.css"

export function HomePhotoAlbum() {
  const [turned, setTurned] = useState(false)
  return <button type="button" className={`${styles.frame} ${styles.album}`} onClick={() => setTurned(value => !value)} aria-label={turned ? "当前第 2 张照片，点击翻回第 1 张" : "当前第 1 张照片，点击翻到第 2 张"} aria-pressed={turned}>
    <span className={`${styles.photoPage} ${styles.backPage}`} aria-hidden={!turned}>
      <Image src={assetPath("/home-portrait-second.jpg")} alt="赵希宸在绿荫与石桥旁的个人照片" fill sizes="(max-width: 767px) 85vw, 42vw" loading="eager" />
    </span>
    <span className={`${styles.photoPage} ${styles.frontPage} ${turned ? styles.pageTurned : ""}`} aria-hidden={turned}>
      <Image src={assetPath("/home-portrait.jpg")} alt="赵希宸在校园中的个人照片" fill priority sizes="(max-width: 767px) 85vw, 42vw" />
    </span>
    <span className={styles.albumHint} aria-hidden="true">{turned ? "2 / 2 · 点击翻回" : "1 / 2 · 点击翻页"}</span>
  </button>
}
