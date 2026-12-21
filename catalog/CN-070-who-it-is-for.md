# Who it is for

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Works with what you use](CN-069-works-with-what-you-use.md) · [Expectation, reality →](CN-071-expectation-reality.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-070.png" alt="Who it is for, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-070-9x16.png" alt="Who it is for, 9:16" width="100%"></td>
</tr></table>

**CN-070** · Product · single image · evidence C

Who it is for and three signs you are that person. Use it to qualify your audience so the right people respond.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Calling out the reader works in targeted Meta and LinkedIn ads; Pinterest searches start from ideas, not from self-diagnosis.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| For whom * | `who` | 40 | For anyone working solo |
| Sign 1 * | `p1` | 50 | You do everything yourself |
| Sign 2 | `p2` | 50 | Clients message at all hours |
| Sign 3 | `p3` | 50 | Invoices wait until evening |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-070",
  "values": {
    "who": "For anyone working solo",
    "p1": "You do everything yourself",
    "p2": "Clients message at all hours",
    "p3": "Invoices wait until evening"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-070', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-070.png' });
```
