# Video frame

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Board](CN-111-board.md) · [Scale →](CN-113-scale.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-112.png" alt="Video frame, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-112-9x16.png" alt="Video frame, 9:16" width="100%"></td>
</tr></table>

**CN-112** · Product · single image · evidence B

A video player frame with a title and a length. Use it to promote a video, a course lesson or a recording.

> **Must be real:** the real length of the video

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●● strong |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●○ good |

A play frame promises something to watch, which suits Facebook and LinkedIn link posts; inside TikTok’s real videos a fake player looks odd.

Sources: [1](https://runneth.com/library/formats/youtube-mockup)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 34 | See how it works |
| Length | `length` | 10 | [length] |
| Line | `line` | 60 | From first login to first quote. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-112",
  "values": {
    "title": "See how it works",
    "length": "[length]",
    "line": "From first login to first quote."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-112', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-112.png' });
```
