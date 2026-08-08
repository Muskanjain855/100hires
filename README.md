## Tools Installed

- **Cursor IDE** AI-powered code editor, downloaded from [cursor.com](https://cursor.com/)
- **Claude Code extension** Anthropic's AI coding assistant, installed via Cursor's Extensions panel
- **Codex extension** OpenAI's code completion tool, installed via Cursor's Extensions panel
- **Git** Version control system, installed to enable cloning and pushing to GitHub

## Steps Completed

- Downloaded and installed **Cursor IDE** from [cursor.com](https://cursor.com/)
- Opened the Extensions panel in Cursor (Ctrl+Shift+X / Cmd+Shift+X) and searched for **"Claude Code"** installed and logged in
- Searched for **"Codex"** in the same Extensions panel installed and logged in
- Installed **Git** to enable version control and GitHub integration
- Created a new **public repository** on [github.com](https://github.com/)
- **Cloned the repository** locally using Cursor's built-in Clone Repository option
- Created this README.md to document the process
- Committed and pushed changes to GitHub

---



## Issues Encountered & How I Solved Them

- **Difficulty finding the Claude Code extension**
  - Searching "Claude Code" in the Extensions panel returned multiple results
  - It was not immediately clear which one was the correct extension
  - **Fix:** Checked the publisher name and selected the one published by **Anthropic**
- **Two modes in Claude Code Agent mode vs Anthropic mode**
  - After installing, the extension offered two modes: **Agent** mode and **Anthropic** mode
  - **Agent mode** Claude takes multi-step actions autonomously (editing files, running commands)
  - **Anthropic mode**  A standard chat-based assistant for questions and suggestions
  - **Fix:** Selected **Agent mode** for hands-on coding assistance



# AI-Powered SEO Content Production- Research Project

Leadership assignment research repo. Topic chosen from the assigned list: **AI-powered SEO content production.**

## Why this topic

SEO is one of the few marketing disciplines where "AI content" claims are directly checkable, a page either ranks, gets cited by an AI engine, or it doesn't. That made it possible to filter experts by a hard standard: each person had to be building or operating inside AI + search, not narrating it from the sidelines. The filter for all ten names: a shipped tool, a documented case study, an owned dataset, a company they built, or a framework the industry has actually adopted.

## Who's in the research, and why

Full rationale for each pick lives in `research/sources.md`. Short version:

1. **Ryan Law** (Ahrefs)- publishes his own AI content workflow, prompts and editing passes included.
2. **Amanda Natividad** (SparkToro / Zero-Click Marketing)- the counter-case: builds demand outside the search click AI is eating into. Included for strategic contrast, not as a hands-on AI-content practitioner.
3. **Lily Ray** (Amsive / Algorythmic)- tracks Google's algorithm and AI Overview shifts at pattern-recognition scale for Fortune 50 clients.
4. **Milosz Krasinski** (Chilli Fruit)- ran an agency campaign combining AI content with digital PR; has a self-reported traffic number attached (flagged as unverified, not independently confirmed).
5. **Jeff Coyle** (MarketMuse / Siteimprove)- built the topical-authority tooling much of the industry runs on.
6. **Nathan Gotch** (Rankability)- pairs a documented link-building doctrine with active AEO product iteration.
7. **Julia McCoy** (First Movers)- has built and scaled two separate AI-content businesses.
8. **Eric Siu** (Single Grain)- runs AI workflows on real client accounts (Amazon, Uber, Salesforce), reports results on his podcasts.
9. **Kevin Indig** (Growth Memo)- publishes original empirical research on how AI engines cite and rank content.
10. **Areej AbuAli** (Women in Tech SEO / Crawlina)- represents the community/mentorship infrastructure side of the industry. Weakest direct fit for this specific topic; included with that caveat stated explicitly rather than glossed over.



## What's actually collected so far

- All 10 experts profiled with links and annotations in `research/sources.md`.
- 1 of ~13 LinkedIn posts fully captured (Ryan Law's); the rest have links + topic summaries and are marked `NOT YET COLLECTED` pending manual copy-paste (LinkedIn doesn't expose post body/date without an authenticated session).
- 4 YouTube videos verified as real (title + channel confirmed via YouTube's public oEmbed API); transcripts pulled, a script (`research/other/collect_youtube_transcripts.py`) is included to fetch them via `youtube-transcript-api` once run somewhere with normal internet access.



## Repo structure

```
research/
  sources.md                   all 10 experts: links, dates, annotations
  linkedin-posts/               one file per author
  youtube-transcripts/          one file per video
  other/
    collection-notes.md         method + known limitations
    collect_youtube_transcripts.py
```



# Playbook / SOP: AI-Powered SEO Content Production

**Author:** Muskan Jain
**Based on:** `research/sources.md` and the underlying LinkedIn posts, YouTube transcripts, and articles collected in this repository (collection date: 06.07.2026)
**Last updated:** 05.08.2026

## PLAYBOOK



## Part 1: The Recommendations



### Strategy & targeting

**1. Skew content toward long-tail, conversational, lower-difficulty queries, but treat the specific numbers as directional, not exact.** Julia McCoy's data (71% of AI Overview keywords scoring under 30 difficulty, needing roughly 13 referring domains vs. 41 for traditional rankings, 11.7% of keywords currently triggering AI Overviews) points toward the same conclusion three other sources reach independently: informational, multi-word queries are the current opening. I'm recommending the direction, not the exact percentages see "What I rejected" below for why I won't repeat those numbers as fact. *(source: Julia McCoy, LinkedIn, linkedin.com/posts/juliaemccoy_ai-aeo-firstmovers-activity-7402419484025933824-Iz9R, date not stated in source)*

**2. Don't build the whole strategy around the Google results page.** Diversify distribution onto the platforms your audience actually spends time in Lily Ray specifically named Threads, LinkedIn, X, Bluesky, and Instagram as channels she saw showing up increasingly in both organic search and AI answers, alongside a broader shift of Google Discover traffic toward YouTube and social/UGC content. *(source: Lily Ray, "20 for 20: Lily Ray on navigating AI search, overviews, and more," Search Engine Land, youtube.com/watch?v=gRfP9sM_ZfA, date not stated in source, video verified via YouTube oEmbed on 06.07.2026)*

**3. For B2B audiences whose real decisions happen inside a tool like Slack, don't force a click-based content strategy.** Build assets designed to be forwarded into those internal conversations benchmark reports, calculators, a sharp point of view, a teardown of a common mistake rather than optimizing purely for the click. *(source: Amanda Natividad, LinkedIn, linkedin.com/posts/amandanat_b2b-buyers-are-on-linkedin-is-true-its-activity-7460350666750955520-BCTa, 06.06.2026)*

### Production process

**4. Default to a human-in-the-loop workflow over a fully unattended AI pipeline for flagship content.** Ryan Law explicitly contrasts his own prior practice chaining automated "skill files" to produce near-publish-ready content with no human intervention against a "vibe-writing" process where the writer talks or rambles ideas to an AI agent and lets it impose structure. He describes the human-led version as producing work he was more invested in, not just work that was faster. *(source: Ryan Law, LinkedIn, linkedin.com/posts/thinkingslow_heres-my-human-centric-vibe-writing-process-activity-7472655062054424578-mbBY, ~22.06.2026)*

**5. Publish fewer, stronger assets instead of scaling volume.** Lily Ray's position, stated directly in the Search Engine Land interview, is that one incredible page or ten to twenty of them, maintained over time combined with genuine off-site authority signals is now a more durable strategy than high-frequency publishing. She frames this as a multi-year pattern she's watched play out repeatedly across client sites, not a one-off opinion. *(source: Lily Ray, Search Engine Land YouTube interview, cited above)*

**6. Before scaling any AI production pipeline, run it against a simple test: does the output mostly restate what's already ranking, or does it add something a reader can't get elsewhere?** Lily Ray ties this directly to the 2023-2024 Helpful Content Update, where she estimates roughly 40% of sites she reviewed post-update were "innocent", real people, genuinely trying but still got caught because their output pattern (large volumes of near-identical, template-driven pages) looked like the sites Google was actually targeting. The lesson she draws, and that I'm adopting here: the failure mode isn't "used AI," it's "publishing pattern that looks automated at scale," and that risk exists whether or not AI was involved in producing it. *(source: Lily Ray, Search Engine Land YouTube interview, cited above)*

### Technical foundations

**7. If a site was built with an AI website builder, check the actual page source before assuming it's indexable.** Julia McCoy's warning is specific: tools like Lovable often ship JavaScript-rendered pages that look complete in a browser preview but return an effectively blank page to a crawler or LLM fetch. Her fix is either converting to static HTML (she names Astro) or building on a crawler-friendly CMS like WordPress. *(source: Julia McCoy, LinkedIn, linkedin.com/posts/juliaemccoy_aiseo-seoautomation-aiagents-activity-7388651743795974145-S06v, date not stated in source)*

**8. Don't treat an** `llms.txt` **file as a meaningful lever by itself.** Ahrefs' own study, cited in Ryan Law's collected material, found 97% of `llms.txt` files across the 137K sites sampled were never fetched by an AI crawler. I'm passing this along as a caution against over-investing in the file, with one caveat stated plainly in this repo's own research notes: this is Ahrefs' study about a signal Ahrefs' own tools help track, and the methodology (what counted as a "read," which crawlers, over what window) needs to be checked before repeating the 97% figure as settled fact anywhere client-facing. *(source: Ahrefs, "We Analyzed 137K Sites: 97% of llms.txt Files Never Get Read," ahrefs.com/blog/llmstxt-study/, 15.06.2026, surfaced via Ryan Law's LinkedIn post above)*

### Distribution & brand authority

**9. Optimize for being recommended, not just for being cited.** This is the single most load-bearing finding in the whole research set. Lily Ray pulled 100 B2B "best [category]" queries from Google AI Overviews across three dates between April and June 2026 and found that when a brand's own self-promotional listicle got cited as a source, that same brand was left out of the actual recommendation 69% of the time, because naming competitors in your own "best of" post hands the AI evidence that those competitors are the established, authoritative option. Citation and recommendation are decoupling as separate outcomes, and recommendation is the one that matters. *(source: Lily Ray, LinkedIn, linkedin.com/posts/lily-ray-44755615_for-the-last-couple-of-years-the-easiest-activity-7473139503277215746-4Dvf, ~22.06.2026; full methodology at lilyraynyc.substack.com/p/why-calling-yourself-the-best-could)*

**10. Treat off-site brand-discoverability signals, consistent third-party mentions, reviews, being named unprompted in other people's "best of" content as their own workstream, separate from on-page content production.** This is now formalized as a distinct layer in at least one commercial AI-search curriculum. *(source: Kevin Indig, LinkedIn, linkedin.com/posts/kevinindig_semrushpartner-activity-7472655609654337536-NlAT, contribution to Semrush's "AI Search Operating System" course, Layer 1: Brand Discoverability, date not stated in source)*

### Measurement

**11. Track citation rate and recommendation rate as two separate numbers never blend them into one "AI visibility" score.** A rising citation count can mask a losing recommendation share. This is my own extension of recommendation 9, not a directly sourced claim Lily Ray's post establishes that the gap exists, but doesn't itself prescribe tracking it as an ongoing metric. *(source: derived from Lily Ray, linkedin.com/posts/lily-ray-44755615_for-the-last-couple-of-years-the-easiest-activity-7473139503277215746-4Dvf, 22.06.2026 see "My Original Ideas" below for the concrete practice built on top of this finding)*

**12. Before adopting any vendor-reported AI-visibility percentage as a KPI, ask for the sample size, query set, and time window.** Compare the two "citation rate" claims collected in this research: Lily Ray discloses her sample (100 queries, three specific dates, April-June 2026) in a public breakdown. Milosz Krasinski's posts report "80% more AI citations" and "2.6 citation rate" for a client with no stated baseline, sample size, or definition of what counts as a citation. Both are practitioners with a commercial incentive to look good; only one showed the work. *(source: comparison of Lily Ray, cited above, against Milosz Krasinski, linkedin.com/posts/miloszkrasinski_80-more-al-citations-from-content-updates-activity-7475545268323672064-Exvw, 29.06.2026, and linkedin.com/posts/miloszkrasinski_from-sponsored-content-to-ai-citations-activity-7460262772745035776-9nyr, 06.06.2026)*

---



## Part 2: Where Experts Disagree



### Disagreement 1: Full automation vs. human-in-the-loop production

**Ryan Law** (Ahrefs) explicitly moved away from his own prior practice of chaining AI "skill files" into pipelines that produce near-publish-ready content without human involvement, in favor of a slower, human-led "vibe-writing" process, because he found the automated version effective but not something he enjoyed doing, and because it left him less personally invested in the output. *(linkedin.com/posts/thinkingslow_heres-my-human-centric-vibe-writing-process-activity-7472655062054424578-mbBY)*

**Julia McCoy** (First Movers) runs the opposite model on her own production: a four-layer AI stack (WordPress, Rankability, ChatGPT reasoning models, Replit) explicitly designed so "one SEO pro using these tools can now do the work of 10 people," with a stated goal of shipping "minimum viable content" fast and iterating after publish, "one human in the loop" rather than one human per piece. *(linkedin.com/posts/juliaemccoy_aiseo-seoautomation-aiagents-activity-7388651743795974145-S06v)*

**Which side I take, and why:** I default to Ryan Law's position for anything meant to earn a citation or recommendation, and reserve Julia McCoy's higher-throughput model for lower-stakes, high-volume categories (e.g., programmatic product/location pages) where the ceiling per page is inherently low. My reasoning isn't taste, it's that Lily Ray's HCU post-mortem (recommendation 6) describes exactly the failure pattern that a "minimum viable content, iterate later" pipeline is likely to produce at scale: large volumes of pages that pattern-match to "automated" even when a human technically reviewed them. Julia's model isn't wrong for what it's optimized for (speed, coverage); it's a mismatch for the pages meant to be the "10 or 20 incredible assets" Lily Ray argues actually earn recommendations.

### Disagreement 2: What "success" should be measured as

**Milosz Krasinski** (Chilli Fruit) markets citation count and citation rate as the headline result of his agency's work, "80% more AI citations," "113 retrievals and 2.6 citation rate", presented as the win. *(linkedin.com/posts/miloszkrasinski_80-more-al-citations-from-content-updates-activity-7475545268323672064-Exvw)*

**Lily Ray** argues citation is not the outcome that matters, recommendation is and that a self-promotional listicle strategy (the kind of content likely to drive Milosz's citation numbers up) is precisely the pattern that, in her 100-query sample, correlated with the brand losing the recommendation to a named competitor 69% of the time. *(linkedin.com/posts/lily-ray-44755615_for-the-last-couple-of-years-the-easiest-activity-7473139503277215746-4Dvf)*

**Which side I take, and why:** Lily Ray, without much hesitation. Her claim rests on a stated, checkable sample; Milosz's rests on a single unnamed client with no visible methodology. Recommendation 12 makes the general version of this argument, I'm applying it here to a specific, direct disagreement between two people who would each say the other's flagship metric is the wrong one to optimize.

### Disagreement 3: Publish more vs. publish less

**Julia McCoy's** stack is explicitly built for throughput, "one incredible page" isn't the framing; scaling content, schema, and internal-linking work across a whole site is. *(linkedin.com/posts/juliaemccoy_aiseo-seoautomation-aiagents-activity-7388651743795974145-S06v)*

**Lily Ray** argues the opposite directly: "I don't think that the best way to achieve SEO success right now is to create as much content as possible... one incredible asset on your website or let's call it 10 or 20 of them, that you just kind of update over time... is a more sustainable recipe." *(Search Engine Land YouTube interview, cited above)*

**Which side I take, and why:** Lily Ray again, for the same reason as Disagreement 1, she's speaking from a pattern observed across many client sites recovering from (or hit by) algorithm updates, not a single company's internal metrics. That said, I don't think this is a clean win for either side in every context: Julia McCoy's throughput model is arguably correct for large e-commerce catalogs where "10 incredible pages" isn't a coherent strategy at all (you need thousands of indexed SKU pages regardless). I'm taking Lily Ray's side specifically for the category this playbook is about editorial/authority content not as a universal law.



## Part 3: What I Rejected and Why

**1. Julia McCoy's specific AEO statistics** (71% of AI Overview keywords scoring under KD 30, needing 13 referring domains vs. 41, only 11.7% of keywords currently triggering AI Overviews). I used the directional claim in recommendation 1 but rejected repeating these exact numbers as fact anywhere in this playbook. 

**2. Milosz Krasinski's citation-rate framing as a template metric.** His two posts are the only "case study" material in the research set with a specific number attached (80% increase, 2.6 citation rate), which made them tempting to build a measurement section around. I rejected using them as the basis for how to measure AI visibility, for the reason laid out in Disagreement 2 and recommendation 12: no disclosed baseline, sample size, or definition of "citation," combined with promotional language ("let the experts handle it," "my DMs are open") that reads as lead generation rather than teaching. I kept his posts in the document only as a contrast case, not as a source of method.


---



## Part 4: My Original Ideas

**The Citation Recommendation Gap Ledger.** None of the ten sources describe tracking this as an ongoing practice. Lily Ray's finding (recommendation 9) is a one-time 100-query snapshot, and every visibility tool referenced in this research (including Milosz Krasinski's) reports a single blended "citation" or "visibility" number.

The idea: maintain a running weekly log, per tracked query set, with three columns instead of one (a) was the brand cited as a source, (b) was the brand named in the AI's actual recommendation, and (c) what content format produced the citation (self-authored "best of" listicle, third-party mention, product/comparison page, or forum/UGC mention). Over eight to twelve weeks, this turns Lily Ray's single finding into a diagnostic: if a brand's cited-but-not-recommended gap is concentrated in one content format (self-authored listicles, say), that's a specific, fixable production decision, stop writing "best of" posts that name competitors, and go earn third-party mentions instead rather than a vague sense that "AI visibility isn't converting."

Why I think it could work: it doesn't require new data collection, just re-tagging data most AI-visibility tools already surface (which query, which format, cited vs. not) in a way none of the sources I found currently do. The risk is that it assumes a tool exists (or a manual process is sustainable) that can classify "recommended" vs. "merely cited" reliably at scale. Lily Ray did this by hand for 100 queries over three dates, which is not yet a weekly-cadence operation. That's a real, untested assumption, flagged again below.

**Pilot run.** I built a working version of this rather than leaving it as a proposal: `gap_ledger_pilot.xlsx` (the ledger, with live formulas) and `gap_ledger.py` (a reusable CLI/importable version of the same logic, run against `sample_rows.csv`) are in this repo alongside this document. I ran six real queries in this exact topic space, several deliberately chosen to overlap with companies in `research/sources.md`, through a live web-search tool and manually classified each result for self-citation vs. recommendation. Two results stood out. Rankability (Nathan Gotch, source #6) self-cited its own "best X" listicle in two separate queries and won the top recommendation slot in neither, a clean, repeated gap. MarketMuse (Jeff Coyle, source #5) never self-cited in this pilot at all, and still won the most substantively-described top recommendation, purely on third-party mentions, the cleanest possible confirmation of recommendation 9's mechanism, and a nice bonus: it gives Jeff Coyle's otherwise-thin section in this research (see "Weaknesses," below) one real, concrete data point.


---



## Part 5: Weaknesses of This Playbook

**Every quantitative claim in this document comes from a party with a commercial interest in the answer.** Ahrefs' llms.txt study serves Ahrefs' own tooling narrative; MarketMuse, Rankability, and SparkToro (Jeff Coyle, Nathan Gotch, Amanda Natividad's employer context) all sell products adjacent to the exact behaviors their founders recommend. I haven't found an independent, non-vendor replication of any single statistic in this document, including Lily Ray's 69% figure, which, while more methodologically transparent than most sources here, is still self-published on her own Substack, not peer-reviewed or third-party audited.

**Two of the ten profiled experts (Eric Siu, Areej AbuAli) have no collected public material actually about AI-powered SEO content production.** Eric Siu's two captured LinkedIn posts are about gamifying internal AI-tool adoption at his agency, a genuinely interesting idea, but not about content or search. Areej AbuAli's captured material is a community-building book description and a newsletter sponsorship rate card. Their inclusion in the original ten rests on reputation and role, not on verified content I can point to, and this playbook does not draw any recommendation from either of them as a result. That's a real gap in the evidence base underneath the original research, not just this document.

**The research sample is small and recent ten practitioners, almost entirely LinkedIn posts from a single six-week window (roughly late May through mid-July 2026).** AI search behavior is moving fast enough that Julia McCoy says so explicitly in her own post ("what I'm showing today will be outdated in 6 months"). Nothing here should be read as stable guidance beyond roughly a two-quarter horizon without re-checking.

**Nothing in this playbook has been tested by me.** It is a synthesis and adjudication of other people's claims, not a report of an experiment I ran. Where I "take a side" in Part 2, that's a judgment call about which source's evidence is stronger, not a verified outcome.

**Coverage of Jeff Coyle is positioning only.** The collected material (an award announcement, two webinar links) never surfaced his actual topical-authority methodology in his own words, so this playbook cites his reputation as an infrastructure-builder without being able to cite a specific claim of his, a gap I'd close before relying on this document for anything MarketMuse-specific.

**Two research artifacts referenced in this repository's own structure ** `research/other/collection-notes.md` **and** `research/other/collect_youtube_transcripts.py` ** returned empty when I checked them, and two of the three Nathan Gotch video transcripts referenced in** `sources.md` **were not retrievable at their expected paths.** I'm noting this rather than papering over it: the underlying research folder is less complete than its own README describes, and I built this playbook only from what I could actually verify was there.

---



## Part 6: Who I Would NOT Recommend Following and Why

**Milosz Krasinski.** Not because the underlying work is necessarily bad, but because his public posts model exactly the habit this whole playbook argues against: results presented as settled numbers (80%, 2.6 citation rate) with no baseline, no sample size, and no definition of terms, wrapped in openly promotional framing ("let the experts handle it," "my DMs are open"). One post even has a typo in its own timestamp ("n1 week ago"), a small thing, but it's consistent with content built for engagement rather than for someone to learn from and act on. Following him as a source of method risks importing unverified numbers as if they were general, replicable principles.

**Areej AbuAli, specifically for this topic.** I want to be precise about the scope of this judgment: her Women in Tech SEO community work and her Search Engine Land diversity award are real, and I'm not questioning her standing in the industry generally. But for AI-powered SEO content production specifically, the public material collected in this research shows no documented point of view, workflow, or case study on the topic at all. Recommending someone as a source on a subject they haven't publicly demonstrated expertise in regardless of how credible they are elsewhere, is the same mistake as trusting Milosz Krasinski's numbers without a methodology. Credibility in one domain doesn't transfer automatically to another.

**Eric Siu, also specifically for this topic, for the same reason as Areej AbuAli.** His original inclusion rationale ("runs AI content experiments on client accounts... reports results publicly via his podcasts") is plausible and may well be true on the podcasts themselves, but neither collected LinkedIn post is about SEO content both are about internally gamifying AI-tool adoption. Until his podcast content is actually pulled into this research (it isn't, yet), I'd treat him as unverified for this specific playbook rather than exclude him from the industry generally.

---



## Sources

Full profiles, roles, and inclusion rationale for all ten experts: `[research/sources.md](research/sources.md)`
Raw collected posts and transcripts: `[research/linkedin-posts/](research/linkedin-posts/)`, `[research/youtube-transcripts/](research/youtube-transcripts/)` 