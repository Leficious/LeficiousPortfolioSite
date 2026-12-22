import type { EchoGddWidgetId } from "../components/EchoGddComponents";

export type YouTubeVideoKind = "trailer" | "walkthrough" | "gameplay" | "soundtrack" | "reel" | "video";

export function getYouTubePlayLabel(kind: YouTubeVideoKind | undefined, isChinese: boolean): string {
  switch (kind) {
    case "trailer":
      return isChinese ? "播放预告片" : "Play Trailer";
    case "walkthrough":
      return isChinese ? "播放实机演示" : "Play Walkthrough";
    case "gameplay":
      return isChinese ? "播放实机演示" : "Play Gameplay";
    case "soundtrack":
      return isChinese ? "播放赛题配乐" : "Play Soundtrack";
    case "reel":
      return isChinese ? "播放作品集锦" : "Play Reel";
    default:
      return isChinese ? "播放视频" : "Play Video";
  }
}

export type MediaItem =
  | { type: "image"; src: string; alt: string; caption?: string; width?: number; height?: number; fullWidth?: boolean; naturalAspect?: boolean }
  | { type: "video"; src: string; poster?: string; caption?: string }
  | { type: "youtube"; id: string; kind?: YouTubeVideoKind; caption?: string; thumbnailSrc?: string };

export type CodeSnippet = {
  language: "cpp" | "python";
  title?: string;
  code: string;
};

export type ProjectSection = {
  eyebrow?: string;
  title: string;
  body: string[];
  widget?: EchoGddWidgetId;
  media?: MediaItem[];
};

export type Project = {
  slug: string;
  title: string;
  role: string;
  year: string;
  summary: string;
  tags: string[];
  cover: string;
  heroImage?: string;
  coverWidth: number;
  coverHeight: number;
  scope: string;
  outcomes: string[];
  relatedGalleryIds?: string[];
  overview: string;
  authorNote?: string;
  externalLink?: { url: string; label: string };
  downloads?: Array<{ url: string; label: string }>;
  references?: Array<{ url: string; label: string }>;
  media: MediaItem[];
  snippets: CodeSnippet[];
  sections?: ProjectSection[];
};

