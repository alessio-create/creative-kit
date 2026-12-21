# Partnership announcement

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Pick a time](CN-167-pick-a-time.md) · [Unboxing →](CN-169-unboxing.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-168.png" alt="Partnership announcement, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-168-9x16.png" alt="Partnership announcement, 9:16" width="100%"></td>
</tr></table>

**CN-168** · Offer · single image · evidence B

Two logos, a headline and three points about the partnership. Use it to announce a signed partnership.

> **Must be real:** a signed partnership, both logos with permission, wording both sides approved

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●○○ weak |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Partnerships are B2B news that LinkedIn’s audience follows; TikTok and Pinterest users do not care about logo pairs.

Sources: [1](https://runneth.com/library/formats/certification-badge) · [2](https://runneth.com/library/formats/press)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Chip | `kicker` | 20 | New partnership |
| Your logo | `logoA` | picture | – |
| Your name * | `nameA` | 24 | Your brand |
| Partner logo | `logoB` | picture | – |
| Partner name * | `nameB` | 24 | Partner name |
| Headline * | `headline` | 60 | Your quotes now sync with your accounting |
| Point 1 * | `b1` | 60 | Signed quotes become invoices by themselves |
| Point 2 | `b2` | 60 | One client list in both tools |
| Point 3 | `b3` | 60 | Set up in a few minutes |
| Link line | `cta` | 30 | How to connect them |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-168",
  "values": {
    "kicker": "New partnership",
    "nameA": "Your brand",
    "nameB": "Partner name",
    "headline": "Your quotes now sync with your accounting",
    "b1": "Signed quotes become invoices by themselves",
    "b2": "One client list in both tools",
    "b3": "Set up in a few minutes",
    "cta": "How to connect them"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-168', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-168.png' });
```
