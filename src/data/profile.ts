export type Locale = "vi" | "en";

export interface LocalizedText {
  vi: string;
  en: string;
}

export type ProjectCategory = "all" | "flagship" | "security" | "ecosystem";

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
  status: LocalizedText;
  year: string;
  stackTag: string;
  stack: string[];
  summary: LocalizedText;
  architectureOverview: LocalizedText;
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
    kind: "github" | "external";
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
  handle: "Bakicode",
  lab: "MADOEZVN LAB",
  aka: "aka Bakicode // Systems, Protocol & Full-Stack Builder",
  age: 19,
  location: {
    vi: "TP. Hồ Chí Minh, VN",
    en: "Ho Chi Minh City, VN",
  },
  statusBadge: {
    vi: "AVAILABLE FOR COLLABORATION • TP. HỒ CHÍ MINH, VN",
    en: "AVAILABLE FOR COLLABORATION • HO CHI MINH CITY, VN",
  },
  bio: {
    vi: "19 tuổi. Tự thiết kế và xây dựng hệ thống chống gian lận tầng gói tin (Java 21 + Rust JNI), phần mềm tối ưu mạng Windows tầng WinDivert, custom Minecraft client 3D và hạ tầng cộng đồng.",
    en: "19-year-old engineer building packet-level combat anti-cheat systems (Java 21 + Rust JNI), WinDivert Windows network optimizers, custom 3D Minecraft clients, and community infrastructure.",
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
    terminalCopied: { vi: "Đã sao chép dữ liệu terminal", en: "Copied terminal output" },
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
        numeric: 100,
        suffix: "+",
        label: { vi: "Phiên bản Anti-Cheat", en: "Anti-Cheat Iterations" },
        detail: { vi: "BakiVF v105.38 → VNIAC v2.2.0", en: "BakiVF v105.38 → VNIAC v2.2.0" },
      },
      {
        value: "123/123",
        numeric: 123,
        suffix: "/123",
        label: { vi: "Unit Tests Passed", en: "Unit Tests Passed" },
        detail: { vi: "Lõi toán học VNIAC Rust JNI", en: "VNIAC Rust JNI math core" },
      },
      {
        value: "60+",
        numeric: 60,
        suffix: "+",
        label: { vi: "Custom 3D Models", en: "Custom 3D Models" },
        detail: { vi: "Tủ đồ BakiFs Wardrobe", en: "BakiFs Wardrobe catalog" },
      },
      {
        value: "7+",
        numeric: 7,
        suffix: "+",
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
    eyebrow: { vi: "WORKSTATION & ESPORTS", en: "SETUP & COMPETITIVE" },
    title: { vi: "Thiết bị & bộ môn thực chiến", en: "Battle-tested rig & gaming" },
    hardwareTab: { vi: "Phần cứng", en: "Hardware" },
    gamingTab: { vi: "Gaming", en: "Gaming" },
    hardware: [
      {
        slot: "GPU / RIG",
        name: "Custom AMD RX 6600 Rig",
        spec: { vi: "Tối ưu dựng build, kiểm thử 3D & PvP 240Hz+", en: "Tuned for builds, 3D showcases & high-FPS PvP" },
      },
      {
        slot: "KEYBOARD",
        name: "Aula F75",
        spec: { vi: "Leobog Star Vector switches • Layout 75%", en: "Leobog Star Vector switches • 75% gasket" },
      },
      {
        slot: "MOUSE",
        name: "ATK Blazing Sky X1 V2 Ultimate",
        spec: { vi: "Wireless siêu nhẹ • Low-latency polling", en: "Ultralight wireless • Low-latency polling" },
      },
      {
        slot: "MOBILE LAB",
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
        role: "Prime Status",
        note: { vi: "Kỷ luật aim, phản xạ & tinh chỉnh network tick", en: "Aim discipline, timing & network tick tuning" },
      },
      {
        title: "GTA V / FiveM",
        role: "SMF Crew",
        note: { vi: "Trải nghiệm roleplay & vận hành cộng đồng", en: "Roleplay environments & community ops" },
      },
      {
        title: "Garena Delta Force",
        role: "Đại Tá III / Colonel III",
        note: { vi: "Tactical FPS cường độ cao", en: "High-intensity tactical operations" },
      },
    ],
  },
  music: {
    eyebrow: { vi: "CODING ROTATION", en: "CODING ROTATION" },
    title: { vi: "Playlist tập trung", en: "Curated focus deck" },
    playing: { vi: "NOW SPINNING", en: "NOW SPINNING" },
    paused: { vi: "STANDBY", en: "STANDBY" },
    openYoutube: { vi: "Mở YouTube", en: "YouTube" },
    openSpotify: { vi: "Spotify", en: "Spotify" },
    visualNote: {
      vi: "Bộ mô phỏng phổ âm thanh • Liên kết phát ngoài trực tiếp",
      en: "Visual spectrum deck • Direct external playback links",
    },
  },
  projects: {
    eyebrow: { vi: "HỆ SINH THÁI DỰ ÁN", en: "PROJECT CATALOG" },
    title: { vi: "Hệ thống lõi & mã nguồn mở", en: "Flagship systems & open source" },
    subtitle: {
      vi: "Nhấp vào từng thẻ để mở bản vẽ kiến trúc, điểm nhấn kỹ thuật và liên kết kho mã nguồn.",
      en: "Select any module to inspect its architecture overview, engineering notes, and repository links.",
    },
    tabs: [
      { id: "all", label: { vi: "Tất cả", en: "All" } },
      { id: "flagship", label: { vi: "Flagship Systems", en: "Flagship Systems" } },
      { id: "security", label: { vi: "Open-Source Security", en: "Open-Source Security" } },
      { id: "ecosystem", label: { vi: "Ecosystem & Tools", en: "Ecosystem & Tools" } },
    ] as Array<{ id: ProjectCategory; label: LocalizedText }>,
    inspectCaseStudy: { vi: "Xem Case Study", en: "Inspect Case Study" },
    caseStudyLabels: {
      architecture: { vi: "Tổng quan kiến trúc", en: "Architecture Overview" },
      highlights: { vi: "Điểm nhấn kỹ thuật", en: "Engineering Highlights" },
      stack: { vi: "Công nghệ & Runtime", en: "Stack & Runtimes" },
      metrics: { vi: "Thông số chính", en: "Key Specs" },
      links: { vi: "Kho mã nguồn & Liên kết", en: "Source & Links" },
      close: { vi: "Đóng ngăn kéo", en: "Close drawer" },
      schematicLabel: { vi: "SƠ ĐỒ HỆ THỐNG", en: "SYSTEM SCHEMATIC" },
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
      { name: "DPAPI", detail: { vi: "Mã hóa bản quyền cục bộ", en: "OS-bound license encryption" }, icon: "lock" },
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
      { name: "Bytecode Obfuscation", detail: { vi: "Bảo vệ tài sản chống reverse", en: "Anti-tamper binary hardening" }, icon: "shield" },
      { name: "Voxel Raytracing", detail: { vi: "Multi-point DDA occlusion", en: "Multi-point DDA occlusion" }, icon: "crosshair" },
      { name: "TOTP 2FA & BCrypt", detail: { vi: "AES-GCM + Async hashing", en: "AES-GCM + Async hashing" }, icon: "key" },
    ],
  },
  {
    id: "web",
    label: { vi: "Web & Desktop Apps", en: "Web & Desktop Apps" },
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
      vi: "Tự động hóa giao dịch, vận hành CI/CD đa hệ điều hành và hạ tầng cộng đồng.",
      en: "Automated commerce bots, multi-OS CI/CD pipelines, and community ops.",
    },
    items: [
      { name: "Python (discord.py)", detail: { vi: "Shop bot, anti-raid & tickets", en: "Shop bot, anti-raid & tickets" }, icon: "bot" },
      { name: "SePay / VietQR", detail: { vi: "Webhook cấp key tự động", en: "Automated license webhooks" }, icon: "webhook" },
      { name: "GitHub Actions CI/CD", detail: { vi: "Multi-OS Rust JNI builds", en: "Multi-OS Rust JNI builds" }, icon: "workflow" },
      { name: "Linux / Termux", detail: { vi: "Quản trị & test HyperOS", en: "Ops & HyperOS field testing" }, icon: "terminal" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "vniac",
    title: "VNIAC v2.2.0",
    subtitle: { vi: "Combat Anti-Cheat Core", en: "Combat Anti-Cheat Core" },
    version: "v2.2.0",
    category: "flagship",
    featured: true,
    status: { vi: "FLAGSHIP • 123/123 TESTS", en: "FLAGSHIP • 123/123 TESTS" },
    year: "2026",
    stackTag: "Java 21 • #![no_std] Rust JNI • PacketEvents • Folia/Paper",
    stack: ["Java 21", "#![no_std] Rust", "JNI Bridge", "PacketEvents 2.x", "Folia / Paper", "Bytecode Obfuscation", "GitHub Actions Multi-OS"],
    summary: {
      vi: "Hệ thống Combat Anti-Cheat chuyên sâu cho Minecraft 1.20–1.21.11+ tách biệt hoàn toàn khỏi Movement checks. Lõi toán học phát hiện gian lận viết bằng Rust native (`AimA-D`, `CrystalAuraA`, `MaceSwapA`, `ReachA`, `HitboxA`, `AutoClickerA`, `TriggerBotA`), tích hợp bytecode obfuscation, multi-OS GitHub Actions CI và bộ test 123/123 đạt chuẩn.",
      en: "Dedicated Combat Anti-Cheat for Minecraft 1.20–1.21.11+, strictly decoupled from movement checks. Native `#![no_std]` Rust math core (`AimA-D`, `CrystalAuraA`, `MaceSwapA`, `ReachA`, `HitboxA`, `AutoClickerA`, `TriggerBotA`) shipped with bytecode obfuscation, multi-OS CI, and 123/123 passing unit tests.",
    },
    architectureOverview: {
      vi: "Java 21 đảm nhiệm thu thập khung gói tin từ PacketEvents và đồng bộ an toàn theo vùng của Folia/Paper. Mọi phép tính thống kê, phân tích góc quay và va chạm AABB/ray được đóng gói và đẩy qua ranh giới JNI sang thư viện Rust `#![no_std]`, giữ hot-path không gây áp lực GC lên máy chủ.",
      en: "Java 21 captures raw PacketEvents frames and respects Folia/Paper region threading. All statistical detectors, rotation-variance heuristics, and hitbox ray intersections cross a compact JNI boundary into a `#![no_std]` Rust kernel, eliminating GC jitter on high-concurrency combat loops.",
    },
    highlights: {
      vi: [
        "Tập trung tuyệt đối vào combat fidelity: AimA-D, CrystalAuraA, MaceSwapA, ReachA, HitboxA, AutoClickerA, TriggerBotA.",
        "Lõi Rust `#![no_std]` biên dịch chéo Windows / Linux thông qua GitHub Actions Multi-OS CI.",
        "Hoàn thiện quy trình bytecode obfuscation và bộ kiểm thử tự động 123/123 cases.",
        "Kiến trúc tách rời Movement giúp chạy song song mượt mà với các hệ sinh thái server hiện có.",
      ],
      en: [
        "Pure combat focus: AimA-D, CrystalAuraA, MaceSwapA, ReachA, HitboxA, AutoClickerA, and TriggerBotA.",
        "Cross-compiled `#![no_std]` Rust native binaries built via multi-OS GitHub Actions CI.",
        "Hardened with bytecode obfuscation and backed by a 123/123 passing unit test suite.",
        "Cleanly decoupled from movement engines for zero-conflict deployment on Paper, Purpur, and Folia.",
      ],
    },
    metrics: [
      { label: { vi: "Unit Tests", en: "Unit Tests" }, value: "123/123" },
      { label: { vi: "Lõi Native", en: "Native Core" }, value: "#![no_std] Rust" },
      { label: { vi: "MC Support", en: "MC Support" }, value: "1.20–1.21.11+" },
      { label: { vi: "Tiến hóa", en: "Lineage" }, value: "100+ builds" },
    ],
    schematic: "vniac",
    links: [
      {
        label: { vi: "Landing Showcase (vniac-web)", en: "Showcase Repo (vniac-web)" },
        url: "https://github.com/taolaadminshopok1/vniac-web",
        primary: true,
        kind: "github",
      },
      {
        label: { vi: "Tên miền bakivfac.info", en: "bakivfac.info" },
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
    status: { vi: "FLAGSHIP • COMMERCIAL", en: "FLAGSHIP • COMMERCIAL" },
    year: "2026",
    stackTag: "Tauri v2 • Rust • React/TS • WinDivert • SePay/VietQR",
    stack: ["Tauri v2", "Rust", "React / TypeScript", "WinDivert", "Windows DPAPI", "Python (bot_shop.py)", "SePay / VietQR"],
    summary: {
      vi: "Bộ công cụ tối ưu độ trễ mạng & hiệu năng chơi game trên Windows, nâng cấp toàn diện từ C# WinForms v6.3 sang kiến trúc Tauri v2 + Rust. Tích hợp xử lý gói tin WinDivert, lưu trữ bản quyền bảo mật qua Windows DPAPI và hệ thống Discord shop bot (`bot_shop.py`) tự động cấp key qua VietQR/SePay.",
      en: "Windows network-latency and gaming optimization suite fully re-architected from C# WinForms v6.3 to Tauri v2 + Rust. Features low-level WinDivert packet handling, DPAPI-encrypted license storage, and automated VietQR/SePay key fulfillment via `bot_shop.py`.",
    },
    architectureOverview: {
      vi: "Kiến trúc hai lớp: frontend React/TypeScript gọn nhẹ chạy trong WebView2 thông qua Tauri v2 IPC, giao tiếp trực tiếp với tầng dịch vụ Rust nắm quyền điều phối WinDivert và lưu trữ khóa bảo vệ theo tài khoản Windows bằng DPAPI. Quy trình thương mại khép kín nối Webhook SePay/VietQR về Discord bot tự động sinh & phát license.",
      en: "Dual-layer desktop design: a crisp React/TypeScript UI inside Tauri v2 communicates over typed IPC with a privileged Rust core driving WinDivert packet queues and Windows DPAPI secret storage. End-to-end fulfillment connects SePay/VietQR webhooks directly to `bot_shop.py` for instant key issuance.",
    },
    highlights: {
      vi: [
        "Di chuyển kiến trúc hoàn toàn từ C# WinForms v6.3 lên Tauri v2 + Rust nhẹ hơn, phản hồi tức thì.",
        "Can thiệp gói tin mạng tầng driver thông qua WinDivert với kiểm soát an toàn.",
        "Chống sao chép trái phép dữ liệu key cục bộ nhờ Windows DPAPI gắn liền user context.",
        "Tự động hóa thanh toán nội địa VietQR/SePay & phát hành key 24/7 qua `bot_shop.py`.",
      ],
      en: [
        "Re-engineered from C# WinForms v6.3 into a lean, high-responsiveness Tauri v2 + Rust binary.",
        "Driver-level packet control via WinDivert with clean teardown and rule guards.",
        "Local credential and license protection bound to the Windows user profile via DPAPI.",
        "Automated 24/7 domestic VietQR/SePay payment webhook and key delivery via `bot_shop.py`.",
      ],
    },
    metrics: [
      { label: { vi: "Kiến trúc", en: "Runtime" }, value: "Tauri v2 + Rust" },
      { label: { vi: "Driver mạng", en: "Packet Layer" }, value: "WinDivert" },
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
    status: { vi: "FLAGSHIP • 60+ 3D MODELS", en: "FLAGSHIP • 60+ 3D MODELS" },
    year: "2026",
    stackTag: "Fabric/Vanilla 1.8.9–1.21.11+ • Next.js • Three.js • Modrinth",
    stack: ["Fabric / Vanilla", "MC 1.8.9–1.21.11+", "Next.js", "Three.js", "Modrinth API", "3D Wardrobe Pipeline"],
    summary: {
      vi: "Launcher và PvP client tông tối hỗ trợ đa phiên bản, tích hợp kho mod Modrinth và hệ thống tủ đồ 3D gồm 60 model vũ khí/trang phục tùy biến cùng trang showcase tương tác 3D.",
      en: "Dark-themed multi-version Minecraft launcher and PvP client featuring integrated Modrinth discovery, a 60+ custom 3D weapon and cosmetic wardrobe, and an interactive Three.js showcase.",
    },
    architectureOverview: {
      vi: "Kết hợp client runtime tối ưu cho cả nhánh PvP cổ điển (1.8.9) lẫn nhánh hiện đại (Fabric 1.21.11+) với trang web Next.js + Three.js cho phép xoay, kiểm tra texture và xem trước hơn 60 model vũ khí/cosmetic trực tiếp trên trình duyệt.",
      en: "Pairs a streamlined launcher supporting both legacy 1.8.9 PvP and modern Fabric 1.21.11+ profiles with a web-based Next.js + Three.js wardrobe viewer showcasing over 60 bespoke weapon and cosmetic assets.",
    },
    highlights: {
      vi: [
        "Hỗ trợ dải phiên bản rộng từ 1.8.9 PvP cho đến Fabric/Vanilla 1.21.11+.",
        "Tích hợp tìm kiếm & cài đặt mod trực tiếp từ hệ sinh thái Modrinth.",
        "Hệ thống tủ đồ 60+ model 3D vũ khí/trang phục tùy biến và xem trước bằng Three.js.",
      ],
      en: [
        "Seamless profile switching from classic 1.8.9 PvP up to Fabric/Vanilla 1.21.11+.",
        "Native Modrinth repository browsing and streamlined mod installation.",
        "Curated catalog of 60+ custom 3D weapon & outfit models rendered interactively in Three.js.",
      ],
    },
    metrics: [
      { label: { vi: "Tủ đồ 3D", en: "3D Catalog" }, value: "60+ models" },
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
    status: { vi: "DESKTOP UTILITY", en: "DESKTOP UTILITY" },
    year: "2026",
    stackTag: "Electron • React • Vite • Tailwind CSS",
    stack: ["Electron", "React", "Vite", "Tailwind CSS", "Windows Tweaks"],
    summary: {
      vi: "Ứng dụng tối ưu hóa hiệu năng PC Windows và tăng độ ổn định FPS cho hệ sinh thái Minecraft.",
      en: "Windows desktop tuning application built to reduce frame-time spikes and improve FPS consistency across Minecraft setups.",
    },
    architectureOverview: {
      vi: "Đóng gói trên Electron + Vite + React với giao diện Tailwind gọn sạch, gom các cấu hình hệ thống Windows, quản lý bộ nhớ và hồ sơ khởi chạy Minecraft vào một bảng điều khiển nhất quán.",
      en: "Built on Electron, Vite, React, and Tailwind CSS, consolidating Windows performance presets, memory hygiene routines, and Minecraft launch profiles into one unified desktop control surface.",
    },
    highlights: {
      vi: [
        "Giao diện tối hiện đại dựng bằng React + Vite + Tailwind CSS với phản hồi nhanh.",
        "Hồ sơ tinh chỉnh FPS và ổn định frame-time dành riêng cho người chơi Minecraft.",
        "Luồng dọn dẹp và áp dụng preset an toàn, minh bạch trên Windows.",
      ],
      en: [
        "Fast, dark-mode desktop interface built with React, Vite, and Tailwind CSS.",
        "Focused frame-time and FPS stability profiles tailored for Minecraft clients.",
        "Transparent, reversible preset toggles designed for everyday Windows rigs.",
      ],
    },
    metrics: [
      { label: { vi: "Phiên bản", en: "Release" }, value: "v4.2" },
      { label: { vi: "Nền tảng", en: "Platform" }, value: "Windows" },
      { label: { vi: "Frontend", en: "UI Stack" }, value: "Electron + Vite" },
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
    status: { vi: "OPEN-SOURCE • MIT", en: "OPEN-SOURCE • MIT" },
    year: "2026",
    stackTag: "Java • Paper/Purpur • TOTP 2FA • Async BCrypt",
    stack: ["Java", "Paper / Purpur / Spigot", "AES-GCM TOTP 2FA", "Async BCrypt", "MySQL / SQLite", "Chest GUI"],
    summary: {
      vi: "Plugin xác thực tài khoản tiếng Việt cho máy chủ Minecraft 1.20.1–1.21.4 với giao diện GUI, bảo mật hai lớp TOTP 2FA và băm mật khẩu bất đồng bộ.",
      en: "Open-source Vietnamese authentication plugin for Minecraft 1.20.1–1.21.4 featuring Chest GUI login, AES-GCM encrypted TOTP 2FA, captcha/brute-force guards, and fully async BCrypt + database I/O.",
    },
    architectureOverview: {
      vi: "Tách biệt hoàn toàn thao tác BCrypt và truy vấn MySQL/SQLite ra khỏi main server thread để bảo vệ TPS ở mức ổn định. Bí mật TOTP 2FA được mã hóa bằng AES-GCM trước khi lưu trữ.",
      en: "Offloads every BCrypt verification and MySQL/SQLite query to asynchronous worker pools for zero main-thread TPS degradation. TOTP 2FA secrets are encrypted at rest with AES-GCM.",
    },
    highlights: {
      vi: [
        "Giao diện đăng nhập Chest GUI 100% tiếng Việt thân thiện với máy chủ nội địa.",
        "Bảo mật hai lớp TOTP 2FA mã hóa AES-GCM kèm chống brute-force và captcha.",
        "BCrypt và MySQL/SQLite bất đồng bộ hoàn toàn, không làm tụt TPS.",
      ],
      en: [
        "100% Vietnamese Chest GUI login workflow tailored for local community servers.",
        "AES-GCM encrypted TOTP 2FA combined with captcha and brute-force mitigation.",
        "Fully async BCrypt hashing and MySQL/SQLite storage with zero TPS impact.",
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
    status: { vi: "OPEN-SOURCE • SECURITY", en: "OPEN-SOURCE • SECURITY" },
    year: "2026",
    stackTag: "Java • Packet Occlusion • Voxel Raytracing",
    stack: ["Java 21", "PacketEvents 2.x", "VarHandle Snapshots", "Multi-point VoxelDDA", "MSPT Throttling"],
    summary: {
      vi: "Plugin chống ESP và Freecam xác thực phía server sử dụng thuật toán dò tia voxel đa điểm (multi-point voxel raytracing).",
      en: "Zero-GC server-side Anti-ESP and Anti-Freecam plugin powered by PacketEvents 2.x, VarHandle block snapshots, peek-safe multi-point VoxelDDA raytracing, combat grace, and adaptive MSPT throttling.",
    },
    architectureOverview: {
      vi: "Kiểm chứng tầm nhìn thực tế trực tiếp trên server trước khi cho phép gửi gói tin vị trí thực thể. Dựa vào ảnh chụp khối qua VarHandle và thuật toán dò tia VoxelDDA đa điểm an toàn khi ló góc (peek-safe) kèm cơ chế tự hạ tải theo MSPT.",
      en: "Validates true line-of-sight on the server before revealing entity packets to clients. Uses VarHandle block snapshots and peek-safe multi-point VoxelDDA traversal with combat grace windows and adaptive MSPT throttling.",
    },
    highlights: {
      vi: [
        "Dò tia voxel đa điểm (multi-point VoxelDDA) chặn cả ESP thực thể lẫn Freecam soi hầm.",
        "Đọc snapshot block hiệu năng cao qua VarHandle, thiết kế theo hướng Zero-GC.",
        "Cơ chế combat grace chống giật hình khi peek và adaptive MSPT throttling bảo vệ server.",
      ],
      en: [
        "Multi-point VoxelDDA occlusion blocks both entity ESP overlays and freecam scouting.",
        "Lock-free VarHandle block snapshot access engineered for minimal GC pressure.",
        "Peek-safe combat grace windows paired with adaptive MSPT throttling under load.",
      ],
    },
    metrics: [
      { label: { vi: "Thuật toán", en: "Algorithm" }, value: "VoxelDDA" },
      { label: { vi: "Tầng chặn", en: "Layer" }, value: "PacketEvents 2.x" },
      { label: { vi: "MC Target", en: "MC Target" }, value: "Paper 1.21.11" },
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
    subtitle: { vi: "Anti-Xray & Vanilla-Safe Optimization", en: "Anti-Xray & Vanilla-Safe Optimization" },
    version: "v2026.1.1",
    category: "security",
    status: { vi: "OPEN-SOURCE • OPTIMIZATION", en: "OPEN-SOURCE • OPTIMIZATION" },
    year: "2026",
    stackTag: "Java • Spigot/Paper • Optimization",
    stack: ["Java 21", "PacketEvents 2.x", "Paper / Spigot", "Ore Obfuscation", "Entity / Redstone Caps"],
    summary: {
      vi: "Bộ đôi plugin mã nguồn mở chống X-Ray bằng ngụy trang cụm quặng và giới hạn thực thể/redstone chống lag giữ nguyên cơ chế Vanilla.",
      en: "Open-source duo pairing Zero-GC Anti-Xray & Storage-ESP ore cluster obfuscation (`antixag-plugin`) with Vanilla-preserving entity and redstone throttling (`BLagcore`).",
    },
    architectureOverview: {
      vi: "AntiXag can thiệp trực tiếp ở tầng gói tin chunk để ngụy trang quặng và rương kho khỏi mod X-Ray/Storage-ESP. Song song, BLagcore giám sát mật độ thực thể và xung redstone nhằm giảm lag nhưng vẫn bảo toàn hành vi Vanilla của trang trại và PvP.",
      en: "AntiXag rewrites outbound chunk packets to mask exposed ore clusters and storage containers against X-Ray and Storage-ESP clients. BLagcore complements it with targeted entity and redstone limits that keep Vanilla mechanics intact.",
    },
    highlights: {
      vi: [
        "Ngụy trang cụm quặng và chặn Storage-ESP ngay tại tầng gói tin với hướng Zero-GC.",
        "BLagcore giới hạn thực thể & redstone thông minh không phá vỡ cơ chế farm/Vanilla.",
        "Tối ưu gọn nhẹ cho Paper/Purpur/Spigot 1.21.11 chạy production.",
      ],
      en: [
        "Packet-level ore obfuscation and Storage-ESP hiding built for low GC overhead.",
        "BLagcore enforces smart entity & redstone caps without breaking Vanilla mechanics.",
        "Production-ready pairing for Paper, Purpur, and Spigot 1.21.11 nodes.",
      ],
    },
    metrics: [
      { label: { vi: "Phiên bản", en: "Release" }, value: "v2026.1.1" },
      { label: { vi: "Chế độ", en: "Protection" }, value: "Ore + Storage-ESP" },
      { label: { vi: "Gameplay", en: "Compatibility" }, value: "Vanilla-safe" },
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
    status: { vi: "ROADMAP • 04/2027", en: "ROADMAP • 04/2027" },
    year: "2027",
    stackTag: "Python • discord.py • Server Infrastructure",
    stack: ["Python", "discord.py", "Linux Ops", "Anti-Raid / Nuke", "Ticket Systems", "PvP FFA / SMP"],
    summary: {
      vi: "Hạ tầng máy chủ PvP FFA / SMP (kế hoạch ra mắt 04/2027, kế thừa kinh nghiệm vận hành BIKIMC.TOP) cùng hệ thống bot Discord chống raid/nuke, ticket tự động và quản trị cộng đồng.",
      en: "Upcoming PvP FFA / SMP network infrastructure slated for April 2027 (building on BIKIMC.TOP operations), backed by custom Python Discord bots for anti-raid/nuke defense, automated tickets, and community moderation.",
    },
    architectureOverview: {
      vi: "Kế thừa bài học cân tải, bảo mật và trải nghiệm người chơi từ BIKIMC.TOP, TrollMc.Net tích hợp trực tiếp bộ plugin nhà làm (VNIAC, BLOGIN, AntiXag, AntiESPFreecam, BLagcore) cùng lớp tự động hóa Discord viết bằng `discord.py`.",
      en: "Distilling lessons learned from operating BIKIMC.TOP, TrollMc.Net unites the in-house security suite (VNIAC, BLOGIN, AntiXag, AntiESPFreecam, BLagcore) with an automated `discord.py` moderation and ticketing backbone.",
    },
    highlights: {
      vi: [
        "Lộ trình ra mắt PvP FFA / SMP vào 04/2027 trên nền tảng vận hành thực chiến từ BIKIMC.TOP.",
        "Hệ thống bot `discord.py` bảo vệ anti-raid/nuke, kiểm soát phân quyền & cảnh báo tức thì.",
        "Quy trình ticket hỗ trợ và đồng bộ quản trị cộng đồng tự động hóa cao.",
      ],
      en: [
        "Scheduled April 2027 launch for PvP FFA / SMP, informed by BIKIMC.TOP live ops.",
        "Custom `discord.py` bots handling anti-raid/nuke protection and role integrity.",
        "Streamlined automated ticket workflows and staff coordination tooling.",
      ],
    },
    metrics: [
      { label: { vi: "Mục tiêu", en: "Target Launch" }, value: "04/2027" },
      { label: { vi: "Tiền thân", en: "Heritage" }, value: "BIKIMC.TOP" },
      { label: { vi: "Bot Stack", en: "Automation" }, value: "discord.py" },
    ],
    schematic: "trollmc",
    links: [
      {
        label: { vi: "Tham gia Discord (bakicodevn)", en: "Discord: bakicodevn" },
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
      vi: "Khởi chạy BIKIMC.TOP & BakiVF Anti-Cheat",
      en: "Launched BIKIMC.TOP & BakiVF Anti-Cheat",
    },
    points: {
      vi: [
        "Ra mắt máy chủ cộng đồng BIKIMC.TOP và tối ưu trải nghiệm PvP thực tế.",
        "Phát triển công cụ kiểm tra ScreenShare (AntiCheckTool / VissAC).",
        "Khởi tạo dự án nghiên cứu lõi chống gian lận BakiVF Anti-Cheat.",
      ],
      en: [
        "Launched BIKIMC.TOP community network and profiled real-world PvP workloads.",
        "Built ScreenShare inspection tooling (AntiCheckTool / VissAC).",
        "Bootstrapped the BakiVF Anti-Cheat research project.",
      ],
    },
  },
  {
    id: "m2",
    period: "09–10/2026",
    tag: "ITERATION",
    title: {
      vi: "Vượt mốc 100 bản BakiVF & BLagcore",
      en: "100+ BakiVF builds & BLagcore",
    },
    points: {
      vi: [
        "Đạt mốc BakiVF v105.38 sau hơn 100 lần lặp, tinh chỉnh check và kiểm soát false-positive.",
        "Xây dựng BLagcore tối ưu thực thể & redstone giữ nguyên cơ chế Vanilla.",
        "Tự thiết kế tiện ích web quét QR di động phục vụ công việc thực tế.",
      ],
      en: [
        "Crossed BakiVF v105.38 across 100+ iterations tuning combat detection and false-positive floors.",
        "Engineered BLagcore for Vanilla-preserving entity and redstone optimization.",
        "Shipped a custom mobile QR-scanning web utility for real-world workflow needs.",
      ],
    },
  },
  {
    id: "m3",
    period: "11/2026",
    tag: "OPEN-SOURCE",
    title: {
      vi: "Mở mã nguồn bộ ba bảo mật & BakiFs 3D",
      en: "Open-sourced security trio & BakiFs 3D",
    },
    points: {
      vi: [
        "Công bố BLOGIN v3.0.1, AntiXag v2026.1.1 và AntiESPFreecam lên GitHub.",
        "Hoàn thiện hệ thống tủ đồ 60 model 3D tương tác Three.js cho BakiFs Client.",
      ],
      en: [
        "Published BLOGIN v3.0.1, AntiXag v2026.1.1, and AntiESPFreecam on GitHub.",
        "Completed the 60+ custom 3D model wardrobe showcase for BakiFs Client.",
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
        "Đóng gói HyperXDLD v7.0 Pro trên nền Tauri v2 / Rust / WinDivert / DPAPI.",
        "Hoàn thiện VNIAC v2.2.0 với lõi `#![no_std]` Rust JNI vượt 123/123 unit tests.",
      ],
      en: [
        "Packaged HyperXDLD v7.0 Pro on Tauri v2, Rust, WinDivert, and Windows DPAPI.",
        "Shipped VNIAC v2.2.0 with a `#![no_std]` Rust JNI core passing 123/123 unit tests.",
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
        "Khai mở chính thức mạng máy chủ TrollMc.Net (dự kiến 04/2027).",
        "Mở rộng hệ sinh thái MADOEZVN Lab và nâng cấp hạ tầng workstation.",
      ],
      en: [
        "Public launch of TrollMc.Net PvP FFA / SMP network (target 04/2027).",
        "Expand the MADOEZVN Lab toolkit and upgrade dedicated workstation hardware.",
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

export const TERMINAL_TABS = [
  {
    id: "identity",
    label: "identity.json",
    command: "cat ~/madoezvn/identity.json",
  },
  {
    id: "vniac",
    label: "vniac.log",
    command: "cargo test --release --no-default-features",
  },
  {
    id: "net",
    label: "telemetry.sh",
    command: "bakicode --status --region=vn-hcmc",
  },
] as const;
