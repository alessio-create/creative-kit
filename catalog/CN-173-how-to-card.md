# How-to card

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← Word behind the product](CN-172-word-behind-the-product.md) · [We’re hiring →](CN-174-we-re-hiring.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-173.png" alt="How-to card, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-173-9x16.png" alt="How-to card, 9:16" width="100%"></td>
</tr></table>

**CN-173** · Teach · single image · evidence B

A how-to with time, level, what you need, five steps and a result photo. Use it for a tested method people can follow.

> **Must be real:** steps you have tested; time and level honest

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●● strong |

Actionable how-tos are what Pinterest and Instagram users save; five steps plus a list are too dense for a Story.

Sources: [1](https://runneth.com/library/formats/how-to) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 60 | How to write a quote in 20 minutes |
| Time | `time` | 12 | 20 min |
| Level | `level` | 12 | Easy |
| You need, split by ; | `need` | 90 | Your last quote;Your price list;The client’s brief;A timer |
| Step 1 * | `s1` | 60 | Write the price on the first line |
| Step 2 * | `s2` | 60 | List the scope in five lines or fewer |
| Step 3 * | `s3` | 60 | Add one end date, in bold |
| Step 4 | `s4` | 60 | Close with one yes-or-no question |
| Step 5 | `s5` | 60 | – |
| Result photo | `photo` | picture | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-173",
  "values": {
    "title": "How to write a quote in 20 minutes",
    "time": "20 min",
    "level": "Easy",
    "need": "Your last quote;Your price list;The client’s brief;A timer",
    "s1": "Write the price on the first line",
    "s2": "List the scope in five lines or fewer",
    "s3": "Add one end date, in bold",
    "s4": "Close with one yes-or-no question"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-173', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-173.png' });
```
