# Curioport brand

**Curioport**: *Open a lesson. Open a world.*
Interactive lessons for curious classrooms.

Strings live in `src/brand.ts`. Use them from there rather than retyping them.

## Words

| Use | Text |
| --- | --- |
| Name / wordmark | Curioport / `curioport` (lower case in the wordmark only) |
| Tagline (library headline) | Open a lesson. Open a world. |
| Descriptor | Interactive lessons for curious classrooms. |
| Library intro | Stories, challenges and conversations for curious classrooms. Explore English and maths, then teach in your own way. |
| Short description (meta) | Interactive English and maths lessons with presentations, conversations, quizzes, workshops and teacher resources. |
| Footer | Good questions go a long way. |
| Page titles | `<Lesson title> · Curioport`; the library is `Curioport · Open a lesson. Open a world.` |

Interface copy (`COPY` in `src/brand.ts`) is fixed. Examples: "Open lesson", "Start lesson", "Continue lesson" (only when real progress is saved), "Lesson overview", "All lessons", "Teacher notes & answers", "Sources & credits", "Keep exploring", "Next in this series", "Saved on this device." and "You can keep learning. Your progress could not be saved on this device."

Write plainly and warmly. Do not invent claims: no user numbers, testimonials, outcomes, domains or social accounts.

## Mark

An open rounded frame with an offset right edge, like a doorway or an open C (`src/Logo.tsx`, `public/favicon.svg`). It is drawn with a single 3.6-unit stroke on a 32-unit grid in one colour (`currentColor`, normally primary green), and stays legible at 16 px. Use it in the header, the lesson overview eyebrow, the teacher area and the quiet print line. Don't recolour it per lesson, fill it, or add effects.

## Colour

| Token | Hex | Use |
| --- | --- | --- |
| Paper | `#F7F5EE` | Page background |
| Surface | `#FFFFFF` | Cards, panels, bars |
| Text | `#172C29` | Body and headings |
| Secondary | `#59685F` | Supporting text |
| Primary action | `#12634A` | Buttons (white text), links, the mark |
| Golden | `#F2BF5E` | Decoration only (the library accent bar). Never a background for white text |
| Sage | `#E7EEE5` | Quiet fills, selected states |
| Border | `#D9DED4` | Lines and outlines |
| Focus | `#2954CD` | Focus outline (3 px) |
| English label | `#1D52A6` on `#EAF1FE` | Subject chip |
| Maths label | `#73521C` on `#FFF0D6` | Subject chip |

Measured contrast (WCAG): text on paper 13.5, secondary on paper 5.4, secondary on sage 5.0, white on primary 7.2, primary on paper 6.6, English chip 6.6, Maths chip 6.3, focus on paper 5.9. White on golden is 1.7, which is why golden is decoration only. `tests/brand.spec.ts` checks the rendered colours.

Lessons keep their own looks inside the shell (for example the Food Adventure's night-time party). The header, library, overviews, lesson bar and teacher area always use these tokens.

## Type and layout

- Headings: Outfit 600/700. Text and controls: DM Sans.
- Library headline: about 60 px on desktop and 34 px on phones (`clamp(34px, 4.4vw, 60px)`). Body text: 16–18 px.
- Spacing on an 8 px rhythm. Card corners 14 px, buttons 12 px.
- Touch targets are at least 44 px. Focus is always visible.
- At 1366×768 the search, the filters and the first row of cards must be visible without scrolling.
