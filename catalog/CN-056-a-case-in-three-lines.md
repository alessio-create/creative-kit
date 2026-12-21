# A case in three lines

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Three voices](CN-055-three-voices.md) · [Letter from the founder →](CN-057-letter-from-the-founder.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-056.png" alt="A case in three lines, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-056-9x16.png" alt="A case in three lines, 9:16" width="100%"></td>
</tr></table>

**CN-056** · Trust · single image · evidence B

Who, the problem, what you did and how it went. Use it for a compact case story from a real client.

> **Must be real:** a real case only

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Case studies lean on facts and suit B2B buyers on LinkedIn; four text blocks fail in Stories, and nobody searches Pinterest for cases.

Sources: [1](https://runneth.com/library/formats/case-study)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Who * | `who` | 40 | A client, in one line |
| The problem * | `problem` | 90 | The problem, in one line. |
| What you did * | `did` | 90 | What you did, in one line. |
| How it went * | `after` | 90 | What changed, in their words. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-056",
  "values": {
    "who": "A client, in one line",
    "problem": "The problem, in one line.",
    "did": "What you did, in one line.",
    "after": "What changed, in their words."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-056', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-056.png' });
```
