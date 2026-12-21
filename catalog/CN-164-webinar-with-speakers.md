# Webinar with speakers

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · **Offer** · [Teach](goal-teach.md) · [Carousel slides](carousel-slides.md)

[← ROI result](CN-163-roi-result.md) · [Report preview →](CN-165-report-preview.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-164.png" alt="Webinar with speakers, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-164-9x16.png" alt="Webinar with speakers, 9:16" width="100%"></td>
</tr></table>

**CN-164** · Offer · single image · evidence B

A title, date, place, agenda and two speakers with photos. Use it to promote a webinar or a panel.

> **Must be real:** real date and time zone, speakers who agreed, free or paid stated

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●●○ good |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●○○ weak |

Webinars are a core B2B event on LinkedIn; the date goes stale on Pinterest and TikTok users rarely sign up for one.

Sources: [1](https://runneth.com/library/formats/event-announcement) · [2](https://business.linkedin.com/advertise/linkedin-events)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Chip | `kind` | 20 | Live webinar |
| Title * | `title` | 70 | Quotes that get signed: a live teardown |
| Date and time * | `when` | 40 | [date] · [time] [time zone] |
| Where and price | `where` | 30 | Online · Free |
| Agenda 1 | `a1` | 50 | Three real quotes, rewritten live |
| Agenda 2 | `a2` | 50 | The one-page template, step by step |
| Agenda 3 | `a3` | 50 | Your questions, answered |
| Speaker 1 * | `s1` | 30 | Alex Morgan |
| Role 1 | `r1` | 40 | Founder, Your Studio |
| Speaker 1 photo | `h1` | picture | – |
| Speaker 2 | `s2` | 30 | Jordan Lee |
| Role 2 | `r2` | 40 | Sales lead, Your Studio |
| Speaker 2 photo | `h2` | picture | – |
| Speaker 3 | `s3` | 30 | – |
| Role 3 | `r3` | 40 | – |
| Speaker 3 photo | `h3` | picture | – |
| Button | `cta` | 24 | Save your seat |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-164",
  "values": {
    "kind": "Live webinar",
    "title": "Quotes that get signed: a live teardown",
    "when": "[date] · [time] [time zone]",
    "where": "Online · Free",
    "a1": "Three real quotes, rewritten live",
    "a2": "The one-page template, step by step",
    "a3": "Your questions, answered",
    "s1": "Alex Morgan",
    "r1": "Founder, Your Studio",
    "s2": "Jordan Lee",
    "r2": "Sales lead, Your Studio",
    "cta": "Save your seat"
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-164', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-164.png' });
```
