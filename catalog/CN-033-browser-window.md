# Browser window

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · **Product** · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← Four features](CN-032-four-features.md) · [Phone with the app →](CN-034-phone-with-the-app.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-033.png" alt="Browser window, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-033-9x16.png" alt="Browser window, 9:16" width="100%"></td>
</tr></table>

**CN-033** · Product · single image · evidence B

A browser window with your page or screenshot and a headline. Use it to promote a website, landing page or web app.

> **Must be real:** real screenshot or the page line

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●○ good |

A web page frame promises a link, which suits LinkedIn and Facebook where posts carry one; the wide browser shrinks badly in 9:16.

Sources: [1](https://runneth.com/library/formats/website-mockup)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Address * | `url` | 36 | example-studio.com |
| Line on the page * | `page` | 50 | Book a 20-minute call. |
| Headline * | `headline` | 60 | The new site does one thing: gets you calls. |
| Screenshot | `screen` | picture | – |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-033",
  "values": {
    "url": "example-studio.com",
    "page": "Book a 20-minute call.",
    "headline": "The new site does one thing: gets you calls."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-033', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-033.png' });
```
