/* ─────────────────────────────────────────────────────────────
   TORTS DECK  ·  decks/torts.js
   Edit this file to add / change / delete Torts cards.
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

(window.DECKS = window.DECKS || {}).torts = {
  name: "Torts",
  cards: [

    /* ── Assault & battery ── */
    {
      id: "battery", topic: "Assault & battery",
      q: "Battery",
      elements: [
        "Act",
        "Intent to cause a harmful or offensive contact (or imminent apprehension of one)",
        "Causation",
        "Harmful or offensive contact with P's person",
      ],
    },
    {
      id: "intent", topic: "Assault & battery", tag: "Intentional torts · intent", back: "Two kinds",
      q: "What establishes intent? (act vs. result)",
      elements: [
        "Intent to act — a voluntary movement. A reflex, seizure, or being shoved into P isn't D's act",
        "Intent to the result — purpose (D wanted it) or substantial certainty (a reasonable person in D's position would believe the result was substantially certain to follow)",
      ],
      more: [
        "No hostile intent or desire to harm needed. Intending the touch is enough (the coworker massage case).",
        "The line with negligence: a known, foreseeable risk is negligence. It becomes intent only at substantial certainty.",
        "Picture it: a shy coworker gets a teasing lunch-break hug and ends up with facial paralysis. The hug was intended, but no one would think paralysis was substantially certain, so the claim can go forward as negligence.",
        "Which result? Single intent: the contact. Dual intent: a harmful or offensive contact.",
      ],
    },
    {
      id: "harmful-contact", topic: "Assault & battery", tag: "Battery · contact", back: "Definition",
      q: "Harmful contact",
      a: "Any physical impairment of the body: injury, pain, or illness.",
      more: [
        "No lasting injury needed. Momentary pain counts.",
        "Gray area: harm that comes from P's reaction (startled stumble into hot cider), not the contact itself.",
        "  P: the contact directly or indirectly resulted in bodily harm, so it's harmful.",
        "  D: the contact itself impaired nothing; the harm came from P's own movement.",
        "Exam move: argue harmful both ways, then run offensive too. One is enough, and the harm comes in as damages either way.",
      ],
      src: "Restatement (Second) of Torts §§ 13, 15",
    },
    {
      id: "offensive-contact", topic: "Assault & battery", tag: "Battery · contact", back: "Definition",
      q: "Offensive contact",
      a: "Contact that would offend a reasonable person's sense of personal dignity. The question isn't whether P herself was offended, but whether a reasonable person in P's position would be.",
      elements: [
        "Setting & social norms — what's normal there? (crowded subway vs. walking past a show)",
        "Expectation & warning — did P see it coming or choose to take part?",
        "Relationship — stranger vs. friend",
        "Manner & force — gentle tap vs. smack; hand vs. object",
        "What was touched — intimate areas; zone of personality (clothes, bag)",
        "Meaning — hostile, sexual, mocking, or public humiliation vs. playful",
        "Known objection — signs, requests, prior complaints",
      ],
      more: [
        "Context defines what a reasonable person tolerates. Argue the factors for both sides.",
        "Exception to the objective test: if D knew of P's particular sensitivity, the test accounts for it.",
        "P doesn't need to feel offended or even be aware (kissing someone asleep).",
        "P's reaction doesn't prove offense. Eggshell doesn't lower the bar; it's a damages rule only.",
        "Not offensive: ordinary contacts of daily life (crowds, a tap on the shoulder).",
        "Close it out: \"[Conduct] is precisely the kind of affront to dignity the offensive-contact prong protects against.\"",
      ],
    },
    {
      id: "zone-of-personality", topic: "Assault & battery", tag: "Battery · contact", back: "Definition",
      q: "Zone of personality",
      a: "Anything that, if touched, violates P's reasonable sense of bodily integrity and dignity.",
      more: [
        "Test: was P physically connected to the object (wearing, holding, carrying, riding) when D touched it?",
        "Counts: clothes P has on, a plate in hand, a bag on P's shoulder, a cane, the horse P is riding.",
        "Doesn't count: the same bag set down across the room. That's trespass to chattels, not battery.",
        "Fisher v. Carrousel Motor Hotel: snatching a plate from P's hand is battery.",
      ],
      src: "Restatement (Second) of Torts § 18 cmt. c",
    },
    {
      id: "assault", topic: "Assault & battery",
      q: "Assault",
      elements: [
        "Act",
        "Intent to cause a harmful or offensive contact or imminent apprehension of one",
        "Causation",
        "P's reasonable apprehension",
        "Of an imminent harmful or offensive contact",
      ],
    },

    /* ── IIED ── */
    {
      id: "iied", topic: "IIED",
      q: "Intentional infliction of emotional distress",
      elements: [
        "Extreme and outrageous conduct",
        "Intent or recklessness",
        "Causation",
        "Severe emotional distress",
      ],
    },

    /* ── Trespass & nuisance ── */
    {
      id: "trespass-land", topic: "Trespass & nuisance",
      q: "Trespass to land",
      elements: [
        "Intent to enter that land",
        "Physical entry",
        "Onto land in P's possession",
      ],
    },

    /* ── Trespass to chattels & conversion ── */
    {
      id: "trespass-chattels", topic: "Trespass to chattels & conversion",
      q: "Trespass to chattels",
      elements: [
        "Intent",
        "Dispossession, or use of / intermeddling with P's chattel",
        "Actual damage",
      ],
    },
    {
      id: "conversion", topic: "Trespass to chattels & conversion",
      q: "Conversion",
      elements: [
        "Intent to exercise control over the chattel",
        "Serious interference (dominion or control) warranting full value",
        "P's right to possess the chattel",
      ],
    },

    /* ── Defenses ── */
    {
      id: "consent", topic: "Defenses", tag: "Defense",
      q: "Consent",
      elements: [
        "Consent existed — express, or implied by conduct, custom, or law",
        "Capacity — P able to understand the nature of the conduct",
        "Not vitiated — no fraud as to essential nature, no duress, no mistake D knew of",
        "Within scope — D did what P agreed to, not more",
      ],
    },
    {
      id: "defense-of-others", topic: "Defenses", tag: "Defense",
      q: "Defense of others",
      elements: [
        "Reasonable belief — a third person faces imminent harmful or offensive contact",
        "Proportional force — only what D could use if D were the one threatened",
        "Ongoing threat — privilege ends once the danger is over",
      ],
    },

    /* ── False imprisonment ── */
    {
      id: "false-imprisonment", topic: "False imprisonment",
      q: "False imprisonment",
      elements: [
        "Act",
        "Intent to confine P within fixed boundaries",
        "Actual confinement (no reasonable means of escape)",
        "P aware of the confinement or harmed by it",
      ],
    },
    {
      id: "means-of-confinement", topic: "False imprisonment", tag: "False imprisonment · confinement", back: "Ways to confine",
      q: "Means of confinement",
      elements: [
        "Physical barriers — locked doors, a moving car",
        "Physical force — holding P",
        "Threat of immediate force — against P, P's family, or P's property",
        "Duress — e.g. withholding P's valuable property (a purse) so P won't leave",
        "Assertion of legal authority — P submits to a claimed right to hold P",
        "Failure to release — when D has a duty to let P go",
      ],
    },
    {
      id: "shopkeepers-privilege", topic: "False imprisonment", tag: "False imprisonment · exception",
      q: "Shopkeeper's privilege",
      elements: [
        "Reasonable grounds — reasonable belief P took or was taking goods without paying",
        "Reasonable manner — non-deadly force, no humiliation or excess threats",
        "Reasonable time — long enough to investigate or wait for police",
        "On or near the premises — in or right around the store",
      ],
    },

    /* ── Damages ── */
    {
      id: "nominal-damages", topic: "Damages", tag: "Damages", back: "Damages",
      q: "Nominal damages",
      a: "A token award (often $1) when P proves the tort but suffered no real loss. It vindicates P's right.",
      more: [
        "Available when harm isn't an element: battery, assault, false imprisonment, trespass to land.",
        "Not available when harm is an element: trespass to chattels, IIED, negligence.",
        "Can support punitive damages in many jurisdictions (<em>Jacque v. Steenberg Homes</em>: $1 nominal, $100,000 punitive).",
        "Exam line: \"Battery requires no injury, so P is entitled at least to nominal damages.\"",
      ],
    },
    {
      id: "compensatory-damages", topic: "Damages", tag: "Damages", back: "Damages",
      q: "Compensatory damages",
      a: "Make P whole: put P back where P would have been without the tort.",
      elements: [
        "Economic — medical bills, lost wages, property damage",
        "Non-economic — pain and suffering, emotional distress, humiliation",
      ],
      more: [
        "Extended liability: an intentional tortfeasor is liable for the consequences of the tort even when they're unforeseeable.",
        "Eggshell plaintiff: D takes P as D finds P. Unusual fragility increases damages; it doesn't defeat the claim.",
        "D's argument: P's own reaction broke the chain. Answer: a natural reaction to the tort (flinch, startled jump) doesn't.",
        "Property torts: trespass to chattels → actual damages (repair, lost use). Conversion → full market value at the time of conversion.",
        "Exam line: \"An intentional tortfeasor is liable for the consequences of the tort even when they're unforeseeable, and under the eggshell plaintiff rule, D takes P as D finds P.\"",
      ],
    },
    {
      id: "punitive-damages", topic: "Damages", tag: "Damages", back: "Damages",
      q: "Punitive damages",
      a: "Punish D and deter others. Not tied to P's loss.",
      elements: [
        "Aggravated conduct — malice, willfulness, or wanton disregard of P's rights (intent alone isn't enough)",
        "Underlying award — compensatory, or nominal in many jurisdictions",
        "Constitutional limit — ratios above single digits to compensatory are suspect",
      ],
      more: [
        "Supports: deliberate defiance (<em>Jacque</em>: dragged a mobile home across the land after being told no), spite, abuse of power, repeated conduct.",
        "Cuts against: carelessness or poor taste without malice, good faith, D helping P afterward.",
        "Exam line: \"Punitive damages are [likely/unlikely]: D acted [with malice / carelessly but without malice] because [facts].\"",
      ],
      src: "<em>State Farm v. Campbell</em> (2003)",
    },

    /* ── Unintentional ── */
    {
      id: "negligence", topic: "Unintentional",
      q: "Negligence",
      elements: [
        "Duty — D owed P a duty of reasonable care",
        "Breach — D failed to act as a reasonable person would",
        "Factual cause — D's breach actually caused P's harm",
        "Proximate (policy) cause — the harm was a foreseeable result of the breach",
        "Damages — P suffered actual harm",
      ],
    },
    {
      id: "duty-misfeasance", topic: "Unintentional", tag: "Negligence · duty", back: "Duty",
      q: "What satisfies duty if there's misfeasance?",
      a: "D's affirmative conduct created a risk of harm → ordinary duty of reasonable care.",
      more: [
        "Owed only to foreseeable plaintiffs: those in the zone of danger (<em>Palsgraf</em>).",
      ],
    },
    {
      id: "duty-nonfeasance", topic: "Unintentional", tag: "Negligence · duty", back: "Exceptions",
      q: "What satisfies duty if there's nonfeasance?",
      a: "No duty to act, unless:",
      elements: [
        "Special relationship — with P, or with a 3rd party D takes charge of and knows is dangerous",
        "D created the peril — D's own conduct put P in danger",
        "Voluntary undertaking — once D starts, D must act reasonably",
      ],
    },
    {
      id: "duty-premises", topic: "Unintentional", tag: "Negligence · duty", back: "Approaches",
      q: "What satisfies duty for premises liability?",
      a: "Universal duty (<em>Rowland</em>): reasonable care to all entrants. Or the tripartite approach:",
      elements: [
        "Invitee — reasonable care: inspect, repair, warn",
        "Licensee — warn of known hidden dangers",
        "Trespasser — no willful or wanton harm (exceptions: discovered trespassers, child trespassers)",
      ],
    },
    {
      id: "licensee-duty", topic: "Unintentional", tag: "Premises · licensee",
      q: "When does a possessor owe a licensee a duty to warn?",
      elements: [
        "Knowledge — possessor knows, or has reason to know, of the condition (no duty to inspect)",
        "Hidden — licensee not expected to discover it or appreciate the risk",
        "Unreasonable risk — more than the ordinary risks of everyday objects",
      ],
      more: [
        "All are fact questions for the jury, judged objectively. Judge decides only if reasonable minds couldn't differ.",
        "A spoken warning is enough. No sign required.",
      ],
    },
    {
      id: "licensee-hidden", topic: "Unintentional", tag: "Premises · licensee", back: "Factors",
      q: "How do you decide whether a danger is hidden from a licensee?",
      a: "Would a reasonable person in the licensee's position, paying ordinary attention, see the condition and understand the risk?",
      elements: [
        "Visibility — lighting, size, location, contrast",
        "Common knowledge — widely known risks are obvious",
        "Familiarity — licensee's prior visits or experience with the property",
        "Circumstances — darkness, distractions, rushing, carrying things",
      ],
      more: [
        "Licensee actually knew of the danger → no duty to warn.",
      ],
    },
    {
      id: "licensee-unreasonable", topic: "Unintentional", tag: "Premises · licensee", back: "Factors",
      q: "How do you decide whether a condition poses an unreasonable risk?",
      elements: [
        "Likelihood — how probable is harm?",
        "Severity — how serious would the harm be?",
        "Burden — how easy was it to fix or warn?",
      ],
      more: [
        "Serious hidden risk + cheap warning → unreasonable.",
        "Everyday risks (splinters, ordinary stairs) → not unreasonable.",
      ],
    },
    {
      id: "licensee-knowledge", topic: "Unintentional", tag: "Premises · licensee", back: "Evidence",
      q: "How do you show a possessor knew or had reason to know of a danger?",
      elements: [
        "Created it — possessor caused the condition",
        "Prior notice — earlier incidents or complaints",
        "Personal contact — possessor used or saw the condition",
      ],
      more: [
        "Doesn't count: dangers the possessor would only find by inspecting. Inspection is owed to invitees only.",
      ],
    },
    {
      id: "res-ipsa", topic: "Unintentional", tag: "Negligence · breach", back: "Elements",
      q: "<em>Res ipsa loquitur</em>",
      a: "\"The thing speaks for itself.\" Jury may infer breach from the accident itself when P can't point to a specific careless act.",
      elements: [
        "Ordinarily negligent — this kind of accident doesn't normally happen without negligence",
        "Control — the instrumentality was in D's exclusive control (R3d: D is in the class of actors whose negligence ordinarily causes it)",
        "No P fault — P didn't cause or contribute to it",
      ],
      more: [
        "Effect: gets P past summary judgment / directed verdict on breach.",
        "  Majority: permissible inference. Jury may, but needn't, find negligence.",
        "  Minority: presumption. Burden shifts to D.",
        "D rebuts with evidence of due care or another cause.",
        "<em>Byrne v. Boadle</em>: flour barrel falls from a warehouse window.",
        "<em>Ybarra v. Spangard</em>: unconscious patient can use it against the whole surgical team.",
      ],
      src: "Restatement (Third) of Torts § 17",
    },
    {
      id: "factual-cause", topic: "Unintentional", tag: "Negligence · causation", back: "Tests",
      q: "Factual cause",
      elements: [
        "But-for test — the default: without D's breach, would the harm have happened? If not, D is a factual cause",
        "Substantial factor — multiple causes, each enough on its own (two fires merge and burn P's house). Each is a cause even though neither is but-for",
        "Alternative liability — two negligent Ds, only one caused it, P can't tell which. Burden shifts to the Ds to prove they didn't",
        "Standard — P proves causation more likely than not",
      ],
    },
  ],
};
