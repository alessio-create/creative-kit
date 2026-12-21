# Don’t buy this if…

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Billboard](CN-137-billboard.md) · [Comic strip →](CN-139-comic-strip.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-138.png" alt="Don’t buy this if…, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-138-9x16.png" alt="Don’t buy this if…, 9:16" width="100%"></td>
</tr></table>

**CN-138** · Attention · single image · evidence B

A headline, three honest reasons not to buy, and the turn. Use it to push away the wrong buyers and earn trust from the right ones.

> **Must be real:** disqualifiers you really mean

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●● strong |
| Pinterest | ●○○ weak |

Reverse psychology is an interrupt tactic in Motion’s 2026 Meta data and suits TikTok’s candour; Pinterest users want ideas, not reasons to leave.

Sources: [1](https://runneth.com/library/research/creative-benchmarks-2026/top-hook-tactics) · [2](https://runneth.com/library/hooks/tactics/reverse-psychology)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Headline * | `headline` | 40 | Don’t hire us if… |
| Reason 1 * | `n1` | 50 | you want the cheapest quote in town |
| Reason 2 | `n2` | 50 | you’d rather not hear what’s wrong with your site |
| Reason 3 | `n3` | 50 | you need it live by tomorrow |
| The turn * | `but` | 70 | But if you want a site that brings calls, let’s talk. |
| Line | `cta` | 22 | Book a call |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-138",
  "values": {
    "headline": "Don’t hire us if…",
    "n1": "you want the cheapest quote in town",
    "n2": "you’d rather not hear what’s wrong with your site",
    "n3": "you need it live by tomorrow",
    "but": "But if you want a site that brings calls, let’s talk.",
    "cta": "Book a call"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-138', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-138.png' });
```
