# Three steps

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Checklist](CN-010-checklist.md) · [Dictionary entry →](CN-012-dictionary-entry.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-011.png" alt="Three steps, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-011-9x16.png" alt="Three steps, 9:16" width="100%"></td>
</tr></table>

**CN-011** · Product · single image · evidence B

A headline and three numbered steps. Use it to show how simple your process is, from first contact to result.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●○ good |

Process clarity is what service buyers on LinkedIn look for; on TikTok a company process reads as an ad.

Sources: [1](https://runneth.com/library/formats/how-to)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Headline * | `headline` | 40 | How it works |
| Step one * | `one` | 30 | Book a call |
| Step two * | `two` | 30 | Get the proposal |
| Step three * | `three` | 30 | We start within a week |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-011",
  "values": {
    "headline": "How it works",
    "one": "Book a call",
    "two": "Get the proposal",
    "three": "We start within a week"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-011', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-011.png' });
```
