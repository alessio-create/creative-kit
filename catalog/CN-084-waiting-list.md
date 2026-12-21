# Waiting list

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← What is inside](CN-083-what-is-inside.md) · [Free guide →](CN-085-free-guide.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-084.png" alt="Waiting list, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-084-9x16.png" alt="Waiting list, 9:16" width="100%"></td>
</tr></table>

**CN-084** · Offer · single image · evidence C

A form field and a button to join a waiting list. Use it before a launch to collect interest.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Pre-launch sign-ups fit Stories with a link sticker; Pinterest is for things people can act on now.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Label * | `label` | 24 | Waiting list |
| Title * | `title` | 80 | We open to a few at a time. Want to be first in line? |
| In the field * | `field` | 28 | you@email.com |
| Button * | `button` | 16 | Notify me |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-084",
  "values": {
    "label": "Waiting list",
    "title": "We open to a few at a time. Want to be first in line?",
    "field": "you@email.com",
    "button": "Notify me"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-084', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-084.png' });
```
