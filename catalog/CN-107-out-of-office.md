# Out of office

[Catalog](README.md) · [Trust](goal-trust.md) · **Attention** · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Spreadsheet](CN-106-spreadsheet.md) · [Dashboard →](CN-108-dashboard.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-107.png" alt="Out of office, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-107-9x16.png" alt="Out of office, 9:16" width="100%"></td>
</tr></table>

**CN-107** · Attention · single image · evidence B

An automatic reply email with a subject and a message. Use it for a holiday notice or a joke about being unreachable.

> **Must be real:** looks like an automatic reply

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●●○ good |
| Pinterest | ●○○ weak |

Out-of-office is work humour that fits LinkedIn; on Pinterest it has no reason to be saved.

Sources: [1](https://runneth.com/library/formats/email-mockup)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Subject * | `subject` | 34 | Automatic reply |
| Message * | `body` | 120 | I’m out of office. Like every time a new client writes to me. |
| Line under * | `punch` | 60 | Let your website answer for you. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-107",
  "values": {
    "subject": "Automatic reply",
    "body": "I’m out of office. Like every time a new client writes to me.",
    "punch": "Let your website answer for you."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-107', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-107.png' });
```
