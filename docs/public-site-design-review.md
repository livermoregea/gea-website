# GEA public site: design and accessibility review

Reviewed November 9, 2026. Next.js / React / Tailwind website for prospective students, families, and the GEA community. Apple's accessibility, layout, typography, color, and writing principles apply here; native iOS navigation conventions do not.

## Summary

**Overall assessment: Good after the fixes below.** The site's job is to make the academy understandable through its students, engineering work, and community experiences. Retain the forest green, drafting grid, gold accents, and real classroom photographs. The polish pass makes those photographs easier to see while keeping navigation and contact actions clear.

## Critical findings addressed

- **Unreadable headings:** “Electives still fit” and “No GPA gate” used forest text on the same forest background: **1.00:1** contrast. Both now use gold light on forest: **8.11:1**, exceeding the 4.5:1 normal-text target. `accessibility.md › Vision`: “Strive to meet color contrast minimum standards.”
- **Speech-control label mismatches:** Background-video, instruction-video, and timer controls had accessible names that omitted their visible labels. Names now include visible text or come directly from the button contents. `buttons.md › Content`: “Ensure that each button clearly communicates its purpose.”
- **Button hit areas:** The global rule allowing flex children to shrink also overrode button minimum widths. Buttons are now excluded from that rule, preserving at least 44px minimum widths. Slideshow arrows measure at least 44 × 44px. `accessibility.md › Mobility`: “Offer sufficiently sized controls.”

## Improvements

- **High — Photo framing:** The old homepage placed text over a heavily cropped photograph and cropped 16:9 classroom images into narrow frames. The original full-width photo background and overlaid headline are retained at the user’s request. Classroom cards show entire images. Event-card photos fit without cutting people off. Curriculum images use landscape frames. This framing choice is design judgment, informed by `image-views.md › Content`: “Take care when overlaying text on images.”
- **Medium — Navigation:** Community is a primary navigation destination. Current-page links have an underline as well as color. The mobile menu can scroll within the viewport. `color.md › Inclusive color`: “Avoid relying solely on color to differentiate between objects, indicate interactivity, or communicate essential information.”
- **Medium — Contact:** Coordinator and general email addresses are actionable mail links. Real section headings improve screen-reader navigation. The page introduction says what visitors can do. `writing.md › Best practices`: “Be action oriented.”
- **Medium — Motion:** Reduced motion prevents automatic slideshow playback. Keyboard interaction pauses the slideshow. Removed photo hover zoom. `motion.md › Best practices`: “Make motion optional.”

## Retained design tokens and layout

These are the existing website colors, with corresponding text choices for light surfaces and dark panels; this pass does not add a separate dark-mode theme.

| Role | Light surface / text | Dark panel / text | Text contrast |
| --- | --- | --- | --- |
| Primary reading | `#F6F3EC` / `#1F2421` | `#0B2418` / `#F6F3EC` | 14.22:1 / 14.81:1 |
| Links and headings | `#F6F3EC` / `#123524` | `#123524` / `#E4C766` | 12.14:1 / 8.11:1 |
| Utility accent | `#F6F3EC` / `#715611` | `#123524` / `#E4C766` | 6.23:1 / 8.11:1 |

Body text is 16px, secondary text 14px, utility labels 12px, and major headings use the existing rem-based 24–48px scale. The existing display, body, and utility typefaces are retained. Content keeps its reading order and stacks as space narrows.

```text
Regular: [Full-width photo background + overlaid introduction]
         [Classroom] [Collaboration] [Design]
Compact: [Photo background + overlaid introduction]
         [Slideshow controls]
         [Classroom]
         [Collaboration]
         [Design]
```

The drafting grid belongs to an engineering academy; retain it instead of introducing decorative glass or another visual theme. Keep the original homepage hero treatment; use uncropped framing in the classroom and event cards.

## Verification

The original full-width homepage hero was restored after the polish review at the user’s request. The route-wide browser results below describe the polish pass before this restoration; the restored hero passes TypeScript and diff checks.

Automated checks cover Home, Contact, Curriculum, Community, both community event pages, Leadership, Q&A, Stockmens Park, Privacy, and Sign in. axe-core runs WCAG A/AA, WCAG 2.1/2.2, and best-practice checks at 1440px and 375px. Supplement those checks with measured color contrast, screenshots, responsive layout checks, and keyboard interaction checks.

Results: **zero axe violations across 22 route/viewport combinations**. Six photo pages also pass overflow checks at 320px, 768px, and 1024px, plus 200% text at both 375px and 1440px. Keyboard checks pass for the skip link, mobile menu, Escape focus return, and slideshow navigation/pause. Reduced motion prevents automatic slide movement. Increased-contrast and forced-colors emulation pass on Home, Contact, and Stockmens Park after rendering settles. Reduced transparency removes navigation blur. The production build passes.

Automated checks cannot establish complete accessibility conformance. VoiceOver or another screen reader, real touch devices, authenticated account workflows, third-party video captions, and changing database content need separate manual review. Some text on patterned or photographic backgrounds also needs visual inspection rather than an automated contrast result.

## What works

Keep the students and their work as the visual focus. Original and newly uploaded photos remain mixed throughout the public pages. Event cards lead to concise recaps and full photo collections; the Junction event retains its officer credits and Pillars of Tech acknowledgment. The existing skip link, visible focus ring, semantic main landmark, reduced-motion preference, and native disclosure controls are useful foundations.

## References

Local Apple Design skill references used: `accessibility.md`, `layout.md`, `typography.md`, `color.md`, `designing-for-ios.md`, `motion.md`, `buttons.md`, `writing.md`, `collections.md`, `image-views.md`, and `cross-platform.md` under `/Users/jasian/.agents/skills/apple-design/references/`.
