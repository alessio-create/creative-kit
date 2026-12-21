# How it works, in a line

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Two plans](CN-063-two-plans.md) · [Link card →](CN-065-link-card.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-064.png" alt="How it works, in a line, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-064-9x16.png" alt="How it works, in a line, 9:16" width="100%"></td>
</tr></table>

**CN-064** · Product · single image · evidence B

Three steps on one line under a title. Use it to explain your service in one glance.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●○ good |

Three short steps read in a glance in a Story; on TikTok a company process reads as an ad.

Sources: [1](https://runneth.com/library/formats/how-to)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 30 | How it works |
| Step 1 * | `s1` | 22 | You write to us |
| Step 2 * | `s2` | 22 | We call you |
| Step 3 * | `s3` | 22 | You start |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-064",
  "values": {
    "title": "How it works",
    "s1": "You write to us",
    "s2": "We call you",
    "s3": "You start"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-064', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-064.png' });
```
