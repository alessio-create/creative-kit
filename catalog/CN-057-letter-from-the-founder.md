# Letter from the founder

[Catalog](README.md) · **Trust** · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← A case in three lines](CN-056-a-case-in-three-lines.md) · [Guarantee seal →](CN-058-guarantee-seal.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-057.png" alt="Letter from the founder, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-057-9x16.png" alt="Letter from the founder, 9:16" width="100%"></td>
</tr></table>

**CN-057** · Trust · single image · evidence B

A short letter with a greeting and a signature. Use it for a personal message from the founder: a launch, a change, a thank-you.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●● strong |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

A signed letter makes the brand human on LinkedIn and with Facebook’s older audience; long text fails in Stories and on TikTok.

Sources: [1](https://runneth.com/library/formats/letter) · [2](https://runneth.com/library/formats/founder)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Greeting * | `hello` | 24 | Hi, |
| Letter * | `body` | 260 | I started this business because I was tired of waiting for answers that never came. Here we reply ourselves, by name, and tell you right away whether we can help or not. |
| Signature * | `sign` | 40 | Alex, founder |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-057",
  "values": {
    "hello": "Hi,",
    "body": "I started this business because I was tired of waiting for answers that never came. Here we reply ourselves, by name, and tell you right away whether we can help or not.",
    "sign": "Alex, founder"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-057', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-057.png' });
```
