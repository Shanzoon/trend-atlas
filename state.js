export const COLLECTION_PAGE_SIZE = 12;

export const state = {
  days: [],
  allItems: [],
  archiveReady: false,
  archiveOnDemand: false,
  archiveLoadState: "idle",
  activeItems: [],
  dailyItem: null,
  detailIndex: 0,
  detailTargetIndex: 0,
  detailScope: "all",
  detailSource: "home",
  collectionScope: "all",
  page: "home",
  homeScrollY: 0,
  archiveScrollY: 0,
  collectionRenderedCount: 0,
  animationFrame: 0,
  folderCoversHydrated: false,
  folderPreviewsHydrated: false,
  motionMetrics: null,
  staticMotionApplied: false,
};

// A legacy owner link carries a complete media URL, not a unique image ID.
export function detailItemForSource(items, src, legacyOrigin, mediaOrigin) {
  if (typeof src !== "string") return undefined;
  const exact = items.find((item) => item.src === src);
  if (exact || !legacyOrigin || !mediaOrigin || !src.startsWith(`${legacyOrigin}/`)) return exact;
  // Preserve the stored object path byte for byte, including any URL escaping.
  const migratedSrc = mediaOrigin + src.slice(legacyOrigin.length);
  return items.find((item) => item.src === migratedSrc);
}

export function nextCollectionPageEnd(renderedCount, totalCount) {
  return Math.min(renderedCount + COLLECTION_PAGE_SIZE, totalCount);
}

export function itemsForScope(scope) {
  if (scope === "all") return state.allItems;
  return state.allItems.filter((item) => item.category === scope);
}
