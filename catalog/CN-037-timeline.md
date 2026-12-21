# Timeline

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Voucher](CN-036-voucher.md) · [Us and the others →](CN-038-us-and-the-others.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-037.png" alt="Timeline, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-037-9x16.png" alt="Timeline, 9:16" width="100%"></td>
</tr></table>

**CN-037** · Product · single image · evidence B

Four dated steps on a line. Use it to show a project plan, a history or what happens after someone signs up.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●○ good |

Plans and histories suit LinkedIn’s work context; four dated steps are too dense for a Story and dry for TikTok.

Sources: [1](https://runneth.com/library/formats/infographic)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Headline * | `headline` | 40 | Your site, in four steps |
| When * | `d1` | 12 | Day 1 |
| What happens * | `t1` | 34 | Kickoff call and materials |
| When * | `d2` | 12 | Week 1 |
| What happens * | `t2` | 34 | Structure and first drafts |
| When * | `d3` | 12 | Week 3 |
| What happens * | `t3` | 34 | Build and revisions |
| When * | `d4` | 12 | Month 1 |
| What happens * | `t4` | 34 | Live, with a month of support |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-037",
  "values": {
    "headline": "Your site, in four steps",
    "d1": "Day 1",
    "t1": "Kickoff call and materials",
    "d2": "Week 1",
    "t2": "Structure and first drafts",
    "d3": "Week 3",
    "t3": "Build and revisions",
    "d4": "Month 1",
    "t4": "Live, with a month of support"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-037', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-037.png' });
```
