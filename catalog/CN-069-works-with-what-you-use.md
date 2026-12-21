# Works with what you use

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← What is coming](CN-068-what-is-coming.md) · [Who it is for →](CN-070-who-it-is-for.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-069.png" alt="Works with what you use, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-069-9x16.png" alt="Works with what you use, 9:16" width="100%"></td>
</tr></table>

**CN-069** · Product · single image · evidence C

Five tools, or kinds of tools, your product connects with. Use it to answer the “will it fit my setup” doubt.

> **Must be real:** kinds of tools, or names you may show

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●○○ weak |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Integrations are a B2B buying question, settled on LinkedIn; on visual consumer feeds a list of tools adds little.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 50 | Works with the tools you already use |
| Tool 1 * | `t1` | 18 | Email |
| Tool 2 | `t2` | 18 | Calendar |
| Tool 3 | `t3` | 18 | Sheets |
| Tool 4 | `t4` | 18 | Invoices |
| Tool 5 | `t5` | 18 | Chat |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-069",
  "values": {
    "title": "Works with the tools you already use",
    "t1": "Email",
    "t2": "Calendar",
    "t3": "Sheets",
    "t4": "Invoices",
    "t5": "Chat"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-069', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-069.png' });
```
