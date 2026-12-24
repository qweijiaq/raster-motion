import { editionOrder, isPublished } from "./edition";
import { fieldCases } from "./fields";
import {
  swissRedRailCase,
  vinylCase,
  fanCase,
  yearbookCalendarCase,
  ticketTearCase,
  indexCardsCase,
  focusRingCase,
  dogEarBookmarkCase,
  holdToSealCase,
  magneticDockCase,
  prismDimmerCase,
  flipClockTileCase,
  pullToRefreshCase,
  spatialPillTabsCase,
  cardDeckSwipeCase,
  rotaryKnobCase,
  peelStickerCase,
  rubberToggleCase,
  morphFabCase,
  scrubberBarCase,
  pinPadCase,
  colorSwatchFanCase,
  magneticButtonCase,
  toastStackCase,
  stepperRollerCase,
  accordionSheetsCase,
  spotlightCardCase,
  slideToUnlockCase,
  elasticDrawerCase,
  gaugeMeterCase,
  envelopeSealCase,
  keycapPressCase,
  orbitLoaderCase,
  tactileSelectCase,
  curtainCompareCase,
  waveformScrubCase,
  avatarFanCase,
  bookCoverOpenCase,
  tagOverflowCase,
  passwordShutterCase,
  floatingConfirmCase,
  metricBarsCase,
  splitPaneDragCase,
} from "./studies";
import { baselineRevealCase } from "./baseline-reveal";
import { typographicInversionCase } from "./typographic-inversion";
import { modularExpansionCase } from "./modular-expansion";
import { asymmetricSplitWipeCase } from "./asymmetric-split-wipe";
import { mondaineRhythmCase } from "./mondaine-rhythm";
import { tabularCounterCase } from "./tabular-counter";
import { listToDetailCase } from "./list-to-detail";
import { crosshairGridCase } from "./crosshair-grid";
import { stickyMastheadCase } from "./sticky-masthead";
import type { MotionCase } from "./types";

export const MOTION_CASES: MotionCase[] = [
  ...fieldCases,
  yearbookCalendarCase,
  ticketTearCase,
  indexCardsCase,
  focusRingCase,
  dogEarBookmarkCase,
  holdToSealCase,
  magneticDockCase,
  prismDimmerCase,
  flipClockTileCase,
  pullToRefreshCase,
  spatialPillTabsCase,
  cardDeckSwipeCase,
  rotaryKnobCase,
  peelStickerCase,
  rubberToggleCase,
  morphFabCase,
  scrubberBarCase,
  pinPadCase,
  colorSwatchFanCase,
  magneticButtonCase,
  toastStackCase,
  stepperRollerCase,
  accordionSheetsCase,
  spotlightCardCase,
  slideToUnlockCase,
  elasticDrawerCase,
  gaugeMeterCase,
  envelopeSealCase,
  keycapPressCase,
  orbitLoaderCase,
  tactileSelectCase,
  curtainCompareCase,
  waveformScrubCase,
  avatarFanCase,
  bookCoverOpenCase,
  tagOverflowCase,
  passwordShutterCase,
  floatingConfirmCase,
  metricBarsCase,
  splitPaneDragCase,
  vinylCase,
  swissRedRailCase,
  fanCase,
  baselineRevealCase,
  mondaineRhythmCase,
  asymmetricSplitWipeCase,
  tabularCounterCase,
  modularExpansionCase,
  stickyMastheadCase,
  crosshairGridCase,
  listToDetailCase,
  typographicInversionCase,
];

export function getMotionBySlug(slug: string): MotionCase | undefined {
  return MOTION_CASES.find((c) => c.slug === slug);
}

export const galleryCases = editionOrder.map((slug) => {
  const item = getMotionBySlug(slug);
  if (!item) throw new Error("Unknown gallery item " + slug);
  return item;
});
export const archiveCases = MOTION_CASES.filter(
  (item) => !isPublished(item.slug),
);
export function getAdjacentCases(slug: string) {
  const items = isPublished(slug) ? galleryCases : archiveCases;
  const index = items.findIndex((c) => c.slug === slug),
    total = items.length;
  return {
    prev: items[(index + total - 1) % total],
    next: items[(index + 1) % total],
    index,
    total,
  };
}
export * from "./types";
