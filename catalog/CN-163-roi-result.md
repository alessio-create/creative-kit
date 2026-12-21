# ROI result

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Case study result](CN-162-case-study-result.md) · [Webinar with speakers →](CN-164-webinar-with-speakers.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-163.png" alt="ROI result, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-163-9x16.png" alt="ROI result, 9:16" width="100%"></td>
</tr></table>

**CN-163** · Offer · single image · evidence C

Example inputs, the result they give and the assumptions. Use it to promote a calculator or show the value of your offer.

> **Must be real:** inputs labelled as an example, the result follows from them, the saving backed by evidence

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●○○ weak |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

ROI framing speaks to B2B buyers on LinkedIn; inputs and assumptions are too dense for Stories and off key on TikTok and Pinterest.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 50 | What slow quotes cost a 5-person studio |
| Input 1 * | `i1` | 30 | Quotes a month |
| Value 1 * | `v1` | 12 | [number] |
| Input 2 * | `i2` | 30 | Hours per quote |
| Value 2 * | `v2` | 12 | [number] |
| Input 3 | `i3` | 30 | Hourly cost |
| Value 3 | `v3` | 12 | € [number] |
| Result label * | `resultLabel` | 30 | Hours back each year |
| Result * | `result` | 10 | [number] |
| Assumptions * | `assumptions` | 120 | Example inputs. Assumes [your assumption]. Your numbers will differ. |
| Button | `cta` | 24 | Run your numbers |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-163",
  "values": {
    "title": "What slow quotes cost a 5-person studio",
    "i1": "Quotes a month",
    "v1": "[number]",
    "i2": "Hours per quote",
    "v2": "[number]",
    "i3": "Hourly cost",
    "v3": "€ [number]",
    "resultLabel": "Hours back each year",
    "result": "[number]",
    "assumptions": "Example inputs. Assumes [your assumption]. Your numbers will differ.",
    "cta": "Run your numbers"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-163', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-163.png' });
```