export const projects: Project[] = [
  {
    slug: "remarque",
    title: "Remarque",
    role: "Lead Game Designer & Writer",
    year: "2026",
    summary:
      "A narrative tattooing game about tracing stencils, controlling needle speed, and keeping up a conversation with four walk-in guests over a five-day apprenticeship.",
    tags: ["Unity 6", "Narrative Design", "Game Design", "Systems & Audio"],
    cover: "/projects/remarque/card-cover.webp",
    heroImage: "/projects/remarque/hero-poster.webp",
    coverWidth: 1920,
    coverHeight: 1080,
    scope:
      "Four-person Unity 6 capstone for USC School of Cinematic Arts (CTIN 541 / 534): Lead Game Designer & Writer, Programmer, Artist & Usability, and Producer.",
    outcomes: [
      "Co-led the concept pivot, designed the competing-values loop and 3×3 review matrix, and wrote the full script across all five days, letters, and reviews.",
      "Directed full-cast voice recording and loudness mastering, designed Lumi, and ran formal USC SCI 301 usability lab analysis to guide pre-ship fixes.",
    ],
    relatedGalleryIds: ["remarque"],
    overview:
      "Caliper, a studio-trained prodigy, is sent by his mentor Epicurious to a side-street parlor for one week to figure out what his work is missing. Because Precision% is numbered on screen while guest comfort is shown only through faces, voice cues, and dialogue, every appointment pulls the player between clean linework and the person in the chair.",
    authorNote:
      "On a four-person USC team with weekly playtests, the hardest problem was basic ergonomics: tracing tight curves and reading dialogue both want your eyes. Switching to a full-screen arm overlay, voicing the cast, and waiting for mouse release before opening choices fixed that clash without slowing the game down.",
    externalLink: {
      url: "https://leficious.itch.io/remarque",
      label: "Play on itch.io",
    },
    downloads: [
      {
        url: "/projects/remarque/Remarque_GDD.pdf",
        label: "Download GDD (PDF)",
      },
      {
        url: "/projects/remarque/Remarque_Master_Dialogue_Script.pdf",
        label: "Download Full Script (PDF)",
      },
      {
        url: "/projects/remarque/Day_and_Night_Wrong_or_Right_Script.pdf",
        label: "Pre-Pivot Script (PDF)",
      },
    ],
    media: [
      {
        type: "youtube",
        id: "UytIRl5J6LA",
        kind: "trailer",
        caption: "Official launch trailer for Remarque.",
        thumbnailSrc: "/projects/remarque/hero-poster.webp",
      },
      {
        type: "youtube",
        id: "cMppv1KGz2w",
        kind: "walkthrough",
        caption: "Full uncut walkthrough covering all five days, Thursday's fatigue sequence, and Friday's freehand ending.",
        thumbnailSrc: "/projects/remarque/cover.webp",
      },
    ],
    snippets: [],
    sections: [
      {
        eyebrow: "01 / Concept Pivot & Pillars",
        title: "Concept pivot and experience goal",
        body: [
          "Remarque started as a bleak wartime telepathy prototype (Day and Night, Wrong or Right). Early classroom playtesters found the tone too heavy and stopped caring what happened to the cast. Comparing four hands-on service jobs (Piercer, Medical Therapist, Pharmacist, and Tattoo Artist) gave us a physical task that naturally supports an ongoing conversation.",
          "Tattooing ties manual control directly to the other person in the chair: tracing takes concentration, dragging too fast hurts the guest, and sitting for a piece gives both characters a reason to talk. The title carries three meanings: a French printmaking marginal sketch (remarque), 'remark' (noticing the person in front of you), and 're-mark' (working with an old scar or faded tattoo instead of erasing it).",
          "At the dawn title screen, tracing the storefront 'OPEN' sign teaches mouse-driven inking before any tutorial text appears, leading straight into Epicurious's letter setting up the week.",
        ],
        widget: "remarque-pivot-and-pillars",
        media: [
          {
            type: "image",
            src: "/projects/remarque/banner-atelier.webp",
            alt: "Remarque shop signboard banner: Appointments Mon - Fri, a side-street tattoo atelier",
            caption: "Shop signboard banner framing the Monday through Friday week.",
            width: 1920,
            height: 500,
            fullWidth: true,
            naturalAspect: true,
          },
          {
            type: "image",
            src: "/projects/remarque/shot-01-title-open.webp",
            alt: "Remarque dawn title screen where tracing OPEN starts the game",
            caption: "Title screen: tracing the OPEN sign introduces mouse-driven inking right away.",
            width: 1920,
            height: 1080,
          },
          {
            type: "image",
            src: "/projects/remarque/shot-02-epi-letter.webp",
            alt: "Epicurious's opening letter sending Caliper to the side-street shop",
            caption: "Act 0: Mentor Epicurious's letter (Caveat typeface) setting up the five-day apprenticeship.",
            width: 1920,
            height: 1080,
          },
        ],
      },
      {
        eyebrow: "02 / Mon - Fri Macro Arc",
        title: "Five-day string-of-pearls structure",
        body: [
          "The week uses a String-of-Pearls structure split into three acts: Routine (Monday through Wednesday), Rupture (Thursday), and Release (Friday night). Cutting a planned fifth walk-in guest (Lethe) during scope lock kept a clean one-guest-per-weekday rhythm that fits into a single sitting.",
          "Each guest adds one mechanical wrinkle and brings a different attitude toward getting inked. Monday's line cook Mise asks for a kids'-menu cheeseburger mascot on a bet, acting as a forgiving onboarding day. Tuesday's off-clock streamer Lumi adds an unmarked tender scar on her forearm and mid-scene persona switches. Wednesday's ex-bassist Coda asks Caliper to align a swallow over a crooked, faded musical staff instead of covering it up. On Thursday morning, sleep-deprived Caliper gets Epi's former classmate Vector with a rigidly drafted origami crane.",
        ],
        widget: "remarque-week-progression",
        media: [
          {
            type: "image",
            src: "/projects/remarque/map-01-week-architecture.webp",
            alt: "Remarque five-day String-of-Pearls and Competing-Values architectural blueprint",
            caption: "Macro Architecture Blueprint: five-day progression, competing-values loop, and finale structure.",
            width: 1600,
            height: 900,
            fullWidth: true,
            naturalAspect: true,
          },
          {
            type: "image",
            src: "/projects/remarque/shot-03-mise-counter.webp",
            alt: "Day 1 Mise at the counter requesting the kids' menu cheeseburger mascot",
            caption: "Day 1 (Mon): Mise walks in asking for a kids'-menu cheeseburger mascot from a casual bet.",
            width: 1920,
            height: 1080,
          },
          {
            type: "image",
            src: "/projects/remarque/shot-07-coda-stamp.webp",
            alt: "Day 3 Coda aligning the swallow stencil directly over her faded high-school sheet-music tattoo",
            caption: "Day 3 (Wed): Manual stencil placement aligns Coda's swallow directly over her faded musical staff.",
            width: 1920,
            height: 1080,
          },
        ],
      },
      {
        eyebrow: "03 / Competing Values & Reviews",
        title: "Precision vs. Comfort and decoupled reviews",
        body: [
          "The main tension comes from asymmetric feedback inside the mouse-driven loop (Stamp → Trace with LMB → Wipe excess ink with RMB → Dip ink → Zoom/Pan → Talk). Precision% is always shown as a number on screen, while guest Comfort has no numeric readout and has to be read from portrait expressions, a liquid mood indicator, vocal pain cues when dragging too fast or over sensitive skin, and untimed dialogue choices.",
          "Early builds combined both axes additively, which let players rush high-precision runs and still walk away with strong ratings while ignoring guests. After the usability lab, star ratings switched to a multiplicative model (Comfort × Precision) so failing either half drops the rating. Written Goggle Maps reviews were separated into an independent 3×3 Precision-by-Comfort grid (Low, Mid, High on each axis) across the first three guests plus Vector's fixed story review, so the written text always tells the player which side went wrong.",
        ],
        widget: "remarque-competing-values-matrix",
        media: [
          {
            type: "image",
            src: "/projects/remarque/shot-04-mise-choice.webp",
            alt: "Day 1 burger tracing paused into an untimed three-tier dialogue choice prompt",
            caption: "Release-Gated Prompt: post-lab dialogue choices wait for mouse release before opening untimed [+]/[0]/[-] branches.",
            width: 1920,
            height: 1080,
          },
          {
            type: "image",
            src: "/projects/remarque/shot-05-lumi-koi.webp",
            alt: "Day 2 Lumi Pisces-koi tattoo session showing the full-screen arm HUD, mood indicator, and Precision bar",
            caption: "Day 2 (Tue): Full-screen arm overlay pairs numeric Precision% with Lumi's portrait and mood indicator while hiding her tender scar zone.",
            width: 1920,
            height: 1080,
          },
          {
            type: "image",
            src: "/projects/remarque/shot-08-coda-review.webp",
            alt: "Day 3 Coda 5-star Goggle Maps review card and Polaroid snapshot after the session",
            caption: "End-of-Day Summary: Coda's Polaroid snapshot paired with a Goggle Maps review pulled from the decoupled 3×3 matrix.",
            width: 1920,
            height: 1080,
            fullWidth: true,
          },
        ],
      },
      {
        eyebrow: "04 / Writing, Typography & Audio",
        title: "Dialogue script, character typography, and voice direction",
        body: [
          "As sole writer, I wrote the full dialogue script from prologue through finale: untimed choice branches, speed-triggered pain cues, branching daily outcomes, bookend letters, Polaroid captions, and the review matrix. Each guest has a distinct rhythm and vocabulary so lines stay brief and recognizable while tracing.",
          "So players can tell who is speaking without pulling their eyes off the needle, each character and letter uses its own typeface: Lora for Caliper, Caveat for Epi's letter, Architects Daughter for Caliper's reply, Shantell Sans for Mise, Alegreya Italic for Coda, and Jost for Vector. For Lumi (whom I also designed), the font switches mid-conversation between Space Mono off-clock and DynaPuff whenever her SugarLumi stream persona comes out.",
          "Early silent builds showed that reading text pulled focus away from stencil curves. I therefore directed full-cast voice recording, ran pickup sessions for pain cues and Thursday's climax, and mastered dialogue, licensed music, and foley to consistent loudness levels.",
        ],
        widget: "remarque-script-and-audio-dossier",
        media: [
          {
            type: "image",
            src: "/projects/remarque/shot-06-lumi-persona.webp",
            alt: "Day 2 Lumi switching into her SugarLumi streaming persona with DynaPuff typography and portrait shift",
            caption: "Live Font Shift: Lumi slipping into her SugarLumi persona changes both her portrait and dialogue typeface from Space Mono to DynaPuff.",
            width: 1920,
            height: 1080,
            fullWidth: true,
          },
        ],
      },
      {
        eyebrow: "05 / Rupture & Release",
        title: "Thursday mechanical rupture and Friday UI subtraction",
        body: [
          "Days 4 and 5 resolve the arc through the tattooing controls instead of a cutscene. On Thursday, Vector brings an origami crane folded by his late younger brother Ori, redrawn into rigid architectural lines because Vector cannot bear to ink it crooked. Exhausted from sleeplessness, Caliper's session degrades in stages: slow blinks, double-vision stencil ghosting, cursor drift, and a subtle drop in music pitch, ending near completion in a forced hand-cramp slip off the stencil, a lamp flash, a sudden cut to ringing silence, and a held widescreen pause.",
          "Caliper thinks he ruined the piece, but Vector sees that the stray wing line brings back the real irregularity of Ori's fold. Friday night closes through UI subtraction: after hours, Caliper tattoos his own forearm with the stencil, Precision% bar, mood HUD, and music removed, leaving only the rotary hum and freehand ink before writing back to Epi, pinning all five Polaroids to the corkboard, and opening an interactive Open Margin Credits canvas with PNG export.",
        ],
        widget: "remarque-rupture-release-timeline",
        media: [
          {
            type: "image",
            src: "/projects/remarque/shot-09-vector-fatigue.webp",
            alt: "Day 4 Vector's origami crane session under heavy exhaustion vignette and double-vision stencil ghosting",
            caption: "Day 4 (Thu): Eyelid vignette, double-vision ghosting, and cursor drift build toward the scripted hand-cramp slip.",
            width: 1920,
            height: 1080,
          },
          {
            type: "image",
            src: "/projects/remarque/shot-10-friday-freehand.webp",
            alt: "Day 5 Friday night silent freehand self-tattoo with zero stencils and zero Precision UI",
            caption: "Day 5 (Fri): UI subtraction strips away the stencil, Precision% bar, portrait HUD, and BGM for a quiet freehand session.",
            width: 1920,
            height: 1080,
          },
          {
            type: "image",
            src: "/projects/remarque/shot-11-polaroid-credits.webp",
            alt: "Five-Polaroid corkboard wall and live interactive Open Margin Credits canvas",
            caption: "Ending Screen: All five inked Polaroids pinned beside the interactive Open Margin Credits canvas with PNG keepsake export.",
            width: 1920,
            height: 1080,
            fullWidth: true,
          },
        ],
      },
      {
        eyebrow: "06 / Playtesting & Iteration",
        title: "Playtesting and USC usability lab",
        body: [
          "Every major layout and systems change came from playtest observation. Early tests on the Mise prototype showed that a multi-panel split caused players to ignore dialogue altogether, so we rebuilt around a full-screen arm overlay with near-needle speech bubbles. At scope lock, we cut the fifth guest (Lethe), removed session and choice timers that rushed readers, added an interactive onboarding sequence, and removed hard-fail precision gating so imperfect runs still ended in reviews.",
          "Formal one-way-glass sessions in USC's SCI 301 Usability Lab benchmarked those changes against earlier informal tests. Ratings rose overall, with clear gains in clarity, learnability, visual presentation, and theme, while perceived difficulty shifted from overly lenient to balanced. The sessions also flagged three problems: skimming the opening letter hurt backstory retention, mid-stroke choice pop-ups interrupted tracing, and shorter lab slots rarely reached Thursday. All three became pre-ship fixes: release-gated choices, peripheral comfort cues near the stencil, neutral-choice tuning, tighter early pacing, and the multiplicative 3×3 review matrix.",
        ],
        widget: "remarque-iteration-log",
        media: [
          {
            type: "image",
            src: "/projects/remarque/chart-01-survey-progression.webp",
            alt: "Remarque playtest survey progression chart comparing informal playtests against the USC Usability Lab",
            caption: "Survey Progression (Informal Playtests vs. USC Usability Lab): Clarity, learnability, and visual presentation rose while exposing the letter-skimming dip fixed pre-ship.",
            width: 1800,
            height: 840,
            fullWidth: true,
            naturalAspect: true,
          },
          {
            type: "image",
            src: "/projects/remarque/chart-02-difficulty-pacing.webp",
            alt: "Remarque difficulty perception shift and usability lab pacing coverage chart",
            caption: "Difficulty & Pacing: Perceived difficulty shifted from lenient toward balanced, alongside lab-slot progress relative to a complete run.",
            width: 1860,
            height: 700,
            fullWidth: true,
            naturalAspect: true,
          },
        ],
      },
      {
        eyebrow: "07 / Team Ownership & Retrospective",
        title: "Team split and retrospective",
        body: [
          "Clear ownership kept weekly iteration predictable across our four-person team. I handled core systems, the concept pivot, the full script and review matrix, VO and audio direction, Lumi's character design, and playtest analysis; our Programmer built the Unity 6 tattoo and stencil systems, Day 4 fatigue effects, and tattoo art; our Artist & Usability lead designed the rest of the cast, painted the 2D parlor environments, and moderated lab sessions; and our Producer ran the design log, QA passes, and scope lock.",
          "The clearest lesson was how directly fine motor control and silent reading fight over attention. Putting unvoiced text at the edge of the screen guaranteed one half would get ignored; voicing the cast, moving bubbles beside the needle, and waiting for mouse release before opening choices let both halves work together.",
        ],
      },
    ],
  },
  {
    slug: "still-life",
    title: "Still Life",
    role: "Solo Game & Level Designer",
    year: "2026",
    summary:
      "First-person surrealist puzzle game where motionless animals act as counterweights, bridges, and gear wedges while a skittish Desk Lamp relies on you for warmth.",
    tags: ["Unity 6", "Game Design", "Level Design", "3D Modeling & Rigging"],
    cover: "/projects/still-life/card-cover.webp",
    heroImage: "/projects/still-life/hero-poster.webp",
    coverWidth: 1920,
    coverHeight: 1080,
    scope:
      "Solo Unity 6 project (#2 in Mechanics out of 513 entries, thatgamejam #02) built for USC Professor Peter Brinson's course around [Situated Player Role 4: The Dreamer, World as Enigma](https://peterbrinson.github.io/teach/PBOH/Design/Storytelling/Situated-Player-Role-4---The-Dreamer,-World-as-Enigma) (game/level design, Maya companion model & rig, AI-assisted C# prototyping).",
    outcomes: [
      "Placed #2 in Mechanics out of 513 entries in thatgamecompany's thatgamejam #02 as a solo Unity 6 build.",
      "Built a five-room facility centered on a zero-slack, four-stage multi-floor archive (Room 2) where every tier commits the entire unlocked weight pool across lifts, bridges, focus stands, and gates.",
      "Modeled and rigged a Desk Lamp companion in Maya with a five-state reactive behavior flow (flee, shiver, petting recovery, hopping follow, hazard halt) guided by color-coded floor conduits.",
    ],
    relatedGalleryIds: ["still-life"],
    overview:
      "Set inside a monochrome gallery and foundry, Still Life swaps the behavioral cues of animals and household objects. Animals stand silent on calibration pedestals while a Desk Lamp shivers in the dark, flees when startled, and warms under your hand, setting up a five-room puzzle progression that turns player habit into the ending.",
    authorNote:
      "I made Still Life for Peter Brinson's USC class to test whether level design could make a thematic argument through habit alone, without a line of dialogue. Across the first three rooms, every plate, gap, and crusher rewards treating silent animals as calibrated mass and the Lamp as a companion, so the reversal in Room 4 lands through the player's own hands.",
    externalLink: {
      url: "https://leficious.itch.io/still-life",
      label: "Play on itch.io",
    },
    downloads: [
      {
        url: "/projects/still-life/Still_Life_GDD.pdf",
        label: "Download GDD (PDF)",
      },
      {
        url: "/projects/still-life/Still_Life_1Page_Pitch.pdf",
        label: "Download 1-Page Pitch (PDF)",
      },
    ],
    references: [
      {
        url: "https://itch.io/jam/thatgamejam02/results",
        label: "thatgamejam #02 Results (#2 in Mechanics / 513 entries)",
      },
      {
        url: "https://peterbrinson.github.io/teach/PBOH/Design/Storytelling/Situated-Player-Role-4---The-Dreamer,-World-as-Enigma",
        label: "Peter Brinson: The Dreamer, World as Enigma",
      },
    ],
    media: [
      {
        type: "youtube",
        id: "4zkp4cTV8LU",
        kind: "trailer",
        caption: "Official trailer for Still Life.",
        thumbnailSrc: "/projects/still-life/hero-poster.webp",
      },
      {
        type: "youtube",
        id: "LAEXC_xDIP4",
        kind: "walkthrough",
        caption: "Full uncut walkthrough across all five rooms and the Pure White finale.",
        thumbnailSrc: "/projects/still-life/cover.webp",
      },
    ],
    snippets: [],
    sections: [
      {
        eyebrow: "01 / Premise, Audio Prompt & Core Loop",
        title: "Role inversion, soundtrack structure, and core loop",
        body: [
          "Still Life grew out of USC Professor Peter Brinson's framework of [Situated Player Role 4: The Dreamer, World as Enigma](https://peterbrinson.github.io/teach/PBOH/Design/Storytelling/Situated-Player-Role-4---The-Dreamer,-World-as-Enigma). Conventional puzzles ask what a physical ruleset permits; a Dreamer work runs on dream logic where mechanics act as metaphor and solving the space acts out its meaning (alongside references like Lewis Carroll's Alice's Adventures in Wonderland, Papo & Yo, and Satoshi Kon's Paprika). Combining that brief with René Magritte's object paradoxes, the game swaps the behavioral cues of living creatures and domestic hardware.",
          "Built for thatgamejam #02, the five-room arc follows Jason Grace's three-part soundtrack prompt. Opening switch clicks and a sparse music-box melody shaped Room 1's startled Lamp fleeing through dark silence among motionless animals; the central clockwork percussion under warm strings paced the counterweight-and-escort loop of Rooms 2 and 3; and the sudden mechanical cutoff informed Room 4's Shredder reversal and Room 5's white awakening.",
          "Every room runs on a three-step loop: place motionless animals on pressure plates, across floor gaps, or into crusher gears; clear route hazards (pinning Chest Mimics under Gold Focus Stands and cutting off cold air vents); and escort the Desk Lamp to the optical socket to unlock the exit.",
        ],
        widget: "still-life-inversion-matrix",
        media: [
          {
            type: "image",
            src: "/projects/still-life/banner-diorama.webp",
            alt: "Still Life key visual banner (POSE // PULSE) showing the Horse and Tiger on calibration pedestals",
            caption: "Key visual banner (POSE // PULSE): the Horse and Tiger staged on upper-archive calibration pedestals.",
            width: 1920,
            height: 480,
            fullWidth: true,
            naturalAspect: true,
          },
          {
            type: "youtube",
            id: "z71a6UtZ6GY",
            kind: "soundtrack",
            caption: "thatgamejam #02 soundtrack prompt composed by Jason Grace: switch clicks and music box (Room 1), clockwork pulse and warm strings (Rooms 2 and 3), and sudden mechanical cutoff (Rooms 4 and 5).",
          },
          {
            type: "image",
            src: "/projects/still-life/map-01-overview.webp",
            alt: "Master Facility Plan of Still Life showing Rooms 1 through 5 and connecting corridors",
            caption: "Master Facility Plan: orthographic floorplan and gating progression across Rooms 1 through 5 and connecting corridors.",
            width: 1600,
            height: 1200,
            fullWidth: true,
            naturalAspect: true,
          },
          {
            type: "image",
            src: "/projects/still-life/shot-01-title-diorama.webp",
            alt: "Still Life 3D cutaway title screen (POSE // PULSE) showing the gallery shelves, living Desk Lamp, and motionless animals",
            caption: "3D cutaway title screen (POSE // PULSE) introducing the gallery rooms, Desk Lamp, and motionless animals.",
            width: 1920,
            height: 1080,
          },
          {
            type: "image",
            src: "/projects/still-life/shot-02-loading-fig01.webp",
            alt: "Archival loading blueprint FIG. 01: HORSE framing animals as counterweight hardware",
            caption: "Archival loading blueprint (FIG. 01: HORSE) framing animals as standardized counterweight hardware.",
            width: 1920,
            height: 1080,
          },
          {
            type: "image",
            src: "/projects/still-life/lamp-maya-model.webp",
            alt: "Custom 3D Desk Lamp companion mesh modeled in Autodesk Maya",
            caption: "Custom 3D Desk Lamp companion mesh modeled in Autodesk Maya.",
            width: 1920,
            height: 1080,
          },
          {
            type: "image",
            src: "/projects/still-life/lamp-maya-rig.webp",
            alt: "Maya skeletal hierarchy and procedural rig bindings for the Desk Lamp companion",
            caption: "Articulated Maya skeletal hierarchy bound to the runtime procedural companion rig.",
            width: 1920,
            height: 1080,
          },
        ],
      },
      {
        eyebrow: "02 / Counterweight Taxonomy",
        title: "Standardized mass tiers and the hardware outlier",
        body: [
          "To keep plate math legible without finicky physics stacking, every animal follows clean, evenly stepped mass tiers from small birds up to heavy quadrupeds. One entry breaks that scale: FIG. 04: Desk Lamp, listed with an irregular domestic-appliance weight that foreshadows its classification in Room 4.",
        ],
        widget: "still-life-specimen-catalog",
      },
      {
        eyebrow: "03 / Room 1 & Hallway 1",
        title: "Wordless companion onboarding and soft gates",
        body: [
          "Room 1 (The Study & The Horse) teaches both halves of the loop with zero tutorial text. Approaching the Desk Lamp startles it into a bright flash and sends it hopping around the dark perimeter. Mid-chase, a central floor hatch opens and the Horse rises on a hydraulic lift, physically blocking the loop so the player can corner the Lamp and hold and drag LMB across its shade to calm it.",
          "Once comforted, the Lamp follows behind the player and mounts the optical socket while the Horse weighs down the exit plate. Hallway 1 introduces the first escort hazard: the Lamp stops and shivers outside a lunging Chest Mimic's reach until the player places the Cat on a Gold Plate, powering an overhead Focus Stand that levitates and pins the Mimic.",
        ],
        widget: "still-life-lamp-ai-fsm",
        media: [
          {
            type: "image",
            src: "/projects/still-life/shot-03-room1-horse.webp",
            alt: "Room 1 Horse rising from the central floor hatch",
            caption: "Room 1: The Horse rises from the central floor hatch to block the loop and corner the startled Desk Lamp.",
            width: 1920,
            height: 1080,
          },
          {
            type: "image",
            src: "/projects/still-life/shot-05-hallway1-focus.webp",
            alt: "Hallway 1 Focus Stand projecting a golden beam to levitate and pin a Chest Mimic",
            caption: "Hallway 1: Placing the Cat on the Gold Plate powers the Focus Stand, levitating the Chest Mimic so the Lamp can pass.",
            width: 1920,
            height: 1080,
          },
        ],
      },
      {
        eyebrow: "04 / Room 2",
        title: "The Three-Story Archive: zero-slack progression",
        body: [
          "Room 2 opens into a three-story vertical hall (Courtyard, Mezzanine, and Penthouse) holding seven animals across four stages. To stop spare props from bypassing later gates, every tier enforces zero-slack allocation: unlocking the next animal requires committing every currently available specimen across lifts, focus plates, gap bridges, and vault gates at once, forcing players to reclaim and reassign earlier placements.",
          "The Giraffe works as a dual-purpose prop: it tips horizontally across mezzanine and penthouse chasms as a walkable bridge, or gets picked back up as a heavy vault counterweight. Once the Deer unlocks in Stage 3, the Giraffe locks across the top-floor gap so players cannot accidentally strand themselves during the Penthouse finale.",
        ],
        widget: "still-life-room2-combinatorics",
        media: [
          {
            type: "image",
            src: "/projects/still-life/map-02-three-story-archive.webp",
            alt: "Room 2 Architectural Map: The Three-Story Archive (1F, 2F, 3F) flow and gating layout",
            caption: "Room 2 Flow & Gating Map: Multi-elevation floorplan across Courtyard, Mezzanine, and Penthouse showing animal vaults, Focus Stands, lifts, and Giraffe bridges.",
            width: 1600,
            height: 1200,
            fullWidth: true,
            naturalAspect: true,
          },
          {
            type: "image",
            src: "/projects/still-life/shot-06-room2-atrium.webp",
            alt: "Wide Room 2 view across the three-story archive with floating alchemy bottles, fluttering books, Chicken, and Chest Mimic",
            caption: "Room 2 ('Bridge the Gaps.'): Wide view across the three-story archive showing floating alchemy bottles, fluttering books, the Chicken, Chest Mimic, and elevator frame.",
            width: 1920,
            height: 1080,
          },
          {
            type: "image",
            src: "/projects/still-life/shot-08-room2-giraffe-bridge.webp",
            alt: "Tipping the Giraffe across the mezzanine chasm as a walkable bridge",
            caption: "Dual-purpose prop: tipping the Giraffe across the mezzanine chasm to reach the elevator switch before reclaiming it as a vault weight.",
            width: 1920,
            height: 1080,
          },
        ],
      },
      {
        eyebrow: "05 / Hallway 2 & Room 3",
        title: "The Cryo-Foundry and inverted vent tiles",
        body: [
          "Hallway 2 adds freezing air jets across the corridor. The player can walk straight through the cold stream, but the Desk Lamp shivers and stops at the edge until a brass shutoff plate cuts airflow.",
          "Room 3 (The Cryo-Foundry) flips standard pressure-plate logic with vent-powering tiles. Pre-placed animals hold down floor switches that actively run the cold jets blocking the Lamp. Lifting an animal off its tile does two things at once: it turns off the freezing barrier for the companion and frees a heavy counterweight to wedge into the Central Crusher's three gear intakes.",
        ],
        widget: "still-life-room3-foundry-system",
        media: [
          {
            type: "image",
            src: "/projects/still-life/map-03-cryo-foundry.webp",
            alt: "Hallway 2 & Room 3 Architectural Map: The Cryo-Foundry, Vent-Powering Tiles, and Central Crusher",
            caption: "Hallway 2 & Room 3 Flow & Gating Map: Cold air streams, inverted vent-powering tiles, and the three green conduits feeding the Central Crusher.",
            width: 1600,
            height: 1200,
            fullWidth: true,
            naturalAspect: true,
          },
          {
            type: "image",
            src: "/projects/still-life/shot-09-hallway2-cryo.webp",
            alt: "Hallway 2 freezing air vent stream blocking the Desk Lamp",
            caption: "Hallway 2: Cold air jets halt the shivering Desk Lamp until the Dog weighs down the shutoff plate.",
            width: 1920,
            height: 1080,
          },
          {
            type: "image",
            src: "/projects/still-life/shot-10-room3-foundry.webp",
            alt: "Room 3 Cryo-Foundry catwalk view showing the Penguin and three glowing intakes on the Central Crusher",
            caption: "Room 3 ('Keep it warm.'): Catwalk view past the Penguin toward the three glowing intakes of the Central Crusher.",
            width: 1920,
            height: 1080,
          },
          {
            type: "image",
            src: "/projects/still-life/shot-11-room3-tiger-jam.webp",
            alt: "Jamming the Central Crusher gears with the Tiger",
            caption: "Mechanical jamming: wedging the Tiger directly into the central gear intake to stop the crusher.",
            width: 1920,
            height: 1080,
          },
          {
            type: "image",
            src: "/projects/still-life/shot-12-room3-horse-conduits.webp",
            alt: "Room 3 upper flywheel jammed by the Horse with all three green conduits deactivated",
            caption: "Jamming the upper flywheel with the Horse extinguishes the final green conduit and locks the Central Crusher open.",
            width: 1920,
            height: 1080,
          },
        ],
      },
      {
        eyebrow: "06 / Room 4 & Room 5 Finale",
        title: "Subverting player habit at the Shredder gate",
        body: [
          "Before Hallway 3 and Room 4, loading blueprint FIG. 04: DESK LAMP adds a brief catalog note: 'It shivers in the dark and leans into your hand like something alive, but to the gallery's sensors it is still just an object.' Inside Room 4's repeating steel lattice, an Industrial Shredder blocks the exit with the prompt INSERT 1 OBJECT TO PROCEED, with the Dog seated beside the hopper.",
          "Trained by three rooms of treating animals as puzzle hardware, players instinctively drop the Dog into the chute, only for the shredder to blare 'BZZZT! SAFETY MECHANISM ACTIVATED: LIVING ORGANISM DETECTED!' and eject it unharmed. With no other loose props on the grating, the reversal lands without dialogue: the motionless animals were alive all along, and the Desk Lamp is the only inanimate object the sensor accepts. Dropping the Lamp in opens the portal to Room 5's pure white space, where the ink filter dissolves and the Dog wakes up, breathing, perking its ears, tilting its head, and wagging its tail.",
        ],
        widget: "still-life-subversion-arc",
        media: [
          {
            type: "image",
            src: "/projects/still-life/map-04-shredder-finale.webp",
            alt: "Hallway 3, Room 4 & Room 5 Architectural Map: Repeating Lattice, Industrial Shredder, and Pure White Finale",
            caption: "Hallway 3, Room 4 & Room 5 Flow & Gating Map: Repeating steel lattice, Industrial Shredder reversal, and Pure White Finale.",
            width: 1600,
            height: 1200,
            fullWidth: true,
            naturalAspect: true,
          },
          {
            type: "image",
            src: "/projects/still-life/shot-13-loading-fig04-lamp.webp",
            alt: "Loading screen FIG. 04: DESK LAMP foreshadowing the shredder sensor rule",
            caption: "Loading-screen foreshadowing (FIG. 04: DESK LAMP): catalog note establishing that the gallery's sensors treat the Lamp as inanimate hardware.",
            width: 1920,
            height: 1080,
          },
          {
            type: "image",
            src: "/projects/still-life/shot-14-room4-shredder-dog.webp",
            alt: "Industrial Shredder flashing SAFETY MECHANISM ACTIVATED: LIVING ORGANISM DETECTED while holding the Dog",
            caption: "Dog Rejected ('LIVING ORGANISM DETECTED!'): Dropping the Dog into the chute triggers the red safety alarm and ejects it unharmed.",
            width: 1920,
            height: 1080,
          },
          {
            type: "image",
            src: "/projects/still-life/shot-15-room4-lamp-sacrifice.webp",
            alt: "Holding the shivering Desk Lamp in front of the Industrial Shredder hopper",
            caption: "Room 4 Shredder Gate: After the Shredder rejects the Dog as a living organism, the shivering Desk Lamp remains the only inanimate object accepted.",
            width: 1920,
            height: 1080,
          },
          {
            type: "image",
            src: "/projects/still-life/shot-16-room5-living-dog.webp",
            alt: "Room 5 Pure White Finale where the awakened Dog breathes, tilts its head, and wags its tail",
            caption: "Room 5 (Pure White Finale): Outside the gallery's monochrome ink filter, the Dog wakes up, breathes, tilts its head, and wags its tail.",
            width: 1920,
            height: 1080,
          },
        ],
      },
      {
        eyebrow: "07 / Presentation & Retrospective",
        title: "Visual contrast, conduit wayfinding, and takeaways",
        body: [
          "The visual contrast does the quiet work of misdirection before Room 4. Animals render with flat monochrome cross-hatching and zero idle motion so they read like archival hardware, while the Desk Lamp and Chest Mimics use hand-drawn boiling outlines, shivering motion, and warm light falloff.",
          "Across multi-story rooms, right-angle floor and wall conduits trace every causal link without floating HUD icons: Cyan maps gates and lifts, Gold links Focus Stands, and Green traces Crusher intakes. Together with Room 2's zero-slack weight budget, those constraints kept multi-floor puzzles readable and prevented sequence breaking without hand-holding.",
        ],
        widget: "still-life-shader-telemetry",
      },
    ],
  },
  {
    slug: "an-echo-has-no-shape",
    title: "An Echo Has No Shape",
    role: "Solo Game & Level Designer",
    year: "2026",
    summary:
      "First-person sightless puzzle game built around one echolocation pulse, where each region changes what sound reveals, hides, or locks.",
    tags: ["Unity 6", "Game Design", "Level Design", "Spatial Wayfinding"],
    cover: "/projects/an-echo-has-no-shape/hero-poster.webp",
    heroImage: "/projects/an-echo-has-no-shape/hero-poster.webp",
    coverWidth: 1920,
    coverHeight: 1080,
    scope:
      "Four-week solo Unity 6 project for USC Professor Peter Brinson's course around [Situated Player Role 2: The Traveler, World as Presence](https://peterbrinson.github.io/teach/PBOH/Design/Storytelling/Situated-Player-Role-2---The-Traveler,-World-as-Presence) (game/level design, wayfinding, AI-assisted C# prototyping).",
    outcomes: [
      "Built a continuous fog basin linking a central hub and three spokes with zero HUD markers, minimaps, or loading screens.",
      "Reframed one echo button into three regional rulesets: decoy verification (Glacial Ocean), sequential architectural layering (Unremembered City), and silence-gated corridors (Illusory Woods).",
    ],
    relatedGalleryIds: ["an-echo-has-no-shape"],
    overview:
      "Built solo over four weeks, An Echo Has No Shape tests how far level layout and regional rule shifts can carry a sightless exploration game when player input stays fixed to one primary verb (Emit Echo on E, plus Interact on F) across a hub-and-spoke basin.",
    authorNote:
      "Most echolocation prototypes I played treat sound like a flashlight in the dark: once a pulse outlines the room, the relationship between input and space never changes. For Peter Brinson's USC class, I wanted each region to redefine what pressing E means for navigation, ending with a forest that only opens once you stop pressing it.",
    externalLink: {
      url: "https://leficious.itch.io/an-echo-has-no-shape",
      label: "Play on itch.io",
    },
    downloads: [
      {
        url: "/projects/an-echo-has-no-shape/An_Echo_Has_No_Shape_GDD.pdf",
        label: "Download GDD (PDF)",
      },
    ],
    references: [
      {
        url: "https://peterbrinson.github.io/teach/PBOH/Design/Storytelling/Situated-Player-Role-2---The-Traveler,-World-as-Presence",
        label: "Peter Brinson: The Traveler, World as Presence",
      },
    ],
    media: [
      {
        type: "youtube",
        id: "AAVAfjhv6IA",
        kind: "trailer",
        caption: "Official trailer for An Echo Has No Shape.",
        thumbnailSrc: "/projects/an-echo-has-no-shape/hero-poster.webp",
      },
      {
        type: "youtube",
        id: "fQMKXwIIvok",
        kind: "walkthrough",
        caption: "Full uncut walkthrough across all three regions and the Golden Gate ending.",
        thumbnailSrc: "/projects/an-echo-has-no-shape/cover.webp",
      },
    ],
    snippets: [],
    sections: [
      {
        eyebrow: "01 / Level Design Pillars",
        title: "Presence through pacing and single-verb restraint",
        body: [
          "An Echo Has No Shape builds on USC Professor Peter Brinson's concept of [Situated Player Role 2: The Traveler, World as Presence](https://peterbrinson.github.io/teach/PBOH/Design/Storytelling/Situated-Player-Role-2---The-Traveler,-World-as-Presence). Unlike an Investigator structure that pieces together a past plot from text logs and clues, the Traveler experiences a continuous world in the present tense through movement and attention: where you stand, when you pause, and what you stop to hear govern what the environment discloses. In this basin, that idea becomes the core puzzle rule, as casting position and deliberate silence dictate which routes open.",
          "The move set never expands beyond Emit Echo (E, bounded in reach by a cooldown) and Interact (F at stone tablets). Leaving out combat, inventory, and ability unlocks meant every regional twist had to come from level layout and how sound behaves.",
        ],
        widget: "traveler-arc",
        media: [
          {
            type: "image",
            src: "/projects/an-echo-has-no-shape/banner-siren-clash.webp",
            alt: "An Echo Has No Shape key art showing white player echo colliding with magenta Siren waves",
            caption: "Key visual: the player's white echo colliding with the Siren's magenta interference wave in the Glacial Ocean.",
            width: 1920,
            height: 420,
            fullWidth: true,
            naturalAspect: true,
          },
        ],
      },
      {
        eyebrow: "02 / Regional Rule Matrix",
        title: "Three regional variations on one verb",
        body: [
          "Each spoke targets a habit players form around pressing E and changes how the environment answers.",
        ],
        widget: "rule-of-three-matrix",
      },
      {
        eyebrow: "03 / Region 1: Glacial Ocean",
        title: "Flanking safe routes vs. baited decoy shortcuts",
        body: [
          "First-person platforming over water gets repetitive if every lit foothold is safe, and frustrating if survival depends on tight jump physics. The Glacial Ocean puts the challenge on verifying each route before jumping.",
          "Between checkpoints, floes split into permanent anchor islands, hidden solid stepping stones along a flanking arc (always returned in pure white by the player's pulse), and non-solid decoy floes along tempting direct shortcuts. Periodic Siren emitters sweep the strait with magenta interference waves that tint some solid ice magenta, hide other true platforms back in fog, and falsely light most decoys in the same hue. Because magenta returns can be either solid ice or empty traps, players have to pause on anchor islands and confirm pure white geometry with their own echo before jumping.",
        ],
        widget: "glacier-state-machine",
        media: [
          {
            type: "image",
            src: "/projects/an-echo-has-no-shape/map-02-glacial-ocean.webp",
            alt: "Region 1 Flow & Platform Classification Map: Glacial Ocean showing the Safe Flanking Route vs. Baited Direct Shortcuts",
            caption: "Region 1 Flow & Gating Map (Glacial Ocean): Safe flanking route (blue arrows) across verifiable solid ice contrasted with baited shortcuts (red dashed arrows) over non-solid Siren decoys.",
            width: 1600,
            height: 1200,
            fullWidth: true,
            naturalAspect: true,
          },
          {
            type: "image",
            src: "/projects/an-echo-has-no-shape/glacier-white-echo.webp",
            alt: "Glacial Ocean in-game view of white player echo illuminating ice floes and twin ice spires",
            caption: "White Echo Verification: Player pulse confirming solid white stepping stones before the twin spires.",
            width: 1920,
            height: 896,
          },
          {
            type: "image",
            src: "/projects/an-echo-has-no-shape/glacier-gold-splines.webp",
            alt: "Glacial Ocean completed golden route and acoustic guide spline ribbon",
            caption: "Region 1 Completion State: Activating the final checkpoint silences the Sirens and locks the route in gold.",
            width: 1920,
            height: 897,
          },
        ],
      },
      {
        eyebrow: "04 / Region 2: Unremembered City",
        title: "Three-wing sequential street loop and reset gate",
        body: [
          "In the Unremembered City, each landmark restores only one architectural layer of the ruined grid; no single statue reconstructs the city on its own. Completing the district requires walking a strict clockwise loop across all three wings in order.",
          "Activating the center plaza tablet reveals the baseline street grid (Stage 0). Each wing statue layers another slice of architecture onto the ruins: The Muse (SW, Stage 1) adds courtyard gardens and trees, The Ruler (SE, Stage 2) adds stone archways and citizen figures, and The Architect (NE, Stage 3 to 4) restores upper walls and roofs to lock the whole city in gold. Activating a statue out of order or crossing the outer city perimeter before completion fires a fast reset wave from the center plaza that wipes unfinished layers back to Stage 0.",
        ],
        widget: "city-sequence",
        media: [
          {
            type: "image",
            src: "/projects/an-echo-has-no-shape/map-03-unremembered-city.webp",
            alt: "Region 2 Street Loop & Reset Boundary Map: Unremembered City showing the clockwise street traversal loop",
            caption: "Region 2 Street Loop & Reset Boundary Map (Unremembered City): Required clockwise street loop from Center Plaza through SW Muse, SE Ruler, and NE Architect wings alongside the outer reset perimeter.",
            width: 1600,
            height: 1200,
            fullWidth: true,
            naturalAspect: true,
          },
          {
            type: "image",
            src: "/projects/an-echo-has-no-shape/city-stage0-neutral.webp",
            alt: "Stage 0 Neutral Wave revealing baseline street grid and central tablet beacon",
            caption: "Stage 0 (Center Plaza): Baseline street grid and central plaza tablet.",
            width: 1920,
            height: 900,
          },
          {
            type: "image",
            src: "/projects/an-echo-has-no-shape/city-stage1-muse.webp",
            alt: "Stage 1 SW Wing (The Muse) sky-blue wave revealing courtyards, birds, and trees",
            caption: "Stage 1 (SW Muse Wing): Sky-blue fog, courtyard gardens, birds, and trees.",
            width: 1920,
            height: 893,
          },
          {
            type: "image",
            src: "/projects/an-echo-has-no-shape/city-stage2-ruler-arch.webp",
            alt: "Stage 2 SE Wing (The Ruler) crimson wave revealing archway and citizen silhouettes",
            caption: "Stage 2 (SE Ruler Wing): Crimson fog, stone archway, and citizen silhouettes.",
            width: 1920,
            height: 895,
          },
          {
            type: "image",
            src: "/projects/an-echo-has-no-shape/city-stage3-architect.webp",
            alt: "Stage 3 NE Wing (The Architect) emerald wave restoring upper walls and roofs",
            caption: "Stage 3 (NE Architect Wing): Emerald fog and upper structural walls and roofs.",
            width: 1920,
            height: 891,
          },
          {
            type: "image",
            src: "/projects/an-echo-has-no-shape/city-stage4-gold-panorama.webp",
            alt: "Stage 4 Gold Lock showing all building layers permanently lit across the city",
            caption: "Stage 4 (Gold Completion): All building layers locked simultaneously in warm gold.",
            width: 1920,
            height: 897,
          },
          {
            type: "image",
            src: "/projects/an-echo-has-no-shape/city-stage4-gold-street.webp",
            alt: "Eye-level street view inside the Unremembered City during Stage 4 Gold Completion",
            caption: "Eye-level street perspective inside the completed golden city.",
            width: 1920,
            height: 892,
          },
        ],
      },
      {
        eyebrow: "05 / Region 3: Illusory Woods",
        title: "Corridor choke-point gates and deliberate silence",
        body: [
          "Across the main junctions toward the southwest Sentinel Tower, non-solid illusory tree walls cut across the dirt paths. Casting a white echo outlines these false barriers identically to solid timber walls, making the direct path read like a dead end and funneling habitual echo-spammers into long perimeter loops.",
          "When a player casts once and holds off past the pulse fade, the forest core answers with a wide green reply wave that temporarily dissolves every false wall so players can walk straight through. If the player recasts E during that open window, an immediate visible wave clash cuts off the green reply and snaps the gates shut in front of them.",
        ],
        widget: "woods-telemetry-and-cadence",
        media: [
          {
            type: "image",
            src: "/projects/an-echo-has-no-shape/map-04-illusory-woods.webp",
            alt: "Region 3 Choke-Point Gates & Detour Flow Map: Illusory Woods showing the Direct Path through choke gates vs. Detour Loops",
            caption: "Region 3 Choke-Point Gates & Detour Flow Map (Illusory Woods): Direct route (green arrows) through dissolved choke-point gates after pausing in silence vs. winding detour loops (red dashed arrows) when spamming E.",
            width: 1600,
            height: 1200,
            fullWidth: true,
            naturalAspect: true,
          },
          {
            type: "image",
            src: "/projects/an-echo-has-no-shape/woods-shimmer-path.webp",
            alt: "Illusory Woods dirt corridor lit by an echo-activated guide spline",
            caption: "Dirt corridor inside the Illusory Woods lit by an echo-activated guide spline.",
            width: 1920,
            height: 901,
          },
          {
            type: "image",
            src: "/projects/an-echo-has-no-shape/woods-sentinel-tower.webp",
            alt: "Illusory Woods southwest final clearing, ruined archway, and Sentinel Tower in emerald reply glow",
            caption: "The southwest clearing and Sentinel Tower reached after passing through the dissolved choke-point gates.",
            width: 1920,
            height: 900,
          },
        ],
      },
      {
        eyebrow: "06 / World Layout & Wayfinding",
        title: "Hub-and-spoke routing and multi-scale wayfinding",
        body: [
          "To avoid HUD markers, minimaps, and loading screens, the entire basin sits inside one continuous scene organized around the central Stone Monument Hub. Reading the hub tablet activates three guide-spline origins so players can approach the three spokes in any order.",
          "Players orient themselves across four spatial scales, from the horizon down to close footing: basin-wide golden completion waves and high-altitude sky beacons at long range, nested fog-tint and dynamic music crossfades across regional borders, echo-activated ground guide splines along main paths, and permanent low-contrast silhouettes on key checkpoints up close.",
        ],
        widget: "world-topology-and-wayfinding",
        media: [
          {
            type: "image",
            src: "/projects/an-echo-has-no-shape/map-01-world-overview.webp",
            alt: "World Hub-and-Spoke Flow & Wayfinding Map showing the Central Hub, three spoke routes, and fog transition bounds",
            caption: "World Hub-and-Spoke Flow & Wayfinding Map: Central Hub (H), three primary spoke routes (1, 2, 3), inter-regional links, and nested fog transition bounds.",
            width: 1600,
            height: 1200,
            fullWidth: true,
            naturalAspect: true,
          },
          {
            type: "image",
            src: "/projects/an-echo-has-no-shape/monument-initial-echo.webp",
            alt: "Stone Monument Hub in initial state with white player echo and glowing prophecy tablet",
            caption: "Hub Initial State (0/3 Beacons): Player echo illuminating the monolith ring and central tablet.",
            width: 1920,
            height: 1080,
          },
          {
            type: "image",
            src: "/projects/an-echo-has-no-shape/monument-goldengate.webp",
            alt: "Stone Monument Hub at 3/3 completion with unlocked golden trilithon gate, guide splines, and sky beacons",
            caption: "Hub Finale State (3/3 Beacons): Completing all three regions unlocks the golden trilithon gate and lights the basin's guide splines and sky beacons.",
            width: 1920,
            height: 901,
          },
        ],
      },
      {
        eyebrow: "07 / Retrospective",
        title: "Playtest tuning and takeaways",
        body: [
          "Letting the player's white pulse fade well before the cooldown ends left deliberate dark space between casts, giving both Siren waves and the forest's green reply room to register against the terrain.",
          "Playtesting the Illusory Woods exposed a narrow timing window: too brief a pause let runners trigger the green reply by accident, while a delay matching the full cooldown collided with the habit of recasting right away. Placing the reply inside the dark interval and showing an early cast cut off the green wave in front of the player taught the rule far better than tablet hints alone, sharply raising unassisted solves.",
        ],
      },
    ],
  },
  {
    slug: "starshore",
    title: "Starshore",
    role: "Solo Technical Game Designer",
    year: "2025",
    summary:
      "Gameplay prototype connecting character locomotion, abilities, passive targeting, inventory, vendors, and data-driven pickups into a unified loop.",
    tags: ["Unreal Engine", "Blueprints", "Gameplay Systems", "UI"],
    cover: "/projects/starshore/hero-poster.jpg",
    heroImage: "/projects/starshore/hero-poster.jpg",
    coverWidth: 1280,
    coverHeight: 720,
    scope: "15-week solo prototype using third-party character and environment assets.",
    outcomes: [
      "Connected movement, abilities, targeting, inventory, shops, and loot through shared gameplay data.",
      "Built reusable pickup and vendor workflows that can expand without one-off actors or manually authored interface screens.",
    ],
    overview:
      "Starshore explores how a compact set of interconnected gameplay systems can support one continuous playable loop. I built the gameplay logic, character and animation Blueprints, level layout, scene assembly, UI, and system integration from scratch.",
    authorNote:
      "Starshore started as my attempt to understand why certain anime action RPGs feel so fluid. I wanted to build more than a controller demo, so I kept following the design into targeting, abilities, items, shops, and the smaller systems that make a playable loop hold together.",
    media: [
      {
        type: "youtube",
        id: "oDeL2cEAWg4",
        kind: "gameplay",
        caption: "Uncut gameplay capture from the Starshore prototype.",
        thumbnailSrc: "/projects/starshore/hero-poster.jpg",
      },
    ],
    snippets: [],
    sections: [
      {
        eyebrow: "01 / World",
        title: "Design and layout",
        body: [
          "The environment was assembled as a compact space for testing traversal, combat, vendors, and item interactions without separating each system into an isolated test room.",
          "Procedural foliage volumes established the first pass quickly, followed by manual adjustments around routes, landmarks, and interaction spaces. Existing asset packs supplied the characters and environment art while I owned the level design, scene assembly, and gameplay implementation.",
        ],
        media: [
          { type: "image", src: "/projects/starshore/design-layout-01.avif", alt: "Starshore environment and encounter space", caption: "The assembled prototype environment and primary traversal space." },
          { type: "image", src: "/projects/starshore/design-layout-02.avif", alt: "Starshore level layout view", caption: "A second view of the level layout and scene assembly." },
        ],
      },
      {
        eyebrow: "02 / Character",
        title: "Controls and animation",
        body: [
          "The character moves in two primary states: standard locomotion and a faster flight mode. Flight begins with a double-tap forward input and ends when the input is released or interrupted, so the transition stays responsive without another toggle key.",
          "The animation setup switches between a broad locomotion blend space for standard movement and dodging, and a narrower forward-driven blend space for flight. Attacks and reactions are played as montages through a dedicated animation slot so they can layer cleanly over locomotion.",
        ],
        media: [
          { type: "image", src: "/projects/starshore/character-controls-01.avif", alt: "Character flight animation setup", caption: "Flight locomotion and animation blending in the editor." },
          { type: "image", src: "/projects/starshore/character-controls-02.avif", alt: "Character control Blueprint logic", caption: "Movement-state logic connecting input, locomotion, and animation." },
        ],
      },
      {
        eyebrow: "03 / Framework",
        title: "Stats and ability management",
        body: [
          "Health, mana, cooldowns, abilities, and temporary states share a consistent ability framework. Attribute values are modified through effects, while ability behavior and audiovisual responses are separated so each layer can be changed without rebuilding the entire interaction.",
          "Tags track important gameplay states and provide a common language for conditions across the character, abilities, interface, and reactions.",
        ],
        media: [
          { type: "image", src: "/projects/starshore/abilities-01.avif", alt: "Character ability configuration", caption: "Character attributes and ability configuration." },
          { type: "image", src: "/projects/starshore/abilities-02.avif", alt: "Gameplay effect Blueprint graph", caption: "Effect logic used to apply and route gameplay values." },
        ],
      },
      {
        eyebrow: "04 / Combat support",
        title: "Automatic targeting",
        body: [
          "Basic spell attacks use passive targeting so players can focus on movement and timing. Periodic sphere traces look for nearby actors exposing the shared damage interface; once locked, acquisition pauses to avoid unstable retargeting.",
          "An acquired target stays locked while it remains within engagement range and inside a forward camera cone; leaving either boundary clears the lock and resumes acquisition. Manual target switching could be added on top without replacing these validation rules.",
        ],
        media: [
          { type: "image", src: "/projects/starshore/targeting-01.avif", alt: "Automatic targeting Blueprint overview", caption: "Target acquisition and shared damage-interface filtering." },
          { type: "image", src: "/projects/starshore/targeting-02.avif", alt: "Target validation Blueprint logic", caption: "Distance and camera-angle validation for retaining a target." },
        ],
      },
      {
        eyebrow: "05 / Interface",
        title: "Inventory system",
        body: [
          "Inventory contents are stored as item identifiers that resolve to shared structured data. The interface builds its item entries dynamically from that underlying list rather than a fixed hand-placed layout.",
          "Category filters rebuild the visible list from each item's type field. This kept presentation separate from the inventory data and made the same item definitions reusable elsewhere in the project.",
        ],
        media: [
          { type: "image", src: "/projects/starshore/inventory-01.avif", alt: "Starshore inventory interface showing the Codex Fulgur item", caption: "The modular inventory interface and item detail view." },
          { type: "image", src: "/projects/starshore/inventory-02.avif", alt: "Inventory filtering Blueprint", caption: "Filtering and dynamic item-entry construction." },
        ],
      },
      {
        eyebrow: "06 / Economy",
        title: "Shop system",
        body: [
          "Vendors define their available stock as a configurable list of item identifiers and call into the player's inventory component when a purchase is made. The shop interface builds its entries from that data using the same modular approach as the inventory.",
          "Each entry's grid coordinates are calculated from its list index, so the interface lays out consistent grids for inventories of different sizes without manual placement.",
        ],
        media: [
          { type: "image", src: "/projects/starshore/shop-01.avif", alt: "Starshore shop interface showing the Damage V item and purchase controls", caption: "Vendor stock displayed through the reusable item interface." },
          { type: "image", src: "/projects/starshore/shop-02.avif", alt: "Shop construction Blueprint", caption: "Dynamic grid construction and inventory integration." },
        ],
      },
      {
        eyebrow: "07 / Data",
        title: "Master pickup item",
        body: [
          "One reusable pickup actor configures itself from a data table instead of using separate Blueprints per item. Table rows define each pickup's mesh, rarity color, and optional overrides.",
          "A loot component defines which items an actor can drop and in what quantities. When triggered, it spawns the configured pickups and applies an impulse so drops enter the scene with a readable physical response.",
        ],
        media: [
          { type: "image", src: "/projects/starshore/pickup-item-01.avif", alt: "Starshore pickup item in the game world", caption: "A rarity-driven pickup effect in the playable scene." },
          { type: "image", src: "/projects/starshore/pickup-item-02.avif", alt: "Master pickup item data configuration", caption: "Reusable pickup and loot configuration in the editor." },
        ],
      },
    ],
  },
  {
    slug: "fallen-valkyrie",
    title: "Fallen Valkyrie",
    role: "Technical / Combat Designer",
    year: "2025",
    summary:
      "Action-combat prototype centered on weapon-dependent movesets, directional hit reactions, lock-on targeting, and a multiphase boss encounter.",
    tags: ["Unreal Engine", "Blueprints", "Combat Design", "Enemy AI"],
    cover: "/projects/fallen-valkyrie/cover.avif",
    coverWidth: 1715,
    coverHeight: 963,
    scope: "10-week solo prototype using third-party environment, character, and source animation assets.",
    outcomes: [
      "Delivered spear and bow combat modes with weapon-aware targeting, resources, and directional reactions.",
      "Built an event-driven multiphase boss encounter with reusable StateTree tasks and phase-specific behavior.",
    ],
    overview:
      "Fallen Valkyrie is a focused study of combat design, character animation, and encounter AI. I built the gameplay logic, character and animation Blueprints, blendspaces, level scripting, cinematics, and boss AI specifically for this prototype.",
    authorNote:
      "I made Fallen Valkyrie because I wanted to work on the part of action games I enjoy most: how animation, enemy behavior, timing, and player feedback work together. The boss fight gave me one place to test all of those pieces.",
    media: [
      {
        type: "youtube",
        id: "b9TmdVsIF5s",
        kind: "walkthrough",
        caption: "Full walkthrough of the Fallen Valkyrie combat prototype.",
      },
    ],
    snippets: [],
    sections: [
      {
        eyebrow: "01 / Encounter",
        title: "Design and layout",
        body: [
          "The level is structured as a linear boss stage. Trigger volumes control progression into each space, while an event-driven enemy tracker coordinates state changes such as unlocking the main gate after combat conditions are met.",
          "The boss encounter unfolds across multiple phases, with in-engine cinematics bridging major transitions. Environment and character packs supplied the visual assets; I was responsible for the level design, scene assembly, gameplay logic, and integration that turn them into a complete playable sequence.",
        ],
        media: [
          { type: "image", src: "/projects/fallen-valkyrie/design-layout-01.avif", alt: "Overhead editor view of the Fallen Valkyrie boss arena", caption: "The primary boss arena and its surrounding encounter space." },
          { type: "image", src: "/projects/fallen-valkyrie/design-layout-02.avif", alt: "Editor view of a gated Fallen Valkyrie combat space", caption: "A progression space assembled around combat gates and encounter triggers." },
        ],
      },
      {
        eyebrow: "02 / Character",
        title: "Inputs and animation",
        body: [
          "The player switches between an unarmed state and two weapons: spear and bow. An enumerated weapon state selects the locomotion state machine and maps each attack input to the corresponding montage, so one character setup supports distinct movesets.",
          "Layered blends and animation slots separate upper- and lower-body behavior for actions such as aiming, healing, and switching weapons. Retargeted source animations were integrated into the final blendspaces and montages, while secondary motion on wings, hair, and cloth uses Kawaii Physics for a more responsive silhouette.",
        ],
        media: [
          { type: "image", src: "/projects/fallen-valkyrie/character-animation-01.avif", alt: "Fallen Valkyrie animation Blueprint showing weapon state blending", caption: "Weapon-dependent state machines, layered blends, slots, and secondary-motion integration." },
          { type: "image", src: "/projects/fallen-valkyrie/character-animation-02.avif", alt: "Spear attack montage configured with animation notifies", caption: "A spear attack montage with timing windows and notify-driven gameplay events." },
        ],
      },
      {
        eyebrow: "03 / Combat foundation",
        title: "Character resources and damage",
        body: [
          "Health, stamina, and mana share one pattern for updates, UI feedback, and regeneration. Stamina and mana begin recovering after a brief post-use delay, setting a clear pace between spending resources and resetting.",
          "Damage routes through a Blueprint interface that filters trace results and passes hit data to downstream combat systems. Weapon colliders sit on mesh sockets and turn on only inside animation-notify windows so active hitboxes match the attack swing.",
        ],
        media: [
          { type: "image", src: "/projects/fallen-valkyrie/stats-01.avif", alt: "Mana consumption and delayed regeneration Blueprint", caption: "Mana updates, interface feedback, and timer-based regeneration." },
          { type: "image", src: "/projects/fallen-valkyrie/stats-02.avif", alt: "Health and death handling Blueprint", caption: "Health modification, UI updates, and the transition into the death state." },
        ],
      },
      {
        eyebrow: "04 / Targeting",
        title: "Weapon-aware aim and lock-on",
        body: [
          "Targeting changes with the equipped weapon. Spear attacks search for nearby actors through a sphere trace and orient the character toward a valid damage-interface target. Bow aim instead shifts to an over-the-shoulder camera and traces from the camera through the crosshair to calculate the projectile direction.",
          "A separate lock-on input searches along the camera's forward direction and keeps the controller oriented toward the selected actor. Entering bow aim temporarily overrides lock-on rotation so the player can aim freely within the same controller setup.",
        ],
        media: [
          { type: "image", src: "/projects/fallen-valkyrie/targeting-01.avif", alt: "Sphere-trace targeting and look-at rotation Blueprint", caption: "Target validation through the damage interface followed by character orientation." },
          { type: "image", src: "/projects/fallen-valkyrie/targeting-02.avif", alt: "Attack input logic connecting stamina, targeting, and animation", caption: "Attack gating connects resource cost, target-facing behavior, and montage playback." },
        ],
      },
      {
        eyebrow: "05 / Feedback",
        title: "Directional stagger system",
        body: [
          "Hit reactions use impact information passed through the damage interface. Because overlap events do not provide a usable hit location, the system immediately performs a short trace from the weapon socket (or from a projectile's recorded spawn position) to the affected actor.",
          "The resulting direction is compared with the target's forward and right vectors to select an appropriate reaction. Individual attacks can also opt into knockdown behavior, and the reaction montage plays in a high-priority slot so a readable hit response can interrupt the current action.",
        ],
        media: [
          { type: "image", src: "/projects/fallen-valkyrie/stagger-01.avif", alt: "Directional stagger calculation using forward and right vectors", caption: "Dot-product checks classify the incoming hit direction for reaction selection." },
          { type: "image", src: "/projects/fallen-valkyrie/stagger-02.avif", alt: "Projectile overlap and impact-location trace Blueprint", caption: "A follow-up trace recovers impact data unavailable from the initial overlap event." },
        ],
      },
      {
        eyebrow: "06 / Enemy behavior",
        title: "Modular StateTree AI",
        body: [
          "Boss and lesser-enemy behavior is organized with StateTrees and reusable task modules. Configurable values allow related enemies to share a behavioral foundation while varying how they move, orient, attack, and transition between states.",
          "The boss periodically enters a choice state and evaluates actions by condition and priority: close-range attacks, gap closers or spells, then repositioning fallbacks. Weighted substates add variation inside those categories, while selected movement actions can immediately request another decision to keep the encounter moving.",
        ],
        media: [
          { type: "image", src: "/projects/fallen-valkyrie/ai-statetree-01.avif", alt: "Boss StateTree with locomotion, attack, and fallback branches", caption: "The boss choice structure organized by distance, priority, and action category." },
          { type: "image", src: "/projects/fallen-valkyrie/ai-statetree-02.avif", alt: "StateTree transitions and mid-fight phase conditions", caption: "Task configuration and health-driven transition conditions inside the StateTree." },
        ],
      },
      {
        eyebrow: "07 / Escalation",
        title: "Boss phases",
        body: [
          "The encounter controller spawns the boss with phase-specific parameters, binds to its death event, and uses that signal to coordinate the next cinematic and combat state. The original actor is replaced with a newly configured version so each phase can use its own StateTree and presentation without overloading one actor with every variation.",
          "During the second phase, a health threshold forces a mid-fight transition: the boss takes flight, becomes temporarily invulnerable, summons lesser enemies, and pressures the arena with projectiles. This creates a distinct pacing break before the direct fight resumes.",
        ],
        media: [
          { type: "image", src: "/projects/fallen-valkyrie/ai-phases-01.avif", alt: "Boss aerial phase Blueprint with summons and projectiles", caption: "The aerial subphase coordinates timed projectile pressure and enemy summons." },
          { type: "image", src: "/projects/fallen-valkyrie/ai-phases-02.avif", alt: "Level Blueprint coordinating boss spawn and death events", caption: "Phase-specific spawning and event binding connect combat outcomes to encounter flow." },
        ],
      },
    ],
  },
  {
    slug: "sacred-forest",
    title: "Sacred Forest",
    role: "Environment / Technical Artist",
    year: "2026",
    summary:
      "A stylized forest shrine developed end to end through modeling, procedural materials, foliage, lighting, effects, and engine assembly.",
    tags: ["Unreal Engine", "Environment Art", "Substance", "Maya / Python"],
    cover: "/projects/sacred-forest/cover.avif",
    coverWidth: 1715,
    coverHeight: 963,
    scope: "Individual environment project based on an original concept by En Moroldo.",
    outcomes: [
      "Completed the scene end to end, from its hero shrine and procedural materials through foliage, atmosphere, and final assembly.",
      "Automated sphere-based vertex-normal transfers to keep stylized foliage lighting consistent across the asset set.",
    ],
    relatedGalleryIds: ["sacred-forest", "stylized-shrine", "vertex-normals-tool"],
    overview:
      "Sacred Forest is a stylized environment built to carry a consistent visual language from individual assets through the final scene. I handled the modeling, sculpting, texturing, lighting, visual effects, foliage, and engine assembly across Maya, ZBrush, Substance Painter, Substance Designer, Photoshop, and Unreal Engine.",
    authorNote:
      "Before I focused on technical design, most of my training was in 3D art. Sacred Forest is the clearest example of that background. I built the scene from the main shrine outward, then wrote a tool when the foliage workflow became repetitive.",
    media: [
      {
        type: "youtube",
        id: "XUKIeKSg3Ko",
        kind: "walkthrough",
        caption: "Full walkthrough of the Sacred Forest environment.",
      },
    ],
    snippets: [],
    sections: [
      {
        eyebrow: "01 / Focal asset",
        title: "Stylized shrine",
        body: [
          "The shrine anchors the composition and establishes the environment's shape language. Its low-poly structure was modeled in Maya, then taken into ZBrush for a high-poly sculpting pass before being baked and textured in Substance Painter.",
          "Detail and grunge information was condensed into packed texture maps and combined through reusable material functions. This kept the asset flexible in-engine while reducing the number of separate textures and material operations needed for the final result.",
        ],
        media: [
          { type: "image", src: "/projects/sacred-forest/shrine-01.avif", alt: "Two finished views of the textured Sacred Forest shrine", caption: "Final textured shrine shown from its open and closed sides." },
          { type: "image", src: "/gallery/artstation/stylized-shrine/zbrush-sculpt.jpg", alt: "Front view of the untextured Sacred Forest shrine sculpt", caption: "The shrine's front-facing modeled and sculpted forms before the final texture and material pass." },
        ],
      },
      {
        eyebrow: "02 / Surface language",
        title: "Procedural and painted textures",
        body: [
          "The environment's stylized surfaces were generated procedurally in Substance Designer, then adjusted in ZBrush and Photoshop where more authored control was needed. Building the materials from shared shape and wear principles helped the shrine, rocks, terrain, and foliage sit within the same visual treatment.",
          "The cracked stone and wood materials were built around broad, readable surface forms that hold up at environment scale. Their shared procedural approach made it easier to maintain a consistent level of wear and stylization across the scene.",
        ],
        media: [
          { type: "image", src: "/projects/sacred-forest/textures-01.avif", alt: "Stylized stone material shown on cylinder and sphere previews", caption: "Procedural stone forms developed in Substance Designer." },
          { type: "image", src: "/gallery/artstation/sacred-forest/bark-material.jpg", alt: "Stylized procedural wood material shown on cylinder and sphere previews", caption: "Procedural wood and bark forms developed in Substance Designer." },
        ],
      },
      {
        eyebrow: "03 / Scene integration",
        title: "Foliage, blending, and tooling",
        body: [
          "Foliage was assembled from lightweight cards using a hand-painted texture atlas. In Unreal Engine, Runtime Virtual Texture data samples the landscape color and feeds it into the foliage material so plants blend into the terrain where they meet the ground.",
          "Bushes and other fuller forms use vertex normals transferred from a sphere for softer lighting across the canopy. I wrote a Python utility in Maya to batch that transfer step across selected foliage meshes.",
        ],
        media: [
          { type: "image", src: "/projects/sacred-forest/foliage-01.avif", alt: "Wireframe view of stylized flowers, clover, and foliage cards", caption: "The foliage set combines modeled stems and leaves with lightweight flower and ground-cover cards." },
          { type: "image", src: "/projects/sacred-forest/stylize-normals-toolkit.avif", alt: "Stylize Normals Toolkit demonstrated on stylized foliage in Maya", caption: "The Stylize Normals Toolkit previews and applies controlled vertex normals across selected foliage assets." },
        ],
      },
    ],
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);
