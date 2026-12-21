# Take the quiz

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Launch teaser](CN-179-launch-teaser.md) · [Cover →](CS-001-cover.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-180.png" alt="Take the quiz, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-180-9x16.png" alt="Take the quiz, 9:16" width="100%"></td>
</tr></table>

**CN-180** · Attention · single image · evidence B

A quiz invitation with four possible results and a button. Use it to send people to a real quiz that gives these results.

> **Must be real:** the quiz exists and gives each of these results; no health or money diagnosis

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Quizzes diagnose a need and pair with the Stories link sticker; on Pinterest a quiz ad has little to save.

Sources: [1](https://runneth.com/library/formats/quiz)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 60 | Which kind of freelancer are you? |
| Line under | `sub` | 40 | [n] questions · about a minute |
| Result 1 * | `r1` | 22 | The Perfectionist |
| Detail 1 | `d1` | 40 | Quotes late, but flawless |
| Result 2 * | `r2` | 22 | The Firefighter |
| Detail 2 | `d2` | 40 | Says yes, sorts it out later |
| Result 3 * | `r3` | 22 | The Planner |
| Detail 3 | `d3` | 40 | Has a template for everything |
| Result 4 * | `r4` | 22 | The Improviser |
| Detail 4 | `d4` | 40 | Never the same quote twice |
| Button | `cta` | 24 | Take the quiz |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-180",
  "values": {
    "title": "Which kind of freelancer are you?",
    "sub": "[n] questions · about a minute",
    "r1": "The Perfectionist",
    "d1": "Quotes late, but flawless",
    "r2": "The Firefighter",
    "d2": "Says yes, sorts it out later",
    "r3": "The Planner",
    "d3": "Has a template for everything",
    "r4": "The Improviser",
    "d4": "Never the same quote twice",
    "cta": "Take the quiz"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-180', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-180.png' });
```
