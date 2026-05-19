# Cardify — Instagram launch kit (v3.0 redesign)

A six-piece Instagram set built to announce the redesigned **cardifyme.app**
website and UI. Three feed posts (1080×1350) and three story frames (1080×1920),
delivered as editable SVG and ready-to-post PNG.

```
assets/
  post-1-redesign.{svg,png}     Hero announcement (carousel slide 1)
  post-2-editor.{svg,png}       Feature spotlight — new editor
  post-3-whats-new.{svg,png}    "What's new" changelog cover
  story-1-teaser.{svg,png}      Teaser story — "Something fresh is coming"
  story-2-feature.{svg,png}     Share-sheet feature story
  story-3-poll.{svg,png}        Poll story — Aurora vs Tide theme
```

To re-export the PNGs after edits:

```bash
pip install cairosvg
python3 render.py
```

## Design system

| Token | Value | Use |
|---|---|---|
| `--bg-midnight` | `#0A0B1A → #1E1B4B` | Page backgrounds |
| `--brand` | `#6366F1 → #8B5CF6 → #EC4899` | Hero gradient, CTAs |
| `--mint` | `#34D399` | "New" / positive accents |
| `--surface` | `#15162B` | Cards, panels |
| `--text` | `#FFFFFF / #C7C9DB / #8B8DA8` | Primary / secondary / tertiary |
| Type | DejaVu Sans (Inter / SF Pro Display in production) | All copy |

---

## Feed post 1 — Hero announcement

**Visual:** Dark gradient backdrop. "VERSION 3.0 · LIVE NOW" mint pill.
Big headline `A fresh new look.` Phone mockup with the new card view,
share/edit buttons and a "this week" stats panel.

**Caption:**

> A fresh new look. Same powerful cards.
>
> Cardify v3.0 is live — a top-to-bottom redesign of the app you use to
> share who you are. Lighter typography, a calmer canvas, faster sharing,
> and rebuilt analytics so you can see exactly how your card lands.
>
> Update the app or open it on the web. Same link, brand new feel.
> → cardifyme.app
>
> Swipe to see what's new ⟶

**Hashtags:**
`#Cardify #DigitalBusinessCard #UIDesign #ProductDesign #NetworkSmarter #AppRedesign #UXUpdate #BusinessCards #SaaS #DesignSystem #ModernNetworking`

---

## Feed post 2 — New editor

**Visual:** Side-by-side editor mock — template rail, canvas with a
selected card, right-hand inspector with theme/accent/typography
controls. Headline `Design in seconds.`

**Caption:**

> Meet the new card editor.
>
> Drag, drop, done. Pick a template, swap your accent, drop your logo —
> Cardify renders your card live as you build it. Front and back, web
> and mobile, all from one place.
>
> Live now on cardifyme.app
>
> Which preset are you starting with — Aurora, Coral, Tide or Meadow?

**Hashtags:**
`#CardifyEditor #DragAndDrop #DesignTools #ProductLaunch #BrandIdentity
#WebApp #NoCode #BusinessCardDesign #StartupTools #UIUX`

---

## Feed post 3 — "What's new" changelog (carousel cover)

**Visual:** Changelog-style list of five upgrades — editor, themes,
sharing, analytics, multi-card profiles. Numbered gradient tiles.
Marked `1 / 5` in the top right so it reads as a carousel cover.

**Caption:**

> What's new in Cardify v3.0
>
> 01 · Redesigned card editor — drag-and-drop layout, smart guides, live preview
> 02 · 12 new theme presets — Aurora, Coral, Tide, Meadow and more
> 03 · Faster sharing — NFC, QR, link and Apple Wallet in one sheet
> 04 · Rebuilt analytics — views, saves, scans and locations in real time
> 05 · Multi-card profiles — separate cards for work, side projects, social
>
> Read the full release notes on cardifyme.app
>
> Save this post for later ↗

**Hashtags:**
`#ProductUpdate #Changelog #Cardify #v3 #DigitalBusinessCard #NewFeatures
#ShipIt #BuildInPublic #SaaSUpdate #ProductLed`

---

## Story 1 — Teaser

**Visual:** "DROPPING THIS WEEK" mint outlined chip, big three-line
headline `Something fresh is coming.`, two floating card mockups
angled at -8° / +6°, white "Tap to see what's new →" pill at the
bottom.

**On-story interactions:**
- Add a **countdown sticker** anchored to launch day, positioned just
  under the headline.
- Add a **link sticker** on the white CTA pill pointing to
  `https://cardifyme.app`.
- Music: pick a clean, upbeat indie track from the IG library
  (search "minimal", "modern", "tech").

**Tap-up text overlay (optional):** `v3.0 · 19 May`

---

## Story 2 — Share-sheet feature

**Visual:** Mockup of the redesigned share sheet inside a phone —
big QR with the Cardify logo in the center, four share options
(NFC · Link · SMS · Email), gradient `Add to Apple Wallet` CTA.
Mint `JUST SHIPPED` pill at the top.

**On-story interactions:**
- **Link sticker** on the "Open Cardify →" pill → `https://cardifyme.app`
- **Question sticker** above the phone: *"What do you share at events
  — QR, link, or NFC tap?"*
- Pin this one to your story highlights as `What's new` so it lives
  past 24 hours.

---

## Story 3 — Poll (Aurora vs Tide)

**Visual:** A vs B vote layout. Two full-bleed card variants — Aurora
(purple/pink gradient) and Tide (cyan/blue/green). Question:
`Which new theme is your favorite?`

**On-story interactions:**
- Drop a **poll sticker** over the `A · Aurora` and `B · Tide` labels.
  Set the two options to `Aurora` and `Tide`.
- Optional follow-up frame: post Story 3 a second time with the poll
  results screenshot and a `Try them on cardifyme.app` link sticker.
- Save this story to the `Themes` highlight after 24h.

---

## Posting plan (suggested 3-day rollout)

| Day | Channel | Asset | Goal |
|---|---|---|---|
| 1 — AM | Story | `story-1-teaser` | Build anticipation, countdown to launch |
| 1 — 12pm | Feed | `post-1-redesign` | Announce v3.0 is live |
| 2 — AM | Story | `story-2-feature` | Drive taps to the new share sheet |
| 2 — 12pm | Feed | `post-3-whats-new` (carousel cover) | Walk through every update |
| 3 — AM | Story | `story-3-poll` | Engagement — vote on new themes |
| 3 — 12pm | Feed | `post-2-editor` | Convert: get people into the editor |

## Notes on adapting these assets

- The SVGs are fully editable — open them in Figma, Illustrator or
  Affinity Designer and swap copy, swap the Cardify wordmark for the
  real logo file, or drop in real screenshots from the live app.
- Replace the placeholder name (Alex Rivera / Morgan Lee) with a real
  user testimonial card or a member of the founding team.
- For carousel slides 2–5 of post 3, duplicate the SVG, change the
  `1 / 5` indicator, and zoom each numbered row to fill the frame.
