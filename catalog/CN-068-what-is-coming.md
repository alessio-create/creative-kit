# What is coming

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← What is new](CN-067-what-is-new.md) · [Works with what you use →](CN-069-works-with-what-you-use.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-068.png" alt="What is coming, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-068-9x16.png" alt="What is coming, 9:16" width="100%"></td>
</tr></table>

**CN-068** · Product · single image · evidence C

Now, soon and later on a simple roadmap. Use it to share plans and build anticipation.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●○○ weak |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Roadmaps interest customers and buyers on LinkedIn; they go stale on Pinterest and bore TikTok.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 30 | What’s coming |
| Now * | `now` | 40 | Sign from your phone |
| Soon * | `next` | 40 | Payments |
| Later * | `later` | 40 | Team app |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-068",
  "values": {
    "title": "What’s coming",
    "now": "Sign from your phone",
    "next": "Payments",
    "later": "Team app"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-068', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-068.png' });
```
