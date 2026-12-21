# Three plans

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Options compared](CN-160-options-compared.md) · [Case study result →](CN-162-case-study-result.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-161.png" alt="Three plans, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-161-9x16.png" alt="Three plans, 9:16" width="100%"></td>
</tr></table>

**CN-161** · Offer · single image · evidence B

Three plans with prices and features, the middle one raised. Use it for a pricing page in one image.

> **Must be real:** real prices; "most chosen" only if your sales data shows it

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●● strong |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Three tiers with a middle choice suit Facebook and LinkedIn buyers comparing plans; three columns are cramped in Stories and off key on TikTok and Pinterest.

Sources: [1](https://doi.org/10.1086/209205) · [2](https://www.nngroup.com/articles/comparison-tables/)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 40 | Pick the plan that fits |
| Plan 1 * | `n1` | 14 | Solo |
| Price 1 * | `p1` | 9 | € [price] |
| Features 1, split by ; | `f1` | 80 | 1 user;Unlimited quotes;Email support |
| Plan 2 * | `n2` | 14 | Studio |
| Price 2 * | `p2` | 9 | € [price] |
| Features 2, split by ; | `f2` | 80 | 3 users;Shared templates;Priority support |
| Plan 3 * | `n3` | 14 | Team |
| Price 3 * | `p3` | 9 | € [price] |
| Features 3, split by ; | `f3` | 80 | 10 users;Approval flow;Onboarding call |
| Period | `per` | 12 | /month |
| Middle badge | `badge` | 16 | Most chosen |
| Small print | `note` | 70 | Prices excl. VAT. Cancel any month. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-161",
  "values": {
    "title": "Pick the plan that fits",
    "n1": "Solo",
    "p1": "€ [price]",
    "f1": "1 user;Unlimited quotes;Email support",
    "n2": "Studio",
    "p2": "€ [price]",
    "f2": "3 users;Shared templates;Priority support",
    "n3": "Team",
    "p3": "€ [price]",
    "f3": "10 users;Approval flow;Onboarding call",
    "per": "/month",
    "badge": "Most chosen",
    "note": "Prices excl. VAT. Cancel any month."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-161', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-161.png' });
```
