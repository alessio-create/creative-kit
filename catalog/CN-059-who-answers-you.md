# Who answers you

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Guarantee seal](CN-058-guarantee-seal.md) · [Clients by name →](CN-060-clients-by-name.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-059.png" alt="Who answers you, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-059-9x16.png" alt="Who answers you, 9:16" width="100%"></td>
</tr></table>

**CN-059** · Trust · single image · evidence C

Three people with what each one does for the client. Use it to show there are real people behind a service.

> **Must be real:** real people

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Named people build trust in a service sold on LinkedIn; three names and roles are too small for Stories.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 30 | Who answers you |
| Person 1 * | `p1` | 20 | Alex |
| Does * | `r1` | 24 | Quotes |
| Person 2 | `p2` | 20 | Sam |
| Does | `r2` | 24 | Delivery |
| Person 3 | `p3` | 20 | Jordan |
| Does | `r3` | 24 | Support |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-059",
  "values": {
    "title": "Who answers you",
    "p1": "Alex",
    "r1": "Quotes",
    "p2": "Sam",
    "r2": "Delivery",
    "p3": "Jordan",
    "r3": "Support"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-059', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-059.png' });
```
