// Each stop names a target in the isolated preview. Fractions are relative to
// that target, so the script follows both localized labels and responsive sizes.
export interface Stop {
  selector?: string;
  index?: number;
  x?: number;
  y?: number;
  action?: "click" | "hover" | "scroll" | "leave" | "drag" | "type";
  text?: string;
  horizontal?: boolean;
  progress?: number;
  endY?: number;
  hold?: number;
}
const leave: Stop = { x: 0.86, y: 0.28, action: "leave", hold: 540 };
export const tours: Record<string, Stop[]> = {
  "yearbook-calendar": [
    { selector: "button.yc2-chev", index: 1, action: "click", hold: 760 },
    { selector: "button.yc2-chev", index: 0, action: "click", hold: 760 },
    { selector: "button.yc2-year-btn", action: "click", hold: 880 },
  ],
  "ticket-tear": [
    {
      selector: ".tt2-stub",
      action: "drag",
      x: 0.08,
      progress: 1.03,
      hold: 860,
    },
    { selector: ".tt2-undo", action: "click", hold: 680 },
  ],
  "index-cards": [
    { selector: ".ic2-tab", index: 2, action: "hover", hold: 540 },
    { selector: ".ic2-tab", index: 2, action: "click", hold: 760 },
    { selector: ".ic2-tab", index: 3, action: "click", hold: 760 },
    { selector: ".ic2-tab", index: 0, action: "click", hold: 640 },
  ],
  "focus-ring": [
    { selector: ".fr2-presets button", index: 2, action: "click", hold: 760 },
    { selector: ".fr2-presets button", index: 1, action: "click", hold: 620 },
    { selector: ".fr2-presets button", index: 0, action: "click", hold: 640 },
  ],
  "dog-ear-bookmark": [
    { selector: ".de2-hotspot", action: "hover", hold: 600 },
    { selector: ".de2-hotspot", action: "click", hold: 900 },
    { selector: ".de2-hotspot", action: "click", hold: 640 },
  ],
  "hold-to-seal": [
    { selector: ".hs-btn", action: "drag", x: 0.5, progress: 0.5, hold: 760 },
  ],
  "magnetic-dock": [
    { selector: ".md-item", index: 1, action: "hover", hold: 420 },
    { selector: ".md-item", index: 3, action: "hover", hold: 480 },
    { selector: ".md-item", index: 4, action: "click", hold: 680 },
    { ...leave, x: 0.5, y: 0.12 },
  ],
  "prism-dimmer": [
    { selector: ".pd-stops button", index: 2, action: "click", hold: 740 },
    { selector: ".pd-stops button", index: 0, action: "click", hold: 740 },
    { selector: ".pd-stops button", index: 1, action: "click", hold: 620 },
  ],
  "flip-clock-tile": [
    { selector: ".fc-preset", index: 2, action: "click", hold: 760 },
    { selector: ".fc-preset", index: 0, action: "click", hold: 760 },
    { selector: ".fc-preset", index: 1, action: "click", hold: 680 },
  ],
  "pull-to-refresh": [{ selector: ".ptr-btn", action: "click", hold: 1100 }],
  "spatial-pill-tabs": [
    { selector: ".spt-tab", index: 1, action: "click", hold: 620 },
    { selector: ".spt-tab", index: 3, action: "click", hold: 700 },
    { selector: ".spt-tab", index: 0, action: "click", hold: 620 },
  ],
  "card-deck-swipe": [
    { selector: ".cds-btn", index: 1, action: "click", hold: 720 },
    { selector: ".cds-btn", index: 1, action: "click", hold: 720 },
  ],
  "rotary-knob": [
    { selector: ".rk-stops button", index: 2, action: "click", hold: 700 },
    { selector: ".rk-stops button", index: 0, action: "click", hold: 700 },
    { selector: ".rk-stops button", index: 1, action: "click", hold: 620 },
  ],
  "peel-sticker": [
    { selector: ".ps-sticker", action: "hover", hold: 600 },
    { selector: ".ps-sticker", action: "click", hold: 900 },
    { selector: ".ps-sticker", action: "click", hold: 620 },
  ],
  "rubber-toggle": [
    { selector: ".rt-track", action: "click", hold: 700 },
    { selector: ".rt-track", action: "click", hold: 700 },
  ],
  "morph-fab": [
    { selector: ".mf-trigger", action: "click", hold: 780 },
    { selector: ".mf-act", index: 1, action: "click", hold: 640 },
  ],
  "scrubber-bar": [
    { selector: ".sb-hit", action: "drag", x: 0.35, progress: 0.72, hold: 760 },
  ],
  "pin-pad": [
    { selector: ".pp-key", index: 1, action: "click", hold: 260 },
    { selector: ".pp-key", index: 9, action: "click", hold: 260 },
    { selector: ".pp-key", index: 1, action: "click", hold: 260 },
    { selector: ".pp-key", index: 5, action: "click", hold: 820 },
  ],
  "color-swatch-fan": [
    { selector: ".csf-blade", index: 3, action: "click", hold: 640 },
    { selector: ".csf-btn", action: "click", hold: 680 },
    { selector: ".csf-btn", action: "click", hold: 680 },
  ],
  "magnetic-button": [
    { selector: ".rm-mb", x: 0.35, y: 0.42, action: "hover", hold: 520 },
    { selector: ".rm-mb", x: 0.65, y: 0.56, action: "hover", hold: 520 },
    { selector: ".mb-btn", action: "click", hold: 720 },
  ],
  "toast-stack": [
    { selector: ".ts-btn", index: 0, action: "click", hold: 780 },
    { selector: ".ts-btn", index: 0, action: "click", hold: 660 },
  ],
  "stepper-roller": [
    { selector: ".sr-btn", index: 1, action: "click", hold: 460 },
    { selector: ".sr-btn", index: 1, action: "click", hold: 460 },
    { selector: ".sr-btn", index: 0, action: "click", hold: 460 },
  ],
  "accordion-sheets": [
    { selector: ".as-head", index: 1, action: "click", hold: 680 },
    { selector: ".as-head", index: 2, action: "click", hold: 680 },
  ],
  "spotlight-card": [
    { selector: ".sc-card", x: 0.32, y: 0.34, action: "hover", hold: 520 },
    { selector: ".sc-card", x: 0.72, y: 0.64, action: "hover", hold: 520 },
  ],
  "slide-to-unlock": [
    {
      selector: ".stu-thumb",
      action: "drag",
      x: 0.5,
      progress: 0.96,
      hold: 820,
    },
    { selector: ".stu-reset", action: "click", hold: 620 },
  ],
  "elastic-drawer": [
    { selector: ".ed-open", action: "click", hold: 860 },
    { selector: ".ed-close", action: "click", hold: 680 },
  ],
  "gauge-meter": [
    { selector: ".gm-stops button", index: 2, action: "click", hold: 780 },
    { selector: ".gm-stops button", index: 0, action: "click", hold: 780 },
    { selector: ".gm-stops button", index: 1, action: "click", hold: 640 },
  ],
  "envelope-seal": [
    { selector: ".es-seal", action: "click", hold: 960 },
    { selector: ".es-toggle", action: "click", hold: 720 },
  ],
  "keycap-press": [
    { selector: ".kp-cap", index: 0, action: "click", hold: 420 },
    { selector: ".kp-cap", index: 1, action: "click", hold: 420 },
    { selector: ".kp-cap", index: 2, action: "click", hold: 540 },
  ],
  "orbit-loader": [
    { selector: ".ol-tabs button", index: 2, action: "click", hold: 760 },
    { selector: ".ol-tabs button", index: 1, action: "click", hold: 680 },
  ],
  "tactile-select": [
    { selector: ".tsel-trigger", action: "click", hold: 430 },
    { selector: ".tsel-opt", index: 2, action: "hover", hold: 520 },
    { selector: ".tsel-opt", index: 2, action: "click", hold: 660 },
    { selector: ".tsel-trigger", action: "click", hold: 620 },
  ],
  "curtain-compare": [
    { selector: ".cc-presets button", index: 0, action: "click", hold: 700 },
    { selector: ".cc-presets button", index: 2, action: "click", hold: 700 },
    { selector: ".cc-presets button", index: 1, action: "click", hold: 620 },
  ],
  "waveform-scrub": [
    { x: 0.35, y: 0.56, action: "hover", hold: 520 },
    { x: 0.68, y: 0.56, action: "hover", hold: 520 },
    { selector: ".ws-play", action: "click", hold: 900 },
  ],
  "avatar-fan": [
    { selector: ".af-disc", index: 0, action: "hover", hold: 500 },
    { selector: ".af-disc", index: 3, action: "hover", hold: 500 },
    { selector: ".af-disc", index: 1, action: "click", hold: 620 },
  ],
  "book-cover-open": [
    { selector: ".bco-cover", action: "hover", hold: 620 },
    { selector: ".bco-cover", action: "click", hold: 1000 },
    { selector: ".bco-btn", action: "click", hold: 680 },
  ],
  "tag-overflow": [
    { selector: ".to-more", action: "click", hold: 840 },
    { selector: ".to-more", action: "click", hold: 660 },
  ],
  "password-shutter": [
    { selector: ".ps2-eye", action: "click", hold: 860 },
    { selector: ".ps2-eye", action: "click", hold: 680 },
  ],
  "floating-confirm": [
    { selector: ".fc2-trigger", action: "click", hold: 820 },
    { selector: ".fc2-ok", action: "click", hold: 760 },
    { selector: ".fc2-undo", action: "click", hold: 620 },
  ],
  "metric-bars": [
    { selector: ".mb2-seg button", index: 1, action: "click", hold: 760 },
    { selector: ".mb2-col", index: 5, action: "click", hold: 640 },
    { selector: ".mb2-seg button", index: 0, action: "click", hold: 640 },
  ],
  "split-pane-drag": [
    { selector: ".spd-toggle", action: "click", hold: 740 },
    { selector: ".spd-toggle", action: "click", hold: 700 },
  ],
  "undo-list-glide": [
    { selector: ".ulg-del", index: 1, action: "click", hold: 760 },
    { selector: ".ulg-undo", action: "click", hold: 640 },
  ],
  "breadcrumb-trail": [
    { selector: ".bct-crumb", index: 0, action: "click", hold: 620 },
    { selector: ".bct-btns button", index: 1, action: "click", hold: 620 },
  ],
  "radio-detent": [
    { selector: ".rd-opt", index: 0, action: "click", hold: 560 },
    { selector: ".rd-opt", index: 2, action: "click", hold: 560 },
  ],
  "checkbox-stroke": [
    { selector: ".cbs-row", index: 1, action: "click", hold: 520 },
    { selector: ".cbs-row", index: 2, action: "click", hold: 520 },
  ],
  "page-turn-nav": [
    { selector: ".ptn-btn", index: 3, action: "click", hold: 600 },
    { selector: ".ptn-btn", index: 0, action: "click", hold: 600 },
  ],
  "option-filter-box": [
    { selector: ".ofb-tabs button", index: 1, action: "click", hold: 620 },
    { selector: ".ofb-tabs button", index: 0, action: "click", hold: 620 },
  ],
  "tooltip-spring": [
    { selector: ".tsp-btn", index: 0, action: "click", hold: 560 },
    { selector: ".tsp-btn", index: 2, action: "click", hold: 560 },
  ],
  "connection-pill": [
    { selector: ".cp-tabs button", index: 1, action: "click", hold: 680 },
    { selector: ".cp-tabs button", index: 2, action: "click", hold: 680 },
  ],
  "tool-palette": [
    { selector: ".tp-btn", index: 1, action: "click", hold: 520 },
    { selector: ".tp-btn", index: 3, action: "click", hold: 520 },
  ],
  "side-rail-sheet": [
    { selector: ".srs-menu", action: "click", hold: 780 },
    { selector: ".srs-close", action: "click", hold: 620 },
  ],
  "trend-sparkline": [
    { selector: ".tsk-plot", x: 0.25, y: 0.65, action: "hover", hold: 540 },
    { selector: ".tsk-plot", x: 0.85, y: 0.45, action: "hover", hold: 540 },
  ],
  "daily-ring-arc": [
    { selector: ".dra-tabs button", index: 2, action: "click", hold: 760 },
    { selector: ".dra-tabs button", index: 1, action: "click", hold: 640 },
  ],
  "loupe-magnifier": [
    { selector: ".lm-card", x: 0.35, y: 0.45, action: "hover", hold: 600 },
    { selector: ".lm-card", x: 0.72, y: 0.55, action: "hover", hold: 600 },
  ],
  "frame-stepper": [
    { selector: ".fs-bar button", index: 1, action: "click", hold: 560 },
    { selector: ".fs-bar button", index: 0, action: "click", hold: 560 },
  ],
  "loop-lightbox": [
    { selector: ".ll-btn", index: 1, action: "click", hold: 640 },
    { selector: ".ll-btn", index: 1, action: "click", hold: 640 },
  ],
  "poster-reel-strip": [
    { selector: ".prs-card", index: 2, action: "click", hold: 640 },
    { selector: ".prs-card", index: 0, action: "click", hold: 640 },
  ],
  "region-focus-zoom": [
    { selector: ".rfz-tabs button", index: 1, action: "click", hold: 720 },
    { selector: ".rfz-tabs button", index: 0, action: "click", hold: 620 },
  ],
  "print-grid-select": [
    { selector: ".pgs-tile", index: 0, action: "click", hold: 500 },
    { selector: ".pgs-tile", index: 4, action: "click", hold: 500 },
  ],
  "canvas-tidy-sort": [
    { selector: ".cts-btn", action: "click", hold: 820 },
    { selector: ".cts-btn", action: "click", hold: 680 },
  ],
  "mini-player-morph": [
    { selector: ".mpm-toggle", action: "click", hold: 760 },
    { selector: ".mpm-toggle", action: "click", hold: 620 },
  ],
  "inline-expand-card": [
    { selector: ".iec-head", action: "click", hold: 740 },
    { selector: ".iec-head", action: "click", hold: 600 },
  ],
  "list-detail-morph": [
    { selector: ".ldm-row", index: 1, action: "click", hold: 760 },
    { selector: ".ldm-back", action: "click", hold: 620 },
  ],
  "code-snippet-fold": [
    { selector: ".csf2-toggle", action: "click", hold: 740 },
    { selector: ".csf2-toggle", action: "click", hold: 600 },
  ],
  "line-width-measure": [
    { selector: ".lwm-tabs button", index: 0, action: "click", hold: 640 },
    { selector: ".lwm-tabs button", index: 2, action: "click", hold: 640 },
  ],
  "skeleton-to-article": [
    { selector: ".sta-btn", action: "click", hold: 1100 },
  ],
  "cover-blur-reveal": [{ selector: ".cbr-btn", action: "click", hold: 1000 }],
  "bookmark-fly-in": [
    { selector: ".bfi-btn", action: "click", hold: 740 },
    { selector: ".bfi-btn", action: "click", hold: 620 },
  ],
  "upload-cloud-seal": [{ selector: ".ucs-btn", action: "click", hold: 1400 }],
  "retry-progress-bar": [{ selector: ".rpb-btn", action: "click", hold: 1200 }],
  "ink-highlight-note": [
    { selector: ".ihn-mark", action: "click", hold: 680 },
    { selector: ".ihn-mark", action: "click", hold: 680 },
  ],
  "month-roller-sheet": [
    { selector: ".mrs-nav button", index: 1, action: "click", hold: 620 },
    { selector: ".mrs-day", index: 9, action: "click", hold: 540 },
  ],
  "underline-tab-glide": [
    { selector: ".utg-btn", index: 1, action: "click", hold: 600 },
    { selector: ".utg-btn", index: 2, action: "click", hold: 600 },
  ],
  "year-shelf-expand": [
    { selector: ".yse-spine", index: 0, action: "click", hold: 680 },
    { selector: ".yse-spine", index: 2, action: "click", hold: 680 },
  ],
  "vernier-scale-slider": [
    { selector: ".vss-stops button", index: 2, action: "click", hold: 620 },
    { selector: ".vss-stops button", index: 0, action: "click", hold: 620 },
  ],
  "priority-filter-exit": [
    { selector: ".pfe-toggle", action: "click", hold: 760 },
    { selector: ".pfe-toggle", action: "click", hold: 640 },
  ],
  "micro-toggle-wave": [
    { selector: ".mtw-switch", action: "click", hold: 760 },
    { selector: ".mtw-switch", action: "click", hold: 760 },
  ],
  "asset-drop-landing": [
    { selector: ".adl-btn", action: "click", hold: 800 },
    { selector: ".adl-btn", action: "click", hold: 640 },
  ],
  "action-undo-banner": [
    { selector: ".aub-act", action: "click", hold: 760 },
    { selector: ".aub-undo", action: "click", hold: 620 },
  ],
  "stream-chat-follow": [
    { selector: ".scf-btn", action: "click", hold: 620 },
    { selector: ".scf-btn", action: "click", hold: 620 },
  ],
  "faq-plus-morph": [
    { selector: ".fpm-q", index: 1, action: "click", hold: 700 },
    { selector: ".fpm-q", index: 0, action: "click", hold: 640 },
  ],
  "bounded-meter-step": [
    { selector: ".bms-btn", index: 1, action: "click", hold: 400 },
    { selector: ".bms-btn", index: 1, action: "click", hold: 400 },
    { selector: ".bms-btn", index: 1, action: "click", hold: 520 },
  ],
  "sort-order-reorder": [
    { selector: ".sor-tabs button", index: 1, action: "click", hold: 740 },
    { selector: ".sor-tabs button", index: 2, action: "click", hold: 740 },
  ],
  "reading-depth-bar": [
    { selector: ".rdb-tabs button", index: 3, action: "click", hold: 720 },
    { selector: ".rdb-tabs button", index: 0, action: "click", hold: 620 },
  ],
  "conflict-rename-pill": [
    { selector: ".crp-ghost", action: "click", hold: 560 },
    { selector: ".crp-btn", action: "click", hold: 680 },
  ],
  "async-result-swap": [{ selector: ".ars-btn", action: "click", hold: 960 }],
  "reply-insert-glide": [
    { selector: ".rig-btn", action: "click", hold: 760 },
    { selector: ".rig-btn", action: "click", hold: 620 },
  ],
  "command-cursor-glide": [
    { selector: ".ccg-row", index: 2, action: "hover", hold: 520 },
    { selector: ".ccg-row", index: 3, action: "hover", hold: 520 },
  ],
  "batch-history-undo": [
    { selector: ".bhu-btn", action: "click", hold: 780 },
    { selector: ".bhu-btn", action: "click", hold: 780 },
  ],
  "kinetic-grid-morph": [
    { selector: ".kgm-tabs button", index: 1, action: "click", hold: 740 },
    { selector: ".kgm-tabs button", index: 3, action: "click", hold: 740 },
  ],
  "vinyl-sleeve-pull": [
    { selector: ".vsp-btn", action: "click", hold: 880 },
    { selector: ".vsp-btn", action: "click", hold: 740 },
  ],
  "contact-fan-deck": [
    { selector: ".cfd-print", index: 2, action: "click", hold: 640 },
    { selector: ".cfd-print", index: 0, action: "click", hold: 640 },
  ],
  "baseline-rise": [{ selector: ".br-btn", action: "click", hold: 900 }],
  "swiss-rail-clock": [
    { selector: ".src-btn", action: "click", hold: 680 },
    { selector: ".src-btn", action: "click", hold: 900 },
  ],
  "split-curtain-wipe": [
    { selector: ".scw-tabs button", index: 1, action: "click", hold: 740 },
    { selector: ".scw-tabs button", index: 2, action: "click", hold: 740 },
  ],
  "odometer-counter": [
    { selector: ".oc-tabs button", index: 1, action: "click", hold: 760 },
    { selector: ".oc-tabs button", index: 2, action: "click", hold: 760 },
  ],
  "modular-grid-expand": [
    { selector: ".mge-col", index: 2, action: "click", hold: 680 },
    { selector: ".mge-col", index: 0, action: "click", hold: 680 },
  ],
  "masthead-compress": [
    { selector: ".mc-btn", action: "click", hold: 760 },
    { selector: ".mc-btn", action: "click", hold: 680 },
  ],
  "crosshair-snap-grid": [
    { selector: ".csg-node", index: 1, action: "click", hold: 520 },
    { selector: ".csg-node", index: 9, action: "click", hold: 520 },
  ],
  "type-invert-hover": [
    { selector: ".tih-row", index: 0, action: "hover", hold: 520 },
    { selector: ".tih-row", index: 2, action: "hover", hold: 520 },
  ],
  "access-gate-pill": [
    { selector: ".agp-btn", action: "click", hold: 640 },
    { selector: ".agp-btn", action: "click", hold: 640 },
  ],
  "accordion-lift-rows": [
    { selector: ".alr-q", index: 1, action: "click", hold: 720 },
    { selector: ".alr-q", index: 0, action: "click", hold: 640 },
  ],
  "source-chip-intake": [
    { selector: ".sci-add", action: "click", hold: 600 },
    { selector: ".sci-add", action: "click", hold: 600 },
  ],
  "align-glyph-bar": [
    { selector: ".agb-tabs button", index: 1, action: "click", hold: 640 },
    { selector: ".agb-tabs button", index: 2, action: "click", hold: 640 },
  ],
  "anchor-copy-badge": [{ selector: ".acb-btn", action: "click", hold: 900 }],
  "approval-queue-flow": [
    { selector: ".aqf-ok", action: "click", hold: 760 },
    { selector: ".aqf-no", action: "click", hold: 760 },
  ],
  "archive-pocket-drop": [
    { selector: ".apd-pocket", action: "click", hold: 800 },
    { selector: ".apd-pocket", action: "click", hold: 680 },
  ],
  "attachment-route-chip": [
    { selector: ".arc-box", index: 0, action: "click", hold: 620 },
    { selector: ".arc-box", index: 2, action: "click", hold: 620 },
  ],
  "backlink-peek-card": [
    { selector: ".bpc-link", action: "click", hold: 680 },
    { selector: ".bpc-link", action: "click", hold: 680 },
  ],
  "backup-stage-steps": [
    { selector: ".bss-btn", action: "click", hold: 720 },
    { selector: ".bss-btn", action: "click", hold: 720 },
  ],
  "batch-pick-bar": [
    { selector: ".bpb-row", index: 1, action: "click", hold: 540 },
    { selector: ".bpb-bar button", action: "click", hold: 620 },
  ],
  "bind-volumes-stack": [
    { selector: ".bvs-btn", action: "click", hold: 800 },
    { selector: ".bvs-btn", action: "click", hold: 680 },
  ],
  "bookmark-fold-tab": [
    { selector: ".bft-btn", action: "click", hold: 680 },
    { selector: ".bft-btn", action: "click", hold: 680 },
  ],
  "branch-tree-expand": [
    { selector: ".bte-root", action: "click", hold: 720 },
    { selector: ".bte-root", action: "click", hold: 640 },
  ],
  "bridge-line-connect": [
    { selector: ".blc-btn", action: "click", hold: 760 },
    { selector: ".blc-btn", action: "click", hold: 760 },
  ],
  "brief-sort-switch": [
    { selector: ".bss2-btn", action: "click", hold: 760 },
    { selector: ".bss2-btn", action: "click", hold: 680 },
  ],
  "budget-threshold-bar": [
    { selector: ".btb-tabs button", index: 2, action: "click", hold: 740 },
    { selector: ".btb-tabs button", index: 0, action: "click", hold: 640 },
  ],
  "category-slot-create": [
    { selector: ".csc-btn", action: "click", hold: 620 },
    { selector: ".csc-btn", action: "click", hold: 620 },
  ],
  "chapter-days-strip": [
    { selector: ".cds2-day", index: 3, action: "click", hold: 520 },
    { selector: ".cds2-day", index: 5, action: "click", hold: 520 },
  ],
  "character-chain-link": [
    { selector: ".ccl-btn", action: "click", hold: 760 },
    { selector: ".ccl-btn", action: "click", hold: 760 },
  ],
  "chat-dock-corner": [
    { selector: ".cdc-trig", action: "click", hold: 760 },
    { selector: ".cdc-trig", action: "click", hold: 640 },
  ],
  "clear-field-sweep": [
    { selector: ".cfs-x", action: "click", hold: 680 },
    { selector: ".cfs-restore", action: "click", hold: 620 },
  ],
  "clone-node-wire": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "concept-merge-orb": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "thread-continue-bar": [
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 0, action: "click", hold: 760 },
  ],
  "resend-countdown-ring": [
    { selector: "button", index: 0, action: "click", hold: 2250 },
  ],
  "cross-library-bridge": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "date-hover-preview": [
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
    { selector: ".choose button", index: 0, action: "click", hold: 760 },
  ],
  "density-toggle-grid": [
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
    { selector: ".choose button", index: 0, action: "click", hold: 760 },
  ],
  "relation-orbit-card": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "diff-context-fold": [
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 0, action: "click", hold: 760 },
  ],
  "draft-autosave-pill": [
    { selector: "button", index: 0, action: "click", hold: 1550 },
  ],
  "draft-link-chips": [
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 0, action: "click", hold: 760 },
  ],
  "draft-saved-toast": [
    { selector: "button", index: 0, action: "click", hold: 760 },
  ],
  "dual-run-compare": [
    { selector: ".choose button", index: 1, action: "click", hold: 760 },
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
  ],
  "duplicate-card-fork": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "wait-eta-meter": [
    { selector: ".choose button", index: 1, action: "click", hold: 760 },
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
  ],
  "evidence-fold-card": [
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 0, action: "click", hold: 760 },
  ],
  "evidence-split-view": [
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
    { selector: ".choose button", index: 0, action: "click", hold: 760 },
  ],
  "feed-check-pulse": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "filter-chip-slide": [
    { selector: ".choose button", index: 1, action: "click", hold: 760 },
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
  ],
  "first-line-lead": [
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 0, action: "click", hold: 760 },
  ],
  "graph-island-cluster": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "guide-pause-pill": [
    { selector: "button", index: 0, action: "click", hold: 1500 },
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 0, action: "click", hold: 760 },
  ],
  "history-scope-bar": [
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
    { selector: ".choose button", index: 0, action: "click", hold: 760 },
  ],
  "image-batch-stack": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "image-inline-insert": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "image-usage-meter": [
    { selector: ".choose button", index: 1, action: "click", hold: 760 },
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
  ],
  "impact-confirm-card": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "eyedropper-sample-lens": [
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
    { selector: ".choose button", index: 0, action: "click", hold: 760 },
  ],
  "inline-evidence-pop": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "intake-queue-line": [
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 0, action: "click", hold: 760 },
  ],
  "jacket-title-link": [
    { selector: "button", index: 1, action: "click", hold: 760 },
    { selector: "button", index: 2, action: "click", hold: 760 },
  ],
  "lead-story-focus": [
    { selector: ".choose button", index: 1, action: "click", hold: 760 },
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
  ],
  "line-player-bar": [
    { selector: "button", index: 0, action: "click", hold: 1500 },
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 0, action: "click", hold: 760 },
  ],
  "list-fill-hydrate": [
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 0, action: "click", hold: 760 },
  ],
  "margin-note-dodge": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "margin-link-beam": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "margin-minimap-peek": [
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
    { selector: ".choose button", index: 0, action: "click", hold: 760 },
  ],
  "margin-shelf-slide": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "search-hit-marks": [
    { selector: "button", index: 1, action: "click", hold: 760 },
    { selector: "button", index: 1, action: "click", hold: 760 },
  ],
  "storage-split-bar": [
    { selector: ".choose button", index: 1, action: "click", hold: 760 },
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
  ],
  "merge-nodes-snap": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "model-scope-switch": [
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
    { selector: ".choose button", index: 0, action: "click", hold: 760 },
  ],
  "next-pick-carousel": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "graph-node-zoom": [
    { selector: ".choose button", index: 1, action: "click", hold: 760 },
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
  ],
  "note-compose-pad": [
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 1, action: "click", hold: 760 },
  ],
  "note-import-tray": [
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 0, action: "click", hold: 760 },
  ],
  "footnote-jump-return": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "orbit-neighbor-ring": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "orphan-note-adopt": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "outline-fill-sync": [
    { selector: ".choose button", index: 1, action: "click", hold: 760 },
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
  ],
  "page-overlay-sheet": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "page-seek-scrubber": [
    { selector: "button", index: 1, action: "click", hold: 760 },
    { selector: "button", index: 1, action: "click", hold: 760 },
    { selector: "button", index: 0, action: "click", hold: 760 },
  ],
  "page-window-shift": [
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
    { selector: ".choose button", index: 0, action: "click", hold: 760 },
  ],
  "pair-glyph-kern": [
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
    { selector: ".choose button", index: 0, action: "click", hold: 760 },
  ],
  "paired-paper-compare": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "paper-tone-swatch": [
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
    { selector: ".choose button", index: 0, action: "click", hold: 760 },
  ],
  "paragraph-rewrite-diff": [
    { selector: ".choose button", index: 1, action: "click", hold: 760 },
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
  ],
  "parallel-claim-cards": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "parallel-draft-swap": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "parse-pages-stream": [
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 0, action: "click", hold: 760 },
  ],
  "path-drill-steps": [
    { selector: ".choose button", index: 1, action: "click", hold: 760 },
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
  ],
  "path-reverse-flow": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "pause-batch-queue": [
    { selector: "button", index: 0, action: "click", hold: 1500 },
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 0, action: "click", hold: 760 },
  ],
  "popup-origin-spring": [
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
    { selector: ".choose button", index: 0, action: "click", hold: 760 },
  ],
  "port-cable-match": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "poster-format-ratio": [
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
    { selector: ".choose button", index: 0, action: "click", hold: 760 },
  ],
  "poster-status-stamp": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "preview-expand-tile": [
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
    { selector: ".choose button", index: 0, action: "click", hold: 760 },
  ],
  "project-action-strip": [
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 2, action: "click", hold: 760 },
  ],
  "prompt-join-merge": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "proof-focus-dim": [
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
    { selector: ".choose button", index: 0, action: "click", hold: 760 },
  ],
  "query-range-brush": [
    { selector: ".choose button", index: 0, action: "click", hold: 760 },
    { selector: ".choose button", index: 1, action: "click", hold: 760 },
  ],
  "quiet-page-veil": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "quiz-answer-reveal": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "quote-book-pull": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "quote-question-flip": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "reading-depth-track": [
    { selector: ".choose button", index: 1, action: "click", hold: 760 },
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
  ],
  "reading-desk-spread": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "reading-veil-bar": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "flashcard-recall-flip": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "cloze-recall-gaps": [
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 1, action: "click", hold: 760 },
    { selector: "button", index: 2, action: "click", hold: 760 },
  ],
  "reference-copy-chip": [
    { selector: "button", index: 0, action: "click", hold: 760 },
  ],
  "refresh-proof-stamp": [
    { selector: "button", index: 1, action: "click", hold: 760 },
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 1, action: "click", hold: 760 },
  ],
  "reply-inline-attach": [
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 1, action: "click", hold: 760 },
  ],
  "report-refresh-pulse": [
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
    { selector: ".choose button", index: 0, action: "click", hold: 760 },
  ],
  "report-row-reveal": [
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 0, action: "click", hold: 760 },
  ],
  "diff-resolve-merge": [
    { selector: ".choose button", index: 1, action: "click", hold: 760 },
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
  ],
  "caret-draft-restore": [
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 1, action: "click", hold: 760 },
  ],
  "restore-lock-seal": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 0, action: "click", hold: 760 },
  ],
  "result-return-back": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "return-mark-anchor": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "review-return-card": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "revision-track-bar": [
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
    { selector: ".choose button", index: 0, action: "click", hold: 760 },
  ],
  "sentence-pair-align": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "serial-read-chapter": [
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
    { selector: ".choose button", index: 0, action: "click", hold: 760 },
  ],
  "shelf-flow-row": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "snapshot-roll-film": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "sort-exit-glide": [
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 0, action: "click", hold: 760 },
  ],
  "source-stitch-join": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "split-spine-hinge": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "suggest-join-pill": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "summary-cancel-stop": [
    { selector: "button", index: 0, action: "click", hold: 1500 },
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 0, action: "click", hold: 760 },
  ],
  "tab-contour-glide": [
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
    { selector: ".choose button", index: 0, action: "click", hold: 760 },
  ],
  "tag-remainder-pill": [
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 0, action: "click", hold: 760 },
  ],
  "task-dock-minimize": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "then-now-toggle": [
    { selector: ".choose button", index: 1, action: "click", hold: 760 },
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
  ],
  "thought-card-rise": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "thread-switch-slide": [
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
    { selector: ".choose button", index: 0, action: "click", hold: 760 },
  ],
  "toc-anchor-rail": [
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
    { selector: ".choose button", index: 0, action: "click", hold: 760 },
  ],
  "toc-dedupe-collapse": [
    { selector: "button", index: 0, action: "click", hold: 760 },
    { selector: "button", index: 0, action: "click", hold: 760 },
  ],
  "topic-landing-card": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "trace-path-draw": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "type-history-undo": [
    { selector: ".choose button", index: 0, action: "click", hold: 760 },
    { selector: ".choose button", index: 1, action: "click", hold: 760 },
  ],
  "type-reset-spring": [
    { selector: ".choose button", index: 1, action: "click", hold: 760 },
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
  ],
  "version-restore-scrub": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "week-recap-card": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "word-wrap-breathe": [
    { selector: ".choose button", index: 2, action: "click", hold: 760 },
    { selector: ".choose button", index: 0, action: "click", hold: 760 },
  ],
  "year-bridge-span": [
    { selector: ".action", index: 0, action: "click", hold: 760 },
    { selector: ".action", index: 0, action: "click", hold: 760 },
  ],
  "spiral-notebook-flip": [
    {
      selector: ".snf-book",
      index: 0,
      action: "drag",
      x: 0.83,
      y: 0.6,
      progress: 0.22,
      endY: 0.58,
      hold: 730,
    },
    { selector: ".snf-prev", index: 0, action: "click", hold: 640 },
  ],
  "wax-seal-press": [
    { selector: ".wsp-btn", action: "click", hold: 860 },
    { selector: ".wsp-btn", action: "click", hold: 640 },
  ],
  "polaroid-develop": [
    { selector: ".pld-btn", index: 0, action: "click", hold: 1840 },
  ],
  "sticky-note-curl": [
    {
      selector: ".snc-curl",
      index: 0,
      action: "drag",
      x: 0.76,
      y: 0.78,
      progress: -0.65,
      endY: -0.3,
      hold: 820,
    },
  ],
  "folder-tab-drawer": [
    { selector: ".ftd-tab", index: 0, action: "click", hold: 660 },
    { selector: ".ftd-front", action: "click", hold: 680 },
  ],
  "clip-binder-clamp": [
    { selector: ".cbc-btn", action: "click", hold: 680 },
    { selector: ".cbc-btn", action: "click", hold: 640 },
  ],
  "rubber-stamp-ink": [
    { selector: ".rsi-wheel", index: 0, action: "click", hold: 480 },
    { selector: ".rsi-btn", action: "click", hold: 760 },
  ],
  "origami-card-unfold": [
    { selector: ".ocu-btn", index: 2, action: "click", hold: 740 },
    { selector: ".ocu-btn", index: 0, action: "click", hold: 640 },
  ],
  "paper-shredder-confirm": [
    { selector: ".psc-btn", action: "click", hold: 900 },
    { selector: ".psc-btn", action: "click", hold: 680 },
  ],
  "bookmark-ribbon-pull": [
    {
      selector: ".brp-ribbon",
      index: 0,
      action: "drag",
      x: 0.5,
      y: 0.62,
      progress: 0.5,
      endY: 1.26,
      hold: 850,
    },
    { selector: ".brp-ribbon", index: 0, action: "click", hold: 640 },
  ],
  "vernier-caliper-measure": [
    {
      selector: ".vcm-body",
      index: 0,
      action: "drag",
      x: 0.41,
      y: 0.52,
      progress: 0.81,
      endY: 0.52,
      hold: 460,
    },
    {
      selector: ".vcm-body",
      index: 0,
      action: "drag",
      x: 0.81,
      y: 0.52,
      progress: 0.28,
      endY: 0.52,
      hold: 460,
    },
  ],
  "metronome-pendulum": [
    { selector: ".mtp-btn", index: 0, action: "click", hold: 640 },
    {
      selector: ".mtp-control",
      index: 0,
      action: "drag",
      x: 0.48,
      y: 0.5,
      progress: 0.87,
      endY: 0.5,
      hold: 900,
    },
    { selector: ".mtp-btn", index: 0, action: "click", hold: 640 },
  ],
  "combination-lock-dial": [
    { selector: ".cld-wheel", index: 2, action: "click", hold: 780 },
    { selector: ".cld-wheel", index: 2, action: "click", hold: 640 },
  ],
  "camera-aperture-iris": [
    { selector: ".cai-btn", index: 4, action: "click", hold: 700 },
    { selector: ".cai-btn", index: 0, action: "click", hold: 660 },
  ],
  "chronograph-stopwatch": [
    { selector: ".chs-btn", index: 0, action: "click", hold: 1060 },
    { selector: ".chs-btn", index: 0, action: "click", hold: 640 },
    { selector: ".chs-btn", index: 1, action: "click", hold: 640 },
  ],
  "spirit-level-bubble": [
    {
      selector: ".slb-control",
      index: 0,
      action: "drag",
      x: 0.5,
      y: 0.5,
      progress: 0.16,
      endY: 0.5,
      hold: 460,
    },
    {
      selector: ".slb-control",
      index: 0,
      action: "drag",
      x: 0.16,
      y: 0.5,
      progress: 0.5,
      endY: 0.5,
      hold: 460,
    },
  ],
  "compass-needle-orient": [
    {
      selector: ".cno-dial",
      index: 0,
      action: "drag",
      x: 0.5,
      y: 0.12,
      progress: 0.86,
      endY: 0.62,
      hold: 460,
    },
    {
      selector: ".cno-dial",
      index: 0,
      action: "drag",
      x: 0.86,
      y: 0.62,
      progress: 0.25,
      endY: 0.75,
      hold: 460,
    },
  ],
  "spring-scale-weigh": [
    { selector: ".ssw-btn", index: 3, action: "click", hold: 760 },
    { selector: ".ssw-btn", index: 0, action: "click", hold: 640 },
  ],
  "slide-rule-calc": [
    {
      selector: ".rule-rule",
      index: 0,
      action: "drag",
      x: 0.5,
      y: 0.6,
      progress: 0.9,
      endY: 0.6,
      hold: 460,
    },
    {
      selector: ".rule-rule",
      index: 0,
      action: "drag",
      x: 0.9,
      y: 0.6,
      progress: 0.11,
      endY: 0.6,
      hold: 460,
    },
  ],
  "barometer-needle-tap": [
    { selector: ".bnt-btn", index: 2, action: "click", hold: 620 },
    { selector: ".bnt-tap", action: "click", hold: 740 },
  ],
  "cassette-tape-deck": [
    { selector: ".ctd-key", index: 0, action: "click", hold: 640 },
    { selector: ".ctd-key", index: 1, action: "click", hold: 760 },
    { selector: ".ctd-key", index: 2, action: "click", hold: 640 },
  ],
  "mixer-fader-bank": [
    {
      selector: ".mfb-track",
      index: 2,
      action: "drag",
      x: 0.5,
      y: 0.16,
      progress: 0.5,
      endY: 0.7,
      hold: 460,
    },
    { selector: ".mfb-btn", index: 1, action: "click", hold: 640 },
  ],
  "synth-patch-cables": [
    {
      selector: ".spc-bay",
      index: 0,
      action: "drag",
      x: 0.5,
      y: 0.8,
      progress: 0.81,
      endY: 0.79,
      hold: 460,
    },
    { selector: ".spc-btn", index: 0, action: "click", hold: 640 },
  ],
  "film-strip-advance": [
    { selector: ".fsa-btn", action: "click", hold: 680 },
    { selector: ".fsa-btn", action: "click", hold: 680 },
  ],
  "eq-curve-sculpt": [
    {
      selector: ".eqc-band",
      index: 1,
      action: "drag",
      x: 0.5,
      y: 0.5,
      progress: 0.5,
      endY: 0.12,
      hold: 460,
    },
    { selector: ".eqc-btn", index: 1, action: "click", hold: 640 },
  ],
  "projector-slide-carousel": [
    { selector: ".psc2-btn", action: "click", hold: 760 },
  ],
  "turntable-tonearm": [
    { selector: ".tta-btn", action: "click", hold: 720 },
    { selector: ".tta-btn", action: "click", hold: 660 },
  ],
  "dimmer-lamp-pull": [
    {
      selector: ".dlp-pull",
      index: 0,
      action: "drag",
      x: 0.5,
      y: 0.71,
      progress: 0.5,
      endY: 1.28,
      hold: 460,
    },
    { selector: ".dlp-pull", index: 0, action: "click", hold: 640 },
  ],
  "loupe-rgb-subpixel": [
    {
      selector: ".lrs-poster",
      index: 0,
      action: "drag",
      x: 0.27,
      y: 0.46,
      progress: 0.69,
      endY: 0.56,
      hold: 460,
    },
    {
      selector: ".lrs-poster",
      index: 0,
      action: "drag",
      x: 0.69,
      y: 0.56,
      progress: 0.43,
      endY: 0.38,
      hold: 460,
    },
  ],
  "cinema-clapboard-snap": [
    { selector: ".ccs-btn", action: "click", hold: 740 },
  ],
  "credit-card-flip-3d": [
    { selector: ".ccf-btn", action: "click", hold: 820 },
    { selector: ".ccf-btn", action: "click", hold: 680 },
  ],
  "otp-magnetic-slots": [
    { selector: ".oms-entry", action: "type", text: "482916", hold: 840 },
  ],
  "range-price-histogram": [
    {
      selector: ".rph-limit",
      index: 1,
      action: "drag",
      x: 0.73,
      y: 0.5,
      progress: 0.99,
      endY: 0.5,
      hold: 460,
    },
    { selector: ".rph-btn", index: 0, action: "click", hold: 640 },
  ],
  "time-wheel-drum": [
    {
      selector: ".twd-col",
      index: 0,
      action: "drag",
      x: 0.5,
      y: 0.73,
      progress: 0.5,
      endY: 0.18,
      hold: 460,
    },
    {
      selector: ".twd-col",
      index: 1,
      action: "drag",
      x: 0.5,
      y: 0.31,
      progress: 0.5,
      endY: 0.66,
      hold: 460,
    },
  ],
  "color-wheel-loupe": [
    { selector: ".cwl-dot", index: 2, action: "click", hold: 640 },
    { selector: ".cwl-dot", index: 3, action: "click", hold: 640 },
  ],
  "star-rating-burst": [
    { selector: ".srb-star", index: 4, action: "click", hold: 640 },
    { selector: ".srb-star", index: 2, action: "click", hold: 640 },
  ],
  "emoji-reaction-dock": [
    { selector: ".erd-btn", index: 1, action: "click", hold: 640 },
    { selector: ".erd-btn", index: 2, action: "click", hold: 640 },
  ],
  "tag-composer-chips": [
    { selector: ".tcc-chip.more", index: 0, action: "click", hold: 640 },
    { selector: ".tcc-chip", index: 1, action: "click", hold: 640 },
    { selector: ".tcc-add", index: 4, action: "click", hold: 640 },
  ],
  "voice-memo-hold": [
    { selector: ".vmh-pill", index: 0, action: "click", hold: 1430 },
    { selector: ".vmh-pill", index: 0, action: "click", hold: 640 },
  ],
  "signature-ink-pad": [
    { selector: ".wave-key", index: 0, action: "click", hold: 640 },
    { selector: ".sip-btn", index: 0, action: "click", hold: 1100 },
  ],
  "dynamic-island-morph": [
    { selector: ".dim-btn", index: 2, action: "click", hold: 720 },
    { selector: ".dim-btn", index: 0, action: "click", hold: 660 },
  ],
  "radial-pie-menu": [
    { selector: ".rpm-item", index: 1, action: "click", hold: 640 },
    { selector: ".rpm-core", index: 0, action: "click", hold: 640 },
  ],
  "bento-tile-expand": [
    { selector: ".foldtile-tile", index: 2, action: "click", hold: 700 },
    { selector: ".foldtile-tile", index: 0, action: "click", hold: 680 },
  ],
  "floating-compass-toc": [
    { selector: ".fct-row", index: 4, action: "click", hold: 660 },
    { selector: ".fct-row", index: 1, action: "click", hold: 660 },
  ],
  "kanban-card-lift": [
    {
      selector: ".kcl-card",
      index: 0,
      action: "drag",
      x: 0.44,
      y: 0.54,
      progress: 1.7,
      endY: 0.51,
      hold: 800,
    },
    { selector: ".kcl-btn", index: 0, action: "click", hold: 640 },
  ],
  "split-flap-board": [
    { selector: ".sfb-btn", action: "click", hold: 760 },
    { selector: ".sfb-btn", action: "click", hold: 720 },
  ],
  "hourglass-sand-timer": [
    { selector: ".hst-btn", index: 0, action: "click", hold: 5650 },
  ],
  "battery-charge-liquid": [
    {
      selector: ".bcl-body",
      index: 0,
      action: "drag",
      x: 0.54,
      y: 0.62,
      progress: 0.11,
      endY: 0.62,
      hold: 460,
    },
    { selector: ".bcl-btn", index: 2, action: "click", hold: 640 },
  ],
  "weather-sky-window": [
    { selector: ".wsw-btn", index: 1, action: "click", hold: 660 },
    { selector: ".wsw-btn", index: 2, action: "click", hold: 660 },
  ],
  "checkout-bag-seal": [
    { selector: ".packbag-btn", index: 0, action: "click", hold: 1070 },
    { selector: ".packbag-btn", index: 0, action: "click", hold: 640 },
  ],
  "architect-blueprint-fold": [
    {
      selector: ".blueplan",
      index: 0,
      action: "drag",
      x: 0.8,
      y: 0.5,
      progress: 0.25,
      endY: 0.5,
      hold: 900,
    },
    { selector: ".wave-key", index: 0, action: "click", hold: 940 },
  ],
  "letterpress-block-press": [
    { selector: ".typeproof", index: 0, action: "click", hold: 650 },
    { selector: ".typeproof", index: 0, action: "click", hold: 650 },
  ],
  "pantone-fan-spread": [
    { selector: ".inkstrip", index: 4, action: "click", hold: 650 },
    { selector: ".wave-key", index: 0, action: "click", hold: 650 },
    { selector: ".wave-key", index: 0, action: "click", hold: 650 },
  ],
  "drafting-compass-arc": [
    {
      selector: ".arcboard",
      index: 0,
      action: "drag",
      x: 0.13,
      y: 0.72,
      progress: 0.68,
      endY: 0.15,
      hold: 510,
    },
    { selector: ".wave-key", index: 0, action: "click", hold: 900 },
  ],
  "paper-guillotine-trim": [
    {
      selector: ".trimknife",
      index: 0,
      action: "drag",
      x: 0.52,
      y: 0.25,
      progress: 0.52,
      endY: 0.93,
      hold: 900,
    },
    { selector: ".wave-key", index: 0, action: "click", hold: 650 },
  ],
  "registration-mark-align": [
    { selector: ".wave-key", index: 0, action: "click", hold: 650 },
    { selector: ".wave-key", index: 0, action: "click", hold: 650 },
  ],
  "book-spine-shelf": [
    { selector: ".typebook", index: 3, action: "click", hold: 650 },
    { selector: ".typebook", index: 0, action: "click", hold: 650 },
  ],
  "louvre-blinds-tilt": [
    {
      selector: ".wave-scale",
      index: 0,
      action: "drag",
      x: 0.61,
      y: 0.5,
      progress: 0.1,
      endY: 0.5,
      hold: 510,
    },
    {
      selector: ".wave-scale",
      index: 0,
      action: "drag",
      x: 0.1,
      y: 0.5,
      progress: 0.93,
      endY: 0.5,
      hold: 510,
    },
  ],
  "drafting-scale-zoom": [
    { selector: ".wave-key", index: 2, action: "click", hold: 650 },
    { selector: ".wave-key", index: 0, action: "click", hold: 650 },
  ],
  "stamp-perforation-sheet": [
    { selector: ".perfbook button", index: 1, action: "click", hold: 650 },
    { selector: ".perfbook button", index: 5, action: "click", hold: 650 },
    { selector: ".wave-key", index: 0, action: "click", hold: 650 },
  ],
  "toggle-rocker-switch": [
    { selector: ".rockplate", index: 0, action: "click", hold: 650 },
    { selector: ".rockplate", index: 0, action: "click", hold: 650 },
  ],
  "dip-switch-bank": [
    { selector: ".dipslot", index: 1, action: "click", hold: 650 },
    { selector: ".dipslot", index: 0, action: "click", hold: 650 },
  ],
  "detent-gear-wheel": [
    { selector: ".toothwheel", index: 0, action: "click", hold: 650 },
    {
      selector: ".toothwheel",
      index: 0,
      action: "drag",
      x: 0.75,
      y: 0.46,
      progress: 0.25,
      endY: 0.44,
      hold: 510,
    },
  ],
  "push-button-latch": [
    { selector: ".latchkey", index: 0, action: "click", hold: 650 },
    { selector: ".latchkey", index: 0, action: "click", hold: 650 },
  ],
  "analog-vu-needle": [
    { selector: ".wave-key", index: 3, action: "click", hold: 650 },
    {
      selector: ".meterproof",
      index: 0,
      action: "drag",
      x: 0.95,
      y: 0.6,
      progress: 0.24,
      endY: 0.55,
      hold: 510,
    },
  ],
  "precision-jog-shuttle": [
    {
      selector: ".jogwell",
      index: 0,
      action: "drag",
      x: 0.12,
      y: 0.52,
      progress: 0.82,
      endY: 0.52,
      hold: 510,
    },
    { selector: ".wave-key", index: 0, action: "click", hold: 650 },
  ],
  "micro-joystick-pad": [
    {
      selector: ".stickwell",
      index: 0,
      action: "drag",
      x: 0.5,
      y: 0.5,
      progress: 0.91,
      endY: 0.21,
      hold: 510,
    },
    { selector: ".wave-key", index: 1, action: "click", hold: 650 },
  ],
  "piano-key-chord": [
    { selector: ".wave-key", index: 1, action: "click", hold: 650 },
    { selector: ".chordbed button", index: 0, action: "click", hold: 650 },
  ],
  "thermostat-ring-dial": [
    {
      selector: ".heatdial",
      index: 0,
      action: "drag",
      x: 0.15,
      y: 0.42,
      progress: 0.82,
      endY: 0.32,
      hold: 510,
    },
    { selector: ".wave-key", index: 1, action: "click", hold: 650 },
  ],
  "safety-cover-switch": [
    { selector: ".guardlid", index: 0, action: "click", hold: 650 },
    { selector: ".guardkey", index: 0, action: "click", hold: 650 },
    { selector: ".wave-key", index: 0, action: "click", hold: 650 },
  ],
  "copy-code-morph": [
    { selector: ".copyshape", index: 0, action: "click", hold: 980 },
  ],
  "like-heart-orbit": [
    { selector: ".heartkey", index: 0, action: "click", hold: 880 },
    { selector: ".heartkey", index: 0, action: "click", hold: 650 },
  ],
  "pill-counter-badge": [
    { selector: ".wave-key", index: 1, action: "click", hold: 650 },
    { selector: ".wave-key", index: 0, action: "click", hold: 650 },
  ],
  "search-shortcut-bar": [
    { selector: ".findtrigger", index: 0, action: "click", hold: 430 },
    { selector: ".findentry", action: "type", text: "动效", hold: 800 },
  ],
  "avatar-presence-ring": [
    { selector: ".memberfan", index: 0, action: "click", hold: 650 },
    { selector: ".memberfan", index: 0, action: "click", hold: 650 },
  ],
  "file-upload-ring": [
    { selector: ".wave-key", index: 0, action: "click", hold: 1210 },
    { selector: ".wave-key", index: 0, action: "click", hold: 650 },
    { selector: ".wave-key", index: 1, action: "click", hold: 650 },
  ],
  "pricing-cycle-flip": [
    { selector: ".wave-key", index: 1, action: "click", hold: 650 },
    { selector: ".wave-key", index: 0, action: "click", hold: 650 },
  ],
  "theme-sun-moon-morph": [
    { selector: ".solar", index: 0, action: "click", hold: 650 },
    { selector: ".solar", index: 0, action: "click", hold: 650 },
  ],
  "notification-bell-ring": [
    { selector: ".chime", index: 0, action: "click", hold: 650 },
    { selector: ".wave-key", index: 0, action: "click", hold: 900 },
  ],
  "download-arrow-tray": [
    { selector: ".filetray", index: 0, action: "click", hold: 990 },
  ],
  "card-peek-fan": [
    {
      selector: ".minifan",
      index: 0,
      action: "drag",
      x: 0.8,
      y: 0.5,
      progress: 0.19,
      endY: 0.55,
      hold: 510,
    },
    { selector: ".minifan", index: 0, action: "click", hold: 650 },
  ],
  "drawer-sheet-detent": [
    {
      selector: ".snaphold",
      index: 0,
      action: "drag",
      x: 0.5,
      y: 0.5,
      progress: 0.5,
      endY: -1.5,
      hold: 510,
    },
    { selector: ".wave-key", index: 0, action: "click", hold: 650 },
  ],
  "sparkline-hover-dot": [
    {
      selector: ".probelayer",
      index: 0,
      action: "drag",
      x: 0.8,
      y: 0.52,
      progress: 0.21,
      endY: 0.62,
      hold: 510,
    },
    { selector: ".dayrow button", index: 3, action: "click", hold: 650 },
  ],
  "donut-segment-focus": [
    { selector: ".ringkey button", index: 1, action: "click", hold: 650 },
    { selector: ".ringkey button", index: 2, action: "click", hold: 650 },
  ],
  "heatmap-cell-wave": [
    { selector: ".heatwave button", index: 0, action: "click", hold: 840 },
    { selector: ".heatwave button", index: 24, action: "click", hold: 840 },
  ],
  "timeline-milestone-rail": [
    { selector: ".milestones button", index: 3, action: "click", hold: 650 },
    { selector: ".milestones button", index: 0, action: "click", hold: 650 },
  ],
  "split-compare-bars": [
    {
      selector: ".splitview",
      index: 0,
      action: "drag",
      x: 0.6,
      y: 0.8,
      progress: 0.22,
      endY: 0.8,
      hold: 510,
    },
    { selector: ".wave-key", index: 2, action: "click", hold: 650 },
  ],
  "masonry-filter-reflow": [
    { selector: ".wave-key", index: 1, action: "click", hold: 650 },
    { selector: ".wave-key", index: 2, action: "click", hold: 650 },
    { selector: ".wave-key", index: 0, action: "click", hold: 650 },
  ],
  "carousel-dot-morph": [
    {
      selector: ".shapeview",
      index: 0,
      action: "drag",
      x: 0.85,
      y: 0.5,
      progress: 0.14,
      endY: 0.5,
      hold: 510,
    },
    { selector: ".shapeindex button", index: 3, action: "click", hold: 650 },
  ],
  "tooltip-arrow-slide": [
    { selector: ".tiptrack button", index: 0, action: "click", hold: 650 },
    { selector: ".tiptrack button", index: 2, action: "click", hold: 650 },
  ],
  "pendulum-cradle-balls": [
    { selector: ".impactset", index: 0, action: "click", hold: 2700 },
  ],
  "water-ripple-ring": [
    { selector: ".pondtouch", index: 0, action: "click", hold: 650 },
    { selector: ".pondtouch", action: "click", x: 0.23, y: 0.65, hold: 1240 },
  ],
  "elevator-floor-roll": [
    { selector: ".floorpad button", index: 5, action: "click", hold: 1300 },
    { selector: ".floorpad button", index: 1, action: "click", hold: 1350 },
  ],
  "traffic-signal-cycle": [
    { selector: ".lampbank button", index: 1, action: "click", hold: 650 },
    { selector: ".lampbank button", index: 0, action: "click", hold: 650 },
  ],
  "compass-rose-tilt": [
    {
      selector: ".azpad",
      index: 0,
      action: "drag",
      x: 0.52,
      y: 0.47,
      progress: 0.9,
      endY: 0.17,
      hold: 510,
    },
    {
      selector: ".azpad",
      index: 0,
      action: "drag",
      x: 0.9,
      y: 0.17,
      progress: 0.25,
      endY: 0.81,
      hold: 510,
    },
  ],
  "magnet-paperclips-pull": [
    {
      selector: ".clipfield",
      index: 0,
      action: "drag",
      x: 0.12,
      y: 0.52,
      progress: 0.82,
      endY: 0.52,
      hold: 510,
    },
    { selector: ".clipfield", index: 0, action: "click", hold: 650 },
  ],
  "domino-chain-fall": [
    { selector: ".chainrow", index: 0, action: "click", hold: 900 },
    { selector: ".wave-key", index: 0, action: "click", hold: 970 },
  ],
  "abacus-bead-slide": [
    {
      selector: ".countbar",
      index: 0,
      action: "drag",
      x: 0.12,
      y: 0.52,
      progress: 0.82,
      endY: 0.52,
      hold: 510,
    },
    { selector: ".wave-key", index: 0, action: "click", hold: 650 },
  ],
  "prism-beam-split": [
    { selector: ".spectrum", index: 0, action: "click", hold: 650 },
    { selector: ".spectrum", index: 0, action: "click", hold: 650 },
  ],
  "paper-plane-launch": [
    { selector: ".wave-key", index: 0, action: "click", hold: 1300 },
  ],
  "metro-map-pin": [
    { selector: ".mmp-btns button", index: 2, action: "click", hold: 680 },
    { selector: ".mmp-btns button", index: 0, action: "click", hold: 680 },
  ],
  "aperture-stop-ring": [
    { selector: ".asr-row button", index: 3, action: "click", hold: 650 },
    { selector: ".asr-row button", index: 0, action: "click", hold: 650 },
  ],
  "type-specimen-pair": [
    { selector: ".tsp-btns button", index: 2, action: "click", hold: 650 },
    { selector: ".tsp-btns button", index: 0, action: "click", hold: 650 },
  ],
  "envelope-wax-lift": [
    { selector: ".ewl-box", index: 0, action: "click", hold: 720 },
    { selector: ".ewl-box", index: 0, action: "click", hold: 680 },
  ],
  "compass-rose-north": [
    { selector: ".crn-row button", index: 1, action: "click", hold: 650 },
    { selector: ".crn-row button", index: 3, action: "click", hold: 650 },
  ],
  "grid-module-snap": [
    { selector: ".gms-slot", index: 3, action: "click", hold: 650 },
    { selector: ".gms-slot", index: 1, action: "click", hold: 650 },
  ],
  "receipt-print-tear": [
    { selector: ".rpt-btn", index: 0, action: "click", hold: 680 },
    { selector: ".rpt-btn", index: 0, action: "click", hold: 680 },
  ],
  "loupe-zoom-slide": [
    { selector: ".lzs-row button", index: 2, action: "click", hold: 650 },
    { selector: ".lzs-row button", index: 0, action: "click", hold: 650 },
  ],
  "binder-clip-clamp": [
    { selector: ".bcc-btn", index: 0, action: "click", hold: 680 },
    { selector: ".bcc-btn", index: 0, action: "click", hold: 680 },
  ],
  "color-chip-fan": [
    { selector: ".ccf-card", index: 1, action: "click", hold: 600 },
    { selector: ".ccf-btn", index: 0, action: "click", hold: 680 },
  ],
  "vernier-zero-slide": [
    { selector: ".vzs-row button", index: 3, action: "click", hold: 650 },
    { selector: ".vzs-row button", index: 1, action: "click", hold: 650 },
  ],
  "metronome-arm-tick": [
    { selector: ".mat-btn", index: 0, action: "click", hold: 680 },
    { selector: ".mat-btn", index: 0, action: "click", hold: 680 },
  ],
  "type-kerning-pair": [
    { selector: ".tkp-row button", index: 0, action: "click", hold: 650 },
    { selector: ".tkp-row button", index: 2, action: "click", hold: 650 },
  ],
  "ledger-tab-flip": [
    { selector: ".ltf-tabs button", index: 1, action: "click", hold: 650 },
    { selector: ".ltf-tabs button", index: 2, action: "click", hold: 650 },
  ],
  "gauge-pressure-bar": [
    { selector: ".gpb-row button", index: 2, action: "click", hold: 650 },
    { selector: ".gpb-row button", index: 0, action: "click", hold: 650 },
  ],
  "slide-projector-tray": [
    { selector: ".spt-btn", index: 0, action: "click", hold: 680 },
    { selector: ".spt-btn", index: 0, action: "click", hold: 680 },
  ],
  "ink-roller-coat": [
    { selector: ".irc-btn", index: 0, action: "click", hold: 750 },
    { selector: ".irc-btn", index: 0, action: "click", hold: 700 },
  ],
  "dial-safe-tumbler": [
    { selector: ".dst-dial", index: 0, action: "click", hold: 600 },
    { selector: ".dst-dial", index: 0, action: "click", hold: 600 },
  ],
  "ruler-cm-inch-flip": [
    { selector: ".rcf-btn", index: 0, action: "click", hold: 650 },
    { selector: ".rcf-btn", index: 0, action: "click", hold: 650 },
  ],
  "film-frame-counter": [
    { selector: ".ffc-btn", index: 0, action: "click", hold: 550 },
    { selector: ".ffc-btn", index: 0, action: "click", hold: 550 },
  ],
  "taste-verdict-stamp": [{"selector":".tvs-acts button","index":1,"action":"click","hold":650},{"selector":".tvs-acts button","index":0,"action":"click","hold":650}],
  "curio-cabinet-sort": [{"selector":".curio-tabs button","index":1,"action":"click","hold":620},{"selector":".curio-tabs button","index":0,"action":"click","hold":620}],
  "longform-outline-unfold": [{"selector":".lou-btn","index":0,"action":"click","hold":650},{"selector":".lou-btn","index":0,"action":"click","hold":650}],
  "denghuo-lamp-pull": [{"selector":".dlp-cord","index":0,"action":"click","hold":680},{"selector":".dlp-book","index":1,"action":"click","hold":680}],
  "penpal-inline-polish": [{"selector":".pip-tabs button","index":1,"action":"click","hold":650},{"selector":".pip-tabs button","index":2,"action":"click","hold":650}],
  "moyu-boss-veil": [{"selector":".mbv-btn","index":0,"action":"click","hold":680},{"selector":".mbv-btn","index":0,"action":"click","hold":680}],
  "wordseed-root-sprout": [{"selector":".wrs-btn","index":0,"action":"click","hold":680},{"selector":".wrs-btn","index":0,"action":"click","hold":680}],
  "idea-radar-funnel": [{"selector":".irf-row button","index":2,"action":"click","hold":650},{"selector":".irf-row button","index":0,"action":"click","hold":650}],
  "readingshelf-epub-shelve": [{"selector":".res-btn","index":0,"action":"click","hold":680},{"selector":".res-btn","index":0,"action":"click","hold":680}],
  "lineage-path-trace": [{"selector":".lpt-row button","index":1,"action":"click","hold":680},{"selector":".lpt-row button","index":2,"action":"click","hold":680}],
  "chameleon-ink-sampler": [{"selector":".cis-presets button","index":1,"action":"click","hold":720},{"selector":".cis-presets button","index":2,"action":"click","hold":720},{"selector":".cis-hide-btn","index":0,"action":"click","hold":760},{"selector":".cis-anchor","index":0,"action":"click","hold":620}],
  "prime-lamp-wall": [{"selector":".plw-seg button","index":1,"action":"click","hold":760},{"selector":".plw-seg button","index":0,"action":"click","hold":760},{"selector":".plw-dot","index":2,"action":"click","hold":720}],
  "darkroom-loupe-compare": [{"selector":".dlc-seg button","index":1,"action":"click","hold":720},{"selector":".dlc-tag","index":0,"action":"click","hold":680},{"selector":".dlc-tag","index":0,"action":"click","hold":680},{"selector":".dlc-seg button","index":0,"action":"click","hold":640}],
  "graph-camera-frame": [{"selector":".gcf-clues button","index":0,"action":"click","hold":820},{"selector":".gcf-clues button","index":1,"action":"click","hold":820},{"selector":".gcf-fit","index":0,"action":"click","hold":720}],
  "reading-temperature-bar": [{"selector":".rtb-actions button","index":0,"action":"click","hold":720},{"selector":".rtb-actions button","index":1,"action":"click","hold":620},{"selector":".rtb-actions button","index":1,"action":"click","hold":760},{"selector":".rtb-actions button","index":2,"action":"click","hold":620}],
  "procedural-rain-synth": [{"selector":".prs-presets button","index":0,"action":"click","hold":720},{"selector":".prs-presets button","index":2,"action":"click","hold":760},{"selector":".prs-presets button","index":1,"action":"click","hold":680}],
  "focus-capsule-morph": [{"selector":".fcm-item","index":2,"action":"click","hold":680},{"selector":".fcm-icon-btn","index":0,"action":"click","hold":720},{"selector":".fcm-dock","index":0,"action":"click","hold":680}],
  "hard-gate-triage": [{"selector":".hgt-gate","index":1,"action":"click","hold":720},{"selector":".hgt-tabs button","index":3,"action":"click","hold":720},{"selector":".hgt-tabs button","index":0,"action":"click","hold":680}],
  "region-crop-analyze": [{"selector":".rca-presets button","index":0,"action":"click","hold":680},{"selector":".rca-submit","index":0,"action":"click","hold":820},{"selector":".rca-submit","index":0,"action":"click","hold":620}],
  "near-miss-spell-gate": [{"selector":".nms-words button","index":2,"action":"click","hold":650},{"selector":".nms-samples button","index":0,"action":"click","hold":780},{"selector":".nms-words button","index":0,"action":"click","hold":650}],
  "evidence-cascade-withdraw": [{"selector":".ecw-primary","index":0,"action":"click","hold":880},{"selector":".ecw-toggle","index":0,"action":"click","hold":720},{"selector":".ecw-primary","index":0,"action":"click","hold":620}],
  "frame-step-filmstrip": [{"selector":".fsf-btns button","index":2,"action":"click","hold":540},{"selector":".fsf-btns button","index":2,"action":"click","hold":540},{"selector":".fsf-save","index":0,"action":"click","hold":760}],
};

