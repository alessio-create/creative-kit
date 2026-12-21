# Spreadsheet

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Front page](CN-105-front-page.md) · [Out of office →](CN-107-out-of-office.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-106.png" alt="Spreadsheet, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-106-9x16.png" alt="Spreadsheet, 9:16" width="100%"></td>
</tr></table>

**CN-106** · Attention · single image · evidence C

A spreadsheet cell with a formula and a result. Use it for office humour or to show a calculation.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Spreadsheets are shared office language, so they land on LinkedIn; Pinterest users do not save jokes about Excel.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Formula * | `cell` | 50 | =IF(replies_fast, "signs", "vanishes") |
| In the cell * | `result` | 12 | signs |
| Line under * | `line` | 60 | You already know the formula. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-106",
  "values": {
    "cell": "=IF(replies_fast, \"signs\", \"vanishes\")",
    "result": "signs",
    "line": "You already know the formula."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-106', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-106.png' });
```
