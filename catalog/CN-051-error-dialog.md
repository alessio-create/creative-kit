# Error dialog

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Loading bar](CN-050-loading-bar.md) · [Calendar invite →](CN-052-calendar-invite.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-051.png" alt="Error dialog, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-051-9x16.png" alt="Error dialog, 9:16" width="100%"></td>
</tr></table>

**CN-051** · Attention · single image · evidence B

A system error box with a title, a message and a button. Use it to name a problem in a way that feels like a glitch.

> **Must be real:** looks like a system message

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

A familiar system pop-up interrupts the scroll in feed and Stories; Pinterest users skip screens with nothing to save.

Sources: [1](https://runneth.com/library/formats/warning-screen) · [2](https://gp.demandcurve.com/lessons/ad-creative-formats)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 40 | Can’t find the file |
| Message * | `message` | 110 | The latest version is on someone’s laptop. Nobody knows whose. |
| Button * | `button` | 18 | Try again |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-051",
  "values": {
    "title": "Can’t find the file",
    "message": "The latest version is on someone’s laptop. Nobody knows whose.",
    "button": "Try again"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-051', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-051.png' });
```
