/* 全站项目数据 —— 唯一来源。
   加一个新项目：在这里补一条，再复制一个详情页模板即可，卡片/筛选/首页清单会自动带上。 */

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
    cover: "assets/projects/wireless-edition/cover.svg",
    coverClass: "",
    coverAlt: "GP2040 无线版封面图",
    featured: false,
    tagline: "早期的 GP2040-CE 无线改造版，已停止维护",
    desc: "在 GP2040-CE 上尝试无线化的第一版方案。仓库名已经写明了结局，后续全部并入 GP-Combine。"
  }
];

/* 分类顺序（筛选按钮用） */
window.PROJECT_CATS = [
  { id: "all", label: "全部" },
  { id: "firmware", label: "固件" },
  { id: "desktop", label: "桌面主题" },
  { id: "game", label: "游戏工具" }
];
