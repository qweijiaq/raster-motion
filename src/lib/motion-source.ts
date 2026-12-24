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
    "clone-node-wire": "CloneNodeWireDemo",
    "concept-merge-orb": "ConceptMergeOrbDemo",
    "thread-continue-bar": "ThreadContinueBarDemo",
    "resend-countdown-ring": "ResendCountdownRingDemo",
    "cross-library-bridge": "CrossLibraryBridgeDemo",
    "date-hover-preview": "DateHoverPreviewDemo",
    "density-toggle-grid": "DensityToggleGridDemo",
    "relation-orbit-card": "RelationOrbitCardDemo",
    "diff-context-fold": "DiffContextFoldDemo",
    "draft-autosave-pill": "DraftAutosavePillDemo",
    "draft-link-chips": "DraftLinkChipsDemo",
    "draft-saved-toast": "DraftSavedToastDemo",
    "dual-run-compare": "DualRunCompareDemo",
    "duplicate-card-fork": "DuplicateCardForkDemo",
    "wait-eta-meter": "WaitEtaMeterDemo",
    "evidence-fold-card": "EvidenceFoldCardDemo",
    "evidence-split-view": "EvidenceSplitViewDemo",
    "feed-check-pulse": "FeedCheckPulseDemo",
    "filter-chip-slide": "FilterChipSlideDemo",
    "first-line-lead": "FirstLineLeadDemo",
    "graph-island-cluster": "GraphIslandClusterDemo",
    "guide-pause-pill": "GuidePausePillDemo",
    "history-scope-bar": "HistoryScopeBarDemo",
    "image-batch-stack": "ImageBatchStackDemo",
    "image-inline-insert": "ImageInlineInsertDemo",
    "image-usage-meter": "ImageUsageMeterDemo",
    "impact-confirm-card": "ImpactConfirmCardDemo",
    "eyedropper-sample-lens": "EyedropperSampleLensDemo",
    "inline-evidence-pop": "InlineEvidencePopDemo",
    "intake-queue-line": "IntakeQueueLineDemo",
    "jacket-title-link": "JacketTitleLinkDemo",
    "lead-story-focus": "LeadStoryFocusDemo",
    "line-player-bar": "LinePlayerBarDemo",
    "list-fill-hydrate": "ListFillHydrateDemo",
    "margin-note-dodge": "MarginNoteDodgeDemo",
    "margin-link-beam": "MarginLinkBeamDemo",
    "margin-minimap-peek": "MarginMinimapPeekDemo",
    "margin-shelf-slide": "MarginShelfSlideDemo",
    "search-hit-marks": "SearchHitMarksDemo",
    "storage-split-bar": "StorageSplitBarDemo",
    "merge-nodes-snap": "MergeNodesSnapDemo",
    "model-scope-switch": "ModelScopeSwitchDemo",
    "next-pick-carousel": "NextPickCarouselDemo",
    "graph-node-zoom": "GraphNodeZoomDemo",
    "note-compose-pad": "NoteComposePadDemo",
    "note-import-tray": "NoteImportTrayDemo",
    "footnote-jump-return": "FootnoteJumpReturnDemo",
    "orbit-neighbor-ring": "OrbitNeighborRingDemo",
    "orphan-note-adopt": "OrphanNoteAdoptDemo",
    "outline-fill-sync": "OutlineFillSyncDemo",
    "page-overlay-sheet": "PageOverlaySheetDemo",
    "page-seek-scrubber": "PageSeekScrubberDemo",
    "page-window-shift": "PageWindowShiftDemo",
    "pair-glyph-kern": "PairGlyphKernDemo",
    "paired-paper-compare": "PairedPaperCompareDemo",
    "paper-tone-swatch": "PaperToneSwatchDemo",
    "paragraph-rewrite-diff": "ParagraphRewriteDiffDemo",
    "parallel-claim-cards": "ParallelClaimCardsDemo",
    "parallel-draft-swap": "ParallelDraftSwapDemo",
    "parse-pages-stream": "ParsePagesStreamDemo",
    "path-drill-steps": "PathDrillStepsDemo",
    "path-reverse-flow": "PathReverseFlowDemo",
    "pause-batch-queue": "PauseBatchQueueDemo",
    "popup-origin-spring": "PopupOriginSpringDemo",
    "port-cable-match": "PortCableMatchDemo",
    "poster-format-ratio": "PosterFormatRatioDemo",
    "poster-status-stamp": "PosterStatusStampDemo",
    "preview-expand-tile": "PreviewExpandTileDemo",
    "project-action-strip": "ProjectActionStripDemo",
    "prompt-join-merge": "PromptJoinMergeDemo",
    "proof-focus-dim": "ProofFocusDimDemo",
    "query-range-brush": "QueryRangeBrushDemo",
    "quiet-page-veil": "QuietPageVeilDemo",
    "quiz-answer-reveal": "QuizAnswerRevealDemo",
    "quote-book-pull": "QuoteBookPullDemo",
    "quote-question-flip": "QuoteQuestionFlipDemo",
    "reading-depth-track": "ReadingDepthTrackDemo",
    "reading-desk-spread": "ReadingDeskSpreadDemo",
    "reading-veil-bar": "ReadingVeilBarDemo",
    "flashcard-recall-flip": "FlashcardRecallFlipDemo",
    "cloze-recall-gaps": "ClozeRecallGapsDemo",
    "reference-copy-chip": "ReferenceCopyChipDemo",
    "refresh-proof-stamp": "RefreshProofStampDemo",
    "reply-inline-attach": "ReplyInlineAttachDemo",
    "report-refresh-pulse": "ReportRefreshPulseDemo",
    "report-row-reveal": "ReportRowRevealDemo",
    "diff-resolve-merge": "DiffResolveMergeDemo",
    "caret-draft-restore": "CaretDraftRestoreDemo",
    "restore-lock-seal": "RestoreLockSealDemo",
    "result-return-back": "ResultReturnBackDemo",
    "return-mark-anchor": "ReturnMarkAnchorDemo",
    "review-return-card": "ReviewReturnCardDemo",
    "revision-track-bar": "RevisionTrackBarDemo",
    "sentence-pair-align": "SentencePairAlignDemo",
    "serial-read-chapter": "SerialReadChapterDemo",
    "shelf-flow-row": "ShelfFlowRowDemo",
    "snapshot-roll-film": "SnapshotRollFilmDemo",
    "sort-exit-glide": "SortExitGlideDemo",
    "source-stitch-join": "SourceStitchJoinDemo",
    "split-spine-hinge": "SplitSpineHingeDemo",
    "suggest-join-pill": "SuggestJoinPillDemo",
    "summary-cancel-stop": "SummaryCancelStopDemo",
    "tab-contour-glide": "TabContourGlideDemo",
    "tag-remainder-pill": "TagRemainderPillDemo",
    "task-dock-minimize": "TaskDockMinimizeDemo",
    "then-now-toggle": "ThenNowToggleDemo",
    "thought-card-rise": "ThoughtCardRiseDemo",
    "thread-switch-slide": "ThreadSwitchSlideDemo",
    "toc-anchor-rail": "TocAnchorRailDemo",
    "toc-dedupe-collapse": "TocDedupeCollapseDemo",
    "topic-landing-card": "TopicLandingCardDemo",
    "trace-path-draw": "TracePathDrawDemo",
    "type-history-undo": "TypeHistoryUndoDemo",
    "type-reset-spring": "TypeResetSpringDemo",
    "version-restore-scrub": "VersionRestoreScrubDemo",
    "week-recap-card": "WeekRecapCardDemo",
    "word-wrap-breathe": "WordWrapBreatheDemo",
    "year-bridge-span": "YearBridgeSpanDemo",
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
