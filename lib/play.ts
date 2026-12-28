export const KIND_FILTERS = ["all", "web", "games", "physical"] as const;
export const PLAY_VIEWS = ["line", "list"] as const;

export type KindFilter = (typeof KIND_FILTERS)[number];
export type PlayView = (typeof PLAY_VIEWS)[number];

export const DEFAULT_KIND: KindFilter = "all";
export const DEFAULT_VIEW: PlayView = "line";

export function parseKind(value: string | null | undefined): KindFilter {
  return KIND_FILTERS.includes(value as KindFilter)
    ? (value as KindFilter)
    : DEFAULT_KIND;
}

export function parseView(value: string | null | undefined): PlayView {
  return PLAY_VIEWS.includes(value as PlayView) ? (value as PlayView) : DEFAULT_VIEW;
}
