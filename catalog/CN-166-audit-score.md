# Audit score

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Report preview](CN-165-report-preview.md) · [Pick a time →](CN-167-pick-a-time.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-166.png" alt="Audit score, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-166-9x16.png" alt="Audit score, 9:16" width="100%"></td>
</tr></table>

**CN-166** · Offer · single image · evidence B

A sample score with three named checks and their status. Use it to promote a free audit or assessment.

> **Must be real:** the score labelled as a sample; the audit really is free and checks what is listed

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●○○ weak |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

A free audit is a classic B2B offer for LinkedIn; TikTok and Pinterest users are not looking for an assessment.

Sources: [1](https://runneth.com/library/formats/quiz) · [2](https://runneth.com/library/formats/statistic)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Chip | `label` | 16 | Free audit |
| Title * | `title` | 60 | How does your site score on speed, clarity and trust? |
| Sample score (0-100) * | `score` | 3 | [n] |
| Sample label * | `sample` | 24 | Sample result |
| Check 1 * | `c1` | 40 | Loads in under [n] s |
| Status 1: good, ok or bad | `st1` | 4 | good |
| Check 2 | `c2` | 40 | Price visible |
| Status 2 | `st2` | 4 | ok |
| Check 3 | `c3` | 40 | Reviews shown |
| Status 3 | `st3` | 4 | bad |
| Button | `cta` | 24 | Get your free audit |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-166",
  "values": {
    "label": "Free audit",
    "title": "How does your site score on speed, clarity and trust?",
    "score": "[n]",
    "sample": "Sample result",
    "c1": "Loads in under [n] s",
    "st1": "good",
    "c2": "Price visible",
    "st2": "ok",
    "c3": "Reviews shown",
    "st3": "bad",
    "cta": "Get your free audit"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-166', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-166.png' });
```
