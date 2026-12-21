# Free guide

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Waiting list](CN-084-waiting-list.md) · [Ticket →](CN-086-ticket.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-085.png" alt="Free guide, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-085-9x16.png" alt="Free guide, 9:16" width="100%"></td>
</tr></table>

**CN-085** · Offer · single image · evidence B

A guide cover with a title, a line and a call to action. Use it to promote a lead magnet: a guide, checklist or ebook.


## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●● strong |

LinkedIn names ebooks and whitepapers as document-ad content, and Pinterest rewards helpful resources; TikTok users seldom leave the app for a PDF.

Sources: [1](https://business.linkedin.com/marketing-solutions/native-advertising/document-ads)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Tag * | `tag` | 14 | Free |
| On the cover * | `kind` | 22 | Guide |
| Title of the guide * | `title` | 60 | The quote clients sign from their phone |
| Line | `line` | 50 | A coffee-break read. |
| Call to action | `cta` | 30 | Get it from the link |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-085",
  "values": {
    "tag": "Free",
    "kind": "Guide",
    "title": "The quote clients sign from their phone",
    "line": "A coffee-break read.",
    "cta": "Get it from the link"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-085', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-085.png' });
```
