"use client";
import { isPublished, inSection } from "@/lib/motion-registry/edition";
import { motionNote } from "@/lib/motion-notes";
import { timing } from "@/lib/motion-timing";

import React, { useMemo, useState } from "react";
import { editorialOrder } from "@/lib/motion-registry/featured";
import { categories } from "@/lib/motion-registry";
import { Bookmark, useLibrary } from "@/components/home/Library";
import Link from "next/link";
import {
  getAdjacentCases,
  getMotionBySlug,
  type DeliveryScope,
} from "@/lib/motion-registry";
import { getDefaultParams } from "@/lib/url-state";
import type { MotionParams } from "@/lib/motion-registry/types";
import { Slider } from "@/components/ui/Slider";
import { useAnimatedNumber } from "@/components/demos/AnimatedValue";
import { usePreferences } from "@/lib/preferences";

import { TabLine } from "@/components/ui/TabLine";

import {
  GuideButton,
  GuidedStage,
  useGuides,
} from "@/components/demos/GuidedStage";

export function MotionDetailView(props: {
  slug: string;
  source?: string;
  panel?: {
    order: string[];
    format: "code" | "prompt" | "css";
    setFormat: (val: "code" | "prompt" | "css") => void;
    expand: boolean;
    onExpand: (open: boolean) => void;
    close: () => void;
    select: (slug: string) => void;
  };
}) {
  const { lang } = usePreferences();
  if (!getMotionBySlug(props.slug)) {
    return (
      <main className="frame detail pt-12 pb-16">
        <p>{lang === "zh" ? "未找到该组件。" : "Pattern not found."}</p>
        <Link href="/">{lang === "zh" ? "← 返回组件库" : "← Back to library"}</Link>
      </main>
    );
  }
  return <MotionDetailContent {...props} />;
}