export function runTour(
  root: HTMLElement,
  cursor: HTMLElement,
  slug: string,
  speed: number,
  scrollDistance: number,
  finish: () => void,
  _sceneId: string,
) {
  let frame = 0,
    stopped = false;
  let fade: Animation | undefined;
  let x = 0.85,
    y = 0.85;
  function tween(time: number, update: (t: number) => void) {
    return new Promise<void>((resolve) => {
      let start = performance.now(),
        last = start;
      const step = (now: number) => {
        if (stopped) return;
        if (!root.inert) {
          start += now - last;
          last = now;
          frame = requestAnimationFrame(step);
          return;
        }
        last = now;
        const t = Math.max(0, Math.min(1, (now - start) / time));
        update(t);
        if (t < 1) frame = requestAnimationFrame(step);
        else resolve();
      };
      frame = requestAnimationFrame(step);
    });
  }
  const wait = (ms: number) => tween(ms, () => {});
  // Minimum jerk for direct manipulation, with a longer braking phase in transit.
  const ease = (t: number) => t * t * t * (10 + t * (6 * t - 15));
  const glide = (t: number) => ease(t + 0.38 * t * (1 - t));
  let previous: HTMLElement | undefined;
  function clearHover() {
    if (!previous) return;
    previous.dispatchEvent(
      new PointerEvent("pointerout", { pointerType: "mouse", bubbles: true }),
    );
    previous = undefined;
  }
  async function play() {
    void _sceneId;
    const guide = tours[slug];
    if (!guide || stopped) return;
    cursor.style.opacity = "1";
    const ring = root
      .closest(".collection article")
      ?.querySelector<SVGCircleElement>(".guide-progress");
    for (const [step, stop] of guide.entries()) {
      const progress = (fraction: number) =>
        ring?.style.setProperty(
          "stroke-dashoffset",
          String(1 - (step + fraction) / guide.length),
        );
      if (stopped) return;
      const bounds = root.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const target = stop.selector
        ? root.querySelectorAll<HTMLElement>(":scope " + stop.selector)[
            stop.index ?? 0
          ]
        : root;
      if (!target) return;
      if (previous && previous !== target) clearHover();
      const box = target.getBoundingClientRect();
      const tx =
        (box.left - bounds.left + box.width * (stop.x ?? 0.5)) / bounds.width;
      const ty =
        (box.top - bounds.top + box.height * (stop.y ?? 0.5)) / bounds.height;
      const dx = tx - x,
        dy = ty - y;
      const tracking =
        stop.action === "hover" &&
        [
          "spotlight-card",
          "trend-sparkline",
          "loupe-magnifier",
          "magnetic-button",
        ].includes(slug);
      if (tracking && previous !== target) {
        target.dispatchEvent(
          new PointerEvent("pointerover", {
            pointerType: "mouse",
            bubbles: true,
            clientX: box.left + box.width / 2,
            clientY: box.top + box.height / 2,
          }),
        );
        previous = target;
      }
      const duration =
        (165 + Math.sqrt(Math.hypot(dx, dy)) * 480) / Math.sqrt(speed);
      await tween(duration, (t) => {
        progress(t * 0.5);
        const u = glide(t),
          arc = Math.sin(Math.PI * u) * 0.075;
        const px = x + dx * u + dy * arc,
          py = y + dy * u - dx * arc;
        cursor.style.transform = `translate3d(${px * bounds.width}px,${py * bounds.height}px,0)`;
        if (tracking)
          target.dispatchEvent(
            new PointerEvent("pointermove", {
              bubbles: true,
              pointerType: "mouse",
              clientX: bounds.left + px * bounds.width,
              clientY: bounds.top + py * bounds.height,
            }),
          );
      });
      x = tx;
      y = ty;
      if (stop.action === "leave") clearHover();
      if (stop.action === "hover" || stop.action === "click") {
        if (previous !== target) {
          clearHover();
          target.dispatchEvent(
            new PointerEvent("pointerover", {
              bubbles: true,
              pointerType: "mouse",
            }),
          );
          target.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
          previous = target;
        }
      }
      if (stop.action === "type" && target instanceof HTMLInputElement) {
        // Only change the disposable preview. Never focus it or inject global keys.
        for (const char of stop.text ?? "") {
          await wait(172 / Math.sqrt(speed));
          if (stopped || !root.contains(target)) return;
          target.setRangeText(
            char,
            target.value.length,
            target.value.length,
            "end",
          );
          target.dispatchEvent(
            new InputEvent("input", {
              bubbles: true,
              inputType: "insertText",
              data: char,
            }),
          );
        }
      }
      if (stop.action === "click") {
        await wait(126 / Math.sqrt(speed));
        if (stopped || !root.contains(target)) return;
        cursor.dataset.pressed = "true";
        await wait(96 / Math.sqrt(speed));
        if (stopped || !root.contains(target)) return;
        cursor.dataset.pressed = "false";
        // No hit testing, real input, document-level target, or focus change.
        if (target instanceof HTMLButtonElement) target.click();
      }
      if (stop.action === "drag") {
        const track =
          slug === "slide-to-unlock"
            ? target.parentElement!.getBoundingClientRect()
            : box;
        const end =
          (track.left - bounds.left + track.width * (stop.progress ?? 0.5)) /
          bounds.width;
        const endY =
          stop.endY === undefined
            ? y
            : (track.top - bounds.top + track.height * stop.endY) /
              bounds.height;
        const pointer = (event: string, px: number, py: number) => {
          target.dispatchEvent(
            new PointerEvent(event, {
              bubbles: true,
              pointerType: "mouse",
              isPrimary: true,
              pointerId: 1,
              buttons: event === "pointerup" ? 0 : 1,
              clientX: bounds.left + px * bounds.width,
              clientY: bounds.top + py * bounds.height,
            }),
          );
        };
        if (!target.hasAttribute("data-region")) return;
        {
          target.setAttribute("data-tour-drag", "");
          pointer("pointerdown", x, y);
        }
        cursor.dataset.pressed = "true";
        await wait(85 / speed);
        await tween(
          Number(target.dataset.hold) ||
            (610 + Math.min(560, Math.hypot(end - x, endY - y) * 820)) / speed,
          (t) => {
            const px = x + (end - x) * ease(t),
              py = y + (endY - y) * ease(t);
            cursor.style.transform = `translate3d(${px * bounds.width}px,${py * bounds.height}px,0)`;
            pointer("pointermove", px, py);
          },
        );
        x = end;
        y = endY;
        await wait(90);
        if (stopped) return;
        target.removeAttribute("data-tour-drag");
        pointer("pointerup", x, y);
        cursor.dataset.pressed = "false";
      }
      if (stop.action === "scroll") {
        const page = stop.selector
          ? target
          : root.querySelector<HTMLElement>(".magazine");
        if (!page) return;
        const prop = stop.horizontal ? "scrollLeft" : "scrollTop";
        const initial = page[prop];
        const extent = !stop.selector
          ? scrollDistance
          : stop.horizontal
            ? page.scrollWidth - page.clientWidth
            : page.scrollHeight - page.clientHeight;
        const end = extent * (stop.progress ?? 1);
        cursor.dataset.scroll = "true";
        await tween(
          (Math.abs(end - initial) > page.clientHeight * 6 ? 1210 : 920) /
            speed,
          (t) => {
            page[prop] = initial + (end - initial) * ease(t);
          },
        );
        cursor.dataset.scroll = "false";
      }
      await tween((stop.hold ?? 440) / speed, (t) => progress(0.5 + 0.5 * t));
    }
    clearHover();
    cursor.style.opacity = "0";
    // Fade only the disposable layer. A real takeover keeps the visible state.
    fade = root.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 210,
      easing: "ease-in-out",
      fill: "forwards",
    });
    await fade.finished.catch(() => {});
  }
  void play().finally(() => {
    if (!stopped) finish();
  });
  return () => {
    stopped = true;
    fade?.cancel();
    cancelAnimationFrame(frame);
  };
}
