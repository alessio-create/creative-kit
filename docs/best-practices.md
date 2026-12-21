# Best practices for static creatives

The rules every concept in this kit follows, and the ones you should follow when you fill it in. Each rule names its source. Researched in December 2026.

1. **One message per creative.** A single image carries one compact idea; save sequences for carousels. Admetrics advises stating the core benefit in ten words or fewer, and Runneth's static guide limits supporting benefits to three.
   Sources: https://www.admetrics.io/post/five-static-ad-formats-outperforming-video-in-2026 · https://runneth.com/blog/static-ads-creative-strategy

2. **Win the first glance: the headline is the hook.** People scan a static in a fraction of a second, so size, placement, highlight colour and arrows should decide what is read first. Runneth's guide recommends a short, large headline in a highlight colour.
   Sources: https://alexcooper.beehiiv.com/p/7-rules-for-high-converting-static-ads · https://runneth.com/blog/static-ads-creative-strategy

3. **Keep the text short.** Meta dropped the hard 20%-text rule but still presents less text as best practice, so keep overlay text to a headline plus one line and put the rest in the ad copy. Google display guidance goes further: avoid text and logos laid over images. Keep one text-free version of every image for Google Display and Performance Max.
   Sources: https://www.searchenginejournal.com/facebook-removes-the-20-text-limit-on-ad-images/ · https://support.google.com/google-ads/answer/9823397?hl=en

4. **Contrast you can read.** Text needs at least a 4.5:1 contrast ratio against what's behind it, or 3:1 for large text (≥ 24 px regular, ≥ 18.66 px bold). Over photos, use a solid band or a scrim, never bare text on a busy picture. This kit refuses a custom brand whose text colour reads under 4.5:1 on its background.
   Source: https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html

5. **Readable on a phone.** Small text is unreadable while scrolling. The library keeps 24 px as the absolute floor on a 1080 stage and 34 px or more for body lines.
   Source: https://runneth.com/blog/static-ads-creative-strategy (the pixel values are this library's convention, not the source's)

6. **Respect the 9:16 safe zone.** Meta asks to keep the bottom 35% of a 9:16 creative free of text, logos and key elements. The library's band, y 270-1250 on 1920, keeps the bottom 35% and the top 14% clear. TikTok likewise asks for text and logos inside its safe zone.
   Sources: https://developers.facebook.com/docs/marketing-api/creative/reels-ads · https://ads.tiktok.com/help/article/tiktok-reservation-topview

7. **Use the right shape for the placement.** Meta Feed image ads: 4:5, 1440×1800 recommended. Reels and Stories: 9:16. LinkedIn single image: 1.91:1, 1:1 or 4:5 (vertical serves on mobile only). The library renders at 1080 wide; export at 1440 wide when you need Meta's recommended resolution.
   Sources: https://www.facebook.com/business/ads-guide/update/image · https://www.linkedin.com/help/lms/answer/a426534

