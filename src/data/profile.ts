export type Locale = "vi" | "en";

export interface LocalizedText {
  vi: string;
  en: string;
}

export type ProjectCategory = "all" | "flagship" | "security" | "ecosystem";

export type ProjectStatusBadge = "Commercial" | "Active R&D" | "Shipped" | "Open-Source" | "2027 Launch";

export type SchematicKind =
  | "vniac"
  | "hyperxdld"
  | "bakifs"
  | "titanbooster"
  | "blogin"
  | "antiesp"
  | "antixag"
  | "trollmc";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: LocalizedText;
  version: string;
  category: Exclude<ProjectCategory, "all">;
  featured?: boolean;
  statusBadge: ProjectStatusBadge;
  status: LocalizedText;
  year: string;
  stackTag: string;
  stack: string[];
  summary: LocalizedText;
  challenge: LocalizedText;
  architecture: LocalizedText;
  highlights: {
    vi: string[];
    en: string[];
  };
  metrics: Array<{
    label: LocalizedText;
    value: string;
  }>;
  schematic: SchematicKind;
  links: Array<{
    label: LocalizedText;
    url: string;
    primary?: boolean;
    kind: "github" | "external" | "trailer";
  }>;
}

export interface TechCategory {
  id: string;
  label: LocalizedText;
  description: LocalizedText;
  items: Array<{
    name: string;
    detail: LocalizedText;
    icon: string;
  }>;
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: LocalizedText;
  tag: string;
  future?: boolean;
  points: {
    vi: string[];
    en: string[];
  };
}

export interface TrackItem {
  id: string;
  title: string;
  artist: string;
  duration: string;
  durationSec: number;
  bpm: number;
  mood: LocalizedText;
  youtubeUrl: string;
  spotifyUrl: string;
  bars: number[];
}

export const PROFILE = {
  fullName: "Lê Khả Định Quốc",
  handle: "bakicode",
  lab: "MADOEZVN",
  aka: "aka Bakicode // Systems, Protocol & Full-Stack Builder",
  age: 19,
  location: {
    vi: "TP. Hồ Chí Minh, VN",
    en: "Ho Chi Minh City, VN",
  },
  statusBadge: {
    vi: "OPEN FOR COLLABORATION • TP. HỒ CHÍ MINH, VN",
    en: "OPEN FOR COLLABORATION • HO CHI MINH CITY, VN",
  },
  bio: {
    vi: "19 tuổi. Tự thiết kế và xây dựng hệ thống chống gian lận tầng gói tin (Java 21 + `#![no_std]` Rust JNI), phần mềm tối ưu độ trễ mạng Windows tầng WinDivert, custom Minecraft client 3D và hạ tầng cộng đồng.",
    en: "19-year-old engineer building packet-level combat anti-cheat systems (Java 21 + `#![no_std]` Rust JNI), WinDivert Windows network optimizers, custom 3D Minecraft clients, and community infrastructure.",
  },
  githubHandle: "taolaadminshopok1",
  githubUrl: "https://github.com/taolaadminshopok1",
  discordHandle: "bakicodevn",
  tiktokHandle: "@bakicode_34bf",
  tiktokUrl: "https://www.tiktok.com/@bakicode_34bf",
  facebookUrl: "https://www.facebook.com/share/18xeVf2SBi/",
  domain: "bakivfac.info",
  domainUrl: "https://bakivfac.info",
} as const;

export const NAV_ITEMS = [
  { id: "overview", label: { vi: "Tổng quan", en: "Overview" } },
  { id: "projects", label: { vi: "Dự án", en: "Projects" } },
  { id: "architecture", label: { vi: "Kiến trúc", en: "Architecture" } },
  { id: "timeline", label: { vi: "Hành trình", en: "Timeline" } },
  { id: "contact", label: { vi: "Liên hệ", en: "Contact" } },
] as const;

