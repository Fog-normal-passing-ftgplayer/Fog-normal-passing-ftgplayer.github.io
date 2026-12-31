# Fog的杂物间

Fog 的个人博客 —— 固件、桌面主题、老游戏启动器，还有一堆没地方放的折腾记录。

纯静态站点：HTML + CSS + 原生 JS，无框架、无构建、无外部依赖，直接托管在 GitHub Pages。

## 结构

```
index.html                    首页：招牌、精选项目、Fog的游戏栏目、最近文章、全部项目、关于
projects.html                 项目总览：卡片网格 + 按分类筛选
projects/
  gp-combine.html             GP-Combine 项目主页：固件/源码下载、说明文档、界面图鉴（双分辨率 + 动画）、更新日志
  neon-hyprland.html          Neon · Hyprland Theme
  roadrush-launcher.html      Road Rush 30th Linux Launcher
  st7789.html                 GP2040-CE ST7789 彩屏支持（已归档）
  wireless-edition.html       GP2040 无线版（已归档）
  midnight-beast.html         Midnight Beast（自制游戏，入口在首页「Fog的游戏栏目」）
  midnight-beast.html         Midnight Beast（自制游戏，入口在首页「Fog的游戏栏目」）
posts.html                    文章列表
posts/
  hello.html                  开张：Fog的杂物间
  gp-combine-render.html      GP-Combine 的屏幕截图，其实不是截出来的
about.html                    关于
data/projects.js              全站项目数据（唯一来源）
js/projects.js                渲染项目卡片 / 筛选 / 首页清单
js/site.js                    灯箱 + 图片缺失兜底 + 背景轮换
js/downloads.js               详情页「最新固件」「下载源码」卡片（GitHub Release / 归档 + 国内加速通道）
js/gp-combine.js              GP-Combine 界面图鉴的渲染与分辨率切换
games/midnight-beast/         Midnight Beast 静态构建产物（Phaser 3，原样从游点灵导出）
games/midnight-beast/         Midnight Beast 静态构建产物（Phaser 3，原样从游点灵导出）
css/site.css                  全站公共样式
css/gp-combine.css            GP-Combine 界面图鉴专用样式（其余样式在 site.css）
assets/                       截图、动画、封面与品牌标记
```

## Fog的游戏栏目（可直接玩的游戏）

首页 `#games` 区块由 `js/projects.js` 读取 `data/projects.js` 里带 `play` 字段的项目渲染成游戏卡片：封面链接、主按钮都直达 `play`（如 `games/midnight-beast/index.html`），「游戏介绍」进 `href` 详情页。游戏成品原样放在 `games/<id>/` 下即可，纯静态、相对路径，GitHub Pages 直接托管。

## Fog的游戏栏目（可直接玩的游戏）

首页 `#games` 区块由 `js/projects.js` 读取 `data/projects.js` 里带 `play` 字段的项目渲染成游戏卡片：封面链接、主按钮都直达 `play`（如 `games/midnight-beast/index.html`），「游戏介绍」进 `href` 详情页。游戏成品原样放在 `games/<id>/` 下即可，纯静态、相对路径，GitHub Pages 直接托管。

