# Chat exchange

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← App behind the headline](CN-003-app-behind-the-headline.md) · [Notification stack →](CN-005-notification-stack.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-004.png" alt="Chat exchange, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-004-9x16.png" alt="Chat exchange, 9:16" width="100%"></td>
</tr></table>

**CN-004** · Trust · single image · evidence B

A two-message chat: what a customer asked and what you replied, with a caption. Use it to show how you talk to clients.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

A chat bubble looks native on a phone, in the feed and full screen; Pinterest is for saving ideas, not conversations.

Sources: [1](https://runneth.com/library/formats/text-message) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Their message * | `question` | 70 | How’s my website going? Live on Monday? |
| Your reply * | `answer` | 70 | It’s all on the project board, updated today. |
| Caption * | `caption` | 50 | The question you get every single day. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-004",
  "values": {
    "question": "How’s my website going? Live on Monday?",
    "answer": "It’s all on the project board, updated today.",
    "caption": "The question you get every single day."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-004', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-004.png' });
```
