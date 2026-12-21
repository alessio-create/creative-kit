# Low-star review, answered

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Press quote](CN-128-press-quote.md) · [Order summary →](CN-130-order-summary.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-129.png" alt="Low-star review, answered, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-129-9x16.png" alt="Low-star review, answered, 9:16" width="100%"></td>
</tr></table>

**CN-129** · Trust · single image · evidence B

A real low-star review, word for word, with your reply and what you changed. Use it to build credibility with sceptical buyers.

> **Must be real:** a real public review, verbatim, and a real change

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●● strong |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

An honest “anti-ad” disrupts the feed and builds trust with cold Facebook audiences; a review plus a reply is too much text for Stories.

Sources: [1](https://www.admetrics.io/post/five-static-ad-formats-outperforming-video-in-2026) · [2](https://runneth.com/library/formats/review)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Stars given (1-5) * | `stars` | 1 | 2 |
| The review, verbatim * | `review` | 150 | [The review, word for word.] |
| Reviewer * | `reviewer` | 30 | First name, initial |
| Where it was left * | `where` | 24 | Review on our shop |
| Your answer * | `answer` | 120 | You were right: the sizing ran small. |
| What changed | `changed` | 70 | We re-cut the pattern and the size guide now says so. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-129",
  "values": {
    "stars": "2",
    "review": "[The review, word for word.]",
    "reviewer": "First name, initial",
    "where": "Review on our shop",
    "answer": "You were right: the sizing ran small.",
    "changed": "We re-cut the pattern and the size guide now says so."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-129', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-129.png' });
```
