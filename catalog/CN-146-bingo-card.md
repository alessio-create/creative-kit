# Bingo card

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Tier list](CN-145-tier-list.md) · [Alarm screen →](CN-147-alarm-screen.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-146.png" alt="Bingo card, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-146-9x16.png" alt="Bingo card, 9:16" width="100%"></td>
</tr></table>

**CN-146** · Attention · single image · evidence C

A three-by-three bingo of familiar situations. Use it for a relatable game your audience scores themselves on.

> **Must be real:** situations, never identifiable clients

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●● strong |
| Stories and Reels (9:16) | ●●● strong |
| Facebook feed | ●●○ good |
| LinkedIn | ●●○ good |
| TikTok photo posts | ●●● strong |
| Pinterest | ●○○ weak |

Bingo gets screenshotted and reshared in Stories and sent on Instagram and TikTok; it has no lasting use on Pinterest.

Evidence C: reasoned from the channel rules. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 36 | Freelancer bingo |
| Square 1 * | `c1` | 28 | The quick call that ran long |
| Square 2 * | `c2` | 28 | Invoice paid late |
| Square 3 * | `c3` | 28 | Logo “a bit bigger” |
| Square 4 * | `c4` | 28 | Scope creep by email |
| Square 5 * | `c5` | 28 | “Can you just…” |
| Square 6 * | `c6` | 28 | Feedback at 11 pm |
| Square 7 * | `c7` | 28 | Unpaid “test” project |
| Square 8 * | `c8` | 28 | Asked to work for exposure |
| Centre square | `free` | 12 | FREE |
| Line | `cta` | 40 | How many did you get? |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-146",
  "values": {
    "title": "Freelancer bingo",
    "c1": "The quick call that ran long",
    "c2": "Invoice paid late",
    "c3": "Logo “a bit bigger”",
    "c4": "Scope creep by email",
    "c5": "“Can you just…”",
    "c6": "Feedback at 11 pm",
    "c7": "Unpaid “test” project",
    "c8": "Asked to work for exposure",
    "free": "FREE",
    "cta": "How many did you get?"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-146', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-146.png' });
```
