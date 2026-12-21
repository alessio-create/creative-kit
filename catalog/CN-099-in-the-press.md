# In the press

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← The team](CN-098-the-team.md) · [Three answers →](CN-100-three-answers.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-099.png" alt="In the press, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-099-9x16.png" alt="In the press, 9:16" width="100%"></td>
</tr></table>

**CN-099** · Trust · single image · evidence B

Three outlets that covered you. Use it when you have real press mentions.

> **Must be real:** only real mentions, with the link

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Press borrows trust from known outlets, which works on Facebook and LinkedIn; TikTok and Pinterest users do not respond to logos.

Sources: [1](https://runneth.com/library/formats/press) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Label * | `label` | 26 | As featured in |
| Outlet 1 * | `o1` | 24 | Publication name |
| Outlet 2 | `o2` | 24 | Publication name |
| Outlet 3 | `o3` | 24 | Publication name |
| Line | `line` | 60 | Read the articles on our website. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-099",
  "values": {
    "label": "As featured in",
    "o1": "Publication name",
    "o2": "Publication name",
    "o3": "Publication name",
    "line": "Read the articles on our website."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-099', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-099.png' });
```
