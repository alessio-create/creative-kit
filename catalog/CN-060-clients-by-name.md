# Clients by name

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Who answers you](CN-059-who-answers-you.md) · [Certificate →](CN-061-certificate.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-060.png" alt="Clients by name, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-060-9x16.png" alt="Clients by name, 9:16" width="100%"></td>
</tr></table>

**CN-060** · Trust · single image · evidence B

Six client names under a title. Use it when clients agreed to be named and their names mean something to your audience.

> **Must be real:** only clients who agreed

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●○○ weak |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Recognised clients are the proof B2B buyers look for on LinkedIn; a list of names has no native fit on TikTok or Pinterest.

Sources: [1](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 34 | They work with us |
| Client 1 * | `c1` | 26 | Client name 1 |
| Client 2 | `c2` | 26 | Client name 2 |
| Client 3 | `c3` | 26 | Client name 3 |
| Client 4 | `c4` | 26 | Client name 4 |
| Client 5 | `c5` | 26 | – |
| Client 6 | `c6` | 26 | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-060",
  "values": {
    "title": "They work with us",
    "c1": "Client name 1",
    "c2": "Client name 2",
    "c3": "Client name 3",
    "c4": "Client name 4"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-060', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-060.png' });
```
