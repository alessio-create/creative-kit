# Invitation to a call

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Link card](CN-065-link-card.md) · [What is new →](CN-067-what-is-new.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-066.png" alt="Invitation to a call, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-066-9x16.png" alt="Invitation to a call, 9:16" width="100%"></td>
</tr></table>

**CN-066** · Product · single image · evidence C

What happens first, then, last, and a button to book a call. Use it to lower the fear of a discovery or sales call.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Booking a call is the normal B2B next step on LinkedIn; TikTok and Pinterest users are not shopping for a service call.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 34 | A short call |
| First * | `b1` | 50 | We look at how you work today |
| Then | `b2` | 50 | We show you what would change |
| Last | `b3` | 50 | You decide whether to go ahead |
| Button * | `cta` | 26 | Book the call |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-066",
  "values": {
    "title": "A short call",
    "b1": "We look at how you work today",
    "b2": "We show you what would change",
    "b3": "You decide whether to go ahead",
    "cta": "Book the call"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-066', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-066.png' });
```
