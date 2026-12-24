import type { ComponentType } from "react";
import type { Props } from "./confirm-dialog";
import F_bridge_line from "./bridge-line";
import F_evidence_sides from "./evidence-sides";
import F_chapter_days from "./chapter-days";
import F_wrap_word from "./wrap-word";
import F_brief_sort from "./brief-sort";
import F_recall_gaps from "./recall-gaps";
import F_review_return from "./review-return";
import F_suggest_join from "./suggest-join";
import F_paper_tones from "./paper-tones";
import F_split_spine from "./split-spine";
import F_query_range from "./query-range";
import F_reading_desk from "./reading-desk";
import F_merge_nodes from "./merge-nodes";
import F_paragraph_rewrite from "./paragraph-rewrite";
import F_revision_track from "./revision-track";
import F_quiz_reveal from "./quiz-reveal";
import F_accordion_rise from "./accordion-rise";
import F_margin_link from "./margin-link";
import F_attachment_route from "./attachment-route";
import F_draft_toast from "./draft-toast";
import F_thread_switch from "./thread-switch";
import F_bookmark_fold from "./bookmark-fold";
import F_page_overlay from "./page-overlay";
import F_sentence_pair from "./sentence-pair";
import F_resolve_diff from "./resolve-diff";
import F_page_seek from "./page-seek";
import F_year_bridge from "./year-bridge";
import F_prompt_join from "./prompt-join";
import F_evidence_fold from "./evidence-fold";
import F_type_reset from "./type-reset";
import F_parallel_claims from "./parallel-claims";
import F_add_sources from "./add-sources";
import F_report_rows from "./report-rows";
import F_paired_papers from "./paired-papers";
import F_next_pick from "./next-pick";
import F_week_recap from "./week-recap";
import F_anchor_copy from "./anchor-copy";
import F_return_mark from "./return-mark";
import F_refresh_proof from "./refresh-proof";
import F_align_option from "./align-option";
import F_model_scope from "./model-scope";
import F_chat_dock from "./chat-dock";
import F_type_history from "./type-history";
import F_lead_story from "./lead-story";
import F_project_actions from "./project-actions";
import F_filter_slide from "./filter-slide";
import F_serial_read from "./serial-read";
import F_path_drill from "./path-drill";
import F_access_request from "./access-request";
import F_image_insert from "./image-insert";
import F_history_scope from "./history-scope";
import F_bind_volumes from "./bind-volumes";
import F_backup_stages from "./backup-stages";
import F_poster_status from "./poster-status";
import F_intake_line from "./intake-line";
import F_snapshot_roll from "./snapshot-roll";
import F_image_batch from "./image-batch";
import F_dual_run from "./dual-run";
import F_parse_pages from "./parse-pages";
import F_outline_fill from "./outline-fill";
import F_pause_batch from "./pause-batch";
import F_image_usage from "./image-usage";
import F_sort_on_exit from "./sort-on-exit";
import F_restore_lock from "./restore-lock";
import F_margin_shelf from "./margin-shelf";
import F_orphan_note from "./orphan-note";
import F_note_compose from "./note-compose";
import F_tool_cluster from "./tool-cluster";
import F_cross_library from "./cross-library";
import F_draft_links from "./draft-links";
import F_reference_copy from "./reference-copy";
import F_character_chain from "./character-chain";
import F_concept_merge from "./concept-merge";
import F_duplicate_choice from "./duplicate-choice";
import F_toc_dedupe from "./toc-dedupe";
import F_estimate_wait from "./estimate-wait";
import F_guide_pause from "./guide-pause";
import F_tag_remainder from "./tag-remainder";
import F_reading_depth from "./reading-depth";
import F_report_refresh from "./report-refresh";
import F_quote_question from "./quote-question";
import F_preview_expand from "./preview-expand";
import F_graph_islands from "./graph-islands";
import F_topic_landing from "./topic-landing";
import F_thought_card from "./thought-card";
import F_archive_pocket from "./archive-pocket";
import F_version_restore from "./version-restore";
import F_result_return from "./result-return";
import F_continue_thread from "./continue-thread";
import F_first_line from "./first-line";
import F_note_import from "./note-import";
import F_feed_check from "./feed-check";
import F_shelf_flow from "./shelf-flow";
import F_inline_evidence from "./inline-evidence";
import F_trace_path from "./trace-path";
import F_line_player from "./line-player";
import F_quiet_page from "./quiet-page";
import F_then_now from "./then-now";
import F_source_stitch from "./source-stitch";
import F_quote_book from "./quote-book";
import F_proof_focus from "./proof-focus";

