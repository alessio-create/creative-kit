# Tip

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← Bring a colleague](CN-087-bring-a-colleague.md) · [Cheat sheet →](CN-089-cheat-sheet.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-088.png" alt="Tip, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-088-9x16.png" alt="Tip, 9:16" width="100%"></td>
</tr></table>

**CN-088** · Teach · single image · evidence B

A label, one tip and why it works. Use it for one quick piece of advice.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●● strong |

One useful tip is what people save on Instagram and Pinterest and read on LinkedIn; good but less distinctive in Stories and on TikTok.

Sources: [1](https://runneth.com/library/formats/educational) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Label * | `label` | 20 | Tip |
| The tip * | `tip` | 70 | Put the price on the first screen. |
| Why | `why` | 90 | If they can’t find it, they don’t ask. They leave. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-088",
  "values": {
    "label": "Tip",
    "tip": "Put the price on the first screen.",
    "why": "If they can’t find it, they don’t ask. They leave."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-088', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-088.png' });
```
