// Shanzoon 的公开生产配置。Fork 用户不需要修改或启用此文件。
// 这里不包含令牌或账户凭证。
export const siteConfig = {
  site: {
    title: "shanzoon.com",
    description: "张丰（Shanzoon）的个人主页：在技术、图像与叙事之间，把模糊的想法做成真实的东西。",
    language: "zh-CN",
    signature: "Shanzoon",
    homeLabel: "返回 Shanzoon 首页",
    logo: "/assets/shanzoon-glyph.svg",
    favicon: "/assets/shanzoon-glyph-favicon.svg",
    preconnectOrigins: ["https://media.shanzoon.com"],
  },
  hero: {
    kicker: "张丰 · 个人主页",
    name: "Shanzoon",
    role: "AI Product · Creative Technology · Visual Systems",
    introduction: ["在技术、图像与叙事之间，", "把模糊的想法做成真实的东西。"],
  },
  archive: {
    manifestPath: "/archive.json",
    homeFeature: {
      src: "/assets/shanzoon-home-feature.avif",
      smallSrc: "/assets/shanzoon-home-feature-small.avif",
      originalSrc: "https://media.shanzoon.com/01-Dreamscape/2026-08-11__niche-02.webp",
      title: "Dreamscape 精选",
    },
    legacyMediaOrigin: "https://media.shanzoon.art",
    title: "GENERATIVE ARCHIVE",
    introduction: ["探索生成式图像的边界，", "也决定哪些结果值得成为作品。"],
    categories: [
      { id: "01-Dreamscape", label: "Dreamscape", cover: "https://media.shanzoon.com/01-Dreamscape/2026-08-11__niche-02.webp", preview: "https://media.shanzoon.com/01-Dreamscape/2026-08-11__niche-02.webp" },
      { id: "02-Lens", label: "Lens", cover: "https://media.shanzoon.com/02-Lens/2026-08-07__hottest-01-sleeve-activism.webp", preview: "https://media.shanzoon.com/02-Lens/2026-08-07__hottest-01-sleeve-activism.webp" },
      { id: "03-Ink", label: "Ink", cover: "https://media.shanzoon.com/03-Ink/2026-08-26__illustration-12.webp", preview: "https://media.shanzoon.com/03-Ink/2026-08-26__illustration-12.webp" },
      { id: "04-Persona", label: "Persona", cover: "https://media.shanzoon.com/04-Persona/2026-07-11__character-01.webp", preview: "https://media.shanzoon.com/04-Persona/2026-07-11__character-01.webp" },
    ],
  },
  systems: {
    title: "PERSONAL WORK",
    navLabel: "LOOMICC",
    introduction: ["做给自己用的工具，", "从日常创作里长出来。"],
  },
  holographic: true,
  projects: [
    {
      title: "Loomicc",
      summary: "把生图、筛选、提示词与视觉资产管理收进一个本地工作台。",
      image: { src: "https://media.shanzoon.com/site-assets/project-loomicc-card-v2.webp", width: 1536, height: 1024, alt: "Loomicc 图片生成与视觉资产管理工作台，展示结构化提示词、图片资产库和生成元信息" },
      link: { href: "/loomicc.html", label: "查看项目案例" },
    },
  ],
  contacts: [
    { href: "mailto:zmark4847@gmail.com", label: "zmark4847@gmail.com" },
    { href: "https://github.com/shanzoon", label: "github.com/shanzoon", rel: "me" },
  ],
  publishing: {
    sourceRoot: "../trend-lab",
    bucket: "shanzoon-me-art-image",
    mediaOrigin: "https://media.shanzoon.com",
  },
};
