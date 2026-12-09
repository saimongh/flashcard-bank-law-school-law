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
        "Intent to cause a harmful or offensive contact (or the apprehension that one is imminent)",
        "Causation",
        "Harmful or offensive contact with P's person",
        "Without privilege",
      ],
    },
    {
      id: "intent", topic: "Assault & battery", tag: "Intentional torts · intent", back: "Rule",
      q: "What establishes intent?",
      a: "Purpose, or substantial certainty: a reasonable person would believe the result was substantially certain to follow.",
      more: [
        "No hostile intent or desire to harm needed (the shoulder-massage case).",
        "Knowing of a risk short of substantial certainty isn't intent. It's negligence, a matter of degree (the teasing-hug case).",
        "Which result? Single intent: the contact. Dual intent: a harmful or offensive contact. Jurisdictions split, so run both.",
      ],
    },
    {
      id: "harmful-contact", topic: "Assault & battery", tag: "Battery · contact", back: "Definition",
      q: "Harmful contact",
      a: "Contact that causes bodily harm, directly or indirectly.",
    },
    {
      id: "offensive-contact", topic: "Assault & battery", tag: "Battery · contact", back: "Definition",
      q: "Offensive contact",
      a: "Contact that is offensive to a reasonable sense of personal dignity: what would offend an ordinary person not unduly sensitive.",
      more: [
        "Exception: if D has special reason to know the plaintiff will permit more or less, that controls.",
        "Picture it: a coworker massages a woman's shoulders at her desk, then touches her more intimately. Offensive, even with no harm.",
      ],
    },
    {
      id: "zone-of-personality", topic: "Assault & battery", tag: "Battery · contact", back: "Definition",
      q: "Zone of personality",
      a: "Contact with something closely connected to P's body counts as contact with P's person.",
      more: [
        "Her diagram puts it beside instrumentality: contact can come \"by instrumentality / within zone of personality.\"",
      ],
    },
    {
      id: "battery-causation", topic: "Assault & battery", tag: "Battery · causation", back: "Definition",
      q: "What establishes causation for battery?",
      a: "D's act caused the contact, directly or by instrumentality.",
      more: [
        "Picture it: a radio host blows cigar smoke in a guest's face on purpose. Smoke is particulate matter, so it can make contact.",
        "Aim it at the contact, not the injuries.",
      ],
    },
    {
      id: "assault", topic: "Assault & battery",
      q: "Assault",
      elements: [
        "Act",
        "Intent to place P in apprehension of an imminent harmful or offensive contact",
        "Causing P's actual and reasonable apprehension",
        "Of an imminent harmful or offensive contact",
        "Without privilege",
      ],
    },
    {
      id: "assault-apprehension", topic: "Assault & battery", tag: "Assault · apprehension", back: "Definition",
      q: "What establishes apprehension?",
      a: "P actually apprehended the contact, and the apprehension was reasonable.",
      more: [
        "Apparent ability is enough. Picture it: mid-argument, a man snaps an unloaded gun at his neighbor a few rods away. Assault.",
        "No apprehension, no assault. Picture it: a coach slams a 13-year-old player to the ground with no warning. Battery only.",
      ],
    },
    {
      id: "assault-imminence", topic: "Assault & battery", tag: "Assault · imminence", back: "Definition",
      q: "What makes a threatened contact imminent?",
      a: "It's about to happen now. Words alone ordinarily aren't assault, but they can be if, with other acts or circumstances, they put P in reasonable apprehension of imminent contact.",
      more: [
        "Picture it, no assault: a caller tells a phone operator, \"If I were there, I'd break your neck.\"",
        "Picture it, assault possible: at a red light at 2 a.m., a man screams threats, shakes his fist, and the car revs back and forth beside a woman's van.",
        "A threat for the future (\"leave the state or be killed\") isn't assault. It's actionable, if at all, as IIED.",
      ],
    },
    {
      id: "transferred-intent", topic: "Assault & battery", tag: "Intentional torts · intent", back: "Rule",
      q: "Transferred intent",
      a: "Intent toward one target or one tort can transfer to a different target or a different tort.",
      more: [
        "Picture it: D swings at A and hits B. Battery to B.",
        "Picture it: D means only to scare (assault) but makes contact. Battery.",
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
      id: "iied-outrageous", topic: "IIED", tag: "IIED · conduct", back: "Standard",
      q: "What makes conduct extreme and outrageous?",
      a: "Conduct that is truly extreme and outrageous: it exceeds all bounds usually tolerated by decent society.",
      more: [
        "Picture it, outrageous: a landlord's long campaign of racist harassment against a tenant over her mixed-race child.",
        "Picture it, not outrageous: screaming obscenities and shaking a fist at a woman at a red light.",
        "Earlier conduct can color a later act: a beating made the final threat to kill outrageous.",
        "The standard is open-ended, which is the main critique of IIED: it's subjective.",
      ],
    },
    {
      id: "iied-intent", topic: "IIED", tag: "IIED · intent", back: "Definition",
      q: "What establishes intent for IIED?",
      a: "D intended to cause severe emotional distress, or knew there was at least a high probability it would.",
      more: [
        "Some courts (following the Restatement) also accept recklessness: reckless indifference to the likelihood of severe distress.",
      ],
    },
    {
      id: "iied-severe", topic: "IIED", tag: "IIED · distress", back: "Definition",
      q: "What makes emotional distress severe?",
      a: "Mental distress of a very serious kind.",
      more: [
        "Physical symptoms help prove it (can't sleep, afraid of the dark, chronic diarrhea), but some states, like Illinois, don't require them.",
      ],
    },
    {
      id: "iied-vs-assault", topic: "IIED", tag: "IIED · connection", back: "Connection",
      q: "When does IIED cover what assault can't?",
      a: "Threats of future harm. Assault needs imminence, IIED doesn't.",
      more: [
        "Picture it: a man is lured to a farm, beaten, and told to leave the state or be killed. The beating is battery. The threat to kill later can only be IIED, if anything.",
        "The beating can't be sued on itself (time-barred), but it colors the threat's outrageousness and the distress it caused.",
      ],
    },

    /* ── Trespass & nuisance ── */
    {
      id: "trespass-land", topic: "Trespass & nuisance",
      q: "Trespass to land",
      elements: [
        "Intent to enter land",
        "In the possession of another",
        "By self, instrumentality, remaining, or failing to remove a thing",
      ],
    },
    {
      id: "trespass-entry", topic: "Trespass & nuisance", tag: "Trespass · entry", back: "Ways to enter",
      q: "What establishes entry for trespass to land?",
      elements: [
        "By self — D enters in person",
        "By instrumentality — D causes a thing or third person to enter",
        "By remaining — after consent or privilege has expired",
        "By failing to remove a thing — one originally consented to or privileged",
      ],
      more: [
        "Picture it: a company builds a fence that encroaches onto the neighbor's parcel.",
        "Strict liability in that there's no defense of mistake.",
      ],
    },
    {
      id: "trespass-harm", topic: "Trespass & nuisance", tag: "Trespass · harm", back: "Rule",
      q: "Does trespass to land require harm?",
      a: "No. The injury is \"breaking the close.\" But D is liable for harm to the land, things, the possessor, and household members and their things.",
      more: [
        "Picture it: told no, a company drags a mobile home across a snowy field anyway. $1 nominal, $100,000 punitive.",
        "Unintentional and non-negligent entry: no liability. Reckless or negligent entry: liability requires harm.",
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
        "Act",
        "Intent to dispossess, use, or intermeddle (interfere without right or title)",
        "Resulting in damage to the possessor",
      ],
    },
    {
      id: "conversion", topic: "Trespass to chattels & conversion",
      q: "Conversion",
      elements: [
        "Act or omission",
        "Intent to assert dominion or control over movable property belonging to P",
        "Resulting in substantial injury to the chattel or significant dispossession of P",
      ],
    },
    {
      id: "ttc-damage", topic: "Trespass to chattels & conversion", tag: "Trespass to chattels · damage", back: "What counts",
      q: "What establishes damage for trespass to chattels?",
      elements: [
        "Dispossession",
        "Impairment",
        "Deprivation of use — for a substantial time",
        "Bodily harm — to P (bodily or emotional distress)",
      ],
      more: [
        "Remedy: cost of repair or substitute.",
      ],
    },
    {
      id: "conversion-serious", topic: "Trespass to chattels & conversion", tag: "Conversion · interference", back: "What counts",
      q: "What makes interference serious enough for conversion?",
      a: "Destroying, altering, unauthorized use or sale, refusing to surrender, barring access, taking without consent, or obtaining by fraud or duress.",
      more: [
        "Picture it: an insurer ends an agent's contract and locks him out of his own emails and customer files. Electronic data can be converted.",
        "Remedy: full, fair value of the chattel at the time of conversion.",
      ],
    },
    {
      id: "ttc-vs-conversion", topic: "Trespass to chattels & conversion", tag: "Connection", back: "Compare",
      q: "Trespass to chattels or conversion? Look at the damage.",
      elements: [
        "Trespass to chattels — dispossession, impairment, or deprivation of use for a substantial time. Remedy: cost of repair or substitute",
        "Conversion — substantial injury to the chattel or significant dispossession of P. Remedy: full, fair value at the time of conversion",
      ],
      more: [
        "Same kind of act. If the damage is \"serious,\" it's conversion.",
        "Picture it: an insurer locks an agent out of his own emails and customer files for good. Significant dispossession, so conversion.",
      ],
    },

    /* ── Defenses ── */
    {
      id: "consent", topic: "Defenses", tag: "Defense",
      q: "Consent",
      elements: [
        "Consent existed — actual, apparent, or implied",
        "Within scope — D didn't go beyond what P allowed",
        "Valid — no duress, fraud, or lack of capacity",
      ],
    },
    {
      id: "consent-kinds", topic: "Defenses", tag: "Consent · existence", back: "Three kinds",
      q: "What establishes consent?",
      elements: [
        "Actual — words or conduct P intends, and D understands, as willingness to submit",
        "Apparent — words or conduct reasonably understood as consent, even if P didn't intend it",
        "Implied — taking part in ordinary social circumstances where the act is ordinary and expected",
      ],
    },
    {
      id: "consent-limits", topic: "Defenses", tag: "Consent · limits", back: "Limits",
      q: "When does consent fail?",
      elements: [
        "Beyond its scope — consent isn't unlimited",
        "Invalid — duress, fraud, or lack of capacity",
      ],
      more: [
        "Picture it: a 13-year-old agreed to be tackled by players his own age, not to be slammed by his adult coach.",
      ],
    },
    {
      id: "self-defense", topic: "Defenses", tag: "Defense",
      q: "Self-defense",
      elements: [
        "Actual and reasonable belief",
        "Of imminent bodily harm",
        "To self or another",
        "Force proportional to the threat",
      ],
    },
    {
      id: "self-defense-belief", topic: "Defenses", tag: "Self-defense · belief", back: "Rule",
      q: "What establishes a reasonable belief of imminent harm?",
      a: "D actually believed bodily harm was imminent, and the belief was reasonable.",
      more: [
        "Picture it: a flushed, shouting neighbor won't leave the porch and keeps waving his hands. The homeowner thinks a swing is coming and hits him once. Reasonable force, a question for the trier of fact.",
      ],
    },
    {
      id: "self-defense-limits", topic: "Defenses", tag: "Self-defense · limits", back: "Limits",
      q: "What limits self-defense?",
      a: "Force must be proportional to the threat. Duty to retreat from deadly force is a split.",
      more: [
        "Retreat preferred to deadly force if completely safe and attacked outside the home (\"retreat to the wall\").",
        "Retreat never means giving up the right to prevent intrusion into one's dwelling.",
        "Stand your ground: no duty to retreat, and a presumption of reasonable belief if D knew the victim was unlawfully and forcibly entering a home or occupied vehicle.",
      ],
    },
    {
      id: "defense-of-others", topic: "Defenses", tag: "Defense",
      q: "Defense of others",
      a: "The same test as self-defense, with the threat aimed at another person.",
    },
    {
      id: "defense-others-mistake", topic: "Defenses", tag: "Defense of others · mistake", back: "Split",
      q: "What if D was wrong that the other person needed defending?",
      elements: [
        "Majority — retain privilege (pro-D; the trend)",
        "Minority — forfeit privilege (pro-P)",
      ],
    },
    {
      id: "defense-land", topic: "Defenses", tag: "Defense",
      q: "Defense of real property",
      elements: [
        "Unprivileged intrusion — P intruded on D's land without privilege",
        "Reasonable belief — force was necessary to repel it",
        "Request to desist — denied, or futile",
      ],
    },
    {
      id: "defense-land-limits", topic: "Defenses", tag: "Defense of land · limits", back: "Limits",
      q: "What limits defense of real property?",
      elements: [
        "Proportional force",
        "No death or serious bodily harm — unless D reasonably believes self-defense is called for",
        "No mechanical devices — intended or likely to cause death or bodily harm",
      ],
      more: [
        "Picture it: a spring shotgun rigged in an empty farmhouse bedroom badly wounds a bottle thief's legs. Liable, punitive damages included.",
        "An intruder's mistake about a right to enter doesn't cost D the privilege.",
        "D is liable to injured third parties for negligent use of force.",
      ],
    },
    {
      id: "recapture", topic: "Defenses", tag: "Defense",
      q: "Defense of moveable property (recapture)",
      elements: [
        "Possession — D had previous possession or is entitled to immediate possession",
        "Wrongful taking — P took it wrongfully or forcibly",
        "Timely — D begins retaking immediately after discovery",
        "Demand first — D demands return (unless futile)",
      ],
    },
    {
      id: "recapture-limits", topic: "Defenses", tag: "Recapture · limits", back: "Limits",
      q: "What limits recapture?",
      more: [
        "No deadly force; force must be proportional.",
        "D's mistake about the privilege to use force forfeits it.",
        "If D consented to the chattel being on P's land, D must use legal process.",
        "A conditional seller may enter only if peaceable, with no force.",
      ],
    },
    {
      id: "necessity", topic: "Defenses", tag: "Defense",
      q: "Necessity",
      a: "A privilege to trespass to avoid a threat of imminent harm for which P is not responsible.",
    },
    {
      id: "necessity-kinds", topic: "Defenses", tag: "Necessity · kinds", back: "Two kinds",
      q: "Public vs. private necessity",
      elements: [
        "Public — complete privilege to protect the community at large",
        "Private — incomplete privilege to protect one's own rights: D is liable for the harm",
      ],
      more: [
        "Picture it: in a storm, a ship stays tied to a dock and batters it. The shipowner pays for the dock.",
      ],
    },

    /* ── False imprisonment ── */
    {
      id: "false-imprisonment", topic: "False imprisonment",
      q: "False imprisonment",
      elements: [
        "Act",
        "Intent to confine",
        "Causes confinement",
        "Of which P is aware",
        "Without consent",
        "Without authority",
      ],
      more: [
        "No awareness? Then negligence, if there's physical injury.",
      ],
    },
    {
      id: "means-of-confinement", topic: "False imprisonment", tag: "False imprisonment · confinement", back: "What can confine",
      q: "What can cause confinement?",
      elements: [
        "Force",
        "Threat — one that would inspire a just (reasonable) fear of injury to P's person, property, or reputation",
        "Any other means",
      ],
      more: [
        "Picture it: a man accused at a store stays because leaving would brand him a fugitive. Fear for his reputation.",
      ],
    },
    {
      id: "fi-escape", topic: "False imprisonment", tag: "False imprisonment · confinement", back: "Rule",
      q: "What counts as confinement?",
      a: "A bounded physical space. It can be any size and can move. An exit doesn't defeat it if using the exit means forfeiting safety, reputation, or property.",
      more: [
        "Not confinement: blocking one route, or locking P out.",
      ],
    },
    {
      id: "fi-voluntary", topic: "False imprisonment", tag: "False imprisonment · confinement", back: "Rule",
      q: "When do threats not confine?",
      a: "Threats of police or legal commitment, standing alone, aren't enough. The question is P's just fear of injury, not P's own feeling of being restrained.",
      more: [
        "Weigh the size, age, experience, sex, and demeanor of the people involved.",
        "Picture it: a 45-year-old businessman checks into rehab after his family threatens commitment. He never insists on leaving, and leaves on passes and returns. No false imprisonment.",
      ],
    },
    {
      id: "shopkeepers-privilege", topic: "False imprisonment", tag: "False imprisonment · defense",
      q: "Shopkeeper's privilege",
      elements: [
        "Reasonable belief — P has stolen or is attempting to steal",
        "Reasonable manner — of detention",
        "Reasonable time — to investigate ownership of the property",
      ],
      more: [
        "Her shorthand: the basis, means, and duration must all be reasonable.",
        "Picture it: a clerk accuses a man of not paying for two bags of chips and keeps him in the store. Whether the detention was reasonable is a fact question.",
      ],
    },

    /* ── Damages ── */
    {
      id: "nominal-damages", topic: "Damages", tag: "Damages", back: "Damages",
      q: "Nominal damages",
      a: "A token award when P proves the tort but suffered no real loss.",
      more: [
        "Picture it: the mobile home dragged across a snowy field. $1 nominal supported $100,000 punitive.",
      ],
    },
    {
      id: "compensatory-damages", topic: "Damages", tag: "Damages", back: "Items of damage",
      q: "Compensatory damages",
      a: "Make P whole. Covers past or future damages:",
      elements: [
        "Bodily and property damage",
        "Economic loss — parasitic on bodily or property damage (lost wages, hospital bills), or on its own where the economic loss rule doesn't apply",
        "Pain and suffering — parasitic on bodily damage",
        "Hedonic damages — loss of enjoyment of life",
        "Loss of consortium",
      ],
    },
    {
      id: "punitive-damages", topic: "Damages", tag: "Damages", back: "Limits",
      q: "Punitive damages",
      a: "Designed to punish D. Subject to common-law and constitutional limits.",
      elements: [
        "Common law — willful and wanton disregard; actual malice (spite, hatred, ill-will); or legal malice (willful or reckless disregard of P's rights)",
        "Constitution — no grossly excessive awards",
      ],
      more: [
        "Guideposts: reprehensibility of D's conduct; reasonable relationship to the actual and potential harm (a ratio beyond single digits is suspect); comparable sanctions.",
      ],
    },
    {
      id: "pain-suffering", topic: "Damages", tag: "Damages", back: "Rule",
      q: "When will a court cut a pain-and-suffering award?",
      a: "courts defer heavily to the jury and will set aside or reduce an award only if it's so high it suggests passion or prejudice.",
      more: [
        "Picture it: bus doors close on a woman's hand and foot, and the bus drags her down the street. A large award stands.",
      ],
    },

    /* ── Ordinary duty ── */
    {
      id: "negligence", topic: "Ordinary duty",
      q: "Negligence",
      elements: [
        "Duty",
        "Breach",
        "Factual cause",
        "Policy (proximate) cause",
        "Injury",
      ],
    },
    {
      id: "duty-misfeasance", topic: "Ordinary duty", tag: "Negligence · duty", back: "Rule",
      q: "When is there a duty?",
      a: "Duty is assumed to be universal, except for no-duty scenarios courts have carved out: rescue, economic loss, NIED, premises.",
      more: [
        "Duty is a question of law for the judge. Breach is a question of fact for the jury.",
      ],
    },
    {
      id: "foreseeability-duty", topic: "Ordinary duty", tag: "Duty · foreseeability", back: "Rule",
      q: "How does foreseeability shape duty?",
      a: "The default is a universal duty: everyone must use reasonable care not to injure others. Foreseeability is how courts extend or limit it.",
      elements: [
        "Extends duty — a thing \"reasonably certain to place life and limb in peril when negligently made\" creates a duty to foreseeable users, contract or not",
        "Limits duty — departing from the universal duty means weighing factors, starting with foreseeability of harm to P",
      ],
      more: [
        "Picture it: a car's wooden wheel collapses under the buyer, who bought from a dealer, not the maker. The maker still owed him care.",
        "The other factors: certainty of injury, closeness of connection, moral blame, preventing future harm, burden on D and the community, insurance.",
      ],
    },
    {
      id: "palsgraf", topic: "Ordinary duty", tag: "Duty vs. policy cause", back: "Two views",
      q: "Unforeseeable plaintiff: no duty, or no proximate cause?",
      elements: [
        "Cardozo — duty is relational. \"The risk reasonably to be perceived defines the duty to be obeyed.\" No duty to P outside the orbit of danger. The judge draws the line (question of law)",
        "Andrews — duty is owed to the world (universal). Foreseeability is one consideration in proximate cause. The jury draws the line (question of fact)",
      ],
      more: [
        "Picture it: a guard's push makes a man drop a package of fireworks, and scales fall on a woman far down the platform.",
        "Cardozo (majority): no duty to her, so the railroad wins. Andrews (dissent): a duty was owed, and he couldn't say as a matter of law the injury wasn't proximately caused, so he'd let her verdict stand.",
        "Her diagram puts universal duty on the Andrews side.",
      ],
    },
    {
      id: "neg-injury", topic: "Ordinary duty", tag: "Negligence · injury", back: "Rule",
      q: "What establishes injury for negligence?",
      a: "Damage to body or property; economic loss within an exception to the economic loss rule; emotional injury within the NIED rules.",
    },
    
    /* ── Rescue ── */
    {
      id: "duty-nonfeasance", topic: "Rescue", tag: "Negligence · duty", back: "Exceptions",
      q: "Is there a duty to rescue?",
      a: "As a rule, no. Exceptions:",
      elements: [
        "D's conduct caused the need for rescue",
        "D undertook to rescue — need only be reasonable, not perfect",
        "Special relationship — with P (school–student, employer–employee, prison–inmate), or with a person who is a threat to P",
      ],
      more: [
        "Picture it, no duty: a canoe renter hears a drunk man calling for help as he drowns and does nothing.",
        "Picture it, duty: a customer collapses inside a fast-food restaurant.",
      ],
    },
    
    /* ── Economic loss ── */
    {
      id: "duty-economic-loss", topic: "Economic loss", tag: "Negligence · duty", back: "Rule",
      q: "Is there a duty to avoid pure economic loss?",
      a: "Majority: no, without a special relationship (accountant, attorney, broker). Minority: yes, if the loss is foreseeable to a limited, identifiable class.",
      more: [
        "Picture it: a truck crash closes an overpass, and a nearby motel loses customers. No recovery.",
      ],
    },
    
    /* ── NIED ── */
    {
      id: "duty-nied", topic: "NIED", tag: "Negligence · duty", back: "When there's a duty",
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
      id: "nied-bystander", topic: "NIED", tag: "Negligence · emotional harm", back: "Elements",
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
    
    /* ── Premises liability ── */
    {
      id: "premises-approaches", topic: "Premises liability", tag: "Premises · duty", back: "Two approaches",
      q: "What duty do premises owners owe?",
      elements: [
        "Traditional (tripartite) — the duty depends on whether P is an invitee, licensee, or trespasser",
        "Modern (California) — a duty of reasonable care to all, except flagrant trespassers",
      ],
      more: [
        "Picture it, modern rule: a guest cuts his hand on a cracked bathroom faucet the host knew about. Status doesn't decide it.",
      ],
    },
    {
      id: "premises-invitee", topic: "Premises liability", tag: "Premises · invitee", back: "Rule",
      q: "Invitee: who, and what duty?",
      a: "Someone invited to enter or remain as a member of the public, or for the owner's business or institutional interest. D must provide reasonably safe premises.",
    },
    {
      id: "premises-licensee", topic: "Premises liability", tag: "Premises · licensee", back: "Rule",
      q: "Licensee: who, and what duty?",
      a: "Someone who enters for their own purposes with the owner's express or implied permission. D must provide reasonably safe premises, or warn of non-obvious dangers D knows or reasonably should know of.",
    },
    {
      id: "premises-trespasser", topic: "Premises liability", tag: "Premises · trespasser", back: "Rule",
      q: "Trespasser: what duty?",
      a: "D must refrain from willful or wanton harm.",
      more: [
        "Status can change on the premises. Picture it: a bar customer (an invitee) climbs through an open window onto the roof, steps past a \"NOT AN EXIT\" door, and falls through. On the roof, he's a trespasser.",
      ],
    },
    {
      id: "premises-children", topic: "Premises liability", tag: "Premises · child trespassers", back: "Rules",
      q: "What duty is owed to child trespassers?",
      elements: [
        "Traditional — heightened duty for attractive nuisances",
        "Modern — heightened duty if children are known to come on the land",
        "California — an enhanced duty to child trespassers",
      ],
    },
    {
      id: "premises-outside", topic: "Premises liability", tag: "Premises · outside the land", back: "Rule",
      q: "What duty do owners owe people outside the land?",
      elements: [
        "Natural condition — generally no duty (exceptions: owner knows of frequent trespass on the parcel, or land next to a public way)",
        "Non-natural condition — a duty may be owed if the owner uses the land commercially, knows the risk, the risk is obvious, or it comes from the non-natural use",
      ],
    },
    
    /* ── Breach ── */
    {
      id: "breach-ways", topic: "Breach", tag: "Negligence · breach", back: "How to prove",
      q: "What establishes breach?",
      elements: [
        "Special standard — expert testimony",
        "Evidence of industry custom",
        "Community sense",
        "B < PL",
        "Negligence per se",
      ],
      more: [
        "P proves it by a preponderance: direct evidence (\"I'll chance it\"), circumstantial (the banana peel), or res ipsa (the falling barrel).",
      ],
    },
    {
      id: "breach-reasonable-person", topic: "Breach", tag: "Breach · standard", back: "Rule",
      q: "Who is the reasonable person?",
      a: "Objective standard by default: what would an ordinary prudent person do? No allowance for the clumsy or elderly.",
      more: [
        "Picture it: warned his haystack would catch fire, a man says he'll \"chance it.\" It burns his neighbor's cottages. Liable, despite his best judgment.",
        "Special standards: professionals (the profession's standard, as experts testify), children of tender years, common carriers, the exceptionally skilled.",
        "Picture it: a 5-year-old on a bike hits a pedestrian. Under 7 is incapable of negligence there.",
      ],
    },
    {
      id: "breach-cost-benefit", topic: "Breach", tag: "Breach · cost-benefit", back: "Rule",
      q: "What is the B < PL test?",
      a: "D breached if the burden of the precaution (B) was less than the probability of harm (P) times the gravity of the loss (L).",
      more: [
        "Picture it: a barge breaks loose in a busy harbor with no attendant aboard. Keeping one aboard cost little compared to the risk.",
      ],
    },
    {
      id: "breach-custom", topic: "Breach", tag: "Breach · custom", back: "Rule",
      q: "Does following industry custom prove D wasn't negligent?",
      a: "No. Custom is evidence, not a safe harbor. A whole industry can lag behind.",
      more: [
        "Picture it: tugs without radios miss a storm warning and lose their barges. Most tugs had no radios either. Still negligent.",
        "Exception: in medical malpractice, the profession's custom sets the standard.",
      ],
    },
    {
      id: "breach-per-se", topic: "Breach", tag: "Breach · per se", back: "Elements",
      q: "What establishes negligence per se?",
      elements: [
        "Statute sets a standard of conduct",
        "P is in the class it protects",
        "P suffered the type of harm it aims to prevent",
      ],
      more: [
        "Excuses: attempt to comply, age or ability, reasonable ignorance the statute applies, a confusing statute, compliance more dangerous than not.",
        "Picture it: a driver whose license requires glasses drives without them and causes a crash.",
      ],
    },
    {
      id: "res-ipsa", topic: "Breach", tag: "Negligence · breach", back: "Elements",
      q: "<em>Res ipsa loquitur</em>",
      a: "The accident itself raises an inference of negligence.",
      elements: [
        "Ordinarily negligent — this kind of accident doesn't usually happen without someone's negligence",
        "Exclusive control — the instrumentality was in D's exclusive control",
        "No P contribution — not due to P's voluntary action",
      ],
      more: [
        "Picture it: a barrel falls from a warehouse window onto a passerby.",
        "Picture it: a patient wakes from surgery with an arm injury. He can use it against the whole surgical team.",
      ],
    },
    
    /* ── Causation ── */
    {
      id: "factual-cause", topic: "Causation", tag: "Negligence · causation", back: "Tests",
      q: "Factual cause",
      elements: [
        "One D — but-for: but for D's breach, more probable than not P suffers no injury",
        "Two Ds, both necessary — but-for",
        "Two Ds, either sufficient — sufficiency test, or NESS (necessary element of a sufficient set)",
        "Two Ds in sequence — the first but-for cause preempts the second",
        "Loss of a chance — use substantial factor, or treat the lost chance as the injury",
      ],
    },
    {
      id: "cause-multiple-ds", topic: "Causation", tag: "Factual cause · alternate Ds", back: "Rule",
      q: "Two alternate Ds: P can't tell which one caused the harm",
      a: "Alternative causation: the burden shifts to the Ds, each to absolve himself if he can.",
      elements: [
        "Both Ds were negligent toward P",
        "Only one caused the harm, and P can't tell which",
        "One D proves it wasn't him — he's out, and the other D is liable for the whole",
        "Neither can — both are jointly and severally liable for the whole. P can collect all of it from either one or from both, and the Ds work out any split between themselves",
      ],
      more: [
        "Picture it: two hunters fire toward P, who is uphill, and one pellet lodges in his eye. Neither can prove it wasn't his shot, so both are liable for all of P's damages.",
        "Why: if one could escape, the other could too, and P would have no remedy. The Ds are in a far better position to show who did it.",
      ],
    },
    {
      id: "enterprise-liability", topic: "Causation", tag: "Factual cause · alternate Ds", back: "Rule",
      q: "Enterprise liability",
      a: "Small industry: the burden shifts to all the Ds to disprove cause.",
      elements: [
        "Small industry — a handful of makers, not countless producers",
        "Ds jointly controlled the risk — e.g., followed an industry-wide safety standard",
        "P proves by a preponderance that one of the Ds made the product",
        "A D escapes only by showing its product couldn't have caused the injury. The rest can each be liable for the whole injury, because the shared standard itself caused it",
      ],
      more: [
        "Picture it: children hurt by blasting caps with no warnings. Six makers, virtually the whole U.S. industry, handed safety labeling to their trade association.",
      ],
    },
    {
      id: "market-share", topic: "Causation", tag: "Factual cause · alternate Ds", back: "Rule",
      q: "Market share liability",
      a: "Large industry: each D pays its market share of the judgment, not the whole.",
      elements: [
        "Ds made an identical product (same formula)",
        "P can't identify the maker, through no fault of P",
        "P joins makers of a substantial share of the market",
        "Each D pays the proportion of the judgment equal to its market share, unless it proves it couldn't have made P's product. Then it pays nothing",
        "Joined Ds can cross-complain against makers P didn't sue",
      ],
      more: [
        "Picture it: a daughter harmed by a miscarriage drug her mother took years earlier, made by about 200 companies. One maker was dismissed because it didn't make the drug until after she was born.",
        "Why not enterprise liability: too many makers, no joint control of the risk, and the FDA set the standards. Shifting the whole burden risks pinning it on makers who sold none of it.",
        "Dissent: Ds can't disprove cause any better than P can prove it, so this guarantees P wins on causation.",
      ],
    },
    {
      id: "multiple-sufficient", topic: "Causation", tag: "Factual cause · multiple Ds", back: "Rule",
      q: "Multiple sufficient causes",
      a: "Two Ds, either sufficient: but-for fails, so use the sufficiency test or NESS (necessary element of a sufficient set).",
      elements: [
        "Each act alone would have caused the same harm at the same time",
        "Each is a factual cause, so the Ds are jointly and severally liable. P can sue any one or all of them for the entire loss",
      ],
      more: [
        "Picture it: a brake inspector gets mesothelioma after breathing asbestos dust from two makers' brake linings, either exposure enough on its own.",
        "Why: a D whose act could have caused the harm shouldn't escape because someone else's act could too. Otherwise P is worse off for having two tortfeasors instead of one.",
        "Works even if one of the causes is innocent.",
      ],
    },
    {
      id: "policy-cause", topic: "Causation", tag: "Negligence · policy cause", back: "Two tests",
      q: "What establishes policy (proximate) cause?",
      elements: [
        "Traditional — was the outcome a natural and probable result of the breach?",
        "Scope of the risk (Restatement 3d) — was the injury among the risks that made D's conduct unreasonable?",
      ],
      more: [
        "Picture it, within the risk: an unsecured trampoline blows onto a road and a driver crashes.",
        "Picture it, too remote: after a pump fire is out, a worker slips walking across a wet pipe rack.",
      ],
    },
    {
      id: "policy-superseding", topic: "Causation", tag: "Policy cause · superseding", back: "Rule",
      q: "When does an intervening cause supersede?",
      elements: [
        "Intervening act foreseeable — not superseding; D still a proximate cause (a pool of spilled gasoline)",
        "Act unforeseeable, but the end result foreseeable — D still a proximate cause (a rotting telephone pole a car hits)",
        "Both unforeseeable — superseding; D is not a proximate cause (carelessly discarded glass made into a shiv)",
      ],
      more: [
        "Picture it, chain holds: a landlord leaves a door's glass pane missing, and a jealous ex uses the gap to get in.",
        "Picture it, chain breaks: terrorists use fertilizer to bomb a building. The fertilizer makers aren't liable.",
      ],
    },
    
    /* ── Negligence defenses ── */
    {
      id: "neg-defenses", topic: "Negligence defenses", tag: "Negligence · defenses",
      q: "Comparative and contributory negligence",
      elements: [
        "Contributory — P 1% at fault: complete bar (last clear chance may help)",
        "Pure comparative — P 99% at fault: D still pays 1%",
        "Modified I (50% bar) — P must be 49% or lower to recover",
        "Modified II (51% bar) — P must be 50% or lower to recover",
      ],
    },
    {
      id: "neg-releases", topic: "Negligence defenses", tag: "Defenses · assumption of risk", back: "Four kinds",
      q: "Assumption of risk",
      elements: [
        "Express — contracting out of liability: complete bar",
        "Primary — risk is open, confronting it voluntary and reasonable (the baseball rule): no duty or no breach",
        "Secondary, conscious taking of an unreasonable risk — complete bar in some states (flattening pennies on railroad tracks)",
        "Secondary, careless failure to recognize a risk — comparative fault (a prisoner reaches into a clogged snowblower)",
      ],
      more: [
        "Releases: a skydiving release was enforced; a ski resort's release of all negligence was void as against public policy.",
      ],
    },
    
    /* ── Strict liability ── */
    {
      id: "sl-animals", topic: "Strict liability", tag: "Strict liability · animals", back: "Rule",
      q: "When is an animal owner strictly liable?",
      elements: [
        "Wild animals — always, even if \"tamed\"",
        "Domestic animals — only if the owner knew or should have known of a dangerous propensity",
        "Dogs — one bite puts the owner on notice; many statutes impose strict liability for the first bite",
      ],
      more: [
        "Picture it: a German Shepherd bites a gas meter reader even though her device flashed \"bad dog.\"",
      ],
    },
    {
      id: "sl-ultrahazard", topic: "Strict liability", tag: "Strict liability · ultrahazard", back: "Factors",
      q: "What makes an activity abnormally dangerous? (Restatement 2d)",
      elements: [
        "Probability of harm",
        "Likely gravity of harm",
        "Inability to eliminate the risk even with care",
        "Commonness or uncommonness of the activity",
        "Fit between the activity and the place",
        "Value to the community compared with the danger",
      ],
      more: [
        "Restatement 3d: a foreseeable, highly significant risk of physical harm despite care, and not a matter of common usage.",
        "Courts police proximate cause tightly (blasting knocks down a nut tree that kills someone with a peanut allergy: probably not liable).",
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
        "Defendants — anyone in the chain of distribution in the business of selling: manufacturer, wholesaler, retailer (some jurisdictions: lessors, bailors)",
        "Not defendants — casual sellers, sellers of used goods, service providers",
        "Plaintiffs — consumers, users, foreseeable bystanders",
      ],
      more: [
        "Not products: services, real property, human body parts, typically live animals, books, intangibles, used goods.",
        "Injuries: body or property, not the defective product itself, and not economic loss.",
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
      a: "The product, made exactly as intended, is unreasonably dangerous. The question isn't whether D acted unreasonably but whether the PRODUCT is defective in its design.",
      elements: [
        "Consumer expectation — more dangerous than an ordinary consumer would expect. Weakness: consumers often have no expectation to measure against",
        "Risk-utility (majority) — risk outweighs utility: gravity and likelihood of danger, feasibility and cost of a safer design, downsides of the alternative. Restatement (3d) requires P to show a reasonable alternative design",
      ],
      more: [
        "Compare manufacturing: that unit differs from the ones made to spec. Design: the spec itself is the problem.",
        "Critics: risk-utility turns strict liability back into fault.",
      ],
    },
    {
      id: "pl-design-warnings", topic: "Strict liability", tag: "Design defect · warnings & misuse", back: "Rule",
      q: "Do adequate warnings, ignored by P, defeat a design defect claim?",
      a: "No. A product can be so dangerous, and its misuse so foreseeable, that it shouldn't be sold as designed, warnings or not.",
      elements: [
        "D must show utility outweighs danger — \"everyone knows it's dangerous\" isn't enough",
        "P's misuse bars the claim only if it was the sole proximate cause",
      ],
      more: [
        "Picture it: a cook who never read the label mixes drain-cleaner lye in an aluminum pot, and it splashes into his eye. His warning claim was dismissed, but his design claim survived summary judgment.",
      ],
    },
    {
      id: "pl-warning", topic: "Strict liability", tag: "Product liability · defect", back: "Rule",
      q: "What establishes a warning defect?",
      elements: [
        "Knowledge — D knew or should have known of a danger when the product is used in a reasonably foreseeable way",
        "No warning, or an inadequate one",
        "Causation — the missing or inadequate warning caused P's injury",
      ],
      more: [
        "This parallels negligence. Some jurisdictions impose liability even if D couldn't and shouldn't have known.",
      ],
    },
    {
      id: "pl-warning-adequacy", topic: "Strict liability", tag: "Warning defect · adequacy", back: "Examples",
      q: "Adequate warning vs. inadequate warning",
      elements: [
        "Adequate — like the lye label: named the danger and told the user how to avoid it",
        "Inadequate — no warning at all, or one that doesn't cover the danger that hurt P",
      ],
      more: [
        "Picture it, adequate: the lye label warned that splash back and serious injury can occur, required goggles and gloves, said never to pour straight into the drain, and said to keep it away from aluminum. The warning claim was dismissed.",
        "The book gives no fuller test for adequacy than these cases.",
      ],
    },
    {
      id: "pl-warning-limits", topic: "Strict liability", tag: "Warning defect · limits", back: "Two ways it fails",
      q: "When does a warning claim fail, even if the warning was missing?",
      elements: [
        "P already knew the danger — so a warning wouldn't have changed anything (no causation)",
        "D warned through someone it could reasonably rely on to pass it to the user — duty discharged",
      ],
      more: [
        "Picture it: a military-trained hunter buys a rifle off the rack with no manual and shoots himself in the foot. He knew \"never rely on your gun's safety,\" and the maker shipped every rifle with a manual.",
      ],
    },
    {
      id: "pl-defenses", topic: "Strict liability", tag: "Product liability · defenses",
      q: "Strict product liability defenses",
      elements: [
        "P's contribution — comparative fault / assumption of risk",
        "Product misuse (minority rule) — may be offset by foreseeability of the misuse",
        "Regulatory compliance / federal preemption",
        "Statutes of limitation / repose",
      ],
    },
    {
      id: "workers-comp", topic: "Strict liability", tag: "No-fault schemes", back: "Two schemes",
      q: "No-fault compensation schemes",
      elements: [
        "Workers' compensation — guaranteed benefits for workplace injuries; must arise out of employment; worker may sue if the employer acted intentionally",
        "No-fault auto insurance — every driver carries first-party coverage; can still sue for injuries above the state's gravity threshold",
      ],
    },
    {
      id: "vicarious-liability", topic: "Strict liability", tag: "Strict liability · vicarious", back: "Rule",
      q: "Vicarious liability (respondeat superior)",
      a: "Employers are liable for their workers' torts within the scope of employment, even if the employer wasn't negligent.",
      more: [
        "Detour: liable. Frolic: not liable.",
        "Independent contractors aren't employees.",
      ],
    },
  ],
};
