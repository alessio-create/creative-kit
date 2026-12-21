# Loading bar

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Road sign](CN-049-road-sign.md) · [Error dialog →](CN-051-error-dialog.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-050.png" alt="Loading bar, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-050-9x16.png" alt="Loading bar, 9:16" width="100%"></td>
</tr></table>

**CN-050** · Attention · single image · evidence B

A loading bar with what is loading and a line for the meantime. Use it for a teaser, a launch build-up or a joke about waiting.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Teasers suit Stories, seen in sequence and gone in a day; Pins live for months, so a teaser has no lasting value there.

Sources: [1](https://runneth.com/library/formats/ui-mockup)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| What is loading * | `label` | 40 | Loading your quote… |
| Meanwhile * | `line` | 70 | The client already wrote to someone else. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-050",
  "values": {
    "label": "Loading your quote…",
    "line": "The client already wrote to someone else."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-050', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-050.png' });
```
