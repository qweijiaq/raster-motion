import { readFile } from "node:fs/promises";
import type { MotionCase } from "./motion-registry";

/**
 * Extract only the CSS rules relevant to a single exported field demo
 * instead of inlining the full 10.7 KB shared stylesheet into every copy.
 */
function extractFieldCss(fullCss: string, slug: string, source: string): string {
  const blocks: string[] = [];
  let i = 0;
  while (i < fullCss.length) {
    while (i < fullCss.length && /\s/.test(fullCss[i])) i++;
    if (i >= fullCss.length) break;
    // Skip comments
    if (fullCss.startsWith("/*", i)) {
      const end = fullCss.indexOf("*/", i + 2);
      if (end < 0) break;
      i = end + 2;
      continue;
    }
    const open = fullCss.indexOf("{", i);
    if (open < 0) break;
    const header = fullCss.slice(i, open).trim();
    let depth = 1;
    let j = open + 1;
    while (j < fullCss.length && depth > 0) {
      if (fullCss[j] === "{") depth++;
      else if (fullCss[j] === "}") depth--;
      j++;
    }
    const body = fullCss.slice(open, j);
    blocks.push(header + " " + body);
    i = j;
  }

  // Collect class tokens, data-folio tokens, and animation names used by this component
  const folios = new Set<string>();
  for (const m of source.matchAll(/data-folio="([^"]+)"/g)) {
    for (const f of m[1].split(/\s+/)) if (f) folios.add(f);
  }

  const kept: string[] = [];
  const keyframes: string[] = [];

  for (const block of blocks) {
    const header = block.slice(0, block.indexOf("{")).trim();
    if (header.startsWith("@keyframes")) {
      keyframes.push(block);
      continue;
    }
    // Always keep base .rm-field & prefers-reduced-motion rules
    if (header.startsWith("@media")) {
      const matchedStudy = header.includes(slug);
      const innerHasGeneric =
        !block.includes("data-study=") &&
        (block.includes(".rm-field") || block.includes("prefers-reduced-motion"));
      if (matchedStudy || innerHasGeneric) kept.push(block);
      continue;
    }
    const studyMatch = header.match(/data-study="([^"]+)"/);
    if (studyMatch) {
      if (studyMatch[1] === slug) kept.push(block);
      continue;
    }
    const folioMatch = [...header.matchAll(/data-folio~="([^"]+)"/g)];
    if (folioMatch.length > 0) {
      if (folioMatch.some((m) => folios.has(m[1]))) kept.push(block);
      continue;
    }
    // Keep generic shared rules that appear in source
    if (
      header.startsWith(".rm-field") ||
      header.startsWith(":root") ||
      header.startsWith("[data-theme") ||
      source.includes(header.replace(/[:.,>+~#\s].*$/, "").replace(/^\./, ""))
    ) {
      // Skip study-specific rules referencing other studies
      if (!header.includes("data-study=") || header.includes(`data-study="${slug}"`)) {
        kept.push(block);
      }
    }
  }

  const joined = kept.join("\n") + "\n" + source;
  for (const kf of keyframes) {
    const nameMatch = kf.match(/^@keyframes\s+([\w-]+)/);
    if (nameMatch && joined.includes(nameMatch[1])) {
      kept.push(kf);
    }
  }

  return kept.join("\n");
}

export async function motionSource(item: MotionCase) {
  const components: Record<string, string> = {
    "yearbook-calendar": "YearbookCalendarDemo",
    "ticket-tear": "TicketTearDemo",
    "index-cards": "IndexCardsDemo",
    "focus-ring": "FocusRingDemo",
    "dog-ear-bookmark": "DogEarBookmarkDemo",
    "hold-to-seal": "HoldToSealDemo",
    "magnetic-dock": "MagneticDockDemo",
    "prism-dimmer": "PrismDimmerDemo",
    "flip-clock-tile": "FlipClockTileDemo",
    "pull-to-refresh": "PullToRefreshDemo",
    "spatial-pill-tabs": "SpatialPillTabsDemo",
    "card-deck-swipe": "CardDeckSwipeDemo",
    "rotary-knob": "RotaryKnobDemo",
    "peel-sticker": "PeelStickerDemo",
    "rubber-toggle": "RubberToggleDemo",
    "morph-fab": "MorphFabDemo",
    "scrubber-bar": "ScrubberBarDemo",
    "pin-pad": "PinPadDemo",
    "color-swatch-fan": "ColorSwatchFanDemo",
    "magnetic-button": "MagneticButtonDemo",
    "toast-stack": "ToastStackDemo",
    "stepper-roller": "StepperRollerDemo",
    "accordion-sheets": "AccordionSheetsDemo",
    "spotlight-card": "SpotlightCardDemo",
    "slide-to-unlock": "SlideToUnlockDemo",
    "elastic-drawer": "ElasticDrawerDemo",
    "gauge-meter": "GaugeMeterDemo",
    "envelope-seal": "EnvelopeSealDemo",
    "keycap-press": "KeycapPressDemo",
    "orbit-loader": "OrbitLoaderDemo",
    "tactile-select": "TactileSelectDemo",
    "curtain-compare": "CurtainCompareDemo",
    "waveform-scrub": "WaveformScrubDemo",
    "avatar-fan": "AvatarFanDemo",
    "book-cover-open": "BookCoverOpenDemo",
    "tag-overflow": "TagOverflowDemo",
    "password-shutter": "PasswordShutterDemo",
    "floating-confirm": "FloatingConfirmDemo",
    "metric-bars": "MetricBarsDemo",
    "split-pane-drag": "SplitPaneDragDemo",
    "undo-list-glide": "UndoListGlideDemo",
    "breadcrumb-trail": "BreadcrumbTrailDemo",
    "radio-detent": "RadioDetentDemo",
    "checkbox-stroke": "CheckboxStrokeDemo",
    "page-turn-nav": "PageTurnNavDemo",
    "option-filter-box": "OptionFilterBoxDemo",
    "tooltip-spring": "TooltipSpringDemo",
    "connection-pill": "ConnectionPillDemo",
    "tool-palette": "ToolPaletteDemo",
    "side-rail-sheet": "SideRailSheetDemo",
    "trend-sparkline": "TrendSparklineDemo",
    "daily-ring-arc": "DailyRingArcDemo",
    "loupe-magnifier": "LoupeMagnifierDemo",
    "frame-stepper": "FrameStepperDemo",
    "loop-lightbox": "LoopLightboxDemo",
    "poster-reel-strip": "PosterReelStripDemo",
    "region-focus-zoom": "RegionFocusZoomDemo",
    "print-grid-select": "PrintGridSelectDemo",
    "canvas-tidy-sort": "CanvasTidySortDemo",
    "mini-player-morph": "MiniPlayerMorphDemo",
    "inline-expand-card": "InlineExpandCardDemo",
    "list-detail-morph": "ListDetailMorphDemo",
    "code-snippet-fold": "CodeSnippetFoldDemo",
    "line-width-measure": "LineWidthMeasureDemo",
    "skeleton-to-article": "SkeletonToArticleDemo",
    "cover-blur-reveal": "CoverBlurRevealDemo",
    "bookmark-fly-in": "BookmarkFlyInDemo",
    "upload-cloud-seal": "UploadCloudSealDemo",
    "retry-progress-bar": "RetryProgressBarDemo",
    "ink-highlight-note": "InkHighlightNoteDemo",
    "month-roller-sheet": "MonthRollerSheetDemo",
    "underline-tab-glide": "UnderlineTabGlideDemo",
    "year-shelf-expand": "YearShelfExpandDemo",
    "vernier-scale-slider": "VernierScaleSliderDemo",
    "priority-filter-exit": "PriorityFilterExitDemo",
    "micro-toggle-wave": "MicroToggleWaveDemo",
    "asset-drop-landing": "AssetDropLandingDemo",
    "action-undo-banner": "ActionUndoBannerDemo",
    "stream-chat-follow": "StreamChatFollowDemo",
    "faq-plus-morph": "FaqPlusMorphDemo",
    "bounded-meter-step": "BoundedMeterStepDemo",
    "sort-order-reorder": "SortOrderReorderDemo",
    "reading-depth-bar": "ReadingDepthBarDemo",
    "conflict-rename-pill": "ConflictRenamePillDemo",
    "async-result-swap": "AsyncResultSwapDemo",
    "reply-insert-glide": "ReplyInsertGlideDemo",
    "command-cursor-glide": "CommandCursorGlideDemo",
    "batch-history-undo": "BatchHistoryUndoDemo",
    "kinetic-grid-morph": "KineticGridMorphDemo",
    "vinyl-sleeve-pull": "VinylSleevePullDemo",
    "contact-fan-deck": "ContactFanDeckDemo",
    "baseline-rise": "BaselineRiseDemo",
    "swiss-rail-clock": "SwissRailClockDemo",
    "split-curtain-wipe": "SplitCurtainWipeDemo",
    "odometer-counter": "OdometerCounterDemo",
    "modular-grid-expand": "ModularGridExpandDemo",
    "masthead-compress": "MastheadCompressDemo",
    "crosshair-snap-grid": "CrosshairSnapGridDemo",
    "type-invert-hover": "TypeInvertHoverDemo",
    "access-gate-pill": "AccessGatePillDemo",
    "accordion-lift-rows": "AccordionLiftRowsDemo",
    "source-chip-intake": "SourceChipIntakeDemo",
    "align-glyph-bar": "AlignGlyphBarDemo",
    "anchor-copy-badge": "AnchorCopyBadgeDemo",
    "approval-queue-flow": "ApprovalQueueFlowDemo",
    "archive-pocket-drop": "ArchivePocketDropDemo",
    "attachment-route-chip": "AttachmentRouteChipDemo",
    "backlink-peek-card": "BacklinkPeekCardDemo",
    "backup-stage-steps": "BackupStageStepsDemo",
    "batch-pick-bar": "BatchPickBarDemo",
    "bind-volumes-stack": "BindVolumesStackDemo",
    "bookmark-fold-tab": "BookmarkFoldTabDemo",
    "branch-tree-expand": "BranchTreeExpandDemo",
    "bridge-line-connect": "BridgeLineConnectDemo",
    "brief-sort-switch": "BriefSortSwitchDemo",
    "budget-threshold-bar": "BudgetThresholdBarDemo",
    "category-slot-create": "CategorySlotCreateDemo",
    "chapter-days-strip": "ChapterDaysStripDemo",
    "character-chain-link": "CharacterChainLinkDemo",
    "chat-dock-corner": "ChatDockCornerDemo",
    "clear-field-sweep": "ClearFieldSweepDemo",
    "vinyl-sleeve": "VinylDemo",
    "photo-fan": "PhotoFanDemo",
    "swiss-red-rail": "SwissRedRailDemo",
  };
  const file =
    item.id.startsWith("F") && /^F[0-9]{3}$/.test(item.id)
      ? "fields/" + item.slug
      : components[item.slug];
  let source = file
    ? await readFile(
        process.cwd() + "/src/components/demos/" + file + ".tsx",
        "utf8",
      )
    : undefined;

  if (source && file?.startsWith("fields/")) {
    if (source.includes('from "../PrintPlate"')) {
      const print = await readFile(
        process.cwd() + "/src/components/demos/PrintPlate.tsx",
        "utf8",
      );
      source =
        source.replace('import { PrintPlate } from "../PrintPlate";', "") +
        "\n" +
        print
          .slice(print.indexOf("export function PrintPlate"))
          .replace("export function", "function");
    }
    if (source.includes('from "../AnimatedValue"')) {
      const anim = await readFile(
        process.cwd() + "/src/components/demos/AnimatedValue.tsx",
        "utf8",
      );
      source =
        source.replace(
          /import\s*\{[^}]*\}\s*from\s*"\.\.\/AnimatedValue";/,
          "",
        ) +
        "\n" +
        anim
          .slice(anim.indexOf("export function useAnimatedNumber"))
          .replace(/export\s+function/g, "function");
    }
    const fullSkin = await readFile(
      process.cwd() + "/src/components/demos/fields/field.css",
      "utf8",
    );
    const trimmedSkin = extractFieldCss(fullSkin, item.slug, source);
    source = source.replace(
      "{/* standalone field skin */}",
      () => "<style>{" + JSON.stringify(trimmedSkin) + "}</style>",
    );
  }
  return source;
}
