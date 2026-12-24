import type { ComponentType } from "react";
import type { Props } from "./confirm-dialog";
import F_breadcrumb from "./breadcrumb";
import F_confirm_dialog from "./confirm-dialog";
import F_side_drawer from "./side-drawer";
import F_simple_select from "./simple-select";
import F_radio_group from "./radio-group";
import F_check_group from "./check-group";
import F_binary_switch from "./binary-switch";
import F_faq_panel from "./faq-panel";
import F_page_nav from "./page-nav";
import F_standard_tabs from "./standard-tabs";
import F_help_tip from "./help-tip";
import F_undo_toast from "./undo-toast";
import F_photo_curtain from "./photo-curtain";
import F_margin_flow from "./margin-flow";
import F_path_reverse from "./path-reverse";
import F_frame_step from "./frame-step";
import F_ink_sample from "./ink-sample";
import F_canvas_sort from "./canvas-sort";
import F_photo_lens from "./photo-lens";
import F_pair_glyph from "./pair-glyph";
import F_mini_listen from "./mini-listen";
import F_region_zoom from "./region-zoom";
import F_shelf_year from "./shelf-year";
import F_topic_shift from "./topic-shift";
import F_loop_gallery from "./loop-gallery";
import F_port_match from "./port-match";
import F_path_history from "./path-history";
import F_asset_landing from "./asset-landing";
import F_clone_graph from "./clone-graph";
import F_priority_exit from "./priority-exit";
import F_inline_inspector from "./inline-inspector";
import F_book_hinge from "./book-hinge";
import F_wave_scrub from "./wave-scrub";
import F_calendar_shift from "./calendar-shift";
import F_trend_lens from "./trend-lens";
import F_jacket_hover from "./jacket-hover";
import F_portrait_stack from "./portrait-stack";
import F_poster_reel from "./poster-reel";
import F_daily_arc from "./daily-arc";
import F_precision_dial from "./precision-dial";
import F_week_bars from "./week-bars";
import F_bookmark_ribbon from "./bookmark-ribbon";
import F_resizable_rail from "./resizable-rail";
import F_tab_contour from "./tab-contour";
import F_print_picker from "./print-picker";
import F_poster_format from "./poster-format";
import F_step_bound from "./step-bound";
import F_node_zoom from "./node-zoom";
import F_density_lock from "./density-lock";
import F_undo_stack from "./undo-stack";
import F_budget_fill from "./budget-fill";
import F_recall_card from "./recall-card";
import F_page_window from "./page-window";
import F_tag_fold from "./tag-fold";
import F_eye_shutter from "./eye-shutter";
import F_media_split from "./media-split";
import F_diff_context from "./diff-context";
import F_task_dock from "./task-dock";
import F_orbit_neighbors from "./orbit-neighbors";
import F_date_preview from "./date-preview";
import F_reading_veil from "./reading-veil";
import F_backlink_peek from "./backlink-peek";
import F_mark_matches from "./mark-matches";
import F_clear_field from "./clear-field";
import F_countdown_lock from "./countdown-lock";
import F_popup_origin from "./popup-origin";
import F_impact_check from "./impact-check";
import F_reply_inline from "./reply-inline";
import F_result_swap from "./result-swap";
import F_draft_delay from "./draft-delay";
import F_chapter_retry from "./chapter-retry";
import F_batch_pick from "./batch-pick";
import F_margin_map from "./margin-map";
import F_parallel_draft from "./parallel-draft";
import F_connection_toggle from "./connection-toggle";
import F_progress_anchor from "./progress-anchor";
import F_code_fold from "./code-fold";
import F_post_in_place from "./post-in-place";
import F_cover_reserve from "./cover-reserve";
import F_article_skeleton from "./article-skeleton";
import F_list_fill from "./list-fill";
import F_option_search from "./option-search";
import F_answer_follow from "./answer-follow";
import F_category_create from "./category-create";
import F_confirm_upload from "./confirm-upload";
import F_approval_flow from "./approval-flow";
import F_name_conflict from "./name-conflict";
import F_summary_cancel from "./summary-cancel";
import F_detail_orbit from "./detail-orbit";
import F_restore_caret from "./restore-caret";
import F_toc_anchor from "./toc-anchor";
import F_branch_index from "./branch-index";
import F_ink_selection from "./ink-selection";
import F_search_glide from "./search-glide";
import F_note_return from "./note-return";
import F_line_measure from "./line-measure";

