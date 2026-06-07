/**
 * All URLs verified (HTTP 200). Replace with your own assets in /public/images/.
 */
export const aestheticImages = {
  heroMain:
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&h=700&fit=crop&q=80&auto=format",
  heroAccent:
    "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=700&h=560&fit=crop&q=80&auto=format",
  heroProfile:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&q=80&auto=format",
  aboutPortrait:
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&h=900&fit=crop&q=80&auto=format",
  aboutWorkspace:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=480&fit=crop&q=80&auto=format",
  skillsBanner:
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=400&fit=crop&q=80&auto=format",
  projects: [
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=680&fit=crop&q=80&auto=format",
    "https://images.unsplash.com/photo-1557683316-973673baf926?w=700&h=520&fit=crop&q=80&auto=format",
    "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=700&h=520&fit=crop&q=80&auto=format",
  ],
  contactBg:
    "https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=900&h=560&fit=crop&q=80&auto=format",
  gallery: [
    "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=500&h=375&fit=crop&q=80&auto=format",
    "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&h=375&fit=crop&q=80&auto=format",
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&h=375&fit=crop&q=80&auto=format",
    "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=375&fit=crop&q=80&auto=format",
  ],
} as const;

/** Local SVG fallbacks — always load even if remote URL fails */
export const imageFallbacks: Record<string, string> = {
  heroMain: "/images/fallback-abstract.svg",
  heroAccent: "/images/fallback-tech.svg",
  heroProfile: "/images/fallback-profile.svg",
  aboutPortrait: "/images/fallback-profile.svg",
  aboutWorkspace: "/images/fallback-workspace.svg",
  skillsBanner: "/images/fallback-code.svg",
  contactBg: "/images/fallback-abstract.svg",
  project: "/images/fallback-project.svg",
  gallery: "/images/fallback-abstract.svg",
};
