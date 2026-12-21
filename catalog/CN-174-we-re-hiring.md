# We’re hiring

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← How-to card](CN-173-how-to-card.md) · [Milestone →](CN-175-milestone.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-174.png" alt="We’re hiring, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-174-9x16.png" alt="We’re hiring, 9:16" width="100%"></td>
</tr></table>

**CN-174** · Trust · single image · evidence C

A role, its details, three things you will do, and how to apply. Use it for a real opening, with the pay range stated.

> **Must be real:** a real opening; pay range stated (EU Pay Transparency Directive 2023/970, art. 5)

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Job posts belong on LinkedIn, where people look for work; Pinterest users do not search there for jobs.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Chip | `chip` | 20 | We’re hiring |
| Role * | `role` | 40 | Junior designer |
| Details, split by ; * | `meta` | 60 | Remote;Full-time;€ [salary range] |
| You’ll 1 * | `y1` | 50 | Design quotes clients want to sign |
| You’ll 2 | `y2` | 50 | Work with a team of [n] |
| You’ll 3 | `y3` | 50 | Sit in on real client calls |
| Tag on the chair | `seat` | 14 | Your seat? |
| How to apply * | `apply` | 60 | Apply by [date] · link in bio |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-174",
  "values": {
    "chip": "We’re hiring",
    "role": "Junior designer",
    "meta": "Remote;Full-time;€ [salary range]",
    "y1": "Design quotes clients want to sign",
    "y2": "Work with a team of [n]",
    "y3": "Sit in on real client calls",
    "seat": "Your seat?",
    "apply": "Apply by [date] · link in bio"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-174', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-174.png' });
```
