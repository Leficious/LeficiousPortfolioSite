import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const routes = [
  {
    path: "/gallery",
    title: "Gallery | Leficious",
    description:
      "Level design, technical design, 3D environment art, character rigging, VFX, and tool development by Lefi (Kevin) Shan.",
    image: "/gallery/thumbnails/water-blossoms.webp",
    imageWidth: 1000,
    imageHeight: 563,
    schemaType: "CollectionPage",
    lang: "en",
  },
  {
    path: "/about",
    title: "About & Contact | Leficious",
    description:
      "About Lefi (Kevin) Shan: MS student in Game Design and Development at USC working across level design, spatial puzzles, combat systems, and 3D production.",
    image: "/social/leficious-og-1200x630.png?v=b05",
    imageWidth: 1200,
    imageHeight: 630,
    schemaType: "ProfilePage",
    lang: "en",
  },
  {
    path: "/projects/remarque",
    title: "Remarque | Leficious",
    description:
      "A narrative tattooing game about tracing stencils, controlling needle speed, and keeping up a conversation with four walk-in guests over a five-day apprenticeship.",
    image: "/projects/remarque/hero-poster.webp",
    imageWidth: 1920,
    imageHeight: 1080,
    schemaType: "CreativeWork",
    lang: "en",
  },
  {
    path: "/projects/still-life",
    title: "Still Life | Leficious",
    description:
      "A surrealist first-person puzzle game where motionless animals act as counterweights, bridges, and gear wedges while household appliances shiver, flee, and lean into your hand for warmth.",
    image: "/projects/still-life/hero-poster.webp",
    imageWidth: 1920,
    imageHeight: 1080,
    schemaType: "CreativeWork",
    lang: "en",
  },
  {
    path: "/projects/an-echo-has-no-shape",
    title: "An Echo Has No Shape | Leficious",
    description:
      "A first-person acoustic exploration and puzzle game built around one unchanging echolocation input across three regions with distinct spatial rules.",
    image: "/projects/an-echo-has-no-shape/hero-poster.webp",
    imageWidth: 1920,
    imageHeight: 1080,
    schemaType: "CreativeWork",
    lang: "en",
  },
  {
    path: "/projects/starshore",
    title: "Starshore | Leficious",
    description:
      "A gameplay prototype connecting character locomotion, abilities, passive targeting, inventory, vendors, and data-driven pickups into one loop.",
    image: "/projects/starshore/design-layout-01.avif",
    imageWidth: 1589,
    imageHeight: 920,
    schemaType: "CreativeWork",
    lang: "en",
  },
  {
    path: "/projects/fallen-valkyrie",
    title: "Fallen Valkyrie | Leficious",
    description:
      "An action-combat prototype centered on weapon-dependent movesets, directional hit reactions, lock-on targeting, and a multiphase boss encounter.",
    image: "/projects/fallen-valkyrie/cover.avif",
    imageWidth: 1715,
    imageHeight: 963,
    schemaType: "CreativeWork",
    lang: "en",
  },
  {
    path: "/projects/sacred-forest",
    title: "Sacred Forest | Leficious",
    description:
      "A stylized forest shrine developed end to end through modeling, procedural materials, foliage, lighting, effects, and engine assembly.",
    image: "/projects/sacred-forest/cover.avif",
    imageWidth: 1715,
    imageHeight: 963,
    schemaType: "CreativeWork",
    lang: "en",
  },
  {
    path: "/zh",
    title: "Leficious | 游戏、关卡与技术设计师",
    description: "单凯飞（Leficious）的个人作品集，涵盖关卡设计、空间解谜、战斗系统、玩法工具与 3D 场景制作。",
    image: "/social/leficious-og-1200x630.png?v=b05",
    imageWidth: 1200,
    imageHeight: 630,
    schemaType: "WebSite",
    lang: "zh-CN",
  },
  {
    path: "/zh/gallery",
    title: "作品集 | Leficious",
    description: "收录 Leficious 的关卡与技术设计、3D、2D、环境、角色、动画与技术美术作品。",
    image: "/gallery/thumbnails/water-blossoms.webp",
    imageWidth: 1000,
    imageHeight: 563,
    schemaType: "CollectionPage",
    lang: "zh-CN",
  },
  {
    path: "/zh/about",
    title: "关于与联系 | Leficious",
    description: "关于单凯飞（Leficious）：专注于游戏设计、关卡与叙事设计以及技术战斗系统，兼具游戏 AI、技术动画与 3D 制作经验。",
    image: "/social/leficious-og-1200x630.png?v=b05",
    imageWidth: 1200,
    imageHeight: 630,
    schemaType: "ProfilePage",
    lang: "zh-CN",
  },
  {
    path: "/zh/projects/remarque",
    title: "Remarque | Leficious",
    description:
      "以五天实习为框架的叙事纹身游戏：贴模板、控速描线，同时与四位推门而入的客人聊完各自的故事。",
    image: "/projects/remarque/hero-poster.webp",
    imageWidth: 1920,
    imageHeight: 1080,
    schemaType: "CreativeWork",
    lang: "zh-CN",
  },
  {
    path: "/zh/projects/still-life",
    title: "静物 | Leficious",
    description:
      "一部超现实第一人称解谜游戏：保持静止无声的动物被当作压力踏板配重、断口桥梁与齿轮止动塞，而家用电器却在暗处发抖、逃跑并依偎你的手心取暖。",
    image: "/projects/still-life/hero-poster.webp",
    imageWidth: 1920,
    imageHeight: 1080,
    schemaType: "CreativeWork",
    lang: "zh-CN",
  },
  {
    path: "/zh/projects/an-echo-has-no-shape",
    title: "回声无形 | Leficious",
    description:
      "第一人称声波探索与解谜游戏，全程固定单一回声按键，通过改变三大区域对声波的反馈规则来推进关卡。",
    image: "/projects/an-echo-has-no-shape/hero-poster.webp",
    imageWidth: 1920,
    imageHeight: 1080,
    schemaType: "CreativeWork",
    lang: "zh-CN",
  },
  {
    path: "/zh/projects/starshore",
    title: "星岸 | Leficious",
    description: "将移动、技能、自动索敌、背包、商店与数据驱动拾取物串联为完整闭环的玩法原型。",
    image: "/projects/starshore/design-layout-01.avif",
    imageWidth: 1589,
    imageHeight: 920,
    schemaType: "CreativeWork",
    lang: "zh-CN",
  },
  {
    path: "/zh/projects/fallen-valkyrie",
    title: "堕落女武神 | Leficious",
    description: "围绕武器差异化招式、方向受击、锁定系统与多阶段 Boss 战构建的动作战斗原型。",
    image: "/projects/fallen-valkyrie/cover.avif",
    imageWidth: 1715,
    imageHeight: 963,
    schemaType: "CreativeWork",
    lang: "zh-CN",
  },
  {
    path: "/zh/projects/sacred-forest",
    title: "圣域森林 | Leficious",
    description: "从建模、程序化材质和植被，到灯光、特效与 Unreal 场景搭建均由我完成的风格化森林神社环境。",
    image: "/projects/sacred-forest/cover.avif",
    imageWidth: 1715,
    imageHeight: 963,
    schemaType: "CreativeWork",
    lang: "zh-CN",
  },
];

