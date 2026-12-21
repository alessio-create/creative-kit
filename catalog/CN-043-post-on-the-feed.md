# Post on the feed

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Note on the phone](CN-042-note-on-the-phone.md) · [Stop doing this →](CN-044-stop-doing-this.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-043.png" alt="Post on the feed, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-043-9x16.png" alt="Post on the feed, 9:16" width="100%"></td>
</tr></table>

**CN-043** · Attention · single image · evidence B

Your own text post shown as a social post with name and handle. Use it to turn an opinion into an image.

> **Must be real:** an opinion of yours, not a client’s

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Screenshot-style opinions travel well on Instagram and LinkedIn; Pinterest has no use for social chatter.

Sources: [1](https://runneth.com/library/formats/social-media-mockup)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Name * | `name` | 28 | Alex Morgan |
| Handle | `handle` | 28 | @alexmorgan |
| Post * | `post` | 150 | A quote without an expiry date isn’t a quote. It’s a hope. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-043",
  "values": {
    "name": "Alex Morgan",
    "handle": "@alexmorgan",
    "post": "A quote without an expiry date isn’t a quote. It’s a hope."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-043', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-043.png' });
```
