# Save this post

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← One step](CN-096-one-step.md) · [The team →](CN-098-the-team.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-097.png" alt="Save this post, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-097-9x16.png" alt="Save this post, 9:16" width="100%"></td>
</tr></table>

**CN-097** · Teach · single image · evidence B

A title, three points and a prompt to save. Use it for a compact list worth coming back to.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●● strong |

Saves are a ranking signal on Instagram and the strongest one on Pinterest; Stories vanish in a day, so a save prompt there is wasted.

Sources: [1](https://www.socialinsider.io/blog/linkedin-carousel/) · [2](https://www.socialmediatoday.com/news/instagram-shares-algorithm-insights-2025/738034/)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 24 | Remember this |
| Point 1 * | `p1` | 44 | Reply within a day. |
| Point 2 * | `p2` | 44 | Write down the price and the deadline. |
| Point 3 | `p3` | 44 | Follow up. Don’t wait. |
| Call to action | `cta` | 24 | Save this post |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-097",
  "values": {
    "title": "Remember this",
    "p1": "Reply within a day.",
    "p2": "Write down the price and the deadline.",
    "p3": "Follow up. Don’t wait.",
    "cta": "Save this post"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-097', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-097.png' });
```
