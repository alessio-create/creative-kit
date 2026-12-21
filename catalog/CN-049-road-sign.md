# Road sign

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Whiteboard](CN-048-whiteboard.md) · [Loading bar →](CN-050-loading-bar.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-049.png" alt="Road sign, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-049-9x16.png" alt="Road sign, 9:16" width="100%"></td>
</tr></table>

**CN-049** · Attention · single image · evidence B

A road sign with a word and a top line. Use it to signal a direction, a stop or a turning point.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

One sign reads in a glance, which suits full-screen Stories; there is little on it to save on Pinterest.

Sources: [1](https://runneth.com/library/formats/sign)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Top line * | `top` | 22 | Warning |
| Sign * | `sign` | 60 | Website under construction. For three years. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-049",
  "values": {
    "top": "Warning",
    "sign": "Website under construction. For three years."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-049', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-049.png' });
```
