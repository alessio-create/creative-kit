# Certificate

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Clients by name](CN-060-clients-by-name.md) · [One feature, shown →](CN-062-one-feature-shown.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-061.png" alt="Certificate, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-061-9x16.png" alt="Certificate, 9:16" width="100%"></td>
</tr></table>

**CN-061** · Trust · single image · evidence B

A certificate with what it is, who issued it and the year. Use it to show a real qualification or accreditation.

> **Must be real:** only real ones

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●○○ weak |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Credentials matter most to LinkedIn’s professional audience; a certificate is neither entertainment for TikTok nor an idea to save on Pinterest.

Sources: [1](https://runneth.com/library/formats/certification-badge)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Label * | `label` | 26 | Certification |
| What * | `what` | 60 | Certification name |
| Issued by * | `by` | 50 | Issuing body |
| Year | `year` | 10 | Year |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-061",
  "values": {
    "label": "Certification",
    "what": "Certification name",
    "by": "Issuing body",
    "year": "Year"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-061', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-061.png' });
```
