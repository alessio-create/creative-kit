# Decision tree

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← Part of the whole](CN-153-part-of-the-whole.md) · [Hub and spokes →](CN-155-hub-and-spokes.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-154.png" alt="Decision tree, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-154-9x16.png" alt="Decision tree, 9:16" width="100%"></td>
</tr></table>

**CN-154** · Teach · single image · evidence B

Two levels of yes-or-no questions leading to four outcomes. Use it to give readers a path for their own case.

> **Must be real:** two levels; an empty follow-up question sends its branch straight to one outcome

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●● strong |

A decision path is advice people save on Instagram and Pinterest and use at work from LinkedIn; seven boxes are too many for a Story.

Sources: [1](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title | `title` | 40 | Should you lower the price? |
| First question * | `q` | 60 | Did they ask for a lower price? |
| If yes, ask | `qy` | 50 | Is their budget fixed? |
| If no, ask | `qn` | 50 | Have they gone quiet? |
| Yes, then yes * | `yy` | 40 | Cut scope, not price |
| Yes, then no | `yn` | 40 | Hold the price |
| No, then yes | `ny` | 40 | Follow up once |
| No, then no * | `nn` | 40 | Wait for their reply |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-154",
  "values": {
    "title": "Should you lower the price?",
    "q": "Did they ask for a lower price?",
    "qy": "Is their budget fixed?",
    "qn": "Have they gone quiet?",
    "yy": "Cut scope, not price",
    "yn": "Hold the price",
    "ny": "Follow up once",
    "nn": "Wait for their reply"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-154', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-154.png' });
```
