# 生日网页快速上线指南

## 你现在已经有的文件
- `index.html` 页面结构
- `styles.css` 页面样式
- `script.js` 交互逻辑
- `data.js` 文字与图片数据

## 1. 本地预览
直接双击 `index.html` 就能先看效果。

如果你希望通过本地服务器预览（推荐）：

### 方式 A：Node.js
```bash
npx serve .
```

### 方式 B：Python
```bash
python -m http.server 8080
```

然后浏览器打开：`http://localhost:8080`

## 2. 替换成你们自己的内容

### 2.1 替换文字
打开 `data.js`，按字段替换：
- `heroSubtitle`：首页一句话
- `summary`：最近恋爱总结（数组）
- `dialogue`：聊天对话（数组）
- `finalMessage`：结尾寄语

### 2.2 替换图片
目前 `images` 使用的是在线占位图。
你可以改为：
1) 把你们照片放进项目里的 `images` 文件夹（自行新建）
2) 在 `data.js` 的 `images` 中改成：
```js
images: [
  { src: "images/01.jpg", alt: "我们在海边" },
  { src: "images/02.jpg", alt: "一起吃饭" },
  { src: "images/03.jpg", alt: "生日合照" }
]
```

## 3. 一键部署到公网（手机可访问）

## 方案 A：Vercel（最简单）
1. 注册/登录 https://vercel.com
2. 把本项目上传到 GitHub（新建仓库后推送）
3. 在 Vercel 里点击 `Add New...` -> `Project`
4. 选择该仓库并导入
5. Framework 选择 `Other`（静态站点）
6. 点击 Deploy
7. 获得公网链接（例如 `https://xxx.vercel.app`）

## 方案 B：Cloudflare Pages
1. 注册/登录 https://dash.cloudflare.com
2. 打开 `Workers & Pages` -> `Create` -> `Pages`
3. 连接 GitHub 仓库
4. Build command 留空，Output directory 填 `.`
5. 部署后拿到公网链接

## 4. 手机访问
把部署后的链接发给她，手机浏览器直接打开即可。

## 5. 你可以接下来做的升级（可选）
- 加背景音乐（默认静音按钮，点击后播放）
- 加“在一起第 N 天”自动计数
- 加打字机开场动画
- 用真实聊天记录自动生成对话模块

---
如果你把聊天记录文件和照片给我，我可以下一步帮你直接替换成最终版（可直接上线）。
