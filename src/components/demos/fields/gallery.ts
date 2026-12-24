import type { ComponentType } from "react";
import type { Props } from "./confirm-dialog";
import F_inline_inspector from "./inline-inspector";
import F_book_hinge from "./book-hinge";
import F_wave_scrub from "./wave-scrub";
import F_calendar_shift from "./calendar-shift";
import F_trend_lens from "./trend-lens";
import F_portrait_stack from "./portrait-stack";
import F_poster_reel from "./poster-reel";
import F_daily_arc from "./daily-arc";
import F_precision_dial from "./precision-dial";
import F_week_bars from "./week-bars";
import F_bookmark_ribbon from "./bookmark-ribbon";
import F_resizable_rail from "./resizable-rail";
import F_print_picker from "./print-picker";
import F_step_bound from "./step-bound";
import F_undo_stack from "./undo-stack";
import F_tag_fold from "./tag-fold";
import F_result_swap from "./result-swap";
import F_chapter_retry from "./chapter-retry";
import F_connection_toggle from "./connection-toggle";
import F_progress_anchor from "./progress-anchor";
import F_code_fold from "./code-fold";
import F_post_in_place from "./post-in-place";
import F_cover_reserve from "./cover-reserve";
import F_article_skeleton from "./article-skeleton";
import F_option_search from "./option-search";
import F_answer_follow from "./answer-follow";
import F_confirm_upload from "./confirm-upload";
import F_name_conflict from "./name-conflict";
import F_tool_cluster from "./tool-cluster";
import F_ink_selection from "./ink-selection";
import F_search_glide from "./search-glide";
import F_line_measure from "./line-measure";
import F_photo_curtain from "./photo-curtain";
import F_frame_step from "./frame-step";
import F_canvas_sort from "./canvas-sort";
import F_photo_lens from "./photo-lens";
import F_mini_listen from "./mini-listen";
import F_region_zoom from "./region-zoom";
import F_shelf_year from "./shelf-year";
import F_topic_shift from "./topic-shift";
import F_loop_gallery from "./loop-gallery";
import F_path_history from "./path-history";
import F_asset_landing from "./asset-landing";
import F_priority_exit from "./priority-exit";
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

export const galleryFields: Record<string, ComponentType<Props>> = {
  "inline-inspector": F_inline_inspector,
  "book-hinge": F_book_hinge,
  "wave-scrub": F_wave_scrub,
  "calendar-shift": F_calendar_shift,
  "trend-lens": F_trend_lens,
  "portrait-stack": F_portrait_stack,
  "poster-reel": F_poster_reel,
  "daily-arc": F_daily_arc,
  "precision-dial": F_precision_dial,
  "week-bars": F_week_bars,
  "bookmark-ribbon": F_bookmark_ribbon,
  "resizable-rail": F_resizable_rail,
  "print-picker": F_print_picker,
  "step-bound": F_step_bound,
  "undo-stack": F_undo_stack,
  "tag-fold": F_tag_fold,
  "result-swap": F_result_swap,
  "chapter-retry": F_chapter_retry,
  "connection-toggle": F_connection_toggle,
  "progress-anchor": F_progress_anchor,
  "code-fold": F_code_fold,
  "post-in-place": F_post_in_place,
  "cover-reserve": F_cover_reserve,
  "article-skeleton": F_article_skeleton,
  "option-search": F_option_search,
  "answer-follow": F_answer_follow,
  "confirm-upload": F_confirm_upload,
  "name-conflict": F_name_conflict,
  "tool-cluster": F_tool_cluster,
  "ink-selection": F_ink_selection,
  "search-glide": F_search_glide,
  "line-measure": F_line_measure,
  "photo-curtain": F_photo_curtain,
  "frame-step": F_frame_step,
  "canvas-sort": F_canvas_sort,
  "photo-lens": F_photo_lens,
  "mini-listen": F_mini_listen,
  "region-zoom": F_region_zoom,
  "shelf-year": F_shelf_year,
  "topic-shift": F_topic_shift,
  "loop-gallery": F_loop_gallery,
  "path-history": F_path_history,
  "asset-landing": F_asset_landing,
  "priority-exit": F_priority_exit,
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
};
