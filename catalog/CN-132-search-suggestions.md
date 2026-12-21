# Search suggestions

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Annotated screenshot](CN-131-annotated-screenshot.md) · [Incoming call →](CN-133-incoming-call.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-132.png" alt="Search suggestions, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-132-9x16.png" alt="Search suggestions, 9:16" width="100%"></td>
</tr></table>

**CN-132** · Attention · single image · evidence B

A search box with autocomplete suggestions, one highlighted. Use it to show what your audience is really asking.

> **Must be real:** real searches, or say it is an illustration

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Everyone knows the autocomplete moment, and it reads best phone-sized; Pinterest is itself a search engine, so a mock search adds little.

Sources: [1](https://runneth.com/library/formats/native-search) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| What they type * | `typed` | 30 | why do my plants keep |
| Suggestion 1 * | `s1` | 40 | why do my plants keep dying |
| Suggestion 2 | `s2` | 40 | why do my plants keep drooping |
| Highlighted suggestion * | `punch` | 40 | why do my plants keep dying indoors |
| Headline * | `headline` | 60 | Usually it’s the light, not you. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-132",
  "values": {
    "typed": "why do my plants keep",
    "s1": "why do my plants keep dying",
    "s2": "why do my plants keep drooping",
    "punch": "why do my plants keep dying indoors",
    "headline": "Usually it’s the light, not you."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-132', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-132.png' });
```
