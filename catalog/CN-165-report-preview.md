# Report preview

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Webinar with speakers](CN-164-webinar-with-speakers.md) · [Audit score →](CN-166-audit-score.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-165.png" alt="Report preview, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-165-9x16.png" alt="Report preview, 9:16" width="100%"></td>
</tr></table>

**CN-165** · Offer · single image · evidence B

A report cover, an inside page and a download button. Use it to promote a gated report or a whitepaper.

> **Must be real:** the report exists, page count right, findings sourced, the inside page is real content

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●○ good |

LinkedIn names whitepapers for document ads with a lead form, and Pinterest sends traffic to resources; too dense for Stories, off key on TikTok.

Sources: [1](https://business.linkedin.com/marketing-solutions/native-advertising/document-ads) · [2](https://predis.ai/resources/linkedin-document-ads/)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title | `title` | 50 | New: the [year] report on quoting |
| Report title * | `reportTitle` | 50 | How small studios price their work |
| Inside page heading | `insideHeading` | 40 | Chapter 2: what clients compare |
| Pages and format | `pages` | 16 | [n] pages · PDF |
| Cover image | `cover` | picture | – |
| Button | `cta` | 24 | Get the full report |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-165",
  "values": {
    "title": "New: the [year] report on quoting",
    "reportTitle": "How small studios price their work",
    "insideHeading": "Chapter 2: what clients compare",
    "pages": "[n] pages · PDF",
    "cta": "Get the full report"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-165', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-165.png' });
```