const escapeAttribute = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const shell = await readFile("dist/index.html", "utf8");

const personId = "https://leficious.com/#person";
const person = {
  "@type": "Person",
  "@id": personId,
  name: "Lefi (Kevin) Shan",
  alternateName: "Leficious",
  url: "https://leficious.com/",
  jobTitle: "Game, Level & Technical Designer",
  sameAs: ["https://www.linkedin.com/in/leficious/", "https://github.com/Leficious", "https://leficious.itch.io/"],
};
const imageType = (path) => {
  const clean = path.split("?")[0].toLowerCase();
  if (clean.endsWith(".png")) return "image/png";
  if (clean.endsWith(".webp")) return "image/webp";
  if (clean.endsWith(".jpg") || clean.endsWith(".jpeg")) return "image/jpeg";
  return "image/avif";
};

for (const route of routes) {
  const canonical = `https://leficious.com${route.path}`;
  const socialImage = `https://leficious.com${route.image}`;
  const pageData =
    route.schemaType === "CreativeWork"
      ? {
          "@type": "CreativeWork",
          name: route.title.replace(/ \| Leficious$/, ""),
          description: route.description,
          url: canonical,
          image: socialImage,
          creator: { "@id": personId },
        }
      : {
          "@type": route.schemaType,
          name: route.title,
          description: route.description,
          url: canonical,
          image: socialImage,
          author: { "@id": personId },
        };
  const structuredData = { "@context": "https://schema.org", "@graph": [person, pageData] };
  const englishPath = route.path.replace(/^\/zh(?=\/|$)/, "") || "/";
  const chinesePath = englishPath === "/" ? "/zh" : `/zh${englishPath}`;
  const html = shell
    .replace(/<html lang=".*?"/, `<html lang="${route.lang}"`)
    .replace(/<title>.*?<\/title>/, `<title>${route.title}</title>`)
    .replace(
      /<meta name="description" content=".*?"\s*\/?>/,
      `<meta name="description" content="${escapeAttribute(route.description)}" />`,
    )
    .replace(
      /<meta property="og:title" content=".*?"\s*\/?>/,
      `<meta property="og:title" content="${escapeAttribute(route.title)}" />`,
    )
    .replace(
      /<meta property="og:description" content=".*?"\s*\/?>/,
      `<meta property="og:description" content="${escapeAttribute(route.description)}" />`,
    )
    .replace(
      /<meta property="og:url" content=".*?"\s*\/?>/,
      `<meta property="og:url" content="${canonical}" />`,
    )
    .replace(
      /<meta property="og:locale" content=".*?"\s*\/?>/,
      `<meta property="og:locale" content="${route.lang === "zh-CN" ? "zh_CN" : "en_US"}" />`,
    )
    .replace(
      /<meta property="og:image" content=".*?"\s*\/?>/,
      `<meta property="og:image" content="${socialImage}" />`,
    )
    .replace(
      /<meta property="og:image:width" content=".*?"\s*\/?>/,
      `<meta property="og:image:width" content="${route.imageWidth}" />`,
    )
    .replace(
      /<meta property="og:image:height" content=".*?"\s*\/?>/,
      `<meta property="og:image:height" content="${route.imageHeight}" />`,
    )
    .replace(
      /<meta property="og:image:type" content=".*?"\s*\/?>/,
      `<meta property="og:image:type" content="${imageType(route.image)}" />`,
    )
    .replace(
      /<meta name="twitter:title" content=".*?"\s*\/?>/,
      `<meta name="twitter:title" content="${escapeAttribute(route.title)}" />`,
    )
    .replace(
      /<meta name="twitter:description" content=".*?"\s*\/?>/,
      `<meta name="twitter:description" content="${escapeAttribute(route.description)}" />`,
    )
    .replace(
      /<meta name="twitter:image" content=".*?"\s*\/?>/,
      `<meta name="twitter:image" content="${socialImage}" />`,
    )
    .replace(
      /<link rel="canonical" href=".*?"\s*\/?>/,
      `<link rel="canonical" href="${canonical}" />`,
    )
    .replace(
      /<link rel="alternate" hreflang="en" href=".*?"\s*\/?>/,
      `<link rel="alternate" hreflang="en" href="https://leficious.com${englishPath === "/" ? "/" : englishPath}" />`,
    )
    .replace(
      /<link rel="alternate" hreflang="zh-CN" href=".*?"\s*\/?>/,
      `<link rel="alternate" hreflang="zh-CN" href="https://leficious.com${chinesePath}" />`,
    )
    .replace(
      /<link rel="alternate" hreflang="x-default" href=".*?"\s*\/?>/,
      `<link rel="alternate" hreflang="x-default" href="https://leficious.com${englishPath === "/" ? "/" : englishPath}" />`,
    )
    .replace(
      /<script type="application\/ld\+json" data-portfolio-structured-data>.*?<\/script>/,
      `<script type="application/ld+json" data-portfolio-structured-data>${JSON.stringify(structuredData).replaceAll("<", "\\u003c")}</script>`,
    );

  const output = join("dist", route.path.slice(1), "index.html");
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, html);
}

await copyFile("dist/index.html", "dist/404.html");
