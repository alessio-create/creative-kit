# Comment the word

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Clause under the highlighter](CN-029-clause-under-the-highlighter.md) · [Price card →](CN-031-price-card.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-030.png" alt="Comment the word, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-030-9x16.png" alt="Comment the word, 9:16" width="100%"></td>
</tr></table>

**CN-030** · Attention · single image · evidence C

Asks people to comment a keyword to get something, such as a guide. Use it to collect leads through comments and DMs.

> **Must be real:** keyword reply

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●○○ weak |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Keyword replies drive Instagram DMs and automations; Facebook demotes comment requests as engagement bait, and Pinterest has no comment culture.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Line on top * | `lead` | 60 | Want the first-call checklist? |
| Keyword * | `keyword` | 14 | CHECKLIST |
| Line under it * | `line` | 70 | Comment the word and we’ll send it to you by DM. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-030",
  "values": {
    "lead": "Want the first-call checklist?",
    "keyword": "CHECKLIST",
    "line": "Comment the word and we’ll send it to you by DM."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-030', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-030.png' });
```
