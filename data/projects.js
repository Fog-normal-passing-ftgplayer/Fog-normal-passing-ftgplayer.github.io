/* 全站项目数据 —— 唯一来源。
   加一个新项目：在这里补一条，再复制一个详情页模板即可，卡片/筛选/首页清单会自动带上。 */

/* GitHub 下载加速通道：最终下载地址 = prefix + GitHub 官方归档地址。
   第一条是主按钮（国内加速），其余显示为备用线路；换通道只改这个数组。 */
window.GH_PROXIES = [
  { name: "gh-proxy.com", prefix: "https://gh-proxy.com/", action: "国内加速下载" },
  { name: "ghproxy.net", prefix: "https://ghproxy.net/" }
];

window.PROJECTS = [
  {
    id: "gp-combine",
    name: "GP-Combine",
    cat: "firmware",
    catLabel: "固件",
    status: "active",
    statusLabel: "维护中",
    lang: "C",
    stars: 8,
    updated: "2026-12-30",
    href: "projects/gp-combine.html",
    repo: "https://github.com/Fog-normal-passing-ftgplayer/GP-combine",
    source: { type: "tag", ref: "v0.1.5", label: "v0.1.5", size: "约 108 MB" },   // 详情页「下载源码」用的归档：tag 或 branch
    release: {   // 详情页「最新固件」卡片用的 GitHub Release 附件（下载链接 = 加速前缀 + repo + /releases/download/<tag>/<file>）
      tag: "v0.1.5",
      name: "V0.1.5 Sync update",
      date: "2026-12-28",
      assets: [
        { file: "GPfusion.0.1.5.uf2", size: "3.1 MB", role: "手柄本体", desc: "GP-Fusion 正式版固件，刷进手柄里的 RP2040（Pico）" },
        { file: "GPreceiverPico0.1.5.uf2", size: "3.1 MB", role: "无线接收端 · Pico", desc: "用普通 Pico / 兼容板做无线接收器时刷这个" },
        { file: "GPReceiverZero0.1.5.uf2", size: "3.1 MB", role: "无线接收端 · RP2040-Zero", desc: "用 RP2040-Zero 小板做无线接收器时刷这个" }
      ],
      extraBranches: [   // 其他分支的固件（与最新版分属不同 Release，单独一组展示）：字段同 release，label 是分组标题
        {
          label: "Lite 分支 · 单 Pico + 128×64 单色屏",
          tag: "v0.1.2b",
          name: "v0.1.2b + Lite v0.1.1b",
          date: "2026-10-13",
          assets: [
            { file: "GP-Combine_0.1.2b_GPFusionLite.uf2", size: "2.4 MB", role: "Lite 分支固件", desc: "单 Pico + 128×64 单色 I2C 屏的 Lite 版固件，取自 v0.1.2b Release（该 Release 标题里 Lite 版本号写作 v0.1.1b）" }
          ]
        }
      ]
    },
    cover: "assets/240/anim/wallpaper.webp",
    coverClass: "pixel",
    coverAlt: "GP-Combine 主界面：动态壁纸背景上的按键布局",
    featured: true,
    tagline: "基于 GP2040-CE 的双芯全彩无线格斗手柄固件",
    desc: "Pico 负责输入与灯效，ESP32-S3 驱动 240×135 / 170×320 全彩屏幕：滑动菜单、按键布局可视化、GIF 动态壁纸、nRF24 无线，还有一台引导式配置助手。"
  },
  {
    id: "neon-hyprland",
    name: "Neon · Hyprland Theme",
    cat: "desktop",
    catLabel: "桌面主题",
    status: "active",
    statusLabel: "维护中",
    lang: "QML",
    stars: 0,
    updated: "2026-12-30",
    href: "projects/neon-hyprland.html",
    repo: "https://github.com/Fog-normal-passing-ftgplayer/Neon-hyprland-theme",
    source: { type: "branch", ref: "main", label: "main 分支", size: "约 1.2 MB" },
    cover: "assets/projects/neon/nowplaying.webp",
    coverClass: "",
    coverAlt: "NEON 桌面：像素夜城壁纸、顶部状态栏与媒体面板",
    featured: true,
    tagline: "霓虹赛博风的 Hyprland 桌面主题，自带一整套 Quickshell 桌面层",
    desc: "Caelestia 风格的 Lua 配置 + 自研 QML 组件：状态栏、媒体面板、控制中心、系统面板、通知弹窗、OSD、锁屏，配 fuzzel / foot / fastfetch 主题。"
  },
  {
    id: "roadrush-launcher",
    name: "Road Rush 30th Linux Launcher",
    cat: "game",
    catLabel: "游戏工具",
    status: "active",
    statusLabel: "维护中",
    lang: "Python",
    stars: 0,
    updated: "2026-12-15",
    href: "projects/roadrush-launcher.html",
    repo: "https://github.com/Fog-normal-passing-ftgplayer/Roadrush-30th-Linux-launcher",
    source: { type: "branch", ref: "main", label: "main 分支", size: "约 180 KB" },
    cover: "assets/projects/roadrush/cover.webp",
    coverClass: "",
    coverAlt: "Road Rash 30 周年版 Linux 启动器封面：游戏画面配标题文字",
    featured: true,
    tagline: "让 Road Rash 30 周年版在 Linux 上跑起来，并把经典 MIDI 音乐救回来",
    desc: "GTK4 启动器（自动探测 Wine / Proton、音乐版本一键切换、虚拟桌面与软音源开关）＋ 一套把游戏里从没播放过的私有 MIDI 解出来、渲染回游戏槽位的工具链。"
  },
  {
    id: "st7789",
    name: "GP2040-CE ST7789 彩屏支持",
    cat: "firmware",
    catLabel: "固件",
    status: "archived",
    statusLabel: "已归档",
    lang: "C++",
    stars: 1,
    updated: "2026-05-11",
    href: "projects/st7789.html",
    repo: "https://github.com/Fog-normal-passing-ftgplayer/gp2040_cl_st7789versionfor_gp2040ce",
    source: { type: "tag", ref: "GP2040-CL", label: "GP2040-CL", size: "约 85 MB" },
    cover: "assets/projects/st7789/cover.svg",
    coverClass: "",
    coverAlt: "ST7789 彩屏支持封面图",
    featured: false,
    tagline: "给 GP2040-CE 加上 ST7789 全彩屏幕驱动的修改版固件",
    desc: "单色 OLED 太单调？换上 SPI 彩屏：彩虹猫屏保、自定义开机动画、可调文字颜色与取色器。一切彩屏折腾的起点，现已归档。"
  },
  {
    id: "wireless-edition",
    name: "GP2040 无线版",
    cat: "firmware",
    catLabel: "固件",
    status: "archived",
    statusLabel: "已归档",
    lang: "C",
    stars: 7,
    updated: "2026-12-28",
    href: "projects/wireless-edition.html",
    repo: "https://github.com/Fog-normal-passing-ftgplayer/GP2040-wireless-edition-no-longer-supported",
    source: { type: "tag", ref: "GP2040_wireless", label: "GP2040_wireless", size: "约 91 MB" },
    cover: "assets/projects/wireless-edition/cover.svg",
    coverClass: "",
    coverAlt: "GP2040 无线版封面图",
    featured: false,
    tagline: "早期的 GP2040-CE 无线改造版，已停止维护",
    desc: "在 GP2040-CE 上尝试无线化的第一版方案。仓库名已经写明了结局，后续全部并入 GP-Combine。"
  },
  {
    id: "midnight-beast",
    name: "Midnight Beast",
    cat: "own",
    catLabel: "自制游戏",
    status: "active",
    statusLabel: "可游玩",
    lang: "TypeScript",
    stars: 0,
    updated: "2026-12-15",
    href: "projects/midnight-beast.html",
    play: "games/midnight-beast/index.html",   // 有 play 的项目会出现在首页「Fog的游戏栏目」，按钮直达游戏
    playNote: "暂时只支持 PC 游玩",   // 有 playNote 时，游戏卡片与详情页会挂一个黄色提示徽章
    cover: "assets/projects/midnight-beast/cover.webp",
    coverClass: "",
    coverAlt: "Midnight Beast 主菜单：合成波霓虹夜景、棕榈剪影与标题 LOGO",
    featured: false,
    tagline: "高中时就开始构思世界观的俯视角霓虹动作射击游戏",
    intro: "这个游戏的世界观从我高中时候就开始构思了，本来是游点灵一百万奖金大赛的参赛作品，谁知道这帮老牧师搞出那些事，所以直接传到我的博客上供大伙游玩了",
    desc: "俯视角快节奏动作射击：单点入场、短促清剿，酒店 / 餐厅 / 室内公园三层楼一路打上去。世界观从高中构思到现在，游点灵参赛作品，现在直接在浏览器里玩（暂时只支持 PC 游玩）。"
  }
];

/* 分类顺序（筛选按钮用） */
window.PROJECT_CATS = [
  { id: "all", label: "全部" },
  { id: "firmware", label: "固件" },
  { id: "desktop", label: "桌面主题" },
  { id: "game", label: "游戏工具" },
  { id: "own", label: "自制游戏" }
];
