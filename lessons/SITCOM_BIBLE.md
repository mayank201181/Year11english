# BETWEEN THE LINES — Sitcom Bible (Year 11 IGCSE English · Claude-inspired Sitcom)

Read `PLAYBOOK.md` first for the animation, audio and quality bar. This bible defines the recurring world, cast, comedy rules and visual language for the **Year 11 IGCSE English** *Claude-inspired Sitcom* series (badge: `🎬 Claude-inspired`).

## 1. The Show
- **Series name:** *Between the Lines* (billed in-app as **Claude-inspired Sitcom**)
- **Format:** Sharp mockumentary comedy tailored for 15–16 year old IGCSE students — deadpan confessionals, editorial-room banter, cinematic visual close-ups, and a 5-question rapid-fire exam quiz at the end.
- **Setting:** **The Sixth Form Press Room & Room S4, Tanglin Road International College, Singapore** — corkboard covered in annotated extracts, windows onto Singapore rain trees, a darkroom cinematography bay for structural camera shifts, and Ms Chen's infamous **Cliché Penalty Jar**.
- **Curriculum anchor:** Every technique, micro-quotation, model upgrade, misconception and examiner trap comes strictly from this app's own `lib/topics/<topic>/guide.ts` and `practice.ts` (**OxfordAQA 9270 IGCSE English Language** & **Pearson Edexcel 4ET1 IGCSE English Literature**). Never invent quotes, dates, or syllabus claims.
- **Tone & Comedy Rules:**
  - Respects Year 11 intelligence: witty, crisp, zero talking down. Comedy targets classic Band-2 exam habits (25-word block quotes, feature-spotting checklists, *"paints a vivid picture"*, *"makes the reader want to read on"*, taking ironic travel writers literally).
  - Running gags:
    - **Ms Chen's Cliché Jar:** Every time someone says *"paints a vivid picture"* or *"makes the reader want to read on"*, a coin clinks into the glass jar on her desk.
    - **Subtext** refuses to speak loudly because *"nobody reads below the waterline on Question 2 anyway."*
    - **Lens** treats every prose paragraph like an Oscar-winning film cut (*"Wide shot! Micro-zoom! Analepsis!"*).
    - **Hinge the Colon** pauses dramatically before delivering every punchline after a colon.

## 2. Recurring Cast & Kokoro Voices

| `who` key | Character | Role / Lower-Third | Visual silhouette | Kokoro Voice & Speed |
|---|---|---|---|---|
| `dev` | **Dev Nair, 15** | Year 11 · Sub-Editor · Reformed block-quoter | Navy blazer over open-collar white shirt, dark tousled hair, yellow highlighter tucked behind ear. | `bm_lewis`, `0.97` |
| `ms_chen` | **Ms Chen** | Senior English Teacher · Ex-Examiner · Owns a Cliché Jar | Charcoal blazer, emerald scarf, tortoiseshell glasses, red marking pen. | `bf_emma`, `0.95` |
| `sub` | **Subtext** | Implicit meaning · 80% below the waterline | Translucent teal iceberg-shaped detective with dashed waterline across chest and tiny trilby hat. | `bf_isabella`, `0.93` |
| `lens` | **Lens** | Structure & focus director · Wide-to-micro specialist | Cinema camera lens on a sleek tripod with glowing iris blades that dilate when zooming. | `am_michael`, `0.96` |
| `hinge` | **Hinge** | Sentient colon (`:`) · Dramatic reveals & pacing | Two polished brass dots stacked with a burgundy bow tie and slim animated arms. | `bm_fable`, `0.98` |
| `narr` | **Narrator** | Documentary voiceover | Off-screen (confessional tint `#14243A`) | `bm_george`, `0.94` |

## 3. Shared Kit (`lessons/engine/igcse.js`)
Every episode includes `"kit": ["sitcom", "igcse"]` in `META`:
- Cast: `igcCast(parent, kind, o)` (supports `dev`, `ms_chen`, `sub`, `lens`, `hinge`)
- Sets: `igcPressRoom`, `igcDarkroom`, `igcExamHall`
- English on screen: `igcQuote`, `igcTech`, `igcPetal`, `igcIceberg`, `igcTarget`, `igcWave`, `igcCard`, `igcStamp`, `igcTitle`
- Scene plumbing: `igcDirector(S)` (auto lip-sync via `scTalk`, auto listener looks, shots, confessionals, lower-thirds, pop-ins, shakes) and `igcQuizScene(S, o)`.

## 4. Episode Blueprint (9–13 min, 8 scenes)
1. **Scene 0 (`cold`, `card: False`)**: Cold open hook in the Press Room (a Band-2 Cliché Jar disaster or paraphrasing meltdown) → title card.
2. **Scenes 1–5**: One scene per guide section in order (e.g. for Paper 1A: Explicit vs Implicit Iceberg → Lexical Micro-Zoom & Semantic Fields → Syntax & Punctuation Wave → Structural Camera Shifts → Writer's Viewpoint & PETAL).
3. **Scene 6 (`recap`, `short: "★"`)**: Memory hooks (`MICRO-3`, `Z-P-C`, `PETAL`) + rapid-fire confessional Examiner Trap cards straight from `learn.misconceptions` & `learn.examMistakes`.
4. **Scene 7 (`quiz`, `short: "?"`)**: 5 quick-fire exam questions (`q1..q5` with `pause: 4.0`, `a1..a5`) + comic stinger payoff.
