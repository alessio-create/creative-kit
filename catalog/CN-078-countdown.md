# Countdown

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Where we stand](CN-077-where-we-stand.md) · [Bundle →](CN-079-bundle.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-078.png" alt="Countdown, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-078-9x16.png" alt="Countdown, 9:16" width="100%"></td>
</tr></table>

**CN-078** · Offer · single image · evidence B

Days, hours and minutes to a real closing date. Use it for the last days of an offer or an enrolment.

> **Must be real:** only with a real closing date

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●● strong |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Countdowns fit Stories, gone in a day, and Facebook offer ads; Pins resurface for months, long after the date.

Sources: [1](https://runneth.com/library/formats/countdown)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Label * | `label` | 30 | Sign-ups close in |
| Days * | `d` | 3 | — |
| Hours * | `h` | 3 | — |
| Minutes * | `m` | 3 | — |
| Line | `line` | 70 | Then we start again with the next group. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-078",
  "values": {
    "label": "Sign-ups close in",
    "d": "—",
    "h": "—",
    "m": "—",
    "line": "Then we start again with the next group."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-078', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-078.png' });
```
