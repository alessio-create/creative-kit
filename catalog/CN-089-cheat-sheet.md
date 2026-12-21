# Cheat sheet

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← Tip](CN-088-tip.md) · [Formula →](CN-090-formula.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-089.png" alt="Cheat sheet, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-089-9x16.png" alt="Cheat sheet, 9:16" width="100%"></td>
</tr></table>

**CN-089** · Teach · single image · evidence B

Four terms and their meanings on one sheet. Use it for a glossary or reference people keep.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●● strong |

Reference sheets are what people save on Pinterest and Instagram; eight text blocks are unreadable in a Story.

Sources: [1](https://runneth.com/library/formats/educational) · [2](https://runneth.com/library/formats/infographic)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 40 | Quote words, explained |
| Word 1 * | `t1` | 16 | Deposit |
| Meaning 1 * | `d1` | 44 | What you pay to get started |
| Word 2 * | `t2` | 16 | Balance |
| Meaning 2 * | `d2` | 44 | What you pay on delivery |
| Word 3 | `t3` | 16 | Validity |
| Meaning 3 | `d3` | 44 | How long the price holds |
| Word 4 | `t4` | 16 | Revisions |
| Meaning 4 | `d4` | 44 | How many changes are included |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-089",
  "values": {
    "title": "Quote words, explained",
    "t1": "Deposit",
    "d1": "What you pay to get started",
    "t2": "Balance",
    "d2": "What you pay on delivery",
    "t3": "Validity",
    "d3": "How long the price holds",
    "t4": "Revisions",
    "d4": "How many changes are included"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-089', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-089.png' });
```