export const galleryFields: Record<string, ComponentType<Props>> = {
  "breadcrumb": F_breadcrumb,
  "confirm-dialog": F_confirm_dialog,
  "side-drawer": F_side_drawer,
  "simple-select": F_simple_select,
  "radio-group": F_radio_group,
  "check-group": F_check_group,
  "binary-switch": F_binary_switch,
  "faq-panel": F_faq_panel,
  "page-nav": F_page_nav,
  "standard-tabs": F_standard_tabs,
  "help-tip": F_help_tip,
  "undo-toast": F_undo_toast,
  "photo-curtain": F_photo_curtain,
  "margin-flow": F_margin_flow,
  "path-reverse": F_path_reverse,
  "frame-step": F_frame_step,
  "ink-sample": F_ink_sample,
  "canvas-sort": F_canvas_sort,
  "photo-lens": F_photo_lens,
  "pair-glyph": F_pair_glyph,
  "mini-listen": F_mini_listen,
  "region-zoom": F_region_zoom,
  "shelf-year": F_shelf_year,
  "topic-shift": F_topic_shift,
  "loop-gallery": F_loop_gallery,
  "port-match": F_port_match,
  "path-history": F_path_history,
  "asset-landing": F_asset_landing,
  "clone-graph": F_clone_graph,
  "priority-exit": F_priority_exit,
  "inline-inspector": F_inline_inspector,
  "book-hinge": F_book_hinge,
  "wave-scrub": F_wave_scrub,
  "calendar-shift": F_calendar_shift,
  "trend-lens": F_trend_lens,
  "jacket-hover": F_jacket_hover,
  "portrait-stack": F_portrait_stack,
  "poster-reel": F_poster_reel,
  "daily-arc": F_daily_arc,
  "precision-dial": F_precision_dial,
  "week-bars": F_week_bars,
  "bookmark-ribbon": F_bookmark_ribbon,
  "resizable-rail": F_resizable_rail,
  "tab-contour": F_tab_contour,
  "print-picker": F_print_picker,
  "poster-format": F_poster_format,
  "step-bound": F_step_bound,
  "node-zoom": F_node_zoom,
  "density-lock": F_density_lock,
  "undo-stack": F_undo_stack,
  "budget-fill": F_budget_fill,
  "recall-card": F_recall_card,
  "page-window": F_page_window,
  "tag-fold": F_tag_fold,
  "eye-shutter": F_eye_shutter,
  "media-split": F_media_split,
  "diff-context": F_diff_context,
  "task-dock": F_task_dock,
  "orbit-neighbors": F_orbit_neighbors,
  "date-preview": F_date_preview,
  "reading-veil": F_reading_veil,
  "backlink-peek": F_backlink_peek,
  "mark-matches": F_mark_matches,
  "clear-field": F_clear_field,
  "countdown-lock": F_countdown_lock,
  "popup-origin": F_popup_origin,
  "impact-check": F_impact_check,
  "reply-inline": F_reply_inline,
  "result-swap": F_result_swap,
  "draft-delay": F_draft_delay,
  "chapter-retry": F_chapter_retry,
  "batch-pick": F_batch_pick,
  "margin-map": F_margin_map,
  "parallel-draft": F_parallel_draft,
  "connection-toggle": F_connection_toggle,
  "progress-anchor": F_progress_anchor,
  "code-fold": F_code_fold,
  "post-in-place": F_post_in_place,
  "cover-reserve": F_cover_reserve,
  "article-skeleton": F_article_skeleton,
  "list-fill": F_list_fill,
  "option-search": F_option_search,
  "answer-follow": F_answer_follow,
  "category-create": F_category_create,
  "confirm-upload": F_confirm_upload,
  "approval-flow": F_approval_flow,
  "name-conflict": F_name_conflict,
  "summary-cancel": F_summary_cancel,
  "detail-orbit": F_detail_orbit,
  "restore-caret": F_restore_caret,
  "toc-anchor": F_toc_anchor,
  "branch-index": F_branch_index,
  "ink-selection": F_ink_selection,
  "search-glide": F_search_glide,
  "note-return": F_note_return,
  "line-measure": F_line_measure,
};
