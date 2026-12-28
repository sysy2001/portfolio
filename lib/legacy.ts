export const LEGACY_REDIRECTS = {
  project: { to: "/playground/", label: "playground" },
  "solo-pong": { to: "/playground/solo-pong/", label: "Solo Pong" },
  "sketch-booth": { to: "/playground/sketch-booth/", label: "Sketch Booth" },
  readme: { to: "/playground/readme/", label: "README" },
  unlock: { to: "/playground/unlock/", label: "Unlock" },
  "olivias-room": { to: "/playground/olivias-room/", label: "Olivia’s Room" },
  dream: { to: "/playground/dream/", label: "Dream as they are DREAMS" },
  rice: { to: "/playground/rice/", label: "RICE!!" },
  "seeing-sound": { to: "/playground/seeing-sound/", label: "Seeing Sound" },
  clouck: { to: "/playground/clouck/", label: "Clouck" },
  flow: { to: "/playground/flow/", label: "Flow" },
  pancake: { to: "/playground/pancake/", label: "Make your own Pancake" },
} as const;

export type LegacySlug = keyof typeof LEGACY_REDIRECTS;

export function getLegacyRedirect(slug: string) {
  return LEGACY_REDIRECTS[slug as LegacySlug];
}
