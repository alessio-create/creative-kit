# Article excerpt

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← Comic strip](CN-139-comic-strip.md) · [Laurel award →](CN-141-laurel-award.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-140.png" alt="Article excerpt, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-140-9x16.png" alt="Article excerpt, 9:16" width="100%"></td>
</tr></table>

**CN-140** · Teach · single image · evidence B

Your article shown as a page with a title, a byline and the opening lines. Use it to send readers to a post you published.

> **Must be real:** your own published article, exact opening

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●● strong |

Article previews invite the click on LinkedIn and Pinterest, which both send traffic to websites; the opening lines are too small for a Story.

Sources: [1](https://runneth.com/library/formats/news-broadcast) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats) · [3](https://taylorsicard.com/blog/dtc-ad-formats-2026)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Site name * | `site` | 24 | Your studio journal |
| Category | `tag` | 16 | GUIDE |
| Article title * | `title` | 80 | How to write a quote a client can sign the same day |
| Author * | `byline` | 30 | By Alex Morgan |
| Date | `date` | 16 | [date] |
| First lines * | `lead` | 260 | Most quotes die in the inbox. Not because of the price, but because the client has to print, sign, scan and send them back. Every step is a reason to put it off until tomorrow, and tomorrow the competitor who made it easy has already started the work. |
| Article picture | `hero` | picture | – |
| Button | `button` | 26 | Read the full article |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-140",
  "values": {
    "site": "Your studio journal",
    "tag": "GUIDE",
    "title": "How to write a quote a client can sign the same day",
    "byline": "By Alex Morgan",
    "date": "[date]",
    "lead": "Most quotes die in the inbox. Not because of the price, but because the client has to print, sign, scan and send them back. Every step is a reason to put it off until tomorrow, and tomorrow the competitor who made it easy has already started the work.",
    "button": "Read the full article"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-140', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-140.png' });
```
