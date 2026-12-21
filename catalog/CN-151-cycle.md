# Cycle

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← Funnel](CN-150-funnel.md) · [Line chart →](CN-152-line-chart.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-151.png" alt="Cycle, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-151-9x16.png" alt="Cycle, 9:16" width="100%"></td>
</tr></table>

**CN-151** · Teach · single image · evidence B

Up to five stages in a loop around a centre. Use it when the last step feeds the first.

> **Must be real:** the last step really feeds the first

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●○ good |

Loops and flywheels are a LinkedIn framework staple; five stages and details are too small for a Story.

Sources: [1](https://www.hubspot.com/flywheel)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 50 | Why good clients bring more |
| Centre | `core` | 24 | Happy clients |
| Stage 1 * | `n1` | 18 | Great work |
| Detail 1 | `d1` | 30 | Delivered as agreed |
| Stage 2 * | `n2` | 18 | Reviews |
| Detail 2 | `d2` | 30 | They tell two friends |
| Stage 3 * | `n3` | 18 | New enquiries |
| Detail 3 | `d3` | 30 | Warmer, from referrals |
| Stage 4 | `n4` | 18 | Better fit |
| Detail 4 | `d4` | 30 | Clients who value the work |
| Stage 5 | `n5` | 18 | – |
| Detail 5 | `d5` | 30 | – |
| Line under | `line` | 70 | Every turn gets easier. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-151",
  "values": {
    "title": "Why good clients bring more",
    "core": "Happy clients",
    "n1": "Great work",
    "d1": "Delivered as agreed",
    "n2": "Reviews",
    "d2": "They tell two friends",
    "n3": "New enquiries",
    "d3": "Warmer, from referrals",
    "n4": "Better fit",
    "d4": "Clients who value the work",
    "line": "Every turn gets easier."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-151', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-151.png' });
```
