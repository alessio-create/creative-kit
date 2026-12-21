# Costs you, leaves you

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · **Contrast** · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← If you wait](CN-072-if-you-wait.md) · [Meme →](CN-074-meme.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-073.png" alt="Costs you, leaves you, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-073-9x16.png" alt="Costs you, leaves you, 9:16" width="100%"></td>
</tr></table>

**CN-073** · Contrast · single image · evidence C

Two columns: what a choice costs you and what it leaves you. Use it to weigh a decision honestly.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Weighing a choice suits LinkedIn’s decision makers; two columns of text are cramped in a Story and dull on Pinterest.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Left title * | `l` | 20 | It costs you |
| Left 1 * | `l1` | 40 | One hour of analysis |
| Left 2 | `l2` | 40 | A one-week trial |
| Right title * | `r` | 20 | You keep |
| Right 1 * | `r1` | 40 | Quotes that send themselves |
| Right 2 | `r2` | 40 | Your evenings back |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-073",
  "values": {
    "l": "It costs you",
    "l1": "One hour of analysis",
    "l2": "A one-week trial",
    "r": "You keep",
    "r1": "Quotes that send themselves",
    "r2": "Your evenings back"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-073', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-073.png' });
```
