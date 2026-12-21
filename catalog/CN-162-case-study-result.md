# Case study result

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Three plans](CN-161-three-plans.md) · [ROI result →](CN-163-roi-result.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-162.png" alt="Case study result, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-162-9x16.png" alt="Case study result, 9:16" width="100%"></td>
</tr></table>

**CN-162** · Offer · single image · evidence B

The client, what was measured, before and after, the period and a quote. Use it for a measured result from a real client.

> **Must be real:** a real client who agreed, before and after measured the same way, quote verbatim; logo only with permission

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

LinkedIn suggests case studies for document ads, and B2B buyers want measured results; too dense for Stories, off key on TikTok and Pinterest.

Sources: [1](https://runneth.com/library/formats/case-study) · [2](https://business.linkedin.com/marketing-solutions/native-advertising/document-ads)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Client name * | `client` | 30 | Client name |
| Client logo | `logo` | picture | – |
| Chip | `kind` | 14 | Case study |
| What was measured * | `metric` | 40 | Days from enquiry to signed quote |
| Before * | `before` | 8 | [number] |
| After * | `after` | 8 | [number] |
| Period | `period` | 40 | over [n] months, [year] |
| Client’s words | `quote` | 140 | [The client’s words, exactly as they said them.] |
| Name, role | `name` | 40 | Name, role, company |
| Link line | `cta` | 30 | Read the full case |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-162",
  "values": {
    "client": "Client name",
    "kind": "Case study",
    "metric": "Days from enquiry to signed quote",
    "before": "[number]",
    "after": "[number]",
    "period": "over [n] months, [year]",
    "quote": "[The client’s words, exactly as they said them.]",
    "name": "Name, role, company",
    "cta": "Read the full case"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-162', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-162.png' });
```