8. **Brand it instantly, but small.** Statics are seen for about two seconds (System1's OOH research), so "branding needs to be instant and obvious". Do that with consistent colours, type and a small mark, not a big logo block. Runneth's guide notes that the page name already sits next to a feed ad, and Google advises against logo overlays on display images.
   Sources: https://system1group.com/blog/outdoor-advertising-effectiveness-jcdecaux · https://runneth.com/blog/static-ads-creative-strategy · https://support.google.com/google-ads/answer/9823397?hl=en

9. **A clear next step.** Say what to do next: a button, a keyword or a link.
   Source: https://business.linkedin.com/advertise/ads/best-practices/sponsored-content-tips

10. **Test many, refresh often, vary the format.** Only about 5-8% of Meta ads become winners. LinkedIn advises replacing the weakest ad every 1-2 weeks, and Runneth's guide says "no two ads should ever look the same". Text-forward statics are the cheapest way to test angles.
    Sources: https://runneth.com/events/2026-creative-strategy-bootcamp/homebase/2026-creative-benchmarks · https://business.linkedin.com/advertise/ads/best-practices/sponsored-content-tips · https://runneth.com/library/research/creative-benchmarks-2026/top-asset-types

11. **Everything on it must be true.** Reviews, quotes, press, awards, logos, prices and discounts must be real and used with permission. In the EU, fake or unverified consumer reviews are banned, and a "reduced" price must be compared with the lowest price of the previous 30 days (Directive 2019/2161). Comparative claims must be verifiable (Directive 2006/114/EC). Interface-style concepts use neutral designs and never copy a real company's UI, name or logo.
    Sources: https://eur-lex.europa.eu/eli/dir/2019/2161/oj · https://eur-lex.europa.eu/eli/dir/2006/114/oj · https://runneth.com/library/formats/press

12. **The first two slides do the hooking.** LinkedIn shows the first card in full and the second only partly, and advises testing the images on both. On Instagram, if someone sees a carousel but doesn't swipe, "we'll often give that carousel a second chance" and show the next slide (Mosseri, reported Oct 2024). So slide 2 has to work as a hook too, not as a warm-up.
    Sources: https://business.linkedin.com/advertise/ads/sponsored-content/carousel-ads/tips · https://www.socialmediatoday.com/news/ig-chief-recommends-posting-carousels-to-improve-reach/730232/

13. **One idea per slide, with progress you can see.** Keep each slide to one idea in large type. Oktopost suggests under 60 words per slide and a numbering or progress indicator on body slides. Alternate text slides with visual ones (a chart, a screenshot, a diagram).
    Sources: https://www.oktopost.com/blog/linkedin-carousel-pdf-best-practices/ · https://www.socialinsider.io/blog/linkedin-carousel/

14. **Value first, the ask last.** LinkedIn: "place the main value add or call-to-action in the final card". Restate the takeaway in one sentence on the closing slide. Links inside a LinkedIn PDF carousel can't be clicked, so put the link in the post text.
    Sources: https://business.linkedin.com/advertise/ads/sponsored-content/carousel-ads/tips · https://www.oktopost.com/blog/linkedin-carousel-pdf-best-practices/

15. **Length depends on the job.** For carousel ads, LinkedIn says "start with 3-5 cards" and test more. For organic teaching documents, a 2026 analysis of 67,765 LinkedIn carousels (MagicPost, via Socialinsider) found 9-12 slides beat 6-8, and Socialinsider suggests starting at 8-12. Long documents need a contents slide or chapter dividers.
    Sources: https://business.linkedin.com/advertise/ads/sponsored-content/carousel-ads/tips · https://www.socialinsider.io/blog/linkedin-carousel/

16. **Design for saves and sends.** Mosseri named "watch time, likes and sends" as Instagram's top three ranking signals (Jan 2025). Frameworks and checklists invite saves, and broadly useful content invites shares (Socialinsider). Say who to send it to, but never trade a reward for the action, because Meta demotes engagement bait.
    Sources: https://www.socialmediatoday.com/news/instagram-shares-algorithm-insights-2025/738034/ · https://www.socialinsider.io/blog/linkedin-carousel/

## What the sources do not prove

- **Motion/Runneth benchmark numbers.** Only the five-row condensed leaderboard is public (Offer-First Banner, Demo, Testimonial, Unboxing, Celebrity). Hit rates for Before & After, Listicle and Us vs Them appear in summaries of a video slide (Us vs Them 6.52%, Listicle 5.30%) that I could not open. They are not used as numbers above.
- **Runneth format pages.** They give definitions, rationale and brand counts, but **no per-format performance data**. Tier B means "named and widely used", not "proven to win".
- **Meta safe zones.** The 35% bottom figure is from Meta's developer docs. The 14% top figure comes from third-party guides (Meta's own help page did not render), and the library's y 270 top edge matches that figure.
- **Meta's text guidance.** The "less than 20% text performs better" wording is quoted second-hand. Meta's own help page did not load.
- **Advent Calendar and Gamification** were read only from Runneth's format index, not their own pages. Tier list and bingo evidence is vendor guidance (Storrito) with no performance data.
- **System1's "2 seconds".** This is out-of-home research, applied to feed statics by analogy.
