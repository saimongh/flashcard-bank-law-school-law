/* ─────────────────────────────────────────────────────────────
   CONSTITUTIONAL LAW DECK  ·  decks/conlaw.js
   Edit this file to add / change / delete Constitutional Law cards.
   index.html never needs to change.

   CARD  (only q is required; mix the back fields however you like)
     id:       unique within this deck (keeps "got it" progress)
     topic:    groups cards into the filter chips
     q:        front of the card
     tag:      optional small label on the front (defaults to topic)
     back:     optional label on the back (defaults to "Elements" for
               element-only cards, otherwise the topic)
     a:        main answer paragraph
     elements: numbered list. "Term — explanation" bolds the term
     more:     extra bullet lines (start a line with "  " to indent it)
     src:      optional footnote

   Basic HTML works anywhere: <em>case name</em>, <b>bold</b>.
   ───────────────────────────────────────────────────────────── */

(window.DECKS = window.DECKS || {}).conlaw = {
  name: "Constitutional Law",
  short: "Con Law",
  cards: [],
};
