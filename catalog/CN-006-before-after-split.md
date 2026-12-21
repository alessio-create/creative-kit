# Before / after split

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · **Contrast** · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Notification stack](CN-005-notification-stack.md) · [Crossed-out list →](CN-007-crossed-out-list.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-006.png" alt="Before / after split, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-006-9x16.png" alt="Before / after split, 9:16" width="100%"></td>
</tr></table>

**CN-006** · Contrast · single image · evidence B

Two halves, how things were and how they are now, each with a label. Use it to make a change visible rather than claimed.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●○ good |

This-vs-that comparisons are a core static format in Meta feeds; in 9:16 the two halves shrink, and on LinkedIn and TikTok it is solid but not special.

Sources: [1](https://runneth.com/library/formats/before-and-after) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats) · [3](https://alexcooper.beehiiv.com/p/7-rules-for-high-converting-static-ads)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Before label * | `beforeLabel` | 12 | BEFORE |
| Before * | `before` | 40 | Spreadsheets, chats and sticky notes. |
| After label * | `afterLabel` | 12 | AFTER |
| After * | `after` | 40 | One single screen. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-006",
  "values": {
    "beforeLabel": "BEFORE",
    "before": "Spreadsheets, chats and sticky notes.",
    "afterLabel": "AFTER",
    "after": "One single screen."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-006', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-006.png' });
```
