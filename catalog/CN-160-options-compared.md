# Options compared

[Catalog](README.md) · [Trust](goal-trust.md) · [Attention](goal-attention.md) · [Product](goal-product.md) · [Contrast](goal-contrast.md) · [Offer](goal-offer.md) · **Teach** · [Carousel slides](carousel-slides.md)

[← Score yourself](CN-159-score-yourself.md) · [Three plans →](CN-161-three-plans.md)

<table><tr>
<td width="62%" valign="top"><img src="../examples/CN-160.png" alt="Options compared, 1:1" width="100%"></td>
<td width="38%" valign="top"><img src="../examples/CN-160-9x16.png" alt="Options compared, 9:16" width="100%"></td>
</tr></table>

**CN-160** · Teach · single image · evidence B

A table of three options against three attributes. Use it to teach which option fits whom.

> **Must be real:** generic options; claims about named products must be verifiable

## Where it is likely to work

| Channel | Expected fit |
|---|---|
| Instagram feed | ●●○ good |
| Stories and Reels (9:16) | ●○○ weak |
| Facebook feed | ●●○ good |
| LinkedIn | ●●● strong |
| TikTok photo posts | ●○○ weak |
| Pinterest | ●●● strong |

Comparison tables help buyers decide on LinkedIn and are saved as research on Pinterest; a table is unreadable in 9:16 and dull on TikTok.

Sources: [1](https://www.nngroup.com/articles/comparison-tables/)

Evidence B: a named format in practitioner libraries, with a stated reason. An expectation, not a measurement: test it.

## The words it needs

| Slot | Key | Max | Example |
|---|---|---|---|
| Title * | `title` | 50 | Three ways to send a quote |
| Option 1 * | `o1` | 14 | PDF |
| Option 2 * | `o2` | 14 | Shared page |
| Option 3 * | `o3` | 14 | Signable link |
| Attribute 1 * | `a1` | 18 | Speed to sign |
| Cells 1, split by ; * | `c1` | 45 | Slow;Fast;Fastest |
| Attribute 2 * | `a2` | 18 | Tracks opens |
| Cells 2, split by ; * | `c2` | 45 | –;✓;✓ |
| Attribute 3 * | `a3` | 18 | Edit after sending |
| Cells 3, split by ; * | `c3` | 45 | –;✓;– |
| Attribute 4 | `a4` | 18 | Signed in one step |
| Cells 4, split by ; | `c4` | 45 | –;–;✓ |
| Attribute 5 | `a5` | 18 | – |
| Cells 5, split by ; | `c5` | 45 | – |
| Best for, split by ; | `best` | 60 | Formal tenders;Small jobs;Repeat clients |
| Column to highlight | `pick` | 1 | 3 |
| Line under | `line` | 60 | Pick by client, not by habit. |

\* required. Only the words you give are drawn: the examples never end up in a real creative.

## Use it

Ask your agent (MCP server `creatives`):

```json
render_creative {
  "id": "CN-160",
  "values": {
    "title": "Three ways to send a quote",
    "o1": "PDF",
    "o2": "Shared page",
    "o3": "Signable link",
    "a1": "Speed to sign",
    "c1": "Slow;Fast;Fastest",
    "a2": "Tracks opens",
    "c2": "–;✓;✓",
    "a3": "Edit after sending",
    "c3": "–;✓;–",
    "a4": "Signed in one step",
    "c4": "–;–;✓",
    "best": "Formal tenders;Small jobs;Repeat clients",
    "pick": "3",
    "line": "Pick by client, not by habit."
  },
  "brand": "Dark",
  "format": "4:5"
}
```

Or from code:

```js
await render({ id: 'CN-160', values: { /* your words */ }, brand: 'Midnight', format: '1:1', out: 'out/CN-160.png' });
```
