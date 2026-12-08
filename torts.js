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
        "Intent to the result — purpose (D wanted it) or substantial certainty (D knew the result was practically certain to follow)",
      ],
      more: [
        "No desire to harm needed. Intending the touch can be enough (the shoulder-massage case).",
        "Courts split: single intent = intend the contact. Dual intent = intend a harmful or offensive contact. Run both.",
        "Short of substantial certainty isn't intent: a known risk is recklessness; a foreseeable one is negligence.",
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
      a: "Objects so closely connected to P's body that touching them counts as touching P.",
      more: [
        "Test: was P wearing, holding, carrying, or riding it when D touched it?",
        "Counts: clothes P has on, a plate in hand, a bag on P's shoulder, a cane, the horse P is riding.",
        "Doesn't count: the same bag set down across the room. That's trespass to chattels, not battery.",
        "Picture it: a hotel employee snatches a plate out of a guest's hand. Battery, even though he never touched the guest.",
      ],
      src: "Restatement (Second) of Torts § 18 cmt. c",
    },
    {
      id: "battery-causation", topic: "Assault & battery", tag: "Battery · causation", back: "Definition",
      q: "What establishes causation for battery?",
      a: "D's act caused the contact, directly or through a force D set in motion (an instrumentality).",
      more: [
        "Aim it at the contact, not the injuries. The injuries go in damages.",
        "Picture it: a radio host blows cigar smoke in a guest's face on purpose. The smoke is the contact.",
        "Also counts: a thrown rock, a pulled-out chair, a dog sicced on P.",
      ],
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
    {
      id: "assault-apprehension", topic: "Assault & battery", tag: "Assault · apprehension", back: "Definition",
      q: "What establishes reasonable apprehension?",
      a: "P was aware of the threatened contact at the time, and a reasonable person in P's position would expect it.",
      more: [
        "Apprehension isn't fear. P just has to anticipate the contact.",
        "Apparent ability is enough. Picture it: mid-argument, a man snaps an unloaded gun at his neighbor a few rods away. The neighbor can't know it's empty, so it's assault.",
        "No awareness, no assault. Picture it: a coach slams a 13-year-old player to the ground with no warning. Battery, but no assault.",
      ],
    },
    {
      id: "assault-imminence", topic: "Assault & battery", tag: "Assault · imminence", back: "Definition",
      q: "What makes a threatened contact imminent?",
      a: "The contact seems about to happen now, not later. Words usually need an overt act or menacing circumstances.",
      more: [
        "Picture it, no assault: a caller tells a phone operator, \"If I were there, I'd break your neck.\" Words alone, from far away.",
        "Picture it, assault possible: at a red light at 2 a.m., a man screams threats, shakes his fist, and the car revs back and forth beside a woman's van.",
        "A threat about the future (\"leave the state or we'll kill you\") isn't assault. Try IIED instead.",
      ],
    },

    /* ── IIED ── */
    {
      id: "iied", topic: "IIED",
      q: "Intentional infliction of emotional distress",
      elements: [
        "Extreme and outrageous conduct",
        "Intent to cause severe distress (or knowledge it's substantially certain)",
        "Causation",
        "Severe emotional distress",
      ],
    },
    {
      id: "iied-outrageous", topic: "IIED", tag: "IIED · conduct", back: "Factors",
      q: "What makes conduct extreme and outrageous?",
      a: "Conduct beyond all bounds of decency. Insults, rudeness, and threats alone aren't enough.",
      elements: [
        "Abuse of power — landlord, employer, police, debt collector",
        "Repetition — a campaign, not one incident",
        "Known susceptibility — D knew P was especially vulnerable",
      ],
      more: [
        "Picture it, outrageous: a landlord runs a long campaign of racist harassment against a tenant over her mixed-race child.",
        "Picture it, not outrageous: screaming obscenities at a stranger at a red light.",
      ],
    },
    {
      id: "iied-intent", topic: "IIED", tag: "IIED · intent", back: "Definition",
      q: "What establishes intent for IIED?",
      a: "D wanted to cause severe distress, or knew it was substantially certain to result.",
      more: [
        "Many courts also accept recklessness here, the only intentional tort where it works. Mention it in one line.",
        "Intent is about the distress, not just the conduct.",
      ],
    },
    {
      id: "iied-severe", topic: "IIED", tag: "IIED · distress", back: "Definition",
      q: "What makes emotional distress severe?",
      a: "Distress no reasonable person could be expected to endure.",
      more: [
        "Hurt feelings and embarrassment fail.",
        "Physical symptoms (sleeplessness, medical treatment) help prove it, but most courts don't require them.",
      ],
    },
    {
      id: "iied-vs-assault", topic: "IIED", tag: "IIED · connection", back: "Connection",
      q: "When does IIED cover what assault can't?",
      a: "Threats of future harm. Assault needs imminence, IIED doesn't.",
      more: [
        "Picture it: a man is lured to a farm, beaten, and told to leave the state or be killed. The beating is battery. The threat to kill later is IIED.",
        "Raise IIED as a backup any time the conduct is nasty.",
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
    {
      id: "trespass-entry", topic: "Trespass & nuisance", tag: "Trespass · entry", back: "Ways to enter",
      q: "What establishes entry for trespass to land?",
      elements: [
        "In person — D walks onto the land",
        "By instrumentality — D throws, places, or builds something on it",
        "By remaining — D stays after consent or privilege ends",
        "By failing to remove — D leaves a thing D was supposed to take away",
      ],
      more: [
        "Picture it: a company builds its fence a few feet onto the neighbor's parcel.",
        "Intent is only to be on that spot. Thinking the land is yours is no defense.",
      ],
    },
    {
      id: "trespass-harm", topic: "Trespass & nuisance", tag: "Trespass · harm", back: "Rule",
      q: "Does trespass to land require harm?",
      a: "No. The entry itself is the injury (\"breaking the close\"). P gets at least nominal damages.",
      more: [
        "Picture it: told no, a company drags a mobile home across a snowy field anyway. No damage, but $100,000 in punitive damages.",
        "Accidental entry: no liability if non-negligent. If negligent or reckless, liability only for actual harm.",
      ],
    },
    {
      id: "trespass-consent-scope", topic: "Trespass & nuisance", tag: "Trespass · consent", back: "Rule",
      q: "Can someone invited in still trespass?",
      a: "Yes. Consent to enter can be limited by place, time, and purpose. Going beyond it is trespass.",
      more: [
        "Picture it: a homeowner lets a vet bring a \"student\" to treat the cat. She's secretly a TV employee filming inside the house.",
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
    {
      id: "ttc-damage", topic: "Trespass to chattels & conversion", tag: "Trespass to chattels · damage", back: "What counts",
      q: "What establishes damage for trespass to chattels?",
      elements: [
        "Dispossession — P loses possession, even briefly",
        "Impairment — condition, quality, or value",
        "Deprivation of use — for a substantial time",
        "Bodily harm — to P, or to something P has an interest in",
      ],
      more: [
        "Harmless touching isn't enough. That's the big difference from trespass to land.",
        "Remedy: cost of repair or substitute.",
      ],
    },
    {
      id: "conversion-serious", topic: "Trespass to chattels & conversion", tag: "Conversion · interference", back: "What counts",
      q: "What makes interference serious enough for conversion?",
      a: "Substantial injury to the chattel or significant dispossession of P.",
      more: [
        "Ways: destroying, altering, using without authority, selling, refusing to surrender, taking by fraud or duress, barring access.",
        "Picture it: an insurer ends an agent's contract and locks him out of his own emails and customer files. Electronic data can be converted.",
        "Remedy: full value at the time of conversion. A forced sale.",
      ],
    },
    {
      id: "ttc-vs-conversion", topic: "Trespass to chattels & conversion", tag: "Connection", back: "Compare",
      q: "Trespass to chattels or conversion?",
      a: "Same kind of act. The degree of interference decides.",
      more: [
        "Picture it: take a neighbor's car for a joyride and bring it back → trespass to chattels. Sell it or wreck it → conversion.",
        "Lesser interference = repair cost. Serious interference = full value.",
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
      id: "consent-kinds", topic: "Defenses", tag: "Consent · existence", back: "Three kinds",
      q: "What establishes consent?",
      elements: [
        "Actual — words or conduct P intends as consent",
        "Apparent — words or conduct a reasonable person would read as willingness",
        "Implied — ordinary social settings where the contact is expected (a crowd, a sport)",
      ],
      more: [
        "Apparent consent is objective: P's secret unwillingness doesn't matter.",
      ],
    },
    {
      id: "consent-limits", topic: "Defenses", tag: "Consent · limits", back: "Limits",
      q: "When does consent fail?",
      elements: [
        "Beyond its scope — D did more than P agreed to",
        "Invalid — duress, fraud, or lack of capacity",
      ],
      more: [
        "Picture it: a 13-year-old agreed to be tackled by players his own age, not to be slammed by his adult coach.",
        "P can withdraw consent at any time.",
      ],
    },
    {
      id: "self-defense", topic: "Defenses", tag: "Defense",
      q: "Self-defense",
      elements: [
        "Actual belief — D really believed it",
        "Reasonable belief — a reasonable person would too",
        "Imminent bodily harm — to D, about to happen now",
        "Proportional force — matched to the threat",
      ],
    },
    {
      id: "self-defense-belief", topic: "Defenses", tag: "Self-defense · belief", back: "Rule",
      q: "What establishes a reasonable belief of imminent harm?",
      a: "A reasonable person in D's position would believe an attack was about to happen. A reasonable mistake still counts.",
      more: [
        "Picture it: a flushed, shouting neighbor won't leave the porch and keeps waving his hands. The homeowner thinks a swing is coming and hits him once. Privileged.",
        "Words alone or past attacks don't justify force. Once the threat ends, force is retaliation.",
      ],
    },
    {
      id: "self-defense-limits", topic: "Defenses", tag: "Self-defense · limits", back: "Limits",
      q: "How much force can D use in self-defense?",
      a: "Only force proportional to the threat. Deadly force only against a threat of death or serious bodily harm.",
      more: [
        "Retreat before deadly force is a split: some states require it if completely safe; stand-your-ground states don't.",
        "No duty to retreat from your own home.",
        "Excessive force makes D liable for the excess.",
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
    {
      id: "defense-others-mistake", topic: "Defenses", tag: "Defense of others · mistake", back: "Split",
      q: "What if D was wrong that the other person needed defending?",
      elements: [
        "Majority — D keeps the privilege if the mistake was reasonable",
        "Minority — D steps into the other person's shoes and loses it",
      ],
    },
    {
      id: "defense-land", topic: "Defenses", tag: "Defense",
      q: "Defense of land",
      elements: [
        "Unprivileged intrusion — P entered D's land without a right to",
        "Reasonable belief — force was necessary to stop it",
        "Request first — D asked P to stop (unless futile or dangerous)",
        "Proportional force — never deadly",
      ],
    },
    {
      id: "defense-land-limits", topic: "Defenses", tag: "Defense of land · limits", back: "Limits",
      q: "What can't D do to defend land?",
      a: "Use force meant to kill or seriously injure, in person or by a device.",
      more: [
        "Picture it: a spring shotgun rigged in an empty farmhouse bedroom badly wounds a bottle thief's legs. The owners are liable, punitive damages included.",
        "Deadly force is allowed only if D reasonably believes self-defense is needed.",
        "An intruder's mistake about a right to enter doesn't cost D the privilege.",
      ],
    },
    {
      id: "recapture", topic: "Defenses", tag: "Defense",
      q: "Recapture of chattels",
      elements: [
        "Right to possess — D had possession or a right to immediate possession",
        "Wrongful taking — P took it wrongfully or by force",
        "Prompt — D acted right after discovering the taking",
        "Demand first — D asked for it back (unless futile)",
        "Proportional force — never deadly",
      ],
    },
    {
      id: "recapture-limits", topic: "Defenses", tag: "Recapture · limits", back: "Limits",
      q: "When can't D use force to get a chattel back?",
      more: [
        "D let P have it (a rental, a loan, a conditional sale): use legal process, not force.",
        "D is wrong about who took it: the privilege is forfeited.",
        "D waited too long: no longer fresh pursuit.",
      ],
    },
    {
      id: "necessity", topic: "Defenses", tag: "Defense",
      q: "Necessity",
      elements: [
        "Imminent threat — of serious harm",
        "Not P's fault — P didn't cause the threat",
        "Reasonable response — the interference was a reasonable way to avoid it",
      ],
    },
    {
      id: "necessity-kinds", topic: "Defenses", tag: "Necessity · kinds", back: "Two kinds",
      q: "Public vs. private necessity",
      elements: [
        "Public — protects the community. Complete privilege: D pays nothing",
        "Private — protects D's own person or property. Incomplete: P can't expel D, but D pays for actual damage",
      ],
      more: [
        "Picture it: in a storm, a ship stays tied to a dock and batters it. The shipowner may stay but pays for the dock.",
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
      id: "fi-escape", topic: "False imprisonment", tag: "False imprisonment · confinement", back: "Rule",
      q: "When is there no reasonable means of escape?",
      a: "Every exit would cost P safety, reputation, or property, or P doesn't know about it.",
      more: [
        "Blocking one route or locking P out isn't confinement.",
        "The space can be any size and can move (a car).",
      ],
    },
    {
      id: "fi-voluntary", topic: "False imprisonment", tag: "False imprisonment · confinement", back: "Rule",
      q: "When is staying not confinement?",
      a: "When P stays by choice: moral pressure, wanting to clear one's name, or a threat of lawful process.",
      more: [
        "Picture it: after a family intervention warns he'll be committed otherwise, a man checks into rehab, then asks for passes. No false imprisonment.",
        "Future threats (\"you're fired\") don't confine either.",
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
    {
      id: "pain-suffering", topic: "Damages", tag: "Damages", back: "Rule",
      q: "When will a court cut a pain-and-suffering award?",
      a: "courts defer heavily to the jury and will set aside or reduce an award only if it's so high it suggests passion or prejudice.",
      more: [
        "Picture it: bus doors close on a woman's hand and foot, and the bus drags her down the street. A large award stands.",
      ],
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
      id: "duty-nied", topic: "Unintentional", tag: "Negligence · duty", back: "When there's a duty",
      q: "When is there a duty for emotional harm with no physical impact?",
      elements: [
        "Physical result — the trauma causes physical symptoms",
        "Zone of danger — P was at risk of impact",
        "Bystander — P closely related to the victim, present and aware of the injury, and seriously distressed",
        "Special relationship — with obvious emotional stakes",
      ],
      more: [
        "Picture it, bystander duty: a mother watches a car kill her child.",
        "Picture it, no duty: a mother arrives after the accident and sees her injured child.",
      ],
    },
         {
      id: "nied-bystander", topic: "Unintentional", tag: "Negligence · emotional harm", back: "Elements",
      q: "Bystander recovery: watching a loved one get hurt",
      elements: [
        "Close relationship — closely related to the victim (parent, child, spouse)",
        "Present and aware — at the scene when it happens, and aware then that it's injuring the victim",
        "Serious distress — beyond what a disinterested witness would feel",
      ],
      more: [
        "This is negligent infliction (NIED), not IIED: the driver was careless, not trying to cause distress.",
        "Picture it, recovery: a mother watches a car hit and kill her daughter.",
        "Picture it, no recovery: a mother hears her son was hit and rushes over to find him unconscious. She didn't see it happen.",
        "The first case treated these as flexible factors; the later case made them strict requirements.",
      ],
    },
    {
      id: "duty-economic-loss", topic: "Unintentional", tag: "Negligence · duty", back: "Rule",
      q: "Is there a duty to avoid pure economic loss?",
      a: "Majority: no, without a special relationship (accountant, attorney, broker). Minority: yes, if the loss is foreseeable to a limited, identifiable class.",
      more: [
        "Picture it: a truck crash closes an overpass, and a nearby motel loses customers. No recovery.",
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
      id: "breach-ways", topic: "Unintentional", tag: "Negligence · breach", back: "Ways to show",
      q: "What establishes breach?",
      elements: [
        "Reasonable person — D fell below what a reasonable person would do",
        "Cost-benefit — B < PL: the precaution cost less than the expected harm",
        "Custom — D ignored (or followed) industry practice",
        "Negligence per se — D violated a safety statute",
        "Res ipsa loquitur — the accident itself implies negligence",
      ],
    },
    {
      id: "breach-reasonable-person", topic: "Unintentional", tag: "Breach · standard", back: "Rule",
      q: "Who is the reasonable person?",
      a: "An objective standard. D's own best judgment doesn't count.",
      more: [
        "Picture it: a man stacks hay by a neighbor's cottages and is warned it will catch fire. He says he did his best. It burns them down: liable.",
        "Children: judged against children of like age. Under 7: incapable of negligence in some states (a 5-year-old on a bike hits a pedestrian).",
        "Professionals: the profession's standard, not what one expert would personally have done.",
      ],
    },
    {
      id: "breach-cost-benefit", topic: "Unintentional", tag: "Breach · cost-benefit", back: "Rule",
      q: "What is the B < PL test?",
      a: "D breached if the burden of the precaution (B) was less than the probability of harm (P) times the gravity of the loss (L).",
      more: [
        "Picture it: a barge breaks loose in a busy harbor with no attendant aboard. Keeping one aboard cost little compared to the risk.",
      ],
    },
    {
      id: "breach-custom", topic: "Unintentional", tag: "Breach · custom", back: "Rule",
      q: "Does following industry custom prove D wasn't negligent?",
      a: "No. Custom is evidence, not a safe harbor. A whole industry can lag behind.",
      more: [
        "Picture it: tugs without radios miss a storm warning and lose their barges. Most tugs had no radios either. Still negligent.",
        "Exception: in medical malpractice, the profession's custom sets the standard.",
      ],
    },
    {
      id: "breach-per-se", topic: "Unintentional", tag: "Breach · per se", back: "Elements",
      q: "What establishes negligence per se?",
      elements: [
        "Violation — D broke a safety statute",
        "Protected class — P is who the statute protects",
        "Type of harm — the harm is what the statute aims to prevent",
        "No excuse — D can't justify the violation",
      ],
      more: [
        "Picture it: a driver whose license requires glasses drives without them and causes a crash.",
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
    {
      id: "cause-multiple-ds", topic: "Unintentional", tag: "Factual cause · multiple Ds", back: "Compare",
      q: "Alternative liability vs. market share",
      elements: [
        "Alternative liability — two negligent Ds, one caused it, P can't tell which. Burden shifts to the Ds",
        "Market share — many makers of an identical product, P can't identify which. Each pays its market share",
      ],
      more: [
        "Picture it, alternative: two hunters fire toward a third; one pellet hits his eye.",
        "Picture it, market share: daughters harmed by a drug their mothers took years earlier, made by dozens of companies.",
      ],
    },
    {
      id: "policy-cause", topic: "Unintentional", tag: "Negligence · policy cause", back: "Rule",
      q: "What establishes policy (proximate) cause?",
      a: "The harm was within the scope of the risk that made D's conduct negligent.",
      more: [
        "Only the type of harm must be foreseeable, not its extent (eggshell plaintiff).",
        "Picture it, within the risk: a trampoline left unsecured blows onto a road and a driver crashes.",
        "Picture it, too remote: after a pump fire is out, a worker slips walking across a wet pipe rack.",
      ],
    },
    {
      id: "policy-superseding", topic: "Unintentional", tag: "Policy cause · superseding", back: "Rule",
      q: "When does a third party's act break the chain?",
      a: "When it's unforeseeable and outside the risk D created. A foreseeable act, even a crime, doesn't break it.",
      more: [
        "Picture it, chain holds: a landlord leaves a door's glass pane missing, and a stalker uses the gap to get in.",
        "Picture it, chain breaks: terrorists use fertilizer to bomb a building. The fertilizer makers aren't liable.",
        "Unforeseeable plaintiff: a guard's push makes a man drop fireworks, and scales fall on a woman far down the platform.",
      ],
    },
    {
      id: "neg-injury", topic: "Unintentional", tag: "Negligence · injury", back: "Rule",
      q: "What establishes injury for negligence?",
      a: "Actual harm to person or property. No nominal damages.",
      more: [
        "Pure economic loss and emotional harm with no impact need a special duty (see the duty cards).",
      ],
    },
    {
      id: "neg-defenses", topic: "Unintentional", tag: "Negligence · defenses",
      q: "Negligence defenses",
      elements: [
        "Contributory negligence — any P fault bars recovery (a few states)",
        "Pure comparative — P's award cut by P's share of fault",
        "Modified comparative — same, but P recovers nothing at 50% (or 51%) fault",
        "Assumption of risk — express (a signed release) or implied (P knew and accepted the specific risk)",
      ],
      more: [
        "Picture it: an inmate sticks her hand in a clogged snowblower chute. Her fault reduces her recovery.",
      ],
    },
    {
      id: "neg-releases", topic: "Unintentional", tag: "Defenses · releases", back: "Rule",
      q: "When is a signed release enforceable?",
      a: "When it's clear and doesn't violate public policy. Courts look at whether D serves the public and holds more bargaining power.",
      more: [
        "Picture it, enforced: a skydiving release covers a plane crash. Recreation, not a public service.",
        "Picture it, void: a ski resort releases itself from all negligence. Thousands of the public ski there.",
        "Never covers willful or wanton conduct.",
      ],
    },

    /* ── Strict liability ── */
    {
      id: "sl-animals", topic: "Strict liability", tag: "Strict liability · animals", back: "Rule",
      q: "When is an animal owner strictly liable?",
      elements: [
        "Wild animals — always",
        "Domestic animals — only with a known dangerous propensity",
        "Dog-bite statutes — may impose strict liability outright",
      ],
      more: [
        "Picture it: a German Shepherd bites a gas meter reader even though her device flashed \"bad dog.\" The statute makes the owner liable.",
      ],
    },
    {
      id: "sl-ultrahazard", topic: "Strict liability", tag: "Strict liability · ultrahazard", back: "Factors",
      q: "What makes an activity abnormally dangerous?",
      elements: [
        "High risk — of harm",
        "Serious harm — if it happens",
        "Can't be eliminated — even with reasonable care",
        "Uncommon — not a matter of common usage",
        "Wrong place — inappropriate where it's done",
        "Low value — danger outweighs its value to the community",
      ],
      more: [
        "Picture it: a stray aerial shell at a public fireworks show explodes near spectators. Strictly liable.",
      ],
    },
    {
      id: "pl-elements", topic: "Strict liability", tag: "Product liability",
      q: "Strict product liability",
      elements: [
        "Commercial supplier — in the business of selling it",
        "Product — tangible goods",
        "Defect — manufacturing, design, or warning",
        "Defective at sale — when it left D's hands",
        "Causation",
        "Injury — to body or other property",
      ],
      more: [
        "Picture it: a Coke bottle explodes in a waitress's hand. Picture it: a power tool throws wood into the user's forehead.",
      ],
    },
    {
      id: "pl-supplier", topic: "Strict liability", tag: "Product liability · parties", back: "Who counts",
      q: "Who can sue and be sued in strict product liability?",
      elements: [
        "Defendants — anyone in the chain: manufacturer, wholesaler, retailer",
        "Not defendants — casual sellers, used-goods sellers, service providers",
        "Plaintiffs — consumers, users, and foreseeable bystanders",
      ],
      more: [
        "Not products: services, real property, body parts, usually live animals, books, intangibles.",
        "No recovery for damage to the product itself or pure economic loss.",
      ],
    },
    {
      id: "pl-manufacturing", topic: "Strict liability", tag: "Product liability · defect", back: "Rule",
      q: "What establishes a manufacturing defect?",
      a: "The product was made differently from how the manufacturer intended.",
      more: [
        "Picture it: a rifle's safety doesn't work right because a stray metal ridge was left on it in production.",
      ],
    },
    {
      id: "pl-design", topic: "Strict liability", tag: "Product liability · defect", back: "Two tests",
      q: "What establishes a design defect?",
      elements: [
        "Consumer expectation — more dangerous than an ordinary consumer would expect",
        "Risk-utility (majority) — the design's risks outweigh its benefits; the Restatement (Third) requires a reasonable alternative design",
      ],
      more: [
        "Risk-utility weighs: gravity and likelihood of danger, feasibility and cost of a safer design, downsides of the alternative.",
        "Picture it: a restaurant worker mixes drain-cleaner lye in an aluminum pot and it erupts into his face. The maker has to show the product's utility outweighs its danger.",
      ],
    },
    {
      id: "pl-warning", topic: "Strict liability", tag: "Product liability · defect", back: "Rule",
      q: "What establishes a warning defect?",
      a: "D knew or should have known of a danger and failed to warn, or warned inadequately.",
      more: [
        "This parallels negligence. Some states impose liability even for dangers D couldn't have known.",
      ],
    },
    {
      id: "pl-defenses", topic: "Strict liability", tag: "Product liability · defenses",
      q: "Strict product liability defenses",
      elements: [
        "Comparative fault / assumption of risk — usually reduces recovery",
        "Product misuse — only if unforeseeable",
        "Regulatory compliance / federal preemption",
        "Statutes of limitation / repose",
      ],
      more: [
        "Foreseeable misuse can make the design or warning defective.",
      ],
    },
    {
      id: "workers-comp", topic: "Strict liability", tag: "No-fault schemes", back: "Rule",
      q: "Workers' compensation",
      a: "A guaranteed schedule of benefits for workplace injuries. The employee doesn't sue, and the employer doesn't defend.",
      more: [
        "Injury must arise out of employment.",
        "Exception: the worker may sue if the employer acted intentionally.",
        "The worker can still sue third parties, such as a product's manufacturer.",
      ],
    },
  ],
};
