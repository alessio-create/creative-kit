# Note on the phone

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Was, now](CN-041-was-now.md) · [Post on the feed →](CN-043-post-on-the-feed.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-042.png" alt="Note on the phone, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-042-9x16.png" alt="Note on the phone, 9:16" width="100%"></td>
</tr></table>

**CN-042** · Attention · single image · evidence B

A phone note with a title and three lines. Use it for a list or confession that should feel like it was not designed.

> **Must be real:** looks like a note, not an ad

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●● strong |
| Pinterest | ●○○ weak |

The notes-app look reads as a post, not an ad, on Instagram, Stories and TikTok; Pinterest users want polished ideas to save.

Sources: [1](https://runneth.com/library/formats/notes-app) · [2](https://marketingexamples.com/ads/ugly)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 40 | Things a client won’t tell you |
| Line 1 * | `l1` | 52 | They asked for three quotes. |
| Line 2 | `l2` | 52 | They pick whoever replies first. |
| Line 3 | `l3` | 52 | Price comes second. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-042",
  "values": {
    "title": "Things a client won’t tell you",
    "l1": "They asked for three quotes.",
    "l2": "They pick whoever replies first.",
    "l3": "Price comes second."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-042', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-042.png' });
```
