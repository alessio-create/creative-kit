# Notification stack

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Chat exchange](CN-004-chat-exchange.md) · [Before / after split →](CN-006-before-after-split.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-005.png" alt="Notification stack, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-005-9x16.png" alt="Notification stack, 9:16" width="100%"></td>
</tr></table>

**CN-005** · Product · single image · evidence B

Three phone notifications stacked over a headline. Use it to show what your product sends, or what a busy day feels like.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

A lock-screen look is most convincing full screen in Stories; on Pinterest it gives people nothing to save.

Sources: [1](https://runneth.com/library/formats/ui-mockup) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| First notification * | `one` | 44 | New enquiry from your website form |
| Second notification * | `two` | 44 | Quote accepted by [name] |
| Third notification * | `three` | 44 | Reminder: client call tomorrow |
| Headline * | `headline` | 60 | Your business keeps moving while you’re in meetings. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-005",
  "values": {
    "one": "New enquiry from your website form",
    "two": "Quote accepted by [name]",
    "three": "Reminder: client call tomorrow",
    "headline": "Your business keeps moving while you’re in meetings."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-005', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-005.png' });
```
