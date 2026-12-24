import type { Stop } from "./tour";

const choose = (selector: string, hold = 660): Stop => ({
  selector,
  action: "click",
  hold,
});
const browse = (selector: string, horizontal = false): Stop => ({
  selector,
  action: "scroll",
  horizontal,
  hold: 480,
});

// A scenario has its own route. Target roles and stable IDs so introducing
// another control cannot turn a selection into a click on unrelated chrome.
export const sceneTours: Record<string, Stop[]> = {
  "simple-select": [
    choose('[role="combobox"]'),
    browse('[role="listbox"]'),
    choose('[role="option"]:last-child', 1000),
    choose('[role="combobox"]', 1250),
  ],
  "option-search": [
    choose('[aria-haspopup="listbox"]'),
    { selector: "input", action: "type", text: "120", hold: 690 },
    choose('[data-row="119"]', 1180),
  ],
  "tool-cluster": [
    choose(".rf-action"),
    choose('[role="tab"]:last-child'),
    choose("[data-tool]:last-child", 960),
    choose(".rf-action", 1150),
  ],
  "standard-tabs": [
    browse('[role="tablist"]', true),
    choose('[role="tab"]:last-child', 890),
    choose('[role="tab"]:nth-last-child(2)', 960),
  ],
  "side-drawer": [
    choose('[aria-haspopup="dialog"]'),
    browse("[data-chapters]"),
    choose('[data-chapter="60"]', 930),
    choose('[aria-haspopup="dialog"]', 1080),
  ],
  "confirm-dialog": [
    choose('[aria-haspopup="dialog"]'),
    browse('[role="dialog"] p'),
    choose('[role="dialog"] button:last-child', 1200),
  ],
  "faq-panel": [
    browse(".question-list"),
    choose(".question-list > :last-child button", 810),
    browse(".question-list > :last-child p"),
  ],
  breadcrumb: [
    choose("nav [aria-expanded]"),
    browse(".ancestor-list"),
    choose("[data-ancestor]:last-child", 1100),
  ],
  "tag-fold": [
    choose("[aria-expanded]"),
    browse(".more-tags"),
    choose("[aria-expanded]", 850),
  ],
  "loop-gallery": [
    choose('[data-print="0"]'),
    choose("[data-prev-photo]", 1040),
    choose("[data-close-photo]", 1050),
  ],
};
