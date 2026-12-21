# Funnel

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← Scratch card](CN-149-scratch-card.md) · [Cycle →](CN-151-cycle.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-150.png" alt="Funnel, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-150-9x16.png" alt="Funnel, 9:16" width="100%"></td>
</tr></table>

**CN-150** · Teach · single image · evidence B

Stages narrowing with values, one band marked. Use it to show where people drop off in a process.

> **Must be real:** values from your own data, period stated; no values, no numbers

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●○ good |

A funnel is standard business language for LinkedIn’s marketers and managers; five stages and values shrink too far in 9:16.

Sources: [1](https://www.hubspot.com/flywheel) · [2](https://runneth.com/library/formats/infographic)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 50 | Where enquiries get lost |
| Stage 1 * | `s1` | 20 | Visits |
| Value 1 | `v1` | 8 | [number] |
| Stage 2 * | `s2` | 20 | Enquiries |
| Value 2 | `v2` | 8 | [number] |
| Stage 3 * | `s3` | 20 | Calls |
| Value 3 | `v3` | 8 | [number] |
| Stage 4 | `s4` | 20 | Quotes |
| Value 4 | `v4` | 8 | [number] |
| Stage 5 | `s5` | 20 | Signed |
| Value 5 | `v5` | 8 | [number] |
| Band to mark | `highlight` | 1 | 3 |
| Line under | `line` | 70 | Most are lost between the call and the quote. |
| Source | `source` | 60 | Source: your CRM, [month, year] |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-150",
  "values": {
    "title": "Where enquiries get lost",
    "s1": "Visits",
    "v1": "[number]",
    "s2": "Enquiries",
    "v2": "[number]",
    "s3": "Calls",
    "v3": "[number]",
    "s4": "Quotes",
    "v4": "[number]",
    "s5": "Signed",
    "v5": "[number]",
    "highlight": "3",
    "line": "Most are lost between the call and the quote.",
    "source": "Source: your CRM, [month, year]"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-150', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-150.png' });
```
