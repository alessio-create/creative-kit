# Step with a picture

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · **Carousel slides**

[← Sound familiar?](CS-008-sound-familiar.md) · [Question, answer next →](CS-010-question-answer-next.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CS-009.png" alt="Step with a picture, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CS-009-9x16.png" alt="Step with a picture, 9:16" width="100%"></td>
</tr></table>

**CS-009** · Teach · carousel slide · evidence B

A step title, a screenshot or photo and a caption. Use it for each step of a how-to carousel.

> **Must be real:** your own screenshot or photo, client data blurred; the step number is `point`

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●● strong |
| Pinterest | ●●○ good |

Steps you can see make how-tos work on Instagram, LinkedIn and TikTok photo mode; a single step is lost in a Story.

Sources: [1](https://www.oktopost.com/blog/linkedin-carousel-pdf-best-practices/) · [2](https://business.linkedin.com/advertise/ads/sponsored-content/carousel-ads/tips)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Small line | `kicker` | 20 | Step |
| Step title * | `title` | 60 | Put the price on the first screen |
| Screenshot or photo | `picture` | picture | – |
| Caption | `caption` | 110 | Clients look for it first. Don’t make them scroll. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CS-009",
  "values": {
    "kicker": "Step",
    "title": "Put the price on the first screen",
    "caption": "Clients look for it first. Don’t make them scroll."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CS-009', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CS-009.png' });
```
