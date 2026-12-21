# Pros and cons

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · **Carousel slides**

[← FAQ slide](CS-019-faq-slide.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CS-020.png" alt="Pros and cons, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CS-020-9x16.png" alt="Pros and cons, 9:16" width="100%"></td>
</tr></table>

**CS-020** · Teach · carousel slide · evidence B

An honest review slide: what you tested, a score, pros, cons and a verdict. Use it in a review or comparison carousel.

> **Must be real:** your own honest test; say if a brand paid or gave you the item

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●● strong |
| Pinterest | ●●○ good |

Honest reviews are trusted on Instagram and native on TikTok; pros and cons lists are too dense for a Story.

Sources: [1](https://runneth.com/library/formats/review)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Small line | `kicker` | 20 | Tested for a month |
| What you reviewed * | `name` | 30 | Signable quote links |
| Score out of 5 * | `score` | 3 | 4 |
| Picture of it | `photo` | picture | – |
| Pros, split by ; * | `pros` | 120 | Clients sign from the phone;You see when it’s opened;No printing, no scanning |
| Cons, split by ; * | `cons` | 120 | Some clients still want a PDF;A monthly cost |
| Verdict * | `verdict` | 70 | Worth it if you send more than [n] quotes a month. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CS-020",
  "values": {
    "kicker": "Tested for a month",
    "name": "Signable quote links",
    "score": "4",
    "pros": "Clients sign from the phone;You see when it’s opened;No printing, no scanning",
    "cons": "Some clients still want a PDF;A monthly cost",
    "verdict": "Worth it if you send more than [n] quotes a month."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CS-020', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CS-020.png' });
```