function MotionDetailContent({
  slug,
  source,
  panel,
}: {
  slug: string;
  source?: string;
  panel?: {
    order: string[];
    format: "code" | "prompt" | "css";
    setFormat: (val: "code" | "prompt" | "css") => void;
    expand: boolean;
    onExpand: (open: boolean) => void;
    close: () => void;
    select: (slug: string) => void;
  };
}) {
  const lib = useLibrary();
  const motionCase = getMotionBySlug(slug)!;
  const { lang, reducedMotion } = usePreferences();

  const guides = useGuides(reducedMotion, slug + "-" + lang, true);
  const { prev, next, index, total } = getAdjacentCases(slug);
  const current = panel?.order.indexOf(slug) ?? index;
  const choose = (step: number) => {
    if (panel)
      panel.select(
        panel.order[(current + step + panel.order.length) % panel.order.length],
      );
  };
  const defaultParams = useMemo(
    () => getDefaultParams(motionCase),
    [motionCase],
  );
  const [params, setParams] = useState<MotionParams>(defaultParams);
  React.useEffect(() => {
    setParams(defaultParams);
  }, [defaultParams]);
  const primaryParam =
    motionCase.params.find((p) => p.key === "duration") ?? motionCase.params[0];
  const primaryValue = primaryParam
    ? Number(params[primaryParam.key] ?? primaryParam.defaultValue)
    : 0;
  const primaryModified =
    !!primaryParam && primaryValue !== primaryParam.defaultValue;

  const [sceneId, setSceneId] = useState(motionCase.scenes[0].id);

  // Share a reproducible fixture, never the visitor's input or selected file.
  React.useLayoutEffect(() => {
    if (panel) return;
    const restore = () => {
      const id = new URL(location.href).searchParams.get("scene");
      setSceneId(
        motionCase.scenes.find((s) => s.id === id)?.id ??
          motionCase.scenes[0].id,
      );
    };
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [motionCase, !!panel]);

  function sceneUrl(url: URL, id: string) {
    if (id === motionCase.scenes[0].id) url.searchParams.delete("scene");
    else url.searchParams.set("scene", id);
    return url.href;
  }
  const [compare, setCompare] = useState(false);
  const [variant, setVariant] = useState<"instant" | "linear" | "design">(
    "design",
  );
  const duration = Number(params.duration) || 360;
  const shownDuration = Math.round(
    useAnimatedNumber(duration, reducedMotion ? 0 : 180),
  );
  const note = motionNote(slug, lang, duration);
  const canCompare =
    (!!primaryParam || !!note || editorialOrder.includes(slug)) && !reducedMotion;
  const zh = lang === "zh";
  const [shared, share] = useState("");
  const label =
    (
      {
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
        "spiral-notebook-flip": "SpiralNotebookFlipDemo",
        "wax-seal-press": "WaxSealPressDemo",
        "polaroid-develop": "PolaroidDevelopDemo",
        "sticky-note-curl": "StickyNoteCurlDemo",
        "folder-tab-drawer": "FolderTabDrawerDemo",
        "clip-binder-clamp": "ClipBinderClampDemo",
        "rubber-stamp-ink": "RubberStampInkDemo",
        "origami-card-unfold": "OrigamiCardUnfoldDemo",
        "paper-shredder-confirm": "PaperShredderConfirmDemo",
        "bookmark-ribbon-pull": "BookmarkRibbonPullDemo",
        "vernier-caliper-measure": "VernierCaliperMeasureDemo",
        "metronome-pendulum": "MetronomePendulumDemo",
        "combination-lock-dial": "CombinationLockDialDemo",
        "camera-aperture-iris": "CameraApertureIrisDemo",
        "chronograph-stopwatch": "ChronographStopwatchDemo",
        "spirit-level-bubble": "SpiritLevelBubbleDemo",
        "compass-needle-orient": "CompassNeedleOrientDemo",
        "spring-scale-weigh": "SpringScaleWeighDemo",
        "slide-rule-calc": "SlideRuleCalcDemo",
        "barometer-needle-tap": "BarometerNeedleTapDemo",
        "cassette-tape-deck": "CassetteTapeDeckDemo",
        "mixer-fader-bank": "MixerFaderBankDemo",
        "synth-patch-cables": "SynthPatchCablesDemo",
        "film-strip-advance": "FilmStripAdvanceDemo",
        "eq-curve-sculpt": "EqCurveSculptDemo",
        "projector-slide-carousel": "ProjectorSlideCarouselDemo",
        "turntable-tonearm": "TurntableTonearmDemo",
        "dimmer-lamp-pull": "DimmerLampPullDemo",
        "loupe-rgb-subpixel": "LoupeRgbSubpixelDemo",
        "cinema-clapboard-snap": "CinemaClapboardSnapDemo",
        "credit-card-flip-3d": "CreditCardFlip3dDemo",
        "otp-magnetic-slots": "OtpMagneticSlotsDemo",
        "range-price-histogram": "RangePriceHistogramDemo",
        "time-wheel-drum": "TimeWheelDrumDemo",
        "color-wheel-loupe": "ColorWheelLoupeDemo",
        "star-rating-burst": "StarRatingBurstDemo",
        "emoji-reaction-dock": "EmojiReactionDockDemo",
        "tag-composer-chips": "TagComposerChipsDemo",
        "voice-memo-hold": "VoiceMemoHoldDemo",
        "signature-ink-pad": "SignatureInkPadDemo",
        "dynamic-island-morph": "DynamicIslandMorphDemo",
        "radial-pie-menu": "RadialPieMenuDemo",
        "bento-tile-expand": "BentoTileExpandDemo",
        "floating-compass-toc": "FloatingCompassTocDemo",
        "kanban-card-lift": "KanbanCardLiftDemo",
        "split-flap-board": "SplitFlapBoardDemo",
        "hourglass-sand-timer": "HourglassSandTimerDemo",
        "battery-charge-liquid": "BatteryChargeLiquidDemo",
        "weather-sky-window": "WeatherSkyWindowDemo",
        "checkout-bag-seal": "CheckoutBagSealDemo",
        "architect-blueprint-fold": "ArchitectBlueprintFoldDemo",
        "letterpress-block-press": "LetterpressBlockPressDemo",
        "pantone-fan-spread": "PantoneFanSpreadDemo",
        "drafting-compass-arc": "DraftingCompassArcDemo",
        "paper-guillotine-trim": "PaperGuillotineTrimDemo",
        "registration-mark-align": "RegistrationMarkAlignDemo",
        "book-spine-shelf": "BookSpineShelfDemo",
        "louvre-blinds-tilt": "LouvreBlindsTiltDemo",
        "drafting-scale-zoom": "DraftingScaleZoomDemo",
        "stamp-perforation-sheet": "StampPerforationSheetDemo",
        "toggle-rocker-switch": "ToggleRockerSwitchDemo",
        "dip-switch-bank": "DipSwitchBankDemo",
        "detent-gear-wheel": "DetentGearWheelDemo",
        "push-button-latch": "PushButtonLatchDemo",
        "analog-vu-needle": "AnalogVuNeedleDemo",
        "precision-jog-shuttle": "PrecisionJogShuttleDemo",
        "micro-joystick-pad": "MicroJoystickPadDemo",
        "piano-key-chord": "PianoKeyChordDemo",
        "thermostat-ring-dial": "ThermostatRingDialDemo",
        "safety-cover-switch": "SafetyCoverSwitchDemo",
        "copy-code-morph": "CopyCodeMorphDemo",
        "like-heart-orbit": "LikeHeartOrbitDemo",
        "pill-counter-badge": "PillCounterBadgeDemo",
        "search-shortcut-bar": "SearchShortcutBarDemo",
        "avatar-presence-ring": "AvatarPresenceRingDemo",
        "file-upload-ring": "FileUploadRingDemo",
        "pricing-cycle-flip": "PricingCycleFlipDemo",
        "theme-sun-moon-morph": "ThemeSunMoonMorphDemo",
        "notification-bell-ring": "NotificationBellRingDemo",
        "download-arrow-tray": "DownloadArrowTrayDemo",
        "card-peek-fan": "CardPeekFanDemo",
        "drawer-sheet-detent": "DrawerSheetDetentDemo",
        "sparkline-hover-dot": "SparklineHoverDotDemo",
        "donut-segment-focus": "DonutSegmentFocusDemo",
        "heatmap-cell-wave": "HeatmapCellWaveDemo",
        "timeline-milestone-rail": "TimelineMilestoneRailDemo",
        "split-compare-bars": "SplitCompareBarsDemo",
        "masonry-filter-reflow": "MasonryFilterReflowDemo",
        "carousel-dot-morph": "CarouselDotMorphDemo",
        "tooltip-arrow-slide": "TooltipArrowSlideDemo",
        "pendulum-cradle-balls": "PendulumCradleBallsDemo",
        "water-ripple-ring": "WaterRippleRingDemo",
        "elevator-floor-roll": "ElevatorFloorRollDemo",
        "traffic-signal-cycle": "TrafficSignalCycleDemo",
        "compass-rose-tilt": "CompassRoseTiltDemo",
        "magnet-paperclips-pull": "MagnetPaperclipsPullDemo",
        "domino-chain-fall": "DominoChainFallDemo",
        "abacus-bead-slide": "AbacusBeadSlideDemo",
        "prism-beam-split": "PrismBeamSplitDemo",
        "paper-plane-launch": "PaperPlaneLaunchDemo",
        "metro-map-pin": "MetroMapPinDemo",
        "aperture-stop-ring": "ApertureStopRingDemo",
        "type-specimen-pair": "TypeSpecimenPairDemo",
        "envelope-wax-lift": "EnvelopeWaxLiftDemo",
        "compass-rose-north": "CompassRoseNorthDemo",
        "grid-module-snap": "GridModuleSnapDemo",
        "receipt-print-tear": "ReceiptPrintTearDemo",
        "loupe-zoom-slide": "LoupeZoomSlideDemo",
        "binder-clip-clamp": "BinderClipClampDemo",
        "color-chip-fan": "ColorChipFanDemo",
        "vernier-zero-slide": "VernierZeroSlideDemo",
        "metronome-arm-tick": "MetronomeArmTickDemo",
        "type-kerning-pair": "TypeKerningPairDemo",
        "ledger-tab-flip": "LedgerTabFlipDemo",
        "gauge-pressure-bar": "GaugePressureBarDemo",
        "slide-projector-tray": "SlideProjectorTrayDemo",
        "ink-roller-coat": "InkRollerCoatDemo",
        "dial-safe-tumbler": "DialSafeTumblerDemo",
        "ruler-cm-inch-flip": "RulerCmInchFlipDemo",
        "film-frame-counter": "FilmFrameCounterDemo",
      } as Record<string, string>
    )[slug] ?? "Field";
  async function link() {
    const url = sceneUrl(new URL("/motion/" + slug, location.origin), sceneId);
    try {
      await navigator.clipboard.writeText(url);
      share(zh ? "已复制链接" : "Link copied");
      setTimeout(() => share(""), 1600);
    } catch {
      share(url);
    }
  }

  const [slowMo, setSlowMo] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [scrollResetSignal, setScrollResetSignal] = useState(0);

  const [local, localSet] = useState<"prompt" | "code" | "css">("code");
  const savedMode = panel?.format ?? local;
  const deliveryMode = savedMode === "css" && !note ? "code" : savedMode;
  const setDeliveryMode = panel?.setFormat ?? localSet;

  const [scope, setScope] = useState<DeliveryScope>("motion-only");
  const [copied, setCopied] = useState(false);

  const [expanded, expand] = useState(false);
  const showOutput = panel?.expand ?? expanded;
  const setShowOutput = panel?.onExpand ?? expand;
  const [remote, setRemote] = useState(source);
  const media = remote?.includes("/plates/") ? "assets-" + slug : "";
  const [failed, fail] = useState(false);
  const [attempt, retry] = useState(0);
  React.useEffect(() => {
    if (!panel) return;
    const abort = new AbortController();
    fetch("/source/" + slug, { signal: abort.signal })
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((data) => setRemote(data.source))
      .catch(() => {
        if (!abort.signal.aborted) fail(true);
      });
    return () => abort.abort();
  }, [slug, attempt, !!panel]);
  const loading = !!panel && deliveryMode === "code" && remote === undefined;
  const [copyError, setCopyError] = useState(false);
  const speedScale = slowMo ? 0.4 : 1;

  const output = useMemo(() => {
    if (deliveryMode === "prompt")
      return motionCase.buildPrompt({ lang, scope, params, sceneId });
    if (deliveryMode === "css") return note?.css ?? "";
    if (loading) return "";
    const code = motionCase.buildCode({
      lang,
      scope,
      params,
      source: remote,
      sceneId,
    });
    return code.trimEnd();
  }, [
    deliveryMode,
    lang,
    scope,
    remote,
    params,
    motionCase,
    sceneId,
    loading,
    note?.css,
  ]);
  const confirmation = React.useRef<number | undefined>(undefined);
  const copyAttempt = React.useRef(0);
  const codeBlock = React.useRef<HTMLPreElement>(null);
  React.useEffect(() => {
    if (copyError && showOutput && codeBlock.current) {
      codeBlock.current.focus({ preventScroll: true });
      window.getSelection()?.selectAllChildren(codeBlock.current);
    }
  }, [copyError, showOutput]);
  React.useEffect(() => {
    setCopied(false);
    setCopyError(false);
    return () => {
      copyAttempt.current++;
      window.clearTimeout(confirmation.current);
    };
  }, [output]);
  const handleCopy = async () => {
    if (loading) return;
    const request = ++copyAttempt.current;
    window.clearTimeout(confirmation.current);
    try {
      setCopyError(false);
      await navigator.clipboard.writeText(output);
      if (request !== copyAttempt.current) return;
      setCopied(true);
      confirmation.current = window.setTimeout(
        () => setCopied(false),
        timing.confirmation,
      );
    } catch {
      if (request !== copyAttempt.current) return;
      setShowOutput(true);
      setCopyError(true);
      setCopied(false);
    }
  };

  return (
    <main
      ref={guides.root}
      className="frame detail pt-4 pb-16"
      onPointerDownCapture={(e) => {
        if (!(e.target as HTMLElement).closest(".guide-button,.stage"))
          guides.take(slug, true);
      }}
      onKeyDownCapture={(e) => {
        if (!(e.target as HTMLElement).closest(".guide-button,.stage"))
          guides.take(slug, true);
      }}
    >
      {panel ? (
        <nav className="sheet-nav">
          <button
            className="sheet-close"
            aria-label={lang === "zh" ? "关闭详情" : "Close details"}
            onClick={panel.close}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden
            >
              <path d="M4 4l12 12M4 16L16 4" />
            </svg>
          </button>
          <div>
            <button
              disabled={panel.order.length < 2}
              onClick={() => choose(-1)}
            >
              ← {lang === "zh" ? "上一个" : "Previous"}
            </button>
            <span>
              {current + 1} / {panel.order.length}
            </span>
            <button disabled={panel.order.length < 2} onClick={() => choose(1)}>
              {lang === "zh" ? "下一个" : "Next"} →
            </button>
          </div>
        </nav>
      ) : (
        <nav
          aria-label="Case navigation"
          className="flex items-center justify-between gap-4 pb-6 text-[13px]"
        >
          <Link
            href={(isPublished(slug) ? "/" : "/collection") + "#show-" + slug}
            onClick={() => {
              if (lib.only && !lib.saved.includes(slug)) lib.setOnly(false);
              if (lib.filter !== "all" && !inSection(slug, lib.filter))
                lib.setFilter("all");

              if (lib.query && lib.origin !== slug) lib.setQuery("");
            }}
            className="inline-flex items-center gap-1.5 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] no-underline transition-colors"
          >
            <span aria-hidden="true">←</span>
            {lang === "zh" ? "返回组件库" : "Back to library"}
          </Link>

          <div className="flex items-center gap-5 font-mono-tabular text-[12px] text-[var(--ink-secondary)]">
            <Link
              href={`/motion/${prev.slug}`}
              className="text-[var(--ink-primary)] no-underline hover:text-[var(--accent-swiss)] transition-colors"
            >
              ← {lang === "zh" ? "上一个" : "Prev"}
            </Link>
            <span>
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <Link
              href={`/motion/${next.slug}`}
              className="text-[var(--ink-primary)] no-underline hover:text-[var(--accent-swiss)] transition-colors"
            >
              {lang === "zh" ? "下一个" : "Next"} →
            </Link>
          </div>
        </nav>
      )}

      {/* Clean Golden Split: Left 7 cols big stage, Right 5 cols concise take-away */}
      <div className="detail-grid grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Dominant Pure Stage */}
        <section
          className="lg:col-span-7 space-y-4"
          data-variant={canCompare && compare ? variant : "design"}
        >
          <GuidedStage
            control={guides}
            key={slug}
            slug={motionCase.slug}
            lang={lang}
            sceneId={sceneId}
            params={params}
            speedScale={speedScale}
            replayKey={replayKey}
            reducedMotion={reducedMotion}
            variant={canCompare && compare ? variant : "design"}
            resetSignal={scrollResetSignal}
          />

          {/* Minimal single-line control bar underneath stage */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <TabLine
              ariaLabel={lang === "zh" ? "切换场景" : "Scene"}
              value={sceneId}
              onChange={(id) => {
                guides.stop(slug);
                share("");
                setSceneId(id);
                if (!panel)
                  history.replaceState(
                    history.state,
                    "",
                    sceneUrl(new URL(location.href), id),
                  );
              }}
              options={motionCase.scenes.map((s) => ({
                value: s.id,
                label: s.label[lang],
              }))}
            />

            <div className="flex items-center gap-4 text-[12.5px]">
              {canCompare && (
                <button
                  type="button"
                  aria-pressed={compare}
                  className="compare-trigger"
                  onClick={() => {
                    setCompare(!compare);
                    setVariant("design");
                    guides.stop(slug);
                  }}
                >
                  {lang === "zh"
                    ? compare
                      ? "结束对比"
                      : "动效对比"
                    : compare
                      ? "Done"
                      : "Compare"}
                </button>
              )}
              <GuideButton
                disabled={reducedMotion}
                zh={lang === "zh"}
                running={guides.active.has(slug)}
                onClick={() => guides.play(slug)}
              />
              {motionCase.driver === "scroll" ? (
                <button
                  type="button"
                  onClick={() => setScrollResetSignal((c) => c + 1)}
                  className="bg-transparent border-0 p-0 cursor-pointer text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
                >
                  ↻ {lang === "zh" ? "回到顶部" : "Top"}
                </button>
              ) : (
                <button
                  type="button"
                  disabled={reducedMotion}
                  aria-pressed={slowMo}
                  onClick={() => {
                    setSlowMo((v) => !v);
                    setReplayKey((c) => c + 1);
                  }}
                  className={`bg-transparent border-0 p-0 cursor-pointer font-mono-tabular transition-colors ${
                    slowMo
                      ? "text-[var(--accent-swiss)] font-semibold"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {slowMo ? "0.4×" : "1×"} {lang === "zh" ? "慢看" : "Slow"}
                </button>
              )}
            </div>
          </div>
          {compare && canCompare && (
            <div className="comparison">
              <TabLine<"instant" | "linear" | "design">
                ariaLabel={lang === "zh" ? "动效对比" : "Compare motion"}
                value={variant}
                options={[
                  {
                    value: "instant",
                    label: lang === "zh" ? "无动效" : "Instant",
                  },
                  { value: "linear", label: lang === "zh" ? "匀速" : "Linear" },
                  {
                    value: "design",
                    label: lang === "zh" ? "设计版" : "Designed",
                  },
                ]}
                onChange={(v) => {
                  setVariant(v);
                  guides.preview(slug);
                }}
              />
              <span>
                {lang === "zh"
                  ? "切换后重演同一操作"
                  : "Replay the same action"}
              </span>
            </div>
          )}
          {primaryParam && compare && canCompare && variant !== "instant" && (
            <div className="pt-3">
              <Slider
                label={primaryParam.label[lang]}
                value={primaryValue}
                min={primaryParam.min}
                max={primaryParam.max}
                step={primaryParam.step}
                unit={primaryParam.unit ?? ""}
                onChange={(value) =>
                  setParams((prev) => ({
                    ...prev,
                    [primaryParam.key]: value,
                  }))
                }
                action={
                  primaryModified ? (
                    <button
                      type="button"
                      onClick={() =>
                        setParams((prev) => ({
                          ...prev,
                          [primaryParam.key]: primaryParam.defaultValue,
                        }))
                      }
                      className="bg-transparent border-0 p-0 text-[12px] text-[var(--ink-secondary)] hover:text-[var(--accent-swiss)] transition-colors whitespace-nowrap"
                    >
                      {lang === "zh" ? "重置" : "Reset"}
                    </button>
                  ) : null
                }
              />
            </div>
          )}
          {note && (
            <p className="watch-note">
              <span>{shownDuration} ms</span>
              {note.why}
            </p>
          )}
        </section>

        <aside className="lg:col-span-5 space-y-7">
          <header className="space-y-1.5">
            <div className="share-row">
              <span className="detail-kind">
                {categories[motionCase.category][lang]}
              </span>
              {shared.startsWith("http") ? (
                <a href={shared}>{shared}</a>
              ) : (
                <button onClick={link} aria-live="polite">
                  {shared || (zh ? "复制链接 ↗" : "Copy link ↗")}
                </button>
              )}
            </div>
            <div className="flex items-center justify-between gap-3">
              <h1
                id="motion-title"
                className="m-0 text-[28px] sm:text-[36px] font-semibold tracking-[-0.035em] leading-[1.08]"
              >
                {motionCase.title[lang]}
              </h1>
              <Bookmark id={slug} title={motionCase.title[lang]} />
            </div>
            <p className="m-0 text-[14.5px] leading-[1.55] text-[var(--ink-secondary)]">
              {motionCase.scenes.find((s) => s.id === sceneId)?.description[
                lang
              ] || motionCase.taskPrompt[lang]}
            </p>
          </header>

          <div className="delivery">
            <div className="delivery-nav">
              <TabLine<"code" | "css" | "prompt">
                ariaLabel={zh ? "复制内容" : "Output mode"}
                value={deliveryMode}
                onChange={(v) => {
                  setDeliveryMode(v);
                  if (!panel) setShowOutput(true);
                  setCopied(false);
                }}
                options={[
                  { value: "code", label: zh ? "代码" : "Code" },
                  ...(note
                    ? [
                        {
                          value: "css" as const,
                          label: zh ? "动效 CSS" : "Motion CSS",
                        },
                      ]
                    : []),
                  { value: "prompt", label: zh ? "AI 提示词" : "Prompt" },
                ]}
              />
              <button
                className="take-code"
                disabled={loading}
                onClick={handleCopy}
                aria-live="polite"
              >
                {copied
                  ? zh
                    ? "已复制 ✓"
                    : "Copied ✓"
                  : deliveryMode === "prompt"
                    ? zh
                      ? "复制提示词"
                      : "Copy prompt"
                    : zh
                      ? "复制代码"
                      : "Copy code"}
              </button>
            </div>
            {deliveryMode === "code" && (
              <div className="delivery-meta">
                <span>
                  {remote
                    ? (zh ? "完整示例 · React · " : "Example · React · ") +
                      label +
                      ".tsx"
                    : loading
                      ? "…"
                      : zh
                        ? "实现代码"
                        : "Implementation"}
                </span>
                {media && (
                  <a download href={"/kits/" + media + ".zip"}>
                    {zh ? "示例素材 ↓" : "Assets ↓"}
                  </a>
                )}
              </div>
            )}
            {deliveryMode === "css" && (
              <p className="delivery-help">
                {zh
                  ? "仅含核心过渡。给目标添加 motion 类，用 data-active 控制两态。"
                  : "Core transition only. Apply .motion and toggle data-active."}
              </p>
            )}
            {deliveryMode === "prompt" && (
              <button
                className="delivery-help"
                aria-pressed={scope === "swiss-style"}
                onClick={() =>
                  setScope(
                    scope === "motion-only" ? "swiss-style" : "motion-only",
                  )
                }
              >
                {scope === "motion-only"
                  ? zh
                    ? "保留项目样式"
                    : "Keep project style"
                  : zh
                    ? "含瑞士样式"
                    : "Include Swiss style"}{" "}
                ⇄
              </button>
            )}
            <button
              className="preview-toggle"
              aria-expanded={showOutput}
              aria-controls="output"
              onClick={() => setShowOutput(!showOutput)}
            >
              {zh
                ? showOutput
                  ? "收起预览"
                  : "预览内容"
                : showOutput
                  ? "Hide preview"
                  : "Show preview"}
              <span>{showOutput ? "−" : "+"}</span>
            </button>
            {media && deliveryMode === "code" && (
              <p className="delivery-help">
                {zh
                  ? "将下载的 plates 文件夹放进 public，或替换示例素材路径。"
                  : "Move plates into public or replace the sample paths."}
              </p>
            )}
            <pre
              ref={codeBlock}
              tabIndex={0}
              key={deliveryMode}
              hidden={!showOutput}
              id="output"
              className="rm-scroll"
            >
              {loading
                ? failed
                  ? lang === "zh"
                    ? "代码加载失败"
                    : "Code unavailable"
                  : lang === "zh"
                    ? "正在加载代码…"
                    : "Loading…"
                : output}
            </pre>
            {loading && failed && (
              <button
                onClick={() => {
                  fail(false);
                  retry((c) => c + 1);
                }}
              >
                {lang === "zh" ? "重试" : "Retry"}
              </button>
            )}
            {copyError && (
              <p role="alert">
                {lang === "zh"
                  ? "无法写入剪贴板，请选中上方内容复制。"
                  : "Select the preview above to copy manually."}
              </p>
            )}
          </div>
          {/* Concise When / Avoid */}
          <div className="usage grid grid-cols-2 gap-5 pt-3 text-[12.5px] leading-[1.55]">
            <div className="space-y-2">
              <div className="text-[14px] font-semibold text-[var(--ink-primary)]">
                {lang === "zh" ? "适合用" : "When to use"}
              </div>
              <ul className="m-0 p-0 list-none space-y-1.5 text-[var(--ink-secondary)]">
                {motionCase.behavior.whenToUse[lang]
                  .slice(0, 2)
                  .map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
              </ul>
            </div>

            <div className="space-y-2">
              <div className="text-[14px] font-semibold text-[var(--ink-muted)]">
                {lang === "zh" ? "避免用" : "When to avoid"}
              </div>
              <ul className="m-0 p-0 list-none space-y-1.5 text-[var(--ink-secondary)]">
                {motionCase.behavior.whenToAvoid[lang]
                  .slice(0, 2)
                  .map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