## 本地预览

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000/
```

## 加一个新项目

1. 在 `data/projects.js` 里补一条记录（`id / name / cat / status / lang / stars / updated / href / repo / cover / desc` 等）。
2. 复制 `projects/neon-hyprland.html` 当模板，改标题、正文、截图和上下篇链接。
3. 首页「所有项目」、`projects.html` 的卡片与筛选会自动带上它；首页「全部 N 个」这类静态数字顺手改一下。

分类标签在 `data/projects.js` 的 `PROJECT_CATS` 里；`status: "archived"` 会显示成灰色的「已归档」徽章。

## 下载（固件 / 源码）与加速通道

详情页里由 `js/downloads.js` 渲染两类卡片，链接都走 `GH_PROXIES` 里的加速前缀：

- **最新固件**（`<div data-firmware="项目 id"></div>`）—— 只有配置了 `release` 的项目才会出现。数据形如：
  ```js
  release: {
    tag: "v0.1.5", name: "V0.1.5 Sync update", date: "2026-12-28",
    assets: [{ file: "GPfusion.0.1.5.uf2", size: "3.1 MB", role: "手柄本体", desc: "……" }]
  }
  ```
  链接拼成 `<加速前缀><repo>/releases/download/<tag>/<file>`，每个附件给「加速下载」和「原地址」两个按钮，卡片右上角另有指向 Releases 页的入口。发新版本只改 `release` 这几行。其他分支的固件（如 Lite 版，来自另一个 Release tag）写在 `release.extraBranches` 数组里，字段同样是 `label / tag / name / date / assets`，会作为独立分组渲染在最新固件下面。
- **下载源码**（`<div data-download="项目 id"></div>`）—— 每个项目详情页都有，三条链接：

- 主按钮 **国内加速下载**：`GH_PROXIES[0].prefix` + GitHub 官方归档地址
- 备用线路 `GH_PROXIES[1]` 及之后各条
- **GitHub 原地址**：不带加速的官方归档，海外或加速挂了时用

  原始地址由项目里的 `repo` + `source` 拼出：`source.type` 为 `tag` 时取 `/archive/refs/tags/<ref>.zip`，为 `branch` 时取 `/archive/refs/heads/<ref>.zip`；`source.size` 只是展示用的小字提示。

想换加速通道，只改 `data/projects.js` 顶部的 `GH_PROXIES` 数组（顺序即按钮顺序，第一项是主按钮，`action` 是按钮文字）；想升级某项目的下载版本，改那条 `source.ref` / `type` 即可，不用碰 HTML。

> 注意：加速站点都是第三方公益镜像，随时可能失效或变慢。页面上始终保留 GitHub 原地址兜底；如果主通道长期不可用，换一个前缀即可。

## 加一篇文章

1. 复制 `posts/hello.html`，改标题、日期、正文。
2. 在 `posts.html` 和 `index.html` 的「最近写的」里各加一条链接。
3. 改一下上一篇 / 下一篇的 `<nav class="pager">`。

## 部署（GitHub Pages）

推到 `main` 分支即可，Pages 来源选 `Deploy from a branch` / `main` / `/ (root)`；根目录的 `.nojekyll` 保留，让 `assets/` 等目录原样发布。

## GP-Combine 页面维护

`projects/gp-combine.html` 按「下载 → 说明文档 → 界面图鉴 → 更新日志」排列：

- **固件 / 源码下载**：占位 + `js/downloads.js` 渲染，数据在 `data/projects.js`（改版本只动 `release` / `source`）。
- **说明文档**（`#docs`）与**版本更新日志**（`#changelog`）：手写 HTML，直接在该文件里改；日志按 `<ol class="chlog">` 里一条 `<li class="cl">` 一个版本，最新的放最前面并加 `<span class="cl-new">最新</span>`。发新版本时：改 download 的 `release`、把上一版的「最新」标记去掉、在日志顶部加一条。
- **界面图鉴**（`#gallery`）：仍是 `js/gp-combine.js` 按 `SHOTS` 配置渲染，`?res=240/320` 深链保留；灯箱、缺图提示、背景轮换交给 `site.js`（本页脚本不再自带灯箱）。

## GP-Combine 图鉴的素材说明

`assets/240`、`assets/320` 下的图片**不是截图工具抓的，也不是重画的**，是固件渲染层在宿主机上跑出来的真实画面：用 `arduino-cli` 编译两份固件拿到带函数原型的 `sketch/*.ino.cpp`，宿主机用最小平台垫片编译同一份源码，把整屏 RGB565 帧缓冲 `lfb[]` 按确定性假时钟逐帧导出；按键时间轴走固件真实的 UART 输入帧解析路径（19 字节 INPUT 帧 + CRC16），所以页面里的菜单行为和真机一致。图鉴里的 `assets/<res>/anim/*.webp` 是动画 WebP（无损），按每帧 50ms 导出。

图片按名字引用，增删图片改 `js/gp-combine.js` 顶部的 `SHOTS` 配置即可，不用动 HTML/CSS。改了素材记得把 `ASSET_V` 和页面里的 `?v=` 一起 +1，绕开 GitHub Pages 的缓存。

## 素材来源

- `assets/projects/neon/*.webp`：真机截取的 1920×1080 桌面截图（`desktop` / `nowplaying` / `control-center` / `terminal`），PNG 原图转 WebP quality 88
- `assets/projects/roadrush/cover.webp`：卡片封面，游戏内截图做底图 + 标题文字叠层（1920×1080，用无头浏览器按 HTML 渲染后转 WebP，画面底部的中文 HUD 保持原样不被遮挡）
- `assets/projects/roadrush/gameplay.png`：游戏内 1920×1080 原始截图，详情页图库用、灯箱可看原图；`launcher.png` 取自 `Roadrush-30th-Linux-launcher` 仓库的 `docs/screenshot.png`
- `assets/projects/{st7789,wireless-edition}/cover.svg`、`assets/brand/fog.svg`：本站绘制的封面与标记
- `assets/bg/kula-*.webp`（5 张）：页面轮换背景的原图，转 WebP quality 84；路径与切换逻辑在 `js/site.js` 末尾（`FILES` 数组、`INTERVAL` 停留时长，默认 8 秒交叉淡入 1.8 秒），遮罩浓淡在 `css/site.css` 的 `.bg-veil`。`prefers-reduced-motion` 下不自动轮换，右下角小胶囊可手动切换

## 许可

- GP-Combine 固件以 **GPL-3.0** 发布；页面上的 .uf2 与源码包都直接指向 GitHub Release / 归档，经加速通道转发，本站仓库不存放二进制文件。
- 其余项目见各自仓库。
