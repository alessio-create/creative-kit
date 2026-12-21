# Save and send

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · **Carousel slides**

[← Recap](CS-014-recap.md) · [Quiz question →](CS-016-quiz-question.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CS-015.png" alt="Save and send, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CS-015-9x16.png" alt="Save and send, 9:16" width="100%"></td>
</tr></table>

**CS-015** · Attention · carousel slide · evidence B

A closing slide that asks people to save, send to a named person and follow. Use it as the useful ask at the end of a carousel.

> **Must be real:** a useful ask, never a reward for sharing (engagement bait)

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●○○ weak |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Sends and saves drive Instagram reach, so a specific ask fits there; Facebook demotes share requests as engagement bait, and Stories and Pins have no carousel to close.

Sources: [1](https://www.socialmediatoday.com/news/instagram-shares-algorithm-insights-2025/738034/) · [2](https://www.socialinsider.io/blog/linkedin-carousel/)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 50 | Found this useful? |
| Save line | `save` | 50 | Save it for your next quote |
| Send line | `send` | 50 | Send it to a friend who freelances |
| Follow line | `follow` | 50 | Follow for one tip a week |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CS-015",
  "values": {
    "title": "Found this useful?",
    "save": "Save it for your next quote",
    "send": "Send it to a friend who freelances",
    "follow": "Follow for one tip a week"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CS-015', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CS-015.png' });
```
