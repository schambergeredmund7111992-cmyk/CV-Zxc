# CV-Zxc

赵希宸的个人简历与作品网站，包含教育与实习经历、AI 产品、研究论文、竞赛荣誉和视觉作品。

网站地址：https://schambergeredmund7111992-cmyk.github.io/CV-Zxc/

## 本地开发

```sh
npm ci
npm run dev
```

## 更新 GitHub Pages

```sh
npm run build:pages
git add .
git commit -m "Update website"
git push
```

GitHub Pages 使用 `main` 分支的 `/docs` 文件夹发布。`build:pages` 会构建网站、检查 TypeScript，并更新静态发布文件。站内导航、图片和下载链接均适配 `/CV-Zxc/` 路径。

主要内容在 `components/`；照片、证书与简历在 `public/`。英语证书中的身份证号和证书编号已遮盖，仓库不包含未打码原图。

参考项目：https://github.com/sysu19351015/personal_website 。保留其贴纸卡片视觉风格，并结合个人资料进行了修改。
