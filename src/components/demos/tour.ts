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
    { selector: ".yc2-chev", index: 1, action: "click", hold: 760 },
    { selector: ".yc2-chev", index: 0, action: "click", hold: 760 },
    { selector: ".yc2-year-btn", action: "click", hold: 880 },
  ],
  "ticket-tear": [
    { selector: ".tt2-stub", action: "drag", x: 0.45, progress: 0.9, hold: 860 },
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
    { selector: ".hs-btn", action: "click", hold: 900 },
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
  "pull-to-refresh": [
    { selector: ".ptr-btn", action: "click", hold: 1100 },
  ],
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
    { x: 0.35, y: 0.42, action: "hover", hold: 520 },
    { x: 0.65, y: 0.56, action: "hover", hold: 520 },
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
    { x: 0.32, y: 0.34, action: "hover", hold: 520 },
    { x: 0.72, y: 0.64, action: "hover", hold: 520 },
  ],
  "slide-to-unlock": [
    { selector: ".stu-thumb", action: "drag", x: 0.5, progress: 0.96, hold: 820 },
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
  "undo-list-glide": [{ selector: ".ulg-del", index: 1, action: "click", hold: 760 }, { selector: ".ulg-undo", action: "click", hold: 640 }],
  "breadcrumb-trail": [{ selector: ".bct-crumb", index: 0, action: "click", hold: 620 }, { selector: ".bct-btns button", index: 1, action: "click", hold: 620 }],
  "radio-detent": [{ selector: ".rd-opt", index: 0, action: "click", hold: 560 }, { selector: ".rd-opt", index: 2, action: "click", hold: 560 }],
  "checkbox-stroke": [{ selector: ".cbs-row", index: 1, action: "click", hold: 520 }, { selector: ".cbs-row", index: 2, action: "click", hold: 520 }],
  "page-turn-nav": [{ selector: ".ptn-btn", index: 3, action: "click", hold: 600 }, { selector: ".ptn-btn", index: 0, action: "click", hold: 600 }],
  "option-filter-box": [{ selector: ".ofb-tabs button", index: 1, action: "click", hold: 620 }, { selector: ".ofb-tabs button", index: 0, action: "click", hold: 620 }],
  "tooltip-spring": [{ selector: ".tsp-btn", index: 0, action: "click", hold: 560 }, { selector: ".tsp-btn", index: 2, action: "click", hold: 560 }],
  "connection-pill": [{ selector: ".cp-tabs button", index: 1, action: "click", hold: 680 }, { selector: ".cp-tabs button", index: 2, action: "click", hold: 680 }],
  "tool-palette": [{ selector: ".tp-btn", index: 1, action: "click", hold: 520 }, { selector: ".tp-btn", index: 3, action: "click", hold: 520 }],
  "side-rail-sheet": [{ selector: ".srs-menu", action: "click", hold: 780 }, { selector: ".srs-close", action: "click", hold: 620 }],
  "trend-sparkline": [{ x: 0.25, y: 0.65, action: "hover", hold: 540 }, { x: 0.85, y: 0.45, action: "hover", hold: 540 }],
  "daily-ring-arc": [{ selector: ".dra-tabs button", index: 2, action: "click", hold: 760 }, { selector: ".dra-tabs button", index: 1, action: "click", hold: 640 }],
  "loupe-magnifier": [{ x: 0.35, y: 0.45, action: "hover", hold: 600 }, { x: 0.72, y: 0.55, action: "hover", hold: 600 }],
  "frame-stepper": [{ selector: ".fs-bar button", index: 1, action: "click", hold: 560 }, { selector: ".fs-bar button", index: 0, action: "click", hold: 560 }],
  "loop-lightbox": [{ selector: ".ll-btn", index: 1, action: "click", hold: 640 }, { selector: ".ll-btn", index: 1, action: "click", hold: 640 }],
  "poster-reel-strip": [{ selector: ".prs-card", index: 2, action: "click", hold: 640 }, { selector: ".prs-card", index: 0, action: "click", hold: 640 }],
  "region-focus-zoom": [{ selector: ".rfz-tabs button", index: 1, action: "click", hold: 720 }, { selector: ".rfz-tabs button", index: 0, action: "click", hold: 620 }],
  "print-grid-select": [{ selector: ".pgs-tile", index: 0, action: "click", hold: 500 }, { selector: ".pgs-tile", index: 4, action: "click", hold: 500 }],
  "canvas-tidy-sort": [{ selector: ".cts-btn", action: "click", hold: 820 }, { selector: ".cts-btn", action: "click", hold: 680 }],
  "mini-player-morph": [{ selector: ".mpm-toggle", action: "click", hold: 760 }, { selector: ".mpm-toggle", action: "click", hold: 620 }],
  "inline-expand-card": [{ selector: ".iec-head", action: "click", hold: 740 }, { selector: ".iec-head", action: "click", hold: 600 }],
  "list-detail-morph": [{ selector: ".ldm-row", index: 1, action: "click", hold: 760 }, { selector: ".ldm-back", action: "click", hold: 620 }],
  "code-snippet-fold": [{ selector: ".csf2-toggle", action: "click", hold: 740 }, { selector: ".csf2-toggle", action: "click", hold: 600 }],
  "line-width-measure": [{ selector: ".lwm-tabs button", index: 0, action: "click", hold: 640 }, { selector: ".lwm-tabs button", index: 2, action: "click", hold: 640 }],
  "skeleton-to-article": [{ selector: ".sta-btn", action: "click", hold: 1100 }],
  "cover-blur-reveal": [{ selector: ".cbr-btn", action: "click", hold: 1000 }],
  "bookmark-fly-in": [{ selector: ".bfi-btn", action: "click", hold: 740 }, { selector: ".bfi-btn", action: "click", hold: 620 }],
  "upload-cloud-seal": [{ selector: ".ucs-btn", action: "click", hold: 1400 }],
  "retry-progress-bar": [{ selector: ".rpb-btn", action: "click", hold: 1200 }],
  "ink-highlight-note": [{ selector: ".ihn-mark", action: "click", hold: 680 }, { selector: ".ihn-mark", action: "click", hold: 680 }],
  "month-roller-sheet": [{ selector: ".mrs-nav button", index: 1, action: "click", hold: 620 }, { selector: ".mrs-day", index: 9, action: "click", hold: 540 }],
  "underline-tab-glide": [{ selector: ".utg-btn", index: 1, action: "click", hold: 600 }, { selector: ".utg-btn", index: 2, action: "click", hold: 600 }],
  "year-shelf-expand": [{ selector: ".yse-spine", index: 0, action: "click", hold: 680 }, { selector: ".yse-spine", index: 2, action: "click", hold: 680 }],
  "vernier-scale-slider": [{ selector: ".vss-stops button", index: 2, action: "click", hold: 620 }, { selector: ".vss-stops button", index: 0, action: "click", hold: 620 }],
  "priority-filter-exit": [{ selector: ".pfe-toggle", action: "click", hold: 760 }, { selector: ".pfe-toggle", action: "click", hold: 640 }],
  "micro-toggle-wave": [{ selector: ".mtw-switch", action: "click", hold: 760 }, { selector: ".mtw-switch", action: "click", hold: 760 }],
  "asset-drop-landing": [{ selector: ".adl-btn", action: "click", hold: 800 }, { selector: ".adl-btn", action: "click", hold: 640 }],
  "action-undo-banner": [{ selector: ".aub-act", action: "click", hold: 760 }, { selector: ".aub-undo", action: "click", hold: 620 }],
  "stream-chat-follow": [{ selector: ".scf-btn", action: "click", hold: 620 }, { selector: ".scf-btn", action: "click", hold: 620 }],
  "faq-plus-morph": [{ selector: ".fpm-q", index: 1, action: "click", hold: 700 }, { selector: ".fpm-q", index: 0, action: "click", hold: 640 }],
  "bounded-meter-step": [{ selector: ".bms-btn", index: 1, action: "click", hold: 400 }, { selector: ".bms-btn", index: 1, action: "click", hold: 400 }, { selector: ".bms-btn", index: 1, action: "click", hold: 520 }],
  "sort-order-reorder": [{ selector: ".sor-tabs button", index: 1, action: "click", hold: 740 }, { selector: ".sor-tabs button", index: 2, action: "click", hold: 740 }],
  "reading-depth-bar": [{ selector: ".rdb-tabs button", index: 3, action: "click", hold: 720 }, { selector: ".rdb-tabs button", index: 0, action: "click", hold: 620 }],
  "conflict-rename-pill": [{ selector: ".crp-ghost", action: "click", hold: 560 }, { selector: ".crp-btn", action: "click", hold: 680 }],
  "async-result-swap": [{ selector: ".ars-btn", action: "click", hold: 960 }],
  "reply-insert-glide": [{ selector: ".rig-btn", action: "click", hold: 760 }, { selector: ".rig-btn", action: "click", hold: 620 }],
  "command-cursor-glide": [{ selector: ".ccg-row", index: 2, action: "hover", hold: 520 }, { selector: ".ccg-row", index: 3, action: "hover", hold: 520 }],
  "batch-history-undo": [{ selector: ".bhu-btn", action: "click", hold: 780 }, { selector: ".bhu-btn", action: "click", hold: 780 }],
  "kinetic-grid-morph": [{ selector: ".kgm-tabs button", index: 1, action: "click", hold: 740 }, { selector: ".kgm-tabs button", index: 3, action: "click", hold: 740 }],
  "vinyl-sleeve-pull": [{ selector: ".vsp-btn", action: "click", hold: 880 }, { selector: ".vsp-btn", action: "click", hold: 740 }],
  "contact-fan-deck": [{ selector: ".cfd-print", index: 2, action: "click", hold: 640 }, { selector: ".cfd-print", index: 0, action: "click", hold: 640 }],
  "baseline-rise": [{ selector: ".br-btn", action: "click", hold: 900 }],
  "swiss-rail-clock": [{ selector: ".src-btn", action: "click", hold: 680 }, { selector: ".src-btn", action: "click", hold: 900 }],
  "split-curtain-wipe": [{ selector: ".scw-tabs button", index: 1, action: "click", hold: 740 }, { selector: ".scw-tabs button", index: 2, action: "click", hold: 740 }],
  "odometer-counter": [{ selector: ".oc-tabs button", index: 1, action: "click", hold: 760 }, { selector: ".oc-tabs button", index: 2, action: "click", hold: 760 }],
  "modular-grid-expand": [{ selector: ".mge-col", index: 2, action: "click", hold: 680 }, { selector: ".mge-col", index: 0, action: "click", hold: 680 }],
  "masthead-compress": [{ selector: ".mc-btn", action: "click", hold: 760 }, { selector: ".mc-btn", action: "click", hold: 680 }],
  "crosshair-snap-grid": [{ selector: ".csg-node", index: 1, action: "click", hold: 520 }, { selector: ".csg-node", index: 9, action: "click", hold: 520 }],
  "type-invert-hover": [{ selector: ".tih-row", index: 0, action: "hover", hold: 520 }, { selector: ".tih-row", index: 2, action: "hover", hold: 520 }],
  "access-gate-pill": [{ selector: ".agp-btn", action: "click", hold: 640 }, { selector: ".agp-btn", action: "click", hold: 640 }],
  "accordion-lift-rows": [{ selector: ".alr-q", index: 1, action: "click", hold: 720 }, { selector: ".alr-q", index: 0, action: "click", hold: 640 }],
  "source-chip-intake": [{ selector: ".sci-add", action: "click", hold: 600 }, { selector: ".sci-add", action: "click", hold: 600 }],
  "align-glyph-bar": [{ selector: ".agb-tabs button", index: 1, action: "click", hold: 640 }, { selector: ".agb-tabs button", index: 2, action: "click", hold: 640 }],
  "anchor-copy-badge": [{ selector: ".acb-btn", action: "click", hold: 900 }],
  "approval-queue-flow": [{ selector: ".aqf-ok", action: "click", hold: 760 }, { selector: ".aqf-no", action: "click", hold: 760 }],
  "archive-pocket-drop": [{ selector: ".apd-pocket", action: "click", hold: 800 }, { selector: ".apd-pocket", action: "click", hold: 680 }],
  "attachment-route-chip": [{ selector: ".arc-box", index: 0, action: "click", hold: 620 }, { selector: ".arc-box", index: 2, action: "click", hold: 620 }],
  "backlink-peek-card": [{ selector: ".bpc-link", action: "click", hold: 680 }, { selector: ".bpc-link", action: "click", hold: 680 }],
  "backup-stage-steps": [{ selector: ".bss-btn", action: "click", hold: 720 }, { selector: ".bss-btn", action: "click", hold: 720 }],
  "batch-pick-bar": [{ selector: ".bpb-row", index: 1, action: "click", hold: 540 }, { selector: ".bpb-bar button", action: "click", hold: 620 }],
  "bind-volumes-stack": [{ selector: ".bvs-btn", action: "click", hold: 800 }, { selector: ".bvs-btn", action: "click", hold: 680 }],
  "bookmark-fold-tab": [{ selector: ".bft-btn", action: "click", hold: 680 }, { selector: ".bft-btn", action: "click", hold: 680 }],
  "branch-tree-expand": [{ selector: ".bte-root", action: "click", hold: 720 }, { selector: ".bte-root", action: "click", hold: 640 }],
  "bridge-line-connect": [{ selector: ".blc-btn", action: "click", hold: 760 }, { selector: ".blc-btn", action: "click", hold: 760 }],
  "brief-sort-switch": [{ selector: ".bss2-btn", action: "click", hold: 760 }, { selector: ".bss2-btn", action: "click", hold: 680 }],
  "budget-threshold-bar": [{ selector: ".btb-tabs button", index: 2, action: "click", hold: 740 }, { selector: ".btb-tabs button", index: 0, action: "click", hold: 640 }],
  "category-slot-create": [{ selector: ".csc-btn", action: "click", hold: 620 }, { selector: ".csc-btn", action: "click", hold: 620 }],
  "chapter-days-strip": [{ selector: ".cds2-day", index: 3, action: "click", hold: 520 }, { selector: ".cds2-day", index: 5, action: "click", hold: 520 }],
  "character-chain-link": [{ selector: ".ccl-btn", action: "click", hold: 760 }, { selector: ".ccl-btn", action: "click", hold: 760 }],
  "chat-dock-corner": [{ selector: ".cdc-trig", action: "click", hold: 760 }, { selector: ".cdc-trig", action: "click", hold: 640 }],
  "clear-field-sweep": [{ selector: ".cfs-x", action: "click", hold: 680 }, { selector: ".cfs-restore", action: "click", hold: 620 }],
  "clone-node-wire": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "concept-merge-orb": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "thread-continue-bar": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "resend-countdown-ring": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "cross-library-bridge": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "date-hover-preview": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "density-toggle-grid": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "relation-orbit-card": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "diff-context-fold": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "draft-autosave-pill": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "draft-link-chips": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "draft-saved-toast": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "dual-run-compare": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "duplicate-card-fork": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "wait-eta-meter": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "evidence-fold-card": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "evidence-split-view": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "feed-check-pulse": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "filter-chip-slide": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "first-line-lead": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "graph-island-cluster": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "guide-pause-pill": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "history-scope-bar": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "image-batch-stack": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "image-inline-insert": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "image-usage-meter": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "impact-confirm-card": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "eyedropper-sample-lens": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "inline-evidence-pop": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "intake-queue-line": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "jacket-title-link": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "lead-story-focus": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "line-player-bar": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "list-fill-hydrate": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "margin-note-dodge": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "margin-link-beam": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "margin-minimap-peek": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "margin-shelf-slide": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "search-hit-marks": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "storage-split-bar": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "merge-nodes-snap": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "model-scope-switch": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "next-pick-carousel": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "graph-node-zoom": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "note-compose-pad": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "note-import-tray": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "footnote-jump-return": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "orbit-neighbor-ring": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "orphan-note-adopt": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "outline-fill-sync": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "page-overlay-sheet": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "page-seek-scrubber": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "page-window-shift": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "pair-glyph-kern": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "paired-paper-compare": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "paper-tone-swatch": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "paragraph-rewrite-diff": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "parallel-claim-cards": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "parallel-draft-swap": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "parse-pages-stream": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "path-drill-steps": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "path-reverse-flow": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "pause-batch-queue": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "popup-origin-spring": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "port-cable-match": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "poster-format-ratio": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "poster-status-stamp": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "preview-expand-tile": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "project-action-strip": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "prompt-join-merge": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "proof-focus-dim": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "query-range-brush": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "quiet-page-veil": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "quiz-answer-reveal": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "quote-book-pull": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "quote-question-flip": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "reading-depth-track": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "reading-desk-spread": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "reading-veil-bar": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "flashcard-recall-flip": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "cloze-recall-gaps": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "reference-copy-chip": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "refresh-proof-stamp": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "reply-inline-attach": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "report-refresh-pulse": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "report-row-reveal": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "diff-resolve-merge": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "caret-draft-restore": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "restore-lock-seal": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "result-return-back": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "return-mark-anchor": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "review-return-card": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "revision-track-bar": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "sentence-pair-align": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "serial-read-chapter": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "shelf-flow-row": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "snapshot-roll-film": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "sort-exit-glide": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "source-stitch-join": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "split-spine-hinge": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "suggest-join-pill": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "summary-cancel-stop": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "tab-contour-glide": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "tag-remainder-pill": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "task-dock-minimize": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "then-now-toggle": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "thought-card-rise": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "thread-switch-slide": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "toc-anchor-rail": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "toc-dedupe-collapse": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "topic-landing-card": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "trace-path-draw": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "type-history-undo": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "type-reset-spring": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "version-restore-scrub": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "week-recap-card": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "word-wrap-breathe": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "year-bridge-span": [{ selector: "button", index: 0, action: "click", hold: 700 }],
  "spiral-notebook-flip": [{"selector":".snf-next","action":"click","hold":720},{"selector":".snf-prev","action":"click","hold":680}],
  "wax-seal-press": [{"selector":".wsp-btn","action":"click","hold":860},{"selector":".wsp-btn","action":"click","hold":640}],
  "polaroid-develop": [{"selector":".pld-btn","action":"click","hold":980}],
  "sticky-note-curl": [{"selector":".snc-hint","action":"click","hold":740}],
  "folder-tab-drawer": [{"selector":".ftd-tab","index":0,"action":"click","hold":660},{"selector":".ftd-front","action":"click","hold":680}],
  "clip-binder-clamp": [{"selector":".cbc-btn","action":"click","hold":680},{"selector":".cbc-btn","action":"click","hold":640}],
  "rubber-stamp-ink": [{"selector":".rsi-wheel","index":0,"action":"click","hold":480},{"selector":".rsi-btn","action":"click","hold":760}],
  "origami-card-unfold": [{"selector":".ocu-btn","index":2,"action":"click","hold":740},{"selector":".ocu-btn","index":0,"action":"click","hold":640}],
  "paper-shredder-confirm": [{"selector":".psc-btn","action":"click","hold":900},{"selector":".psc-btn","action":"click","hold":680}],
  "bookmark-ribbon-pull": [{"selector":".brp-ribbon","action":"click","hold":720},{"selector":".brp-ribbon","action":"click","hold":620}],
  "vernier-caliper-measure": [{"selector":".vcm-slider","action":"click","x":0.72,"hold":660}],
  "metronome-pendulum": [{"selector":".mtp-btn","action":"click","hold":600},{"selector":".mtp-btn","action":"click","hold":700}],
  "combination-lock-dial": [{"selector":".cld-wheel","index":2,"action":"click","hold":780},{"selector":".cld-wheel","index":2,"action":"click","hold":640}],
  "camera-aperture-iris": [{"selector":".cai-btn","index":4,"action":"click","hold":700},{"selector":".cai-btn","index":0,"action":"click","hold":660}],
  "chronograph-stopwatch": [{"selector":".chs-btn","index":0,"action":"click","hold":700},{"selector":".chs-btn","index":1,"action":"click","hold":660}],
  "spirit-level-bubble": [{"selector":".slb-snap","action":"click","hold":680}],
  "compass-needle-orient": [{"selector":".cno-dial","action":"click","hold":700},{"selector":".cno-dial","action":"click","hold":680}],
  "spring-scale-weigh": [{"selector":".ssw-btn","index":3,"action":"click","hold":760},{"selector":".ssw-btn","index":0,"action":"click","hold":640}],
  "slide-rule-calc": [{"selector":".src-range","action":"click","x":0.8,"hold":680}],
  "barometer-needle-tap": [{"selector":".bnt-btn","index":2,"action":"click","hold":620},{"selector":".bnt-tap","action":"click","hold":740}],
  "cassette-tape-deck": [{"selector":".ctd-key","index":1,"action":"click","hold":820},{"selector":".ctd-key","index":0,"action":"click","hold":620}],
  "mixer-fader-bank": [{"selector":".mfb-btn","index":2,"action":"click","hold":700},{"selector":".mfb-btn","index":0,"action":"click","hold":680}],
  "synth-patch-cables": [{"selector":".spc-btn","index":2,"action":"click","hold":720},{"selector":".spc-btn","index":0,"action":"click","hold":660}],
  "film-strip-advance": [{"selector":".fsa-btn","action":"click","hold":680},{"selector":".fsa-btn","action":"click","hold":680}],
  "eq-curve-sculpt": [{"selector":".eqc-btn","index":2,"action":"click","hold":700},{"selector":".eqc-btn","index":0,"action":"click","hold":680}],
  "projector-slide-carousel": [{"selector":".psc2-btn","action":"click","hold":760}],
  "turntable-tonearm": [{"selector":".tta-btn","action":"click","hold":720},{"selector":".tta-btn","action":"click","hold":660}],
  "dimmer-lamp-pull": [{"selector":".dlp-pull","action":"click","hold":680},{"selector":".dlp-pull","action":"click","hold":680}],
  "loupe-rgb-subpixel": [{"selector":".lrs-poster","action":"hover","x":0.35,"y":0.5,"hold":620},{"selector":".lrs-poster","action":"hover","x":0.68,"y":0.45,"hold":620}],
  "cinema-clapboard-snap": [{"selector":".ccs-btn","action":"click","hold":740}],
  "credit-card-flip-3d": [{"selector":".ccf-btn","action":"click","hold":820},{"selector":".ccf-btn","action":"click","hold":680}],
  "otp-magnetic-slots": [{"selector":".oms-btn","action":"click","hold":640},{"selector":".oms-btn","action":"click","hold":820}],
  "range-price-histogram": [{"selector":".rph-btn","index":0,"action":"click","hold":680},{"selector":".rph-btn","index":2,"action":"click","hold":680}],
  "time-wheel-drum": [{"selector":".twd-col","index":0,"action":"click","hold":620},{"selector":".twd-col","index":1,"action":"click","hold":620}],
  "color-wheel-loupe": [{"selector":".cwl-dot","index":2,"action":"click","hold":640},{"selector":".cwl-dot","index":3,"action":"click","hold":640}],
  "star-rating-burst": [{"selector":".srb-star","index":4,"action":"click","hold":640},{"selector":".srb-star","index":2,"action":"click","hold":640}],
  "emoji-reaction-dock": [{"selector":".erd-btn","index":1,"action":"click","hold":640},{"selector":".erd-btn","index":2,"action":"click","hold":640}],
  "tag-composer-chips": [{"selector":".tcc-chip.more","action":"click","hold":680}],
  "voice-memo-hold": [{"selector":".vmh-pill","action":"click","hold":980},{"selector":".vmh-pill","action":"click","hold":620}],
  "signature-ink-pad": [{"selector":".sip-btn","action":"click","hold":640},{"selector":".sip-btn","action":"click","hold":980}],
  "dynamic-island-morph": [{"selector":".dim-btn","index":2,"action":"click","hold":720},{"selector":".dim-btn","index":0,"action":"click","hold":660}],
  "radial-pie-menu": [{"selector":".rpm-core","action":"click","hold":640},{"selector":".rpm-core","action":"click","hold":700}],
  "bento-tile-expand": [{"selector":".bte-tile","index":2,"action":"click","hold":700},{"selector":".bte-tile","index":0,"action":"click","hold":680}],
  "floating-compass-toc": [{"selector":".fct-row","index":4,"action":"click","hold":660},{"selector":".fct-row","index":1,"action":"click","hold":660}],
  "kanban-card-lift": [{"selector":".kcl-btn","action":"click","hold":740},{"selector":".kcl-btn","action":"click","hold":680}],
  "split-flap-board": [{"selector":".sfb-btn","action":"click","hold":760},{"selector":".sfb-btn","action":"click","hold":720}],
  "hourglass-sand-timer": [{"selector":".hst-btn","action":"click","hold":780}],
  "battery-charge-liquid": [{"selector":".bcl-btn","index":2,"action":"click","hold":720},{"selector":".bcl-btn","index":0,"action":"click","hold":680}],
  "weather-sky-window": [{"selector":".wsw-btn","index":1,"action":"click","hold":660},{"selector":".wsw-btn","index":2,"action":"click","hold":660}],
  "checkout-bag-seal": [{"selector":".cbs-btn","action":"click","hold":780},{"selector":".cbs-btn","action":"click","hold":640}],
  "architect-blueprint-fold": [{"selector":".abf-btn","action":"click","hold":700},{"selector":".abf-btn","action":"click","hold":700}],
  "letterpress-block-press": [{"selector":".lbp-btn","action":"click","hold":660},{"selector":".lbp-btn","action":"click","hold":660}],
  "pantone-fan-spread": [{"selector":".pfs-btn","action":"click","hold":640},{"selector":".pfs-btn","action":"click","hold":680}],
  "drafting-compass-arc": [{"selector":".dca-btn","action":"click","hold":660},{"selector":".dca-btn","action":"click","hold":760}],
  "paper-guillotine-trim": [{"selector":".pgt-btn","action":"click","hold":680},{"selector":".pgt-btn","action":"click","hold":640}],
  "registration-mark-align": [{"selector":".rma-btn","action":"click","hold":700},{"selector":".rma-btn","action":"click","hold":640}],
  "book-spine-shelf": [{"selector":".bss-book","index":3,"action":"click","hold":620},{"selector":".bss-book","index":1,"action":"click","hold":620}],
  "louvre-blinds-tilt": [{"selector":".lbt-range","action":"click","x":0.8,"hold":680}],
  "drafting-scale-zoom": [{"selector":".dsz-btn","index":2,"action":"click","hold":660},{"selector":".dsz-btn","index":0,"action":"click","hold":660}],
  "stamp-perforation-sheet": [{"selector":".sps-stamp","index":0,"action":"click","hold":540},{"selector":".sps-stamp","index":4,"action":"click","hold":620}],
  "toggle-rocker-switch": [{"selector":"button","index":0,"action":"click","hold":640}],
  "dip-switch-bank": [{"selector":"button","index":0,"action":"click","hold":640}],
  "detent-gear-wheel": [{"selector":"button","index":0,"action":"click","hold":640}],
  "push-button-latch": [{"selector":"button","index":0,"action":"click","hold":640}],
  "analog-vu-needle": [{"selector":"button","index":0,"action":"click","hold":640}],
  "precision-jog-shuttle": [{"selector":"button","index":0,"action":"click","hold":640}],
  "micro-joystick-pad": [{"selector":"button","index":0,"action":"click","hold":640}],
  "piano-key-chord": [{"selector":"button","index":0,"action":"click","hold":640}],
  "thermostat-ring-dial": [{"selector":"button","index":0,"action":"click","hold":640}],
  "safety-cover-switch": [{"selector":"button","index":0,"action":"click","hold":640}],
  "copy-code-morph": [{"selector":"button","index":0,"action":"click","hold":640}],
  "like-heart-orbit": [{"selector":"button","index":0,"action":"click","hold":640}],
  "pill-counter-badge": [{"selector":"button","index":0,"action":"click","hold":640}],
  "search-shortcut-bar": [{"selector":"button","index":0,"action":"click","hold":640}],
  "avatar-presence-ring": [{"selector":"button","index":0,"action":"click","hold":640}],
  "file-upload-ring": [{"selector":"button","index":0,"action":"click","hold":640}],
  "pricing-cycle-flip": [{"selector":"button","index":0,"action":"click","hold":640}],
  "theme-sun-moon-morph": [{"selector":"button","index":0,"action":"click","hold":640}],
  "notification-bell-ring": [{"selector":"button","index":0,"action":"click","hold":640}],
  "download-arrow-tray": [{"selector":"button","index":0,"action":"click","hold":640}],
  "card-peek-fan": [{"selector":"button","index":0,"action":"click","hold":620}],
  "drawer-sheet-detent": [{"selector":"button","index":0,"action":"click","hold":620}],
  "sparkline-hover-dot": [{"selector":"button","index":0,"action":"click","hold":620}],
  "donut-segment-focus": [{"selector":"button","index":0,"action":"click","hold":620}],
  "heatmap-cell-wave": [{"selector":"button","index":0,"action":"click","hold":620}],
  "timeline-milestone-rail": [{"selector":"button","index":0,"action":"click","hold":620}],
  "split-compare-bars": [{"selector":"button","index":0,"action":"click","hold":620}],
  "masonry-filter-reflow": [{"selector":"button","index":0,"action":"click","hold":620}],
  "carousel-dot-morph": [{"selector":"button","index":0,"action":"click","hold":620}],
  "tooltip-arrow-slide": [{"selector":"button","index":0,"action":"click","hold":620}],
  "pendulum-cradle-balls": [{"selector":"button","index":0,"action":"click","hold":680}],
  "water-ripple-ring": [{"selector":"button","index":0,"action":"click","hold":680}],
  "elevator-floor-roll": [{"selector":"button","index":0,"action":"click","hold":680}],
  "traffic-signal-cycle": [{"selector":"button","index":0,"action":"click","hold":680}],
  "compass-rose-tilt": [{"selector":"button","index":0,"action":"click","hold":680}],
  "magnet-paperclips-pull": [{"selector":"button","index":0,"action":"click","hold":680}],
  "domino-chain-fall": [{"selector":"button","index":0,"action":"click","hold":680}],
  "abacus-bead-slide": [{"selector":"button","index":0,"action":"click","hold":680}],
  "prism-beam-split": [{"selector":"button","index":0,"action":"click","hold":680}],
  "paper-plane-launch": [{"selector":"button","index":0,"action":"click","hold":680}],
  "metro-map-pin": [{"selector":".mmp-btns button","index":2,"action":"click","hold":680},{"selector":".mmp-btns button","index":0,"action":"click","hold":680}],
  "aperture-stop-ring": [{"selector":".asr-row button","index":3,"action":"click","hold":650},{"selector":".asr-row button","index":0,"action":"click","hold":650}],
  "type-specimen-pair": [{"selector":".tsp-btns button","index":2,"action":"click","hold":650},{"selector":".tsp-btns button","index":0,"action":"click","hold":650}],
  "envelope-wax-lift": [{"selector":".ewl-box","index":0,"action":"click","hold":720},{"selector":".ewl-box","index":0,"action":"click","hold":680}],
  "compass-rose-north": [{"selector":".crn-row button","index":1,"action":"click","hold":650},{"selector":".crn-row button","index":3,"action":"click","hold":650}],
  "grid-module-snap": [{"selector":".gms-slot","index":3,"action":"click","hold":650},{"selector":".gms-slot","index":1,"action":"click","hold":650}],
  "receipt-print-tear": [{"selector":".rpt-btn","index":0,"action":"click","hold":680},{"selector":".rpt-btn","index":0,"action":"click","hold":680}],
  "loupe-zoom-slide": [{"selector":".lzs-row button","index":2,"action":"click","hold":650},{"selector":".lzs-row button","index":0,"action":"click","hold":650}],
  "binder-clip-clamp": [{"selector":".bcc-btn","index":0,"action":"click","hold":680},{"selector":".bcc-btn","index":0,"action":"click","hold":680}],
  "color-chip-fan": [{"selector":".ccf-card","index":1,"action":"click","hold":600},{"selector":".ccf-btn","index":0,"action":"click","hold":680}],
  "vernier-zero-slide": [{"selector":".vzs-row button","index":3,"action":"click","hold":650},{"selector":".vzs-row button","index":1,"action":"click","hold":650}],
  "metronome-arm-tick": [{"selector":".mat-btn","index":0,"action":"click","hold":680},{"selector":".mat-btn","index":0,"action":"click","hold":680}],
  "type-kerning-pair": [{"selector":".tkp-row button","index":0,"action":"click","hold":650},{"selector":".tkp-row button","index":2,"action":"click","hold":650}],
  "ledger-tab-flip": [{"selector":".ltf-tabs button","index":1,"action":"click","hold":650},{"selector":".ltf-tabs button","index":2,"action":"click","hold":650}],
  "gauge-pressure-bar": [{"selector":".gpb-row button","index":2,"action":"click","hold":650},{"selector":".gpb-row button","index":0,"action":"click","hold":650}],
  "slide-projector-tray": [{"selector":".spt-btn","index":0,"action":"click","hold":680},{"selector":".spt-btn","index":0,"action":"click","hold":680}],
  "ink-roller-coat": [{"selector":".irc-btn","index":0,"action":"click","hold":750},{"selector":".irc-btn","index":0,"action":"click","hold":700}],
  "dial-safe-tumbler": [{"selector":".dst-dial","index":0,"action":"click","hold":600},{"selector":".dst-dial","index":0,"action":"click","hold":600}],
  "ruler-cm-inch-flip": [{"selector":".rcf-btn","index":0,"action":"click","hold":650},{"selector":".rcf-btn","index":0,"action":"click","hold":650}],
  "film-frame-counter": [{"selector":".ffc-btn","index":0,"action":"click","hold":550},{"selector":".ffc-btn","index":0,"action":"click","hold":550}],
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
      const tracking = false;
      const duration =
        (165 + Math.sqrt(Math.hypot(dx, dy)) * 480) /
        Math.sqrt(speed);
      await tween(duration, (t) => {
        progress(t * 0.5);
        const u = glide(t),
          arc = Math.sin(Math.PI * u) * 0.075;
        const px = x + dx * u + dy * arc,
          py = y + dy * u - dx * arc;
        cursor.style.transform = `translate3d(${px * bounds.width}px,${py * bounds.height}px,0)`;
        if (tracking)
          root.firstElementChild?.dispatchEvent(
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
          slug === "resizable-rail"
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
              buttons: event === "pointerup" ? 0 : 1,
              clientX: bounds.left + px * bounds.width,
              clientY: bounds.top + py * bounds.height,
            }),
          );
        };
        if (target.hasAttribute("data-region")) {
          target.setAttribute("data-tour-drag", "");
          pointer("pointerdown", x, y);
        }
        cursor.dataset.pressed = "true";
        await wait(85 / speed);
        await tween(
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
