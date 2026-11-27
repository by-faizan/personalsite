export const MAILTO =
  "mailto:faizanmotionss@gmail.com?subject=Marketing%20website%20inquiry";

export const CTA_INTERACTION =
  "cursor-pointer select-none bg-[#2a7bf4] font-medium text-white transition-[background-color,transform] duration-200 ease-out hover:scale-[1.03] hover:bg-[#428af5] active:scale-[0.97] active:bg-[#0d69f2]";

// Opens the visitor's default mail app with the subject pre-filled.
export const AD_MAILTO = `mailto:faizanmotionss@gmail.com?subject=${encodeURIComponent(
  "Turn my static ad into a motion video ad",
)}`;

export const GRADIENT_BG =
  "linear-gradient(90deg, #cffa9d 0%, #ffc7c8 52%, #9dc2fa 100%)";

export const CTA_GRADIENT =
  "cursor-pointer select-none font-semibold text-[#22272f] transition-[filter,transform] duration-200 ease-out hover:scale-[1.03] hover:brightness-105 active:scale-[0.97] active:brightness-95";

export type WhoIHelp = {
  heading: string;
  audience: string;
  description: string;
};

export const DEFAULT_WHO_I_HELP: WhoIHelp = {
  heading: "Who I help?",
  audience: "Early-Stage SaaS & AI Startups",
  description: "",
};

export type WorkItem = {
  id: string;
  title: string;
  tag: string;
  video: string;
  poster?: string;
};

export type HeroCopy = {
  headline: string;
  subheadline: string;
  cta: string;
  steps: string[];
};

export const DEFAULT_HERO: HeroCopy = {
  headline:
    "Turn your best-performing static ads into motion videos in 72 hours",
  subheadline:
    "Send us a static ad that\u2019s performing. In 72-90 hours, you get a story-based motion version that shows how your product works, not just what it looks like.",
  cta: "Send your AD",
  steps: [
    "Send your best static ad",
    "We write a short script, add voiceover & animate it.",
    "Get your 10 to 20 sec video ad within 72 - 90 hours",
  ],
};

// Used until videos are added in Sanity ("Work (video)"). Files live in
// /public/work and are served from Vercel's CDN with a 1-year immutable cache.
export const DEFAULT_WORK: WorkItem[] = [
  {
    id: "gamma-ai",
    title: "Gamma AI: Presentation Tool",
    tag: "Self-initiated project",
    video: "/work/gamma-ai.v2.mp4",
    poster: "/work/gamma-ai.jpg",
  },
  {
    id: "loom",
    title: "Loom: Screen-Recoding Tool",
    tag: "Self-initiated project",
    video: "/work/loom.v2.mp4",
    poster: "/work/loom.jpg",
  },
];
