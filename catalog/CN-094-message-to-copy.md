# Message to copy

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← Two by two](CN-093-two-by-two.md) · [Cover of a guide →](CN-095-cover-of-a-guide.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-094.png" alt="Message to copy, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-094-9x16.png" alt="Message to copy, 9:16" width="100%"></td>
</tr></table>

**CN-094** · Teach · single image · evidence C

A ready-made message people can copy and send, with a call to action. Use it to give a script for an email, DM or request.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●●○ good |

Scripts are practical content people save and send on Instagram and use at work from LinkedIn; good elsewhere.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 30 | Copy this message |
| The message * | `body` | 170 | Hi [name], here’s the quote. It’s valid until [date]. Any doubts? Reply here and I’ll call you. |
| Call to action | `cta` | 40 | Save this post for later |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-094",
  "values": {
    "title": "Copy this message",
    "body": "Hi [name], here’s the quote. It’s valid until [date]. Any doubts? Reply here and I’ll call you.",
    "cta": "Save this post for later"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-094', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-094.png' });
```
