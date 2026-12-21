# Flat lay

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Unboxing](CN-169-unboxing.md) · [Sign on a stick →](CN-171-sign-on-a-stick.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-170.png" alt="Flat lay, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-170-9x16.png" alt="Flat lay, 9:16" width="100%"></td>
</tr></table>

**CN-170** · Product · single image · evidence B

A photo from above of up to five items, each with a detail. Use it to show a kit, a routine or what you use.

> **Must be real:** items you really use or sell; prices current

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●○○ weak |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●● strong |

Flat lays are a classic Instagram and Pinterest look, where people save kits and routines; five labels are small for a Story and off key on LinkedIn.

Sources: [1](https://runneth.com/library/formats/flatlay)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 50 | What’s on my desk this month |
| Item 1 * | `i1` | 22 | Dot-grid notebook |
| Detail 1 | `p1` | 14 | € [price] |
| Item 2 * | `i2` | 22 | Stoneware mug |
| Detail 2 | `p2` | 14 | € [price] |
| Item 3 * | `i3` | 22 | Phone stand |
| Detail 3 | `p3` | 14 | € [price] |
| Item 4 | `i4` | 22 | Fineliner pen |
| Detail 4 | `p4` | 14 | € [price] |
| Item 5 | `i5` | 22 | Desk plant |
| Detail 5 | `p5` | 14 | free cutting |
| Flat lay photo, from above | `photo` | picture | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-170",
  "values": {
    "title": "What’s on my desk this month",
    "i1": "Dot-grid notebook",
    "p1": "€ [price]",
    "i2": "Stoneware mug",
    "p2": "€ [price]",
    "i3": "Phone stand",
    "p3": "€ [price]",
    "i4": "Fineliner pen",
    "p4": "€ [price]",
    "i5": "Desk plant",
    "p5": "free cutting"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-170', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-170.png' });
```
