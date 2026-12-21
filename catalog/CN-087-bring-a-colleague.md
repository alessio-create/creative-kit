# Bring a colleague

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Ticket](CN-086-ticket.md) · [Tip →](CN-088-tip.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-087.png" alt="Bring a colleague, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-087-9x16.png" alt="Bring a colleague, 9:16" width="100%"></td>
</tr></table>

**CN-087** · Offer · single image · evidence C

What you get, what they get, and a line. Use it for a referral offer.

> **Must be real:** what each one really gets

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Bringing a colleague is a work action that suits LinkedIn; referral asks are weak on TikTok and Pinterest, and on Facebook avoid “tag a friend”.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 30 | Refer a colleague |
| For you * | `you` | 44 | You get: [your reward] |
| For them * | `them` | 44 | They get: [their reward] |
| Line | `line` | 50 | All it takes is your personal link. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-087",
  "values": {
    "title": "Refer a colleague",
    "you": "You get: [your reward]",
    "them": "They get: [their reward]",
    "line": "All it takes is your personal link."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-087', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-087.png' });
```
