# Sign on a stick

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Flat lay](CN-170-flat-lay.md) · [Word behind the product →](CN-172-word-behind-the-product.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-171.png" alt="Sign on a stick, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-171-9x16.png" alt="Sign on a stick, 9:16" width="100%"></td>
</tr></table>

**CN-171** · Attention · single image · evidence B

A hand-held sign with a short claim over a photo. Use it for one provable claim that should feel like a protest or a street poster.

> **Must be real:** one claim you can prove; a photo of a real person holding it beats the drawing

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

One short sign reads in a glance in feed and Stories; Pinterest searchers want ideas, not slogans.

Sources: [1](https://runneth.com/library/formats/sign)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Sign, *marked words* * | `sign` | 70 | We reply to every enquiry *within 2 hours*. |
| Line under | `line` | 60 | Even on Fridays. Try us. |
| Photo behind | `photo` | picture | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-171",
  "values": {
    "sign": "We reply to every enquiry *within 2 hours*.",
    "line": "Even on Fridays. Try us."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-171', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-171.png' });
```
