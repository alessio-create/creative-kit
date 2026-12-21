# What is new

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Invitation to a call](CN-066-invitation-to-a-call.md) · [What is coming →](CN-068-what-is-coming.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-067.png" alt="What is new, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-067-9x16.png" alt="What is new, 9:16" width="100%"></td>
</tr></table>

**CN-067** · Product · single image · evidence C

A date and three new things. Use it for a product update or a changelog.

> **Must be real:** for product updates

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●○○ weak |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Product news suits LinkedIn’s work audience and existing customers; updates go stale on Pinterest and bore TikTok.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| When * | `tag` | 30 | New in November |
| New 1 * | `n1` | 50 | Quotes you can sign by phone |
| New 2 | `n2` | 50 | Reminders that send themselves |
| New 3 | `n3` | 50 | One-click export |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-067",
  "values": {
    "tag": "New in November",
    "n1": "Quotes you can sign by phone",
    "n2": "Reminders that send themselves",
    "n3": "One-click export"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-067', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-067.png' });
```
