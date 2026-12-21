# Free trial

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Places left](CN-081-places-left.md) · [What is inside →](CN-083-what-is-inside.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-082.png" alt="Free trial, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-082-9x16.png" alt="Free trial, 9:16" width="100%"></td>
</tr></table>

**CN-082** · Offer · single image · evidence C

A label, a title, three lines on what the trial includes and a button. Use it to promote a real free trial.

> **Must be real:** say only what your trial really includes

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Trials suit software buyers in Meta and LinkedIn ads; on TikTok and Pinterest a trial banner reads as an interruption.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Label * | `label` | 24 | Free trial |
| Title * | `title` | 60 | Try it with your real clients. |
| Line 1 | `l1` | 34 | No card required |
| Line 2 | `l2` | 34 | Cancel anytime |
| Line 3 | `l3` | 34 | Your data stays yours |
| Button * | `cta` | 22 | Start your trial |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-082",
  "values": {
    "label": "Free trial",
    "title": "Try it with your real clients.",
    "l1": "No card required",
    "l2": "Cancel anytime",
    "l3": "Your data stays yours",
    "cta": "Start your trial"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-082', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-082.png' });
```