export const UI_COPY = {
  hero: {
    primaryCta: { vi: "Khám phá dự án", en: "Explore Projects" },
    secondaryCta: { vi: "GitHub (@taolaadminshopok1)", en: "GitHub (@taolaadminshopok1)" },
    tertiaryCta: { vi: "Copy Discord", en: "Copy Discord" },
    discordCopied: { vi: "Đã sao chép Discord: bakicodevn", en: "Copied Discord handle: bakicodevn" },
    terminalCopied: { vi: "Đã sao chép nội dung shell", en: "Copied terminal output" },
    uptimeNote: { vi: "BUILD PHILOSOPHY", en: "BUILD PHILOSOPHY" },
    uptimeText: {
      vi: "Zero-GC hot paths. Explicit math over heuristics. Ship, profile, repeat.",
      en: "Zero-GC hot paths. Explicit math over heuristics. Ship, profile, repeat.",
    },
  },
  metrics: {
    eyebrow: { vi: "THÔNG SỐ THỰC CHIẾN", en: "ENGINEERING TELEMETRY" },
    title: { vi: "Đo lường bằng bản dựng & độ tin cậy", en: "Measured in builds & determinism" },
    philosophy: {
      vi: "Ưu tiên độ trễ thấp, luồng xử lý tách biệt và mã nguồn kiểm thử được. Mỗi công cụ đều xuất phát từ bài toán vận hành máy chủ và tối ưu Windows thực tế.",
      en: "Low-latency paths, strict isolation, and testable cores. Every tool ships to solve real game-server security or Windows network bottlenecks.",
    },
    items: [
      {
        value: "100+",
        label: { vi: "Phiên bản Anti-Cheat", en: "Anti-Cheat Iterations" },
        detail: { vi: "Combat-Only Core → VNIAC v2.2.0", en: "Combat-Only Core → VNIAC v2.2.0" },
      },
      {
        value: "96/96",
        label: { vi: "Core Unit Tests", en: "Core Unit Tests" },
        detail: {
          vi: "VNIAC v1.0.1 • Mở rộng audit v2.2.0",
          en: "VNIAC v1.0.1 • Expanded v2.2.0 audits",
        },
      },
      {
        value: "60+",
        label: { vi: "Custom 3D Models", en: "Custom 3D Models" },
        detail: { vi: "Tủ đồ BakiFs Wardrobe", en: "BakiFs Wardrobe catalog" },
      },
      {
        value: "7+",
        label: { vi: "Ngôn ngữ & Runtime", en: "Languages & Runtimes" },
        detail: { vi: "Rust, Java 21, TS, C#, Python, PHP, SQL", en: "Rust, Java 21, TS, C#, Python, PHP, SQL" },
      },
    ],
  },
  stack: {
    eyebrow: { vi: "MA TRẬN KIẾN TRÚC", en: "ARCHITECTURE MATRIX" },
    title: { vi: "Công nghệ & lớp hệ thống", en: "Systems & runtime stack" },
  },
  setup: {
    eyebrow: { vi: "SETUP & ESPORTS", en: "SETUP & COMPETITIVE" },
    title: { vi: "Thiết bị & tựa game đang chơi", en: "Rig & competitive titles" },
    hardwareTab: { vi: "Phần cứng", en: "Hardware" },
    gamingTab: { vi: "Gaming", en: "Gaming" },
    hardware: [
      {
        slot: "PC RIG",
        name: "Custom AMD RX 6600 PC",
        spec: { vi: "Dựng build, kiểm thử 3D & PvP mượt", en: "Builds, 3D showcases & high-FPS PvP" },
      },
      {
        slot: "KEYBOARD",
        name: "Aula F75",
        spec: { vi: "Leobog Star Vector switches • Layout 75%", en: "Leobog Star Vector switches • 75% layout" },
      },
      {
        slot: "MOUSE",
        name: "ATK Blazing Sky X1 V2 Ultimate",
        spec: { vi: "Wireless siêu nhẹ • Low-latency polling", en: "Ultralight wireless • Low-latency polling" },
      },
      {
        slot: "MOBILE",
        name: "Xiaomi 15T",
        spec: { vi: "HyperOS • Termux Linux & test tiện ích di động", en: "HyperOS • Termux Linux & mobile web tooling" },
      },
    ],
    gaming: [
      {
        title: "Minecraft",
        role: "1.8.9 PvP • 1.21 SMP/FFA",
        note: { vi: "Nền tảng nghiên cứu cơ chế combat, packet & client", en: "Primary testbed for combat, packet & client R&D" },
      },
      {
        title: "Counter-Strike 2",
        role: "Prime",
        note: { vi: "Kỷ luật aim, phản xạ & tối ưu nhịp mạng", en: "Aim discipline, timing & network feel" },
      },
      {
        title: "GTA V / FiveM",
        role: "SMF Crew",
        note: { vi: "Trải nghiệm roleplay & cộng đồng", en: "Roleplay environments & crew ops" },
      },
      {
        title: "Garena Delta Force",
        role: "Đại Tá III",
        note: { vi: "Tactical FPS cường độ cao", en: "High-intensity tactical FPS" },
      },
    ],
  },
  music: {
    eyebrow: { vi: "CODING ROTATION", en: "CODING ROTATION" },
    title: { vi: "Playlist tập trung", en: "Curated focus deck" },
    playing: { vi: "NOW SPINNING", en: "NOW SPINNING" },
    paused: { vi: "STANDBY", en: "STANDBY" },
    openYoutube: { vi: "YouTube", en: "YouTube" },
    openSpotify: { vi: "Spotify", en: "Spotify" },
    visualNote: {
      vi: "Phổ SVG mô phỏng • Liên kết phát ngoài trực tiếp",
      en: "SVG spectrum deck • Direct external links",
    },
  },
  projects: {
    eyebrow: { vi: "HỆ SINH THÁI DỰ ÁN", en: "PROJECT CATALOG" },
    title: { vi: "Hệ thống lõi & mã nguồn mở", en: "Flagship systems & open source" },
    subtitle: {
      vi: "Nhấp vào từng dự án để xem bài toán kỹ thuật, kiến trúc hệ thống, điểm nhấn kiểm chứng và sơ đồ pipeline tương tác.",
      en: "Select any project to inspect its engineering challenge, architecture, verified highlights, and interactive pipeline diagram.",
    },
    tabs: [
      { id: "all", label: { vi: "Tất cả", en: "All" } },
      { id: "flagship", label: { vi: "Flagship Systems", en: "Flagship Systems" } },
      { id: "security", label: { vi: "Open-Source Security", en: "Open-Source Security" } },
      { id: "ecosystem", label: { vi: "Ecosystem & Tools", en: "Ecosystem & Tools" } },
    ] as Array<{ id: ProjectCategory; label: LocalizedText }>,
    inspectCaseStudy: { vi: "Xem Case Study", en: "Inspect Case Study" },
    watchIntro: { vi: "Watch VNIAC Intro", en: "Watch VNIAC Intro" },
    caseStudyLabels: {
      challenge: { vi: "Bài toán kỹ thuật", en: "Engineering Challenge" },
      architecture: { vi: "Thiết kế kiến trúc", en: "System Architecture" },
      highlights: { vi: "Điểm nhấn kiểm chứng", en: "Verified Highlights" },
      stack: { vi: "Công nghệ & Runtime", en: "Stack & Runtimes" },
      metrics: { vi: "Thông số chính", en: "Key Specs" },
      close: { vi: "Đóng", en: "Close" },
      schematicLabel: { vi: "SƠ ĐỒ PIPELINE", en: "PIPELINE SCHEMATIC" },
      prevProject: { vi: "Dự án trước", en: "Previous" },
      nextProject: { vi: "Dự án tiếp", en: "Next" },
    },
  },
  timeline: {
    eyebrow: { vi: "TIẾN TRÌNH PHÁT TRIỂN", en: "ENGINEERING TIMELINE" },
    title: { vi: "Các cột mốc thực chiến", en: "Evolution milestones" },
    subtitle: {
      vi: "Từ công cụ ScreenShare & máy chủ đầu tiên đến lõi Rust JNI và bộ công cụ tối ưu mạng Windows.",
      en: "From early ScreenShare tools and community servers to a native Rust JNI core and WinDivert suite.",
    },
  },
  contact: {
    eyebrow: { vi: "KẾT NỐI TRỰC TIẾP", en: "DIRECT CHANNELS" },
    title: { vi: "Sẵn sàng hợp tác kỹ thuật", en: "Open for collaboration" },
    subtitle: {
      vi: "Liên hệ về kiến trúc anti-cheat, tối ưu độ trễ hệ thống, phát triển plugin/client Minecraft hoặc sản phẩm full-stack.",
      en: "Reach out for anti-cheat architecture, low-latency tooling, Minecraft protocol systems, or full-stack builds.",
    },
    clickToCopy: { vi: "Nhấp để sao chép", en: "Click to copy" },
    openExternal: { vi: "Mở liên kết", en: "Open link" },
    copied: { vi: "Đã sao chép", en: "Copied" },
    footerLine: {
      vi: "© 2026 Lê Khả Định Quốc (Bakicode • MADOEZVN). Engineered with precision.",
      en: "© 2026 Lê Khả Định Quốc (Bakicode • MADOEZVN). Engineered with precision.",
    },
    footerMeta: {
      vi: "Next.js 15 • Static Export • TP. Hồ Chí Minh",
      en: "Next.js 15 • Static Export • HCMC, VN",
    },
  },
  commandPalette: {
    placeholder: {
      vi: "Tìm kiếm dự án, nhảy tới mục, sao chép Discord...",
      en: "Search projects, jump to section, copy Discord...",
    },
    empty: { vi: "Không tìm thấy lệnh phù hợp.", en: "No matching command found." },
    groups: {
      navigation: { vi: "Điều hướng", en: "Navigation" },
      projects: { vi: "Dự án & Case Study", en: "Projects & Case Studies" },
      actions: { vi: "Thao tác nhanh", en: "Quick Actions" },
    },
    toggleLangLabel: { vi: "Chuyển ngôn ngữ sang English (EN)", en: "Switch language to Tiếng Việt (VI)" },
    copyDiscordLabel: { vi: "Sao chép Discord (bakicodevn)", en: "Copy Discord handle (bakicodevn)" },
    openGithubLabel: { vi: "Mở GitHub (@taolaadminshopok1)", en: "Open GitHub (@taolaadminshopok1)" },
    copyDomainLabel: { vi: "Sao chép tên miền (bakivfac.info)", en: "Copy domain (bakivfac.info)" },
    hintNavigate: { vi: "Di chuyển", en: "Navigate" },
    hintSelect: { vi: "Chọn", en: "Select" },
    hintClose: { vi: "Đóng", en: "Close" },
  },
} as const;

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: "systems",
    label: { vi: "Low-Level & Systems", en: "Low-Level & Systems" },
    description: {
      vi: "Tối ưu ở tầng native, xử lý gói tin và bảo mật dữ liệu phía máy khách Windows.",
      en: "Native execution, raw packet interception, and hardened Windows client storage.",
    },
    items: [
      { name: "Rust", detail: { vi: "#![no_std], JNI, Tauri v2", en: "#![no_std], JNI, Tauri v2" }, icon: "cpu" },
      { name: "WinDivert", detail: { vi: "Xử lý gói tin mạng Windows", en: "Windows packet interception" }, icon: "network" },
      { name: "C# (.NET)", detail: { vi: "Tiền thân HyperXDLD v6.3", en: "Legacy HyperXDLD v6.3 core" }, icon: "layers" },
      { name: "Windows DPAPI", detail: { vi: "Lưu trữ bản quyền cục bộ", en: "OS-bound license storage" }, icon: "lock" },
    ],
  },
  {
    id: "protocol",
    label: { vi: "Game Protocol & Security", en: "Game Protocol & Security" },
    description: {
      vi: "Chống gian lận tầng gói tin, dò tia không gian và mã hóa xác thực máy chủ.",
      en: "Packet-level anti-cheat math, spatial raytracing, and async authentication.",
    },
    items: [
      { name: "Java 21", detail: { vi: "Zero-GC hot paths & VarHandle", en: "Zero-GC hot paths & VarHandle" }, icon: "coffee" },
      { name: "PacketEvents", detail: { vi: "Protocol 2.x interception", en: "Protocol 2.x interception" }, icon: "radio" },
      { name: "Paper / Purpur / Folia", detail: { vi: "Region-threaded servers", en: "Region-threaded servers" }, icon: "server" },
      { name: "Binary/Bytecode Hardening", detail: { vi: "Chống dịch ngược & tamper", en: "Anti-reverse hardening" }, icon: "shield" },
      { name: "Voxel Raytracing", detail: { vi: "Multi-point DDA occlusion", en: "Multi-point DDA occlusion" }, icon: "crosshair" },
      { name: "TOTP 2FA & Async BCrypt", detail: { vi: "AES-GCM + Async hashing", en: "AES-GCM + Async hashing" }, icon: "key" },
    ],
  },
  {
    id: "web",
    label: { vi: "Web & Desktop", en: "Web & Desktop" },
    description: {
      vi: "Giao diện tốc độ cao, client đồ họa 3D và ứng dụng đa nền tảng.",
      en: "High-framerate interfaces, 3D model viewers, and cross-platform shells.",
    },
    items: [
      { name: "Next.js & React", detail: { vi: "App Router, Static Export", en: "App Router, Static Export" }, icon: "globe" },
      { name: "TypeScript", detail: { vi: "Strict type safety", en: "Strict type safety" }, icon: "code" },
      { name: "Tailwind CSS & Motion", detail: { vi: "Design systems & 60fps UI", en: "Design systems & 60fps UI" }, icon: "sparkles" },
      { name: "Three.js", detail: { vi: "Showcase 60+ models 3D", en: "60+ 3D model showcase" }, icon: "box" },
      { name: "Electron & Vite", detail: { vi: "TITANBOOSTER v4.2 shell", en: "TITANBOOSTER v4.2 shell" }, icon: "monitor" },
      { name: "PHP", detail: { vi: "Portal & backend tiện ích", en: "Portal & utility backends" }, icon: "terminal" },
    ],
  },
  {
    id: "infra",
    label: { vi: "Automation & Infra", en: "Automation & Infra" },
    description: {
      vi: "Tự động hóa giao dịch, vận hành CI/CD và hạ tầng cộng đồng.",
      en: "Automated commerce bots, CI/CD pipelines, and community ops.",
    },
    items: [
      { name: "Python (discord.py)", detail: { vi: "Shop bot, anti-raid & tickets", en: "Shop bot, anti-raid & tickets" }, icon: "bot" },
      { name: "SePay / VietQR", detail: { vi: "Webhook cấp key tự động", en: "Automated license webhooks" }, icon: "webhook" },
      { name: "GitHub Actions CI/CD", detail: { vi: "Build & kiểm thử tự động", en: "Automated build & checks" }, icon: "workflow" },
      { name: "Linux / HyperOS Termux", detail: { vi: "Quản trị & test di động", en: "Ops & mobile field testing" }, icon: "terminal" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "vniac",
    title: "VNIAC v2.2.0",
    subtitle: { vi: "Commercial Minecraft Combat Anti-Cheat", en: "Commercial Minecraft Combat Anti-Cheat" },
    version: "v2.2.0",
    category: "flagship",
    featured: true,
    statusBadge: "Commercial",
    status: { vi: "COMMERCIAL • ALL RIGHTS RESERVED", en: "COMMERCIAL • ALL RIGHTS RESERVED" },
    year: "2026",
    stackTag: "Native Rust #![no_std] • PacketEvents • Zero-GC • Paper / Purpur / Folia",
    stack: [
      "#![no_std] Rust Core",
      "PacketEvents (Java 21+)",
      "Zero-GC Hot Path",
      "Paper / Purpur / Folia",
      "Proprietary License",
    ],
    summary: {
      vi: "Hệ thống Minecraft Combat Anti-Cheat thương mại cho `1.20–1.21.11+` (`Paper / Purpur / Folia`). Vận hành bởi lõi native Rust `#![no_std]`, tầng gói tin PacketEvents và luồng xử lý Zero-GC giữ ổn định `20 TPS` — bản quyền độc quyền All Rights Reserved bởi Bakicode / MADOEZVN.",
      en: "Commercial Minecraft Combat Anti-Cheat engineered for `1.20–1.21.11+` (`Paper / Purpur / Folia`). Powered by a native `#![no_std]` Rust core, PacketEvents, and a Zero-GC hot path delivering rock-solid `20 TPS` — proprietary, All Rights Reserved by Bakicode / MADOEZVN.",
    },
    challenge: {
      vi: "Các giải pháp anti-cheat gom chung Movement và Combat thường gây xung đột trên server đa luồng, tạo áp lực GC khi PvP cường độ cao và dễ bị dịch ngược logic phát hiện trên JVM thuần.",
      en: "Monolithic anti-cheats tightly couple movement and combat engines, causing friction across modern server forks, JVM GC jitter during heavy PvP, and trivial reverse-engineering of detection math.",
    },
    architecture: {
      vi: "Tầng PacketEvents (`Java 21+`) bắt khung gói tin combat bất đồng bộ tôn trọng lịch trình `Paper / Purpur / Folia`, chuyển trực tiếp qua cầu nối FFI/JNI zero-copy sang lõi native Rust `#![no_std]` Zero-GC (không cấp phát heap theo từng gói tin) để thực thi toán học phát hiện và telemetry kiểm toán.",
      en: "A `Java 21+` PacketEvents layer intercepts combat packet frames respecting `Paper / Purpur / Folia` region scheduling, passing compact snapshots across a zero-copy FFI/JNI bridge into a `#![no_std]` Rust native core with zero per-packet heap allocation and deterministic audit telemetry.",
    },
    highlights: {
      vi: [
        "Commercial Minecraft Combat Anti-Cheat hỗ trợ `Paper`, `Purpur` và `Folia` trên `1.20–1.21.11+`.",
        "Lõi native Rust `#![no_std]` + PacketEvents với Zero-GC hot path (0 B cấp phát/packet, giữ ổn định `20 TPS`).",
        "Hệ thống module chuyên sâu: `Reach & Hitbox`, `Aim A–D Forensics`, `Velocity Swept-AABB`, `KillAura / SwitchAura`, `Crystal & Anchor Meta`, `MaceSwap`, `AutoTotem`, `BadCombat`.",
        "Phần mềm thương mại độc quyền — All Rights Reserved by Bakicode / MADOEZVN.",
      ],
      en: [
        "Commercial Minecraft Combat Anti-Cheat supporting `Paper`, `Purpur`, and region-threaded `Folia` on `1.20–1.21.11+`.",
        "Native `#![no_std]` Rust core & PacketEvents (`Java 21+`) with a Zero-GC hot path (zero per-packet allocation, stable `20 TPS`).",
        "Specialized combat suite: `Reach & Hitbox`, `Aim A–D Forensics`, `Velocity Swept-AABB`, `KillAura / SwitchAura`, `Crystal & Anchor Meta`, `MaceSwap`, `AutoTotem`, and `BadCombat`.",
        "Proprietary commercial software — All Rights Reserved by Bakicode / MADOEZVN.",
      ],
    },
    metrics: [
      { label: { vi: "Native Core", en: "Native Core" }, value: "#![no_std] Rust" },
      { label: { vi: "Hot Path", en: "Hot Path" }, value: "Zero-GC · 20 TPS" },
      { label: { vi: "MC Support", en: "MC Support" }, value: "1.20–1.21.11+" },
      { label: { vi: "License", en: "License" }, value: "All Rights Reserved" },
    ],
    schematic: "vniac",
    links: [
      {
        label: { vi: "Watch VNIAC Intro", en: "Watch VNIAC Intro" },
        url: "/vniac-trailer.html",
        primary: true,
        kind: "trailer",
      },
      {
        label: { vi: "Showcase Repo (vniac-web)", en: "Showcase Repo (vniac-web)" },
        url: "https://github.com/taolaadminshopok1/vniac-web",
        kind: "github",
      },
      {
        label: { vi: "bakivfac.info", en: "bakivfac.info" },
        url: "https://bakivfac.info",
        kind: "external",
      },
    ],
  },
  {
    id: "hyperxdld",
    title: "HyperXDLD v7.0 Pro",
    subtitle: { vi: "Windows Network & Latency Suite", en: "Windows Network & Latency Suite" },
    version: "v7.0 Pro",
    category: "flagship",
    featured: true,
    statusBadge: "Shipped",
    status: { vi: "FLAGSHIP • WINDOWS SUITE", en: "FLAGSHIP • WINDOWS SUITE" },
    year: "2026",
    stackTag: "Tauri v2 • Rust • React / TS • WinDivert • SePay / VietQR",
    stack: ["Tauri v2", "Rust", "React / TS", "WinDivert", "Windows DPAPI", "SePay / VietQR"],
    summary: {
      vi: "Bộ công cụ tối ưu độ trễ mạng & hiệu năng chơi game trên Windows, tái kiến trúc toàn diện từ C# WinForms v6.3 sang Tauri v2 + Rust. Tích hợp xử lý gói tin WinDivert, lưu trữ bản quyền Windows DPAPI và Discord shop bot (`bot_shop.py`) qua SePay/VietQR.",
      en: "Windows network-latency and gaming optimization suite re-architected from C# WinForms v6.3 to Tauri v2 + Rust. Integrates WinDivert packet handling, Windows DPAPI license storage, and a Discord shop bot (`bot_shop.py`) powered by SePay/VietQR.",
    },
    challenge: {
      vi: "Phiên bản C# WinForms v6.3 khó mở rộng giao diện hiện đại, cần kiểm soát gói tin mạng Windows ở tầng thấp an toàn hơn và tự động hóa quy trình cấp phát bản quyền nội địa không cần thao tác thủ công.",
      en: "The legacy C# WinForms v6.3 shell constrained modern UI polish while requiring safer low-level Windows packet handling and automated domestic license fulfillment.",
    },
    architecture: {
      vi: "Kiến trúc hai lớp: frontend React/TypeScript nhẹ chạy trong Tauri v2 WebView kết nối IPC có kiểu mạnh tới tầng lõi Rust quản lý WinDivert và Windows DPAPI key vault, đồng bộ trực tiếp với webhook thanh toán SePay/VietQR qua `bot_shop.py`.",
      en: "Dual-layer desktop pipeline: a lean React/TypeScript UI inside Tauri v2 talks over typed IPC to a Rust backend driving WinDivert queues and Windows DPAPI key storage, synchronized with SePay/VietQR webhooks via `bot_shop.py`.",
    },
    highlights: {
      vi: [
        "Tái kiến trúc toàn diện từ C# WinForms v6.3 sang Tauri v2 + Rust.",
        "Xử lý gói tin mạng tầng thấp thông qua driver WinDivert.",
        "Bảo vệ dữ liệu bản quyền cục bộ gắn liền user context bằng Windows DPAPI.",
        "Tự động cấp key qua VietQR/SePay tích hợp cùng Discord shop bot (`bot_shop.py`).",
      ],
      en: [
        "Full re-architecture from C# WinForms v6.3 to Tauri v2 + Rust.",
        "Low-level Windows packet interception powered by WinDivert.",
        "OS-bound local license credential protection using Windows DPAPI.",
        "Automated VietQR/SePay key fulfillment wired into Discord `bot_shop.py`.",
      ],
    },
    metrics: [
      { label: { vi: "Kiến trúc", en: "Runtime" }, value: "Tauri v2 + Rust" },
      { label: { vi: "Tầng gói tin", en: "Packet Layer" }, value: "WinDivert" },
      { label: { vi: "Bảo mật key", en: "Key Vault" }, value: "Win DPAPI" },
      { label: { vi: "Thanh toán", en: "Fulfillment" }, value: "SePay / VietQR" },
    ],
    schematic: "hyperxdld",
    links: [
      {
        label: { vi: "Hồ sơ GitHub", en: "GitHub Profile" },
        url: "https://github.com/taolaadminshopok1",
        primary: true,
        kind: "github",
      },
    ],
  },
  {
    id: "bakifs",
    title: "BakiFs Client",
    subtitle: { vi: "Custom Minecraft Launcher & 3D Wardrobe", en: "Custom Minecraft Launcher & 3D Wardrobe" },
    version: "Multi-Ver",
    category: "flagship",
    statusBadge: "Shipped",
    status: { vi: "FLAGSHIP • 60 3D MODELS", en: "FLAGSHIP • 60 3D MODELS" },
    year: "2026",
    stackTag: "Fabric / Vanilla 1.8.9–1.21.11+ • Next.js • Three.js • Modrinth",
    stack: ["Fabric / Vanilla 1.8.9–1.21.11+", "Next.js", "Three.js", "Modrinth"],
    summary: {
      vi: "Launcher và PvP client tông tối hỗ trợ đa phiên bản, tích hợp kho mod Modrinth và hệ thống tủ đồ 3D gồm 60 model vũ khí/trang phục tùy biến cùng trang showcase tương tác 3D.",
      en: "Dark-themed multi-version Minecraft launcher and PvP client featuring integrated Modrinth discovery, a 60-model custom 3D weapon and cosmetic wardrobe, and an interactive Three.js showcase.",
    },
    challenge: {
      vi: "Người chơi PvP cần chuyển đổi liền mạch giữa nhánh cổ điển 1.8.9 và Fabric 1.21.11+, cài mod nhanh không lỗi phụ thuộc và xem trước trang phục/vũ khí 3D trực quan trước khi dùng.",
      en: "PvP players juggle legacy 1.8.9 profiles alongside modern Fabric 1.21.11+ builds, needing streamlined mod syncing and an interactive way to inspect custom 3D cosmetics.",
    },
    architecture: {
      vi: "Custom Obsidian Launcher kết nối runtime Fabric/Vanilla (1.8.9–1.21.11+), tích hợp Modrinth Sync Engine và registry 60 model 3D dựng trực quan qua Next.js + Three.js.",
      en: "A custom obsidian launcher dispatches Fabric/Vanilla profiles (1.8.9–1.21.11+), backed by a Modrinth sync engine and a 60-model 3D wardrobe registry rendered on Next.js + Three.js.",
    },
    highlights: {
      vi: [
        "Hỗ trợ đa phiên bản từ Minecraft 1.8.9 PvP đến Fabric/Vanilla 1.21.11+.",
        "Tích hợp tìm kiếm và đồng bộ mod từ hệ sinh thái Modrinth.",
        "Xây dựng tủ đồ 3D gồm 60 model vũ khí/trang phục tùy biến cùng trang showcase Three.js.",
      ],
      en: [
        "Multi-version support spanning 1.8.9 PvP through Fabric/Vanilla 1.21.11+.",
        "Integrated Modrinth mod discovery and profile sync.",
        "60 custom 3D weapon & outfit models rendered interactively with Three.js.",
      ],
    },
    metrics: [
      { label: { vi: "Tủ đồ 3D", en: "3D Catalog" }, value: "60 models" },
      { label: { vi: "Dải phiên bản", en: "Versions" }, value: "1.8.9–1.21.11+" },
      { label: { vi: "Kho Mod", en: "Mod Feed" }, value: "Modrinth" },
    ],
    schematic: "bakifs",
    links: [
      {
        label: { vi: "GitHub (@taolaadminshopok1)", en: "GitHub (@taolaadminshopok1)" },
        url: "https://github.com/taolaadminshopok1",
        primary: true,
        kind: "github",
      },
    ],
  },
  {
    id: "titanbooster",
    title: "TITANBOOSTER v4.2",
    subtitle: { vi: "Windows FPS & System Utility", en: "Windows FPS & System Utility" },
    version: "v4.2",
    category: "ecosystem",
    statusBadge: "Shipped",
    status: { vi: "DESKTOP UTILITY", en: "DESKTOP UTILITY" },
    year: "2026",
    stackTag: "Electron • React • Vite • Tailwind CSS",
    stack: ["Electron", "React", "Vite", "Tailwind CSS"],
    summary: {
      vi: "Ứng dụng desktop tối ưu hóa hiệu năng PC Windows và tăng độ ổn định FPS cho hệ sinh thái Minecraft.",
      en: "Windows desktop utility built to optimize PC performance and improve FPS stability across Minecraft setups.",
    },
    challenge: {
      vi: "Nhiều thiết lập Windows mặc định gây giật khung hình trong phiên PvP kéo dài, còn công cụ dòng lệnh rời rạc lại khó sử dụng với người chơi phổ thông.",
      en: "Default Windows presets contribute to uneven frame pacing during long PvP sessions, while scattered CLI tweaks are difficult for everyday players to manage.",
    },
    architecture: {
      vi: "Đóng gói trên Electron + Vite + React với giao diện Tailwind CSS tông tối, gom các cấu hình tối ưu hiệu năng Windows và độ ổn định FPS Minecraft vào một quy trình tập trung.",
      en: "Packaged with Electron, Vite, React, and Tailwind CSS, unifying Windows performance tuning presets and Minecraft FPS stability workflows into one dark desktop shell.",
    },
    highlights: {
      vi: [
        "Giao diện desktop tối hiện đại dựng bằng React + Vite + Tailwind CSS.",
        "Tập trung tối ưu hóa hiệu năng PC Windows cho hệ sinh thái Minecraft.",
        "Hướng đến độ ổn định FPS trong các phiên chơi kéo dài.",
      ],
      en: [
        "Modern dark desktop UI crafted with React, Vite, and Tailwind CSS.",
        "Tailored Windows PC performance tuning workflows for Minecraft.",
        "Designed to maintain steady FPS consistency across extended sessions.",
      ],
    },
    metrics: [
      { label: { vi: "Phiên bản", en: "Release" }, value: "v4.2" },
      { label: { vi: "Nền tảng", en: "Platform" }, value: "Windows" },
      { label: { vi: "UI Stack", en: "UI Stack" }, value: "Electron + Vite" },
    ],
    schematic: "titanbooster",
    links: [
      {
        label: { vi: "GitHub (@taolaadminshopok1)", en: "GitHub (@taolaadminshopok1)" },
        url: "https://github.com/taolaadminshopok1",
        primary: true,
        kind: "github",
      },
    ],
  },
  {
    id: "blogin",
    title: "BLOGIN v3.0.1",
    subtitle: { vi: "Async Vietnamese Auth & 2FA Plugin", en: "Async Vietnamese Auth & 2FA Plugin" },
    version: "v3.0.1",
    category: "security",
    statusBadge: "Open-Source",
    status: { vi: "OPEN-SOURCE • AUTH", en: "OPEN-SOURCE • AUTH" },
    year: "2026",
    stackTag: "Java • Paper / Purpur • TOTP 2FA • Async BCrypt",
    stack: ["Java", "Paper / Purpur", "TOTP 2FA", "Async BCrypt"],
    summary: {
      vi: "Plugin xác thực tài khoản tiếng Việt cho Minecraft 1.20.1–1.21.4 với giao diện GUI, bảo mật 2 lớp TOTP 2FA và băm mật khẩu bất đồng bộ.",
      en: "Open-source Vietnamese authentication plugin for Minecraft 1.20.1–1.21.4 featuring Chest GUI login, AES-GCM encrypted TOTP 2FA, captcha/brute-force protection, and async BCrypt + DB I/O.",
    },
    challenge: {
      vi: "Các plugin đăng nhập đồng bộ dễ làm tụt TPS khi đông người vào cùng lúc, thiếu bảo vệ 2FA hiện đại và giao diện tiếng Việt trực quan cho máy chủ nội địa.",
      en: "Synchronous auth plugins stall the main thread during join bursts and often lack encrypted TOTP 2FA or native Vietnamese GUI flows.",
    },
    architecture: {
      vi: "Tách toàn bộ BCrypt hashing và truy vấn MySQL/SQLite sang thread pool bất đồng bộ. Khóa TOTP 2FA được mã hóa AES-GCM kết hợp captcha và chống brute-force phía server.",
      en: "Offloads BCrypt hashing and MySQL/SQLite I/O onto asynchronous worker pools to preserve server TPS, while protecting TOTP 2FA secrets with AES-GCM encryption, captcha, and brute-force guards.",
    },
    highlights: {
      vi: [
        "Giao diện đăng nhập Chest GUI 100% tiếng Việt hỗ trợ 1.20.1–1.21.4.",
        "Bảo mật 2 lớp TOTP 2FA mã hóa AES-GCM kèm captcha & chống brute-force.",
        "Băm mật khẩu BCrypt và truy vấn MySQL/SQLite hoàn toàn bất đồng bộ.",
      ],
      en: [
        "100% Vietnamese Chest GUI login workflow supporting Minecraft 1.20.1–1.21.4.",
        "AES-GCM encrypted TOTP 2FA combined with captcha and brute-force defense.",
        "Fully asynchronous BCrypt hashing and MySQL/SQLite database I/O.",
      ],
    },
    metrics: [
      { label: { vi: "MC Support", en: "MC Support" }, value: "1.20.1–1.21.4" },
      { label: { vi: "2FA Crypto", en: "2FA Crypto" }, value: "AES-GCM TOTP" },
      { label: { vi: "Hashing", en: "Hashing" }, value: "Async BCrypt" },
    ],
    schematic: "blogin",
    links: [
      {
        label: { vi: "taolaadminshopok1/blogin-plugin", en: "taolaadminshopok1/blogin-plugin" },
        url: "https://github.com/taolaadminshopok1/blogin-plugin",
        primary: true,
        kind: "github",
      },
    ],
  },
  {
    id: "antiespfreecam",
    title: "AntiESPFreecam",
    subtitle: { vi: "Server-Side Occlusion & Raytracing", en: "Server-Side Occlusion & Raytracing" },
    version: "vfesp-plugin",
    category: "security",
    statusBadge: "Open-Source",
    status: { vi: "OPEN-SOURCE • SECURITY", en: "OPEN-SOURCE • SECURITY" },
    year: "2026",
    stackTag: "Java • Packet Occlusion • Voxel Raytracing",
    stack: ["Java", "Packet Occlusion", "Voxel Raytracing"],
    summary: {
      vi: "Plugin chống ESP và Freecam xác thực phía máy chủ sử dụng thuật toán dò tia voxel đa điểm (multi-point voxel raytracing).",
      en: "Zero-GC PacketEvents 2.x Anti-ESP and Anti-Freecam plugin using VarHandle block snapshots, peek-safe multi-point VoxelDDA raytracing, combat grace, and adaptive MSPT throttling.",
    },
    challenge: {
      vi: "Client mod có thể lợi dụng gói tin vị trí thực thể để vẽ hộp ESP xuyên tường hoặc dùng Freecam dò căn cứ mà server thông thường không kiểm tra tầm nhìn thực.",
      en: "Modified clients exploit outbound entity packets to render wallhack ESP boxes or scout hidden bases with Freecam whenever the server omits line-of-sight occlusion.",
    },
    architecture: {
      vi: "Can thiệp PacketEvents 2.x ở phía server dựa trên VarHandle block snapshots, thuật toán multi-point VoxelDDA raytracing an toàn khi ló góc (peek-safe), combat grace và điều tiết MSPT thích ứng.",
      en: "Intercepts PacketEvents 2.x entity packets using VarHandle block snapshots, peek-safe multi-point VoxelDDA raytracing, combat grace windows, and adaptive MSPT throttling.",
    },
    highlights: {
      vi: [
        "Thuật toán dò tia voxel đa điểm (multi-point VoxelDDA) chặn ESP và Freecam.",
        "Đọc snapshot block qua VarHandle hướng Zero-GC trên PacketEvents 2.x.",
        "Cơ chế combat grace và adaptive MSPT throttling cho Paper/Purpur 1.21.11.",
      ],
      en: [
        "Multi-point VoxelDDA raytracing mitigates both entity ESP and freecam scouting.",
        "VarHandle block snapshots engineered for minimal GC on PacketEvents 2.x.",
        "Combat grace windows paired with adaptive MSPT throttling for Paper/Purpur 1.21.11.",
      ],
    },
    metrics: [
      { label: { vi: "Thuật toán", en: "Algorithm" }, value: "VoxelDDA" },
      { label: { vi: "Tầng chặn", en: "Layer" }, value: "PacketEvents 2.x" },
      { label: { vi: "Target", en: "Target" }, value: "Paper 1.21.11" },
    ],
    schematic: "antiesp",
    links: [
      {
        label: { vi: "taolaadminshopok1/vfesp-plugin", en: "taolaadminshopok1/vfesp-plugin" },
        url: "https://github.com/taolaadminshopok1/vfesp-plugin",
        primary: true,
        kind: "github",
      },
    ],
  },
  {
    id: "antixag",
    title: "AntiXag v2026.1.1 & BLagcore",
    subtitle: { vi: "Anti-XRay & Vanilla-Safe Optimization", en: "Anti-XRay & Vanilla-Safe Optimization" },
    version: "v2026.1.1",
    category: "security",
    statusBadge: "Open-Source",
    status: { vi: "OPEN-SOURCE • ANTI-XRAY", en: "OPEN-SOURCE • ANTI-XRAY" },
    year: "2026",
    stackTag: "Java • Spigot / Paper • Anti-XRay • Anti-Lag",
    stack: ["Java", "Spigot / Paper", "Anti-XRay", "Anti-Lag"],
    summary: {
      vi: "Bộ đôi plugin mã nguồn mở chống X-Ray bằng phân nhóm & ngụy trang cụm quặng cùng cơ chế giới hạn thực thể/redstone chống lag giữ nguyên lối chơi Vanilla.",
      en: "Open-source duo combining Anti-XRay & Storage-ESP ore cluster obfuscation (`antixag-plugin`) with Vanilla-preserving entity and redstone anti-lag limits (`BLagcore`).",
    },
    challenge: {
      vi: "Kinh tế SMP dễ bị phá vỡ bởi X-Ray/Storage-ESP, trong khi nhiều plugin chống lag quá mạnh lại làm hỏng cơ chế farm và redstone Vanilla.",
      en: "SMP economies break under X-Ray and Storage-ESP abuse, while overly aggressive lag reducers routinely break legitimate Vanilla farms and redstone contraptions.",
    },
    architecture: {
      vi: "AntiXag phân nhóm và ngụy trang cụm quặng/rương kho ở tầng gói tin trước mod X-Ray và Storage-ESP. BLagcore phối hợp giới hạn mật độ thực thể và xung redstone bảo toàn cơ chế Vanilla.",
      en: "AntiXag groups and obfuscates ore clusters and storage containers at packet level against X-Ray and Storage-ESP, complemented by BLagcore's Vanilla-preserving entity and redstone caps.",
    },
    highlights: {
      vi: [
        "Phân nhóm & ngụy trang cụm quặng chống X-Ray và Storage-ESP.",
        "BLagcore giới hạn thực thể và redstone chống lag nhưng giữ nguyên lối chơi Vanilla.",
        "Mã nguồn mở công khai cho hệ sinh thái Spigot / Paper.",
      ],
      en: [
        "Cluster-based ore obfuscation defending against X-Ray and Storage-ESP.",
        "BLagcore throttles entity and redstone load without altering Vanilla mechanics.",
        "Public open-source utilities for Spigot and Paper servers.",
      ],
    },
    metrics: [
      { label: { vi: "Phiên bản", en: "Release" }, value: "v2026.1.1" },
      { label: { vi: "Bảo vệ", en: "Defense" }, value: "Ore + Storage-ESP" },
      { label: { vi: "Gameplay", en: "Gameplay" }, value: "Vanilla-safe" },
    ],
    schematic: "antixag",
    links: [
      {
        label: { vi: "taolaadminshopok1/antixag-plugin", en: "taolaadminshopok1/antixag-plugin" },
        url: "https://github.com/taolaadminshopok1/antixag-plugin",
        primary: true,
        kind: "github",
      },
    ],
  },
  {
    id: "trollmc",
    title: "TrollMc.Net & Automation Bots",
    subtitle: { vi: "PvP Infrastructure & Discord Ops", en: "PvP Infrastructure & Discord Ops" },
    version: "ETA 04/2027",
    category: "ecosystem",
    statusBadge: "2027 Launch",
    status: { vi: "ROADMAP • 04/2027", en: "ROADMAP • 04/2027" },
    year: "2027",
    stackTag: "Python • discord.py • Server Infra",
    stack: ["Python", "discord.py", "Server Infra"],
    summary: {
      vi: "Hạ tầng máy chủ PvP FFA / SMP (dự kiến ra mắt 04/2027, kế thừa kinh nghiệm vận hành BIKIMC.TOP) cùng hệ thống bot Discord chống raid/nuke, ticket xác minh và quản trị tự động.",
      en: "Planned PvP FFA / SMP server infrastructure (target launch April 2027, building on BIKIMC.TOP ops) alongside custom Python Discord bots for anti-raid/nuke defense, verification tickets, and automated moderation.",
    },
    challenge: {
      vi: "Vận hành cộng đồng PvP/SMP đòi hỏi giảm tối đa rủi ro raid/nuke Discord, tự động hóa xác minh ticket và tích hợp đồng bộ bộ công cụ bảo mật tự phát triển.",
      en: "Running a competitive PvP/SMP community demands resilient Discord anti-raid/nuke protection, automated verification tickets, and cohesive integration of in-house security plugins.",
    },
    architecture: {
      vi: "Kế thừa kinh nghiệm vận hành thực tế từ BIKIMC.TOP, TrollMc.Net kết nối lớp bảo mật máy chủ nội bộ với hệ thống bot `discord.py` phụ trách chống raid/nuke, ticket xác minh và điều phối cộng đồng.",
      en: "Built on lessons from BIKIMC.TOP live ops, TrollMc.Net pairs future PvP FFA / SMP servers with a `discord.py` backbone covering anti-raid/nuke guards and verification tickets.",
    },
    highlights: {
      vi: [
        "Dự kiến ra mắt PvP FFA / SMP vào 04/2027 kế thừa kinh nghiệm vận hành BIKIMC.TOP.",
        "Hệ thống bot Discord chống raid/nuke xây dựng bằng `discord.py`.",
        "Quy trình ticket xác minh và quản trị cộng đồng tự động.",
      ],
      en: [
        "Target April 2027 launch for PvP FFA / SMP grounded in BIKIMC.TOP operations.",
        "Anti-raid/nuke Discord protection bots built with `discord.py`.",
        "Automated verification ticket and moderation workflows.",
      ],
    },
    metrics: [
      { label: { vi: "Mục tiêu", en: "Target" }, value: "04/2027" },
      { label: { vi: "Tiền thân", en: "Heritage" }, value: "BIKIMC.TOP" },
      { label: { vi: "Bot Stack", en: "Automation" }, value: "discord.py" },
    ],
    schematic: "trollmc",
    links: [
      {
        label: { vi: "GitHub (@taolaadminshopok1)", en: "GitHub (@taolaadminshopok1)" },
        url: "https://github.com/taolaadminshopok1",
        primary: true,
        kind: "github",
      },
    ],
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: "m1",
    period: "04–08/2026",
    tag: "FOUNDATION",
    title: {
      vi: "Ra mắt BIKIMC.TOP & BakiVF Anti-Cheat",
      en: "Launched BIKIMC.TOP & BakiVF Anti-Cheat",
    },
    points: {
      vi: [
        "Ra mắt máy chủ BIKIMC.TOP và xây dựng công cụ ScreenShare (`AntiCheckTool / VissAC`).",
        "Thành lập dự án nghiên cứu BakiVF Anti-Cheat.",
      ],
      en: [
        "Launched BIKIMC.TOP and built ScreenShare tooling (`AntiCheckTool / VissAC`).",
        "Founded the BakiVF Anti-Cheat project.",
      ],
    },
  },
  {
    id: "m2",
    period: "09–10/2026",
    tag: "ITERATION",
    title: {
      vi: "Hơn 100 phiên bản BakiVF & BLagcore",
      en: "100+ BakiVF versions & BLagcore",
    },
    points: {
      vi: [
        "Đạt mốc hơn 100 phiên bản BakiVF (v105.38).",
        "Phát triển BLagcore và tự code tiện ích web quét QR di động tối ưu thao tác công việc thực tế.",
      ],
      en: [
        "Passed 100+ iterations on BakiVF (v105.38).",
        "Built BLagcore and a mobile QR-scanning web utility streamlining real-world workflows.",
      ],
    },
  },
  {
    id: "m3",
    period: "11/2026",
    tag: "OPEN-SOURCE",
    title: {
      vi: "Phát hành mã nguồn mở & kho 60 model 3D",
      en: "Open-source trio & 60 3D models",
    },
    points: {
      vi: [
        "Phát hành mã nguồn mở BLOGIN v3.0.1, AntiXag v2026.1.1 và AntiESPFreecam trên GitHub.",
        "Hoàn thiện kho 60 model 3D cho BakiFs Client.",
      ],
      en: [
        "Open-sourced BLOGIN v3.0.1, AntiXag v2026.1.1, and AntiESPFreecam on GitHub.",
        "Completed the 60 custom 3D model wardrobe for BakiFs Client.",
      ],
    },
  },
  {
    id: "m4",
    period: "12/2026",
    tag: "FLAGSHIP",
    title: {
      vi: "HyperXDLD v7.0 Pro & VNIAC v2.2.0",
      en: "HyperXDLD v7.0 Pro & VNIAC v2.2.0",
    },
    points: {
      vi: [
        "Đóng gói HyperXDLD v7.0 Pro (Tauri v2 / Rust / WinDivert).",
        "Phát triển VNIAC v2.2.0 với lõi `#![no_std]` Rust JNI cùng bộ hardening bảo mật nhị phân.",
      ],
      en: [
        "Packaged HyperXDLD v7.0 Pro (Tauri v2 / Rust / WinDivert).",
        "Advanced VNIAC v2.2.0 with a `#![no_std]` Rust JNI core and binary hardening pipeline.",
      ],
    },
  },
  {
    id: "m5",
    period: "2027 ROADMAP",
    tag: "NEXT HORIZON",
    future: true,
    title: {
      vi: "Ra mắt TrollMc.Net & MADOEZVN Lab",
      en: "TrollMc.Net launch & MADOEZVN Lab",
    },
    points: {
      vi: [
        "Ra mắt chính thức TrollMc.Net (dự kiến 04/2027).",
        "Mở rộng hệ sinh thái MADOEZVN Lab và nâng cấp workstation.",
      ],
      en: [
        "Official launch of TrollMc.Net (target 04/2027).",
        "Expand the MADOEZVN Lab ecosystem and upgrade workstation hardware.",
      ],
    },
  },
];

export const PLAYLIST: TrackItem[] = [
  {
    id: "track-1",
    title: "Đừng Làm Trái Tim Anh Đau",
    artist: "Sơn Tùng M-TP",
    duration: "4:39",
    durationSec: 279,
    bpm: 112,
    mood: { vi: "Synth Pop • Late Build", en: "Synth Pop • Late Build" },
    youtubeUrl: "https://www.youtube.com/results?search_query=Dung+Lam+Trai+Tim+Anh+Dau+Son+Tung+M-TP",
    spotifyUrl: "https://open.spotify.com/search/Dung%20Lam%20Trai%20Tim%20Anh%20Dau",
    bars: [0.42, 0.78, 0.55, 0.94, 0.61, 0.85, 0.36, 0.72, 0.88, 0.49, 0.67, 0.91, 0.53, 0.74, 0.4, 0.63],
  },
  {
    id: "track-2",
    title: "APT.",
    artist: "ROSÉ & Bruno Mars",
    duration: "2:49",
    durationSec: 169,
    bpm: 149,
    mood: { vi: "High Tempo • Compile Sprint", en: "High Tempo • Compile Sprint" },
    youtubeUrl: "https://www.youtube.com/results?search_query=APT+ROSE+Bruno+Mars",
    spotifyUrl: "https://open.spotify.com/search/APT.%20ROSE%20Bruno%20Mars",
    bars: [0.85, 0.46, 0.98, 0.72, 0.92, 0.58, 0.81, 0.64, 0.95, 0.43, 0.88, 0.77, 0.62, 0.9, 0.51, 0.83],
  },
  {
    id: "track-3",
    title: "Kim Phút Kim Giờ",
    artist: "HIEUTHUHAI & Hurrykng",
    duration: "4:15",
    durationSec: 255,
    bpm: 96,
    mood: { vi: "Chill R&B • Debug Flow", en: "Chill R&B • Debug Flow" },
    youtubeUrl: "https://www.youtube.com/results?search_query=Kim+Phut+Kim+Gio+HIEUTHUHAI+Hurrykng",
    spotifyUrl: "https://open.spotify.com/search/Kim%20Phut%20Kim%20Gio%20HIEUTHUHAI",
    bars: [0.35, 0.58, 0.71, 0.44, 0.66, 0.52, 0.79, 0.61, 0.47, 0.73, 0.84, 0.56, 0.39, 0.68, 0.48, 0.6],
  },
  {
    id: "track-4",
    title: "Die With A Smile",
    artist: "Lady Gaga & Bruno Mars",
    duration: "4:11",
    durationSec: 251,
    bpm: 105,
    mood: { vi: "Soul Ballad • Deep Focus", en: "Soul Ballad • Deep Focus" },
    youtubeUrl: "https://www.youtube.com/results?search_query=Die+With+A+Smile+Lady+Gaga+Bruno+Mars",
    spotifyUrl: "https://open.spotify.com/search/Die%20With%20A%20Smile%20Lady%20Gaga",
    bars: [0.48, 0.64, 0.83, 0.75, 0.52, 0.91, 0.69, 0.41, 0.77, 0.86, 0.58, 0.45, 0.8, 0.62, 0.54, 0.71],
  },
  {
    id: "track-5",
    title: "Tràn Bộ Nhớ",
    artist: "Dương Domic",
    duration: "2:52",
    durationSec: 172,
    bpm: 118,
    mood: { vi: "Indie Pop • Night Code", en: "Indie Pop • Night Code" },
    youtubeUrl: "https://www.youtube.com/results?search_query=Tran+Bo+Nho+Duong+Domic",
    spotifyUrl: "https://open.spotify.com/search/Tran%20Bo%20Nho%20Duong%20Domic",
    bars: [0.62, 0.44, 0.76, 0.89, 0.53, 0.68, 0.84, 0.39, 0.72, 0.93, 0.6, 0.5, 0.78, 0.46, 0.82, 0.65],
  },
  {
    id: "track-6",
    title: "Từng Quen",
    artist: "Wren Evans",
    duration: "2:55",
    durationSec: 175,
    bpm: 108,
    mood: { vi: "Alt Pop • Ambient Session", en: "Alt Pop • Ambient Session" },
    youtubeUrl: "https://www.youtube.com/results?search_query=Tung+Quen+Wren+Evans",
    spotifyUrl: "https://open.spotify.com/search/Tung%20Quen%20Wren%20Evans",
    bars: [0.55, 0.73, 0.42, 0.68, 0.82, 0.49, 0.63, 0.87, 0.51, 0.66, 0.4, 0.79, 0.7, 0.57, 0.46, 0.74],
  },
];