export const archiveFields: Record<string, ComponentType<Props>> = {
  "bridge-line": F_bridge_line,
  "evidence-sides": F_evidence_sides,
  "chapter-days": F_chapter_days,
  "wrap-word": F_wrap_word,
  "brief-sort": F_brief_sort,
  "recall-gaps": F_recall_gaps,
  "review-return": F_review_return,
  "suggest-join": F_suggest_join,
  "paper-tones": F_paper_tones,
  "split-spine": F_split_spine,
  "query-range": F_query_range,
  "reading-desk": F_reading_desk,
  "merge-nodes": F_merge_nodes,
  "paragraph-rewrite": F_paragraph_rewrite,
  "revision-track": F_revision_track,
  "quiz-reveal": F_quiz_reveal,
  "accordion-rise": F_accordion_rise,
  "margin-link": F_margin_link,
  "attachment-route": F_attachment_route,
  "draft-toast": F_draft_toast,
  "thread-switch": F_thread_switch,
  "bookmark-fold": F_bookmark_fold,
  "page-overlay": F_page_overlay,
  "sentence-pair": F_sentence_pair,
  "resolve-diff": F_resolve_diff,
  "page-seek": F_page_seek,
  "year-bridge": F_year_bridge,
  "prompt-join": F_prompt_join,
  "evidence-fold": F_evidence_fold,
  "type-reset": F_type_reset,
  "parallel-claims": F_parallel_claims,
  "add-sources": F_add_sources,
  "report-rows": F_report_rows,
  "paired-papers": F_paired_papers,
  "next-pick": F_next_pick,
  "week-recap": F_week_recap,
  "anchor-copy": F_anchor_copy,
  "return-mark": F_return_mark,
  "refresh-proof": F_refresh_proof,
  "align-option": F_align_option,
  "model-scope": F_model_scope,
  "chat-dock": F_chat_dock,
  "type-history": F_type_history,
  "lead-story": F_lead_story,
  "project-actions": F_project_actions,
  "filter-slide": F_filter_slide,
  "serial-read": F_serial_read,
  "path-drill": F_path_drill,
  "access-request": F_access_request,
  "image-insert": F_image_insert,
  "history-scope": F_history_scope,
  "bind-volumes": F_bind_volumes,
  "backup-stages": F_backup_stages,
  "poster-status": F_poster_status,
  "intake-line": F_intake_line,
  "snapshot-roll": F_snapshot_roll,
  "image-batch": F_image_batch,
  "dual-run": F_dual_run,
  "parse-pages": F_parse_pages,
  "outline-fill": F_outline_fill,
  "pause-batch": F_pause_batch,
  "image-usage": F_image_usage,
  "sort-on-exit": F_sort_on_exit,
  "restore-lock": F_restore_lock,
  "margin-shelf": F_margin_shelf,
  "orphan-note": F_orphan_note,
  "note-compose": F_note_compose,
  "tool-cluster": F_tool_cluster,
  "cross-library": F_cross_library,
  "draft-links": F_draft_links,
  "reference-copy": F_reference_copy,
  "character-chain": F_character_chain,
  "concept-merge": F_concept_merge,
  "duplicate-choice": F_duplicate_choice,
  "toc-dedupe": F_toc_dedupe,
  "estimate-wait": F_estimate_wait,
  "guide-pause": F_guide_pause,
  "tag-remainder": F_tag_remainder,
  "reading-depth": F_reading_depth,
  "report-refresh": F_report_refresh,
  "quote-question": F_quote_question,
  "preview-expand": F_preview_expand,
  "graph-islands": F_graph_islands,
  "topic-landing": F_topic_landing,
  "thought-card": F_thought_card,
  "archive-pocket": F_archive_pocket,
  "version-restore": F_version_restore,
  "result-return": F_result_return,
  "continue-thread": F_continue_thread,
  "first-line": F_first_line,
  "note-import": F_note_import,
  "feed-check": F_feed_check,
  "shelf-flow": F_shelf_flow,
  "inline-evidence": F_inline_evidence,
  "trace-path": F_trace_path,
  "line-player": F_line_player,
  "quiet-page": F_quiet_page,
  "then-now": F_then_now,
  "source-stitch": F_source_stitch,
  "quote-book": F_quote_book,
  "proof-focus": F_proof_focus,
};
