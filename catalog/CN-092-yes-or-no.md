# Yes or no

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← Pyramid](CN-091-pyramid.md) · [Two by two →](CN-093-two-by-two.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-092.png" alt="Yes or no, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-092-9x16.png" alt="Yes or no, 9:16" width="100%"></td>
</tr></table>

**CN-092** · Teach · single image · evidence C

A question with what to do if yes and if no. Use it for a quick self-check.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●○ good |

Yes-or-no reads in a tap and mirrors the Stories poll; elsewhere it is a light, useful self-check.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Question * | `q` | 60 | Did the client reply within two days? |
| If yes * | `yes` | 40 | Send the contract. |
| If no * | `no` | 40 | Call them yourself, today. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-092",
  "values": {
    "q": "Did the client reply within two days?",
    "yes": "Send the contract.",
    "no": "Call them yourself, today."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-092', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-092.png' });
```
