# Objection comment, answered

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Photo with story captions](CN-126-photo-with-story-captions.md) · [Press quote →](CN-128-press-quote.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-127.png" alt="Objection comment, answered, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-127-9x16.png" alt="Objection comment, answered, 9:16" width="100%"></td>
</tr></table>

**CN-127** · Trust · single image · evidence B

A real comment quoted on screen with your answer and proof. Use it to turn a common objection into a reason to buy.

> **Must be real:** a real comment, quoted exactly

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●● strong |
| Pinterest | ●○○ weak |

Comment replies are native on TikTok and Instagram and work as Meta ads; Pinterest has no comment culture to borrow from.

Sources: [1](https://runneth.com/library/formats/comment-response) · [2](https://runneth.com/library/talk/the-30-ad-formats-every-top-brand-is-stealing-in-2025/)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Who commented * | `commenter` | 24 | A follower |
| The comment * | `comment` | 110 | Looks nice, but will it last more than a season? |
| Your answer, *marked* * | `answer` | 70 | Fair question. *Here’s what’s inside the seam.* |
| More | `detail` | 140 | Double stitching and a replaceable zip, shown below. |
| Proof picture | `proof` | picture | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-127",
  "values": {
    "commenter": "A follower",
    "comment": "Looks nice, but will it last more than a season?",
    "answer": "Fair question. *Here’s what’s inside the seam.*",
    "detail": "Double stitching and a replaceable zip, shown below."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-127', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-127.png' });
```
