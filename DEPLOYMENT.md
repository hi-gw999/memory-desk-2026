# 记忆书桌部署说明

- 独立站点：https://gw999.pages.dev
- 源码仓库：https://github.com/hi-gw999/memory-desk-2026
- 上游项目：https://github.com/3588834014-del/memory-desk-2026
- 导入的上游提交：`78c14a14d15ca308a39c4e6ae0613b6e3cef7791`

本站使用 Cloudflare Pages 托管构建后的静态文件，部署在域名根目录。项目未配置后端、数据库或网页上传照片功能。原项目的 MIT 许可证和版权声明保留在 `LICENSE`，线上副本位于 `/LICENSE.txt`。

## 构建和发布

在项目根目录执行：

```bash
npm ci
npm run build
```

将生成的 `dist/` 目录通过 Direct Upload 发布到 Cloudflare Pages 的 `gw999` 项目。本次没有配置 Git 自动部署，推送 GitHub 后仍需重新构建并上传。站点采用根路径 `/`，无需设置 `/desk/` 前缀。

本地检查构建结果：

```bash
npm run preview
```

## 替换照片、音乐和文字

首次部署保留原版的 73 张程序生成示例图片及示例文案，未加入个人照片。仓库默认没有背景音乐文件，因此首次打开没有配乐。

按场景将照片放入 `public/photos/wall/`、`public/photos/daily/`、`public/photos/travel/`、`public/photos/work/` 或 `public/photos/album/`。如需配乐，将有权使用的音频放在 `public/bgm.mp3`。年度署名、统计和字幕在 `src/data/desk2026.ts` 中修改。

照片清单和音乐是否存在在构建时确定。增删文件后，需要重新执行 `npm run build` 并发布新的 `dist/`。在线页面不会自动读取电脑文件夹，也不会接收或保存访客上传。

`public/` 中的文件会作为公开站点资源发布。「抖音公开版」开关只控制画面显示，不限制图片文件的网络访问；不要把不希望公开的照片放入部署产物。

## 观看和导出

画面采用 16:9，手机横屏观看更合适。可通过导演控制台选择章节、四季和影片时长，并启动一镜巡航。

线上 PNG 封面由浏览器直接下载。视频通过浏览器的 MediaRecorder 录制，优先选择 WebM，支持 MP4 的浏览器可回退到 MP4；下载扩展名与实际录制格式保持一致。录制分辨率目标为 1920×1080，帧率和流畅度取决于设备与浏览器，不等同于本地逐帧导出。

本地 `npm run dev` 提供 FFmpeg 导出接口，安装 FFmpeg 后可使用原项目的逐帧 MP4 导出并保存到 `exports/`。这些本地接口和 `?auto_record=douyin30`、`?auto_record=douyin45` 自动录制参数仅在开发环境启用，不属于线上静态站服务。
