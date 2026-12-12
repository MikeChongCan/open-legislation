# The TRACE Act, NVIDIA oversight and campaign donations

**United States · December 12, 2026 · All amounts in US dollars**

[Explore the interactive campaign map](https://open-legislation.infoflow.app/) · [Read the full report](https://open-legislation.infoflow.app/report.html)

Rep. **John Moolenaar** connects the two inquiries. He helped lead the House investigation of NVIDIA and cosponsored a bill to require registration for some AI model downloads. Two donors who listed Anthropic as their employer each gave $7,000 to both Moolenaar and Sen. Mike Rounds on matching dates.

The filings establish overlap. They do not show that a company directed the donations, wrote the bill, arranged the questioning, bought coverage or secured a policy concession.

[29 lawmakers](data/comparison.csv) · [Company comparison](data/summary.csv) · [FEC transactions](data/ledger.csv) · [Supplemental filings](data/filings.csv) · [Microsoft history](data/microsoft.csv) · [Lean checks](Capture/Amounts.lean)

[Open-model advocates, the committee vote and outside spending](#5-who-backs-open-models-and-where-does-the-money-go)

## 1. Who acted, and when?

Solid arrows show documented actions. Dashed arrows show policy positions. Campaign committees received the contributions.

```mermaid
flowchart TB
  J["Josh Gottheimer · D-NJ"] -->|Sponsor| T["Dec 9 · TRACE Act<br/>H.R. 11301"]
  M["John Moolenaar · R-MI"] -->|Original cosponsor| T
  J -->|Sponsor| C["June 30 · Cloud Security Act<br/>H.R. 9546"]
  M -->|Cosponsor| C
  M -->|Requested appearance| H["November · House request"]
  B["Brian Mast and Rick Crawford"] -->|Joined request| H
  H --> I["Dec 1 · Sworn House interview"]
  M -->|Released transcript with Mast| I
  S["Tim Scott, Elizabeth Warren and others"] -->|Dec 3 Senate hearing| N["Jensen Huang and NVIDIA<br/>Chip diversion and export controls"]
  I --> N
  A["Jack Clark · Anthropic"] -.Export limits for certain weights.-> P["Policy positions<br/>Drafting role unverified"]
  W["Brad Smith · Microsoft"] -.Cloud customer verification.-> P
```

- **April 16, 2025.** A [House letter](https://selectcommitteeontheccp.house.gov/sites/evo-subsites/selectcommitteeontheccp.house.gov/files/evo-media-document/Nvidia%20Letter.pdf) requested information about NVIDIA customers. The earliest matching Anthropic employee contribution to Moolenaar's principal committee in this sample was September 29, 2025. That payment cannot explain the earlier letter.
- **June 25, 2025.** Anthropic cofounder Jack Clark supported tighter compute export controls and restrictions on exporting certain model weights in [written testimony](https://docs.house.gov/meetings/ZS/ZS00/20250625/118428/HHRG-119-ZS00-Wstate-ClarkJ-20250625.pdf). In January 2026, Dario Amodei [opposed allowing H200 sales to China](https://www.axios.com/2026/01/20/anthropic-ceo-admodei-nvidia-chips-china-trump). The two TRACE authors had already teamed up on the [Cloud Security Act](https://www.govinfo.gov/content/pkg/BILLS-119hr9546ih/pdf/BILLS-119hr9546ih.pdf) by June 2026.
- **November 2026.** The chairs of the House Foreign Affairs, China and Intelligence committees [announced that Huang and NVIDIA's general counsel had agreed to appear](https://intelligence.house.gov/2026/11/17/jensen-huang-and-nvidia-agree-to-appear-before-congress/). The inquiry concerned possible chip diversion to China, customer checks and national security. Huang gave a sworn interview behind closed doors on December 1. [Mast and Moolenaar released the transcript](https://chinaselectcommittee.house.gov/media/press-releases/chairmen-moolenaar-and-mast-release-complete-transcript-of-jensen-huang-transcribed-interview) on December 4. Questioning alone establishes no violation.
- **December 3.** The [Senate Banking Committee hearing](https://www.banking.senate.gov/hearings/protecting-americas-ai-advantage-oversight-of-us-export-controls) was separate. See [Huang's testimony](https://www.banking.senate.gov/imo/media/doc/huang_testimony_12-3-26.pdf), [Warren's questions](https://www.banking.senate.gov/newsroom/minority/warren-closing-questions-for-nvidia-ceo-jensen-huang/) and [Scott's preservation request](https://www.scott.senate.gov/wp-content/uploads/12.3.2026-Document-Preservation-Letter-NVIDIA.pdf). The 23 speakers form the Senate sample. Their inclusion does not imply sponsorship or a vote on TRACE.

## 2. Which downloads would TRACE cover?

[H.R. 11301](https://legilist.com/bill/119/hr/11301) went to the House Committee on Energy and Commerce on December 9. It has not become law. The [sponsors' announcement](https://gottheimer.house.gov/posts/release-gottheimer-moolenaar-introduce-bipartisan-legislation-to-stop-cybercriminals-from-using-open-source-ai-hacking-tools) names GitHub and Hugging Face and cites attribution of foreign cyber threats. This reading follows section 2 of the [11-page draft](https://d12t4t5x3vyizu.cloudfront.net/gottheimer.house.gov/uploads/2026/12/TRACE_Act_xml.pdf). The PDF footer dates it December 7, before Microsoft's December 8 public proposal. The order of the announcements cannot establish that Microsoft's blog triggered drafting.

```mermaid
flowchart TD
  A["US-based service or service with US users<br/>Public or account-holder downloads"] --> B{"Defined item and required foreign origin?"}
  B -->|No| X["No registration under this section"]
  B -->|Yes| C{"Foundation model?"}
  C -->|Yes| D{"Parameter threshold met, designation,<br/>or declared covered use?"}
  D -->|No| X
  D -->|Any one| R["Register before upload or download"]
  C -->|Defined agent or tool| R
  R --> U["Uploaders · Government ID for individuals<br/>Entity documentation and beneficial owners for organizations"]
  R --> V["Downloaders · Name, country, verified email and phone<br/>Affiliation and payment details where applicable"]
```

**Origin.** The item must come from a foreign entity of concern through development or provision, or derive from its foundation model. Fine-tuning, distillation, merging and quantization can count. A license, language or country label alone cannot decide coverage. Commerce would have one year after enactment to implement the registration requirement and set parameter levels, with updates at least annually. Under this reading of section 2(f)(5), only foundation models face the additional threshold test. The relationship between designation and origin may need clarification.

**Competition.** The definition of downloading includes transfers of weights or files over the web, a command line or an API. Remote inference alone and possession of local files are different activities. Hosts might impose broader login requirements or remove hard-to-classify derivatives to reduce compliance costs. That could disadvantage small distributors and favor hosted inference services. This is a prediction. The draft neither bans all open models nor requires government ID from every downloader.

**Limits.** Fines could reach $50,000 per platform violation or $10,000 per knowing false statement by a user. Section 2(d) provides a conditional safe harbor. Registration information includes time, IP address and model identity. The draft restricts sale, advertising, training and disclosure, and requires deletion within two years of last account access. Section 2(e) grants no authority to deny compliant users access and requires no pre-upload approval. The December 2 [SAFE AI discussion draft](https://sarajacobs.house.gov/imo/media/doc/safe_ai_act.pdf) from Jacobs, Maloy and Beyer and [California AB 1 and SB 27](https://oag.ca.gov/news/press-releases/attorney-general-bonta-sponsors-ai-bills-urgently-needed-respond-evolving-risks) are separate proposals.

## 3. Where the money went

```mermaid
flowchart LR
  A["Anthropic"] -->|40 million for education and policy| P["Public First Action"]
  P -->|Thank-you ads confirmed| G["Gottheimer"]
  P -->|Named in ad plan| M["Moolenaar"]
  P -->|Named in ad plan| B["Mast"]
  D["Dario Amodei personally"] -->|May 4 · 1 million| F["Public First<br/>C00930503"]
  E["Individuals listing Anthropic"] -->|14,000| G
  E -->|31,750| M
  E -->|26,000 by employer field| B
  MS["Microsoft MSVPAC"] -->|2,500 this cycle| G
  MS -->|10,000 this cycle| B
  AP["Anthropic PAC"] -->|2,500| B
  AP -->|1,000| R["Crawford"]
```

[Anthropic says its two corporate grants](https://www.anthropic.com/news/donation-public-first-action) were restricted to public education and policy. [ABC News](https://abcnews.com/Politics/ai-industry-2026-midterms-government-regulations-looming/story?id=131610305) confirmed that Public First Action ran ads thanking Gottheimer. The organization's [July announcement](https://publicfirstaction.us/news/public-first-action-launches-15-million-conservative-ai-consensus-project) named Moolenaar and Mast in a planned campaign. It gives no basis for assigning any part of the $40 million to individual lawmakers. Amodei personally gave $1 million to [Public First](https://www.fec.gov/data/committee/C00930503/?cycle=2026), a separate entity. See filing 2020830, transaction SA11AI.4169, image 202610139908697620.

### House principal campaign committees

|Member|Individuals listing Anthropic|Anthropic PAC|Microsoft PAC|Other entries|
|---|---:|---:|---:|---|
|Josh Gottheimer|14,000|0|2,500|Google PAC 4,500 and Meta PAC 1,500. Jersey Values PAC separately received 15,000 from individuals.|
|John Moolenaar|31,750|0|0|SpaceX PAC 15,000 and Amazon PAC 1,000. The individual total includes 3,750 in October.|
|Brian Mast|26,000|2,500|10,000|Another 14,000 lists Anthropic under occupation. Mast Victory received 17,000 separately.|
|Rick Crawford|7,000|1,000|0|Crawford Victory received 35,000. The campaign attributed 3,500 of that amount.|

The [ledger](data/ledger.csv) and [filing extracts](data/filings.csv) cover selected channels in the 2025–26 cycle before a full refund reconciliation. Direct receipts exclude joint fundraising allocations. For Mast, the strict employer field gives $26,000. Including apparent employer and occupation reversals raises the figure to $40,000. Crawford's $35,000 went to a joint fundraising account. See filing 2053957, SA12.16844. The files include Gregory Meeks and Jim Himes as Democratic committee counterparts for comparison. Neither was among the three requesting chairs.

**Microsoft.** [Gottheimer's biography](https://gottheimer.house.gov/about-josh) lists his former role as Microsoft's general manager for corporate strategy. [MSVPAC disbursements coded 24K](data/microsoft.csv) total $13,000 for Gottheimer and $15,000 for Moolenaar over the 2014–24 cycles. The 2026 figures are $2,500 and zero. Microsoft's [December 8 proposal](https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/) supports cloud customer checks and authority to delay dangerous releases. Microsoft, GitHub and NVIDIA also signed an [open-weights letter](https://images.nvidia.com/pdf/Open-Weights-and-American-AI-Leadership.pdf). Cloud checks differ from file download registration. Microsoft, Anthropic and NVIDIA also have [investment and compute agreements](https://blogs.nvidia.com/blog/microsoft-nvidia-anthropic-announce-partnership/).

### Donors across chambers

```mermaid
flowchart LR
  X["May 19 · Trenton Bricken"] -->|7,000| H["House · Moolenaar"]
  X -->|Two gifts of 3,500| S["Senate · Mike Rounds"]
  Y["May 20 · Peter Lofgren"] -->|7,000| H
  Y -->|Two gifts of 3,500| S
  Y -->|Oct 5 · Two gifts totaling 35,000| J["Crawford Victory"]
  J -->|Attributed share 3,500| R["House · Crawford"]
  Y -->|June 8 · 999,900| P["Public First"]
```

The matches use names and reported employers, without residential addresses. The same-day pattern alone cannot establish employer coordination. See [FEC individual receipts](https://www.fec.gov/files/bulk-downloads/2026/indiv26.zip), images 202607159875161808 and 202607159875161810 for Moolenaar, and filing 1997215 for Rounds. Steven Bills and Todor Markov each gave Gottheimer $7,000. Daniel Ziegler and Tao Lin each gave Moolenaar $7,000. The [October 22 archive](https://www.fec.gov/files/bulk-downloads/electronic/20261022.zip), file 2039153.fec, adds $3,500 from Collin Burns and $250 from Sihao Huang.

## 4. The 23 Senate speakers

For the [23 speakers identified by Kadoa](https://www.kadoa.com/congress/insights/ai-donations-huang-hearing), the [FEC bulk files](https://www.fec.gov/data/browse-data/?tab=bulk-data) show **$222,100** in principal campaign receipts from individuals listing Anthropic and **$26,500** from Anthropic PAC to 11 senators. Microsoft PAC gave **$32,500** on the same basis. Selected filings separately show $32,000 in additional individual entries and $237,700 in allocation memos. Later amendments may change these numbers. The supplemental review is incomplete.

|Senator|Individual bulk|Individual supplement|Joint allocation memo|Anthropic PAC|Microsoft PAC|
|---|---:|---:|---:|---:|---:|
|Mark Warner|59,500|0|35,000|2,500|5,000|
|Mike Rounds|61,600|0|41,000|1,500|5,000|
|Jack Reed|47,000|0|0|3,500|10,000|
|Pete Ricketts|0|500|52,500|2,000|7,500|
|Dave McCormick|0|0|45,700|2,000|0|
|Chris Van Hollen|0|0|49,000|0|0|
|Lisa Blunt Rochester|35,000|0|0|3,500|0|
|Bill Hagerty|0|0|0|2,000|0|
|Ruben Gallego|0|0|0|0|0|
|Kevin Cramer|7,000|0|0|1,000|2,500|
|Catherine Cortez Masto|5,000|0|0|0|0|
|Jim Banks|7,000|31,500|14,000|2,500|0|
|Katie Britt|0|0|0|0|0|
|Thom Tillis|0|0|0|0|0|
|Bernie Moreno|0|0|0|3,500|0|
|Raphael Warnock|0|0|0|2,500|0|
|Angela Alsobrooks|0|0|0|0|0|
|Cynthia Lummis|0|0|0|0|2,500|
|Mike Crapo|0|0|0|0|0|
|Elizabeth Warren|0|0|0|0|0|
|John Kennedy|0|0|0|0|0|
|Andy Kim|0|0|500|0|0|
|Tim Scott|0|0|0|0|0|

**Reading the table.** The three Anthropic-related categories for Warner give 59,500 + 35,000 + 2,500 = 97,000. Through Q3, Rounds had 61,600 + 23,500 + 1,500 = 86,600. Pre-election filing 2037744 adds $17,500 of allocations. The original donation date may differ from the transfer date. Banks filing 1994865 reports $31,500 directly and $14,000 in allocations that the individual bulk file did not reproduce. Both appear separately. Warren, Gallego and Kennedy criticized Huang despite no matched Anthropic employee or PAC contributions to their principal accounts.

```mermaid
flowchart LR
  E["Individuals listing Anthropic"] -->|100,000 gross| J["Pete Ricketts Victory Fund"]
  J -->|Q2 attributed 35,000<br/>Q3 attributed 17,500| P["Pete Ricketts for Senate"]
  A["Anthropic PAC"] -->|Sep 25 · 2,000| P
  E -->|Additional pre-election entry 500| P
  P -->|Through Q3 only| R["52,500 + 2,000 = 54,500<br/>Do not add the gross 100,000 again"]
```

**Why published totals differ.** [Kevin Bass](https://x.com/kevinnbass/status/2128592676119351630) reported about $1.2 million across 19 senators, including broader fundraising organizations and lobbyists. [Kadoa](https://www.kadoa.com/congress/insights/ai-donations-huang-hearing) included principal committees and leadership PACs, reporting $578,600 from employees and $30,000 from the PAC. [BeInCrypto](https://beincrypto.com/anthropic-donations-senators-jensen-huang-hearing/) reported about $481,000 for principal accounts. These scopes differ. Treating the full $1.2 million as corporate payments to senators would misstate the evidence. We compared members and selected amounts with the [Bass dataset](https://github.com/kevinnbass/anthropic-network-money-congress/tree/c8b3e2bc655463bc95e607739c7b9117010b8b0a) and checked individual records independently.

## 5. Who backs open models, and where does the money go?

**The clearest financial overlap runs through Andreessen Horowitz (a16z).** Individuals listing the firm gave to members on both sides of an open-model vote, to TRACE sponsor Josh Gottheimer and to NVIDIA hearing participant Mike Rounds. Separately, A16Z Capital Management gave $50 million to a super PAC. Those payments went to different accounts and served different purposes. None of the filings reviewed identifies spending specifically to defeat TRACE.

[77 lawmakers](data/open-models.csv) · [1,583 campaign entries](data/open-receipts.csv) · [Selected funding transfers](data/open-network.csv) · [Independent spending](data/open-spending.csv) · [Lean checks](Capture/OpenModels.lean)

### Three different positions

1. **Criticizing TRACE.** On December 10, Coin Center executive director Peter Van Valkenburgh raised constitutional concerns about anonymous publication and receipt of information. He said he had yet to see the text. Hugging Face CEO Clem Delangue asked Gottheimer for a meeting. The [archived exchange](https://sourcemap.news/story/2026-12-11/trace-act-model-download-registration/) establishes a critical reaction and a meeting request, respectively. I found no public statement in the reviewed material from NVIDIA, Microsoft, a16z or a federal legislator explicitly opposing H.R. 11301 by December 12.
2. **Defending open weights generally.** NVIDIA, Microsoft, Meta, a16z, Hugging Face, GitHub and Mozilla signed the [open-weights letter](https://images.nvidia.com/pdf/Open-Weights-and-American-AI-Leadership.pdf). [a16z published its own policy case](https://a16z.com/asserting-american-leadership-in-open-source-ai/). [Reporting on a September 28 lobbying call](https://www.politico.com/news/2026/12/10/nvidia-microsoft-tech-execs-against-new-ai-rules-01203888) described NVIDIA and Microsoft organizing against proposed restrictions. That call predates TRACE. Access to weights alone does not guarantee the right to modify and redistribute a model.
3. **Promoting US alternatives.** Rep. Gabe Evans introduced [H.R. 10152](https://www.govinfo.gov/content/pkg/BILLS-119hr10152ih/pdf/BILLS-119hr10152ih.pdf) on August 27. Its introduced text counts downloadable weights or a qualifying open license. Section 4 grants no power under this bill to ban or restrict open models. [Sen. Tom Cotton introduced the companion on December 10](https://www.cotton.senate.gov/news/press-releases/cotton-introduces-bill-to-accelerate-american-open-ai-model-development-and-adoption/) to compete with Chinese models. [Sen. Jim Banks advocated US open-source AI in August](https://www.banks.senate.gov/news/press-releases/sen-banks-calls-for-u-s-open-source-ai-leadership-to-counter-china/) and [questioned Huang in December](https://www.banks.senate.gov/news/press-releases/sen-banks-presses-nvidia-ceo-jensen-huang-at-senate-banking-committee-hearing-on-ai-export-controls/). A lawmaker can support domestic open weights and stricter foreign technology controls at the same time.

### A measurable comparison

The [September 16 House Energy and Commerce roll call](https://docs.house.gov/meetings/IF/IF00/20260916/119573/CRPT-119-IF00-Vote006-20260916.pdf) advanced H.R. 10152 by 26–21. The table covers the 47 recorded votes only. These are principal campaign committee entries dated January 1, 2025 through September 15, 2026. Individual rows use self-reported employers. PAC rows use the paying committee's disclosures.

|Source in the FEC files|26 yes votes|21 no votes|
|---|---:|---:|
|a16z individuals|$106,000|$27,500|
|Meta individuals|$13,582|$3,117|
|Microsoft individuals|$7,000|$33,788|
|NVIDIA individuals|$0|$2,000|
|Anthropic individuals|$85,786|$114,361|
|Microsoft PAC|$35,000|$37,000|
|Meta PAC|$19,000|$21,000|
|NVIDIA PAC|$0|$0|
|Anthropic PAC|$11,500|$0|
|Google individuals|$67,880|$21,834|
|Google LLC NetPAC|$80,000|$75,500|
|OpenAI individuals|$0|$8,000|

Ten of 26 yes voters and three of 21 no voters had positive a16z individual totals. Brett Guthrie received $21,000. Jay Obernolte and Jake Auchincloss each received $14,000 and voted differently. **Every recorded yes was Republican and every recorded no was Democratic.** This vote cannot separate party affiliation from a vote-specific relationship with donors. A no vote on this bill alone says little about support for open source in general.

The same employer filter found no matches for Hugging Face, GitHub, Mozilla, Mistral AI, Ollama or the Linux Foundation across the 77 principal committees. This filter misses alternate spellings, unitemized donations, gifts through other accounts and lobbying. The zero for NVIDIA PAC is limited to the selected period and recipients.

### Google and OpenAI across the 77 campaigns

The [438 Google and OpenAI receipt rows](data/open-receipts.csv) use the same December 6, 2026 FEC snapshot and [campaign-specific cutoffs](data/open-models.csv). From January 1, 2025 to each exclusive cutoff, individuals listing Google accounted for a net **$231,667** across 34 principal committees. There were 33 positive totals. Tim Scott’s [committee](https://www.fec.gov/data/committee/C00540302/) had a negative $2,000 balance in that channel. The calculation retains signed adjustments and does not classify each negative entry as a refund. [Google LLC NetPAC](https://www.fec.gov/data/committee/C00428623/?cycle=2026) gave **$231,500** across 46. The groups overlap. Individuals listing OpenAI gave **$29,250** across 11. The [committee master](https://www.fec.gov/files/bulk-downloads/2026/cm26.zip) search found no connected PAC under OpenAI or Open AI. The site leaves its PAC channel untracked. [OpenAI stated on June 1](https://openai.com/index/our-views-on-ai-policy-and-political-advocacy/) that it had no employee-funded PAC. [Google describes NetPAC separately](https://www.google.com/publicpolicy/transparency/) from its corporate activity.

For TRACE sponsor Josh Gottheimer the three totals were $3,300, $4,500 and $500 respectively. Original cosponsor John Moolenaar had no match in those channels. The highest OpenAI employer match went to Pete Ricketts ($9,250). Mike Rounds had the largest Google employer match ($49,400).

The employer filter accepts Google and OpenAI with common corporate suffixes after removing periods, commas and spaces. It includes “Open AI” and excludes separately reported Alphabet, Google Cloud, Google DeepMind and Google Ventures. These records cannot establish direction by the companies or personal donations by their CEOs. The [two Brockman gifts](data/open-network.csv) to Leading the Future belong to a separate super PAC account. The visualization shows those individual gifts separately from OpenAI employer matches.

### Amazon, SpaceX, AMD and Intel

These four filters add 484 entries totaling **$570,460** across the same 77 campaigns. The figures use the December 6, 2026 bulk snapshot and cover January 1, 2025 through the day before each [campaign cutoff](data/open-models.csv). The links below open the FEC committee pages.

| Organization | Individuals by reported employer | PAC | Combined |
|---|---:|---:|---:|
| [Amazon](https://www.fec.gov/data/committee/C00360354/) | $71,255 | $175,000 | $246,255 |
| [SpaceX](https://www.fec.gov/data/committee/C00411116/) | $18,457 | $249,000 | $267,457 |
| [AMD](https://www.fec.gov/data/committee/C00404483/) | $20,260 | $2,500 | $22,760 |
| [Intel](https://www.fec.gov/data/committee/C00125641/) | $5,488 | $28,500 | $33,988 |

Amazon includes Amazon.com, Amazon.com Services, Amazon Web Services and $400 reported as AWS. SpaceX includes Space Exploration Technologies. AMD includes Advanced Micro Devices. Short employer names can be ambiguous. The [ledger](data/open-receipts.csv) preserves each reported label. An employer match alone does not establish company direction or a personal gift from an executive.

The PAC totals exclude memo entries marked X. For example, two $5,000 memo entries in SpaceX filing 2010854 do not increase Bill Hagerty’s $10,000 PAC total. The Amazon and SpaceX PAC figures agree with the [earlier ledger summary](data/summary.csv) for all 29 overlapping campaigns.

### The same names recur across issues

```mermaid
flowchart LR
  E["Individuals listing a16z"] -->|106,000| Y["10 House yes voters"]
  E -->|27,500| N["3 House no voters"]
  E -->|7,000| G["Josh Gottheimer<br/>TRACE sponsor"]
  E -->|21,000| R["Mike Rounds<br/>NVIDIA hearing"]
  M["Individuals listing Meta"] -->|17,000| G
  A["Individuals listing Anthropic"] -->|35,000| T["Tom Cotton<br/>Senate companion sponsor"]
  A -->|61,600 bulk only| R
  F["Marc Andreessen and Ben Horowitz"] -->|12,000 each| C["Cotton Majority Committee<br/>Joint fundraising"]
```

- **Cotton.** Marc Andreessen and Ben Horowitz each gave $8,333 in February and $3,667 in September 2025 to the [Cotton Majority Committee](https://www.fec.gov/data/committee/C00774703/?cycle=2026). Its $24,000 gross receipts cannot be assigned in full to Cotton's principal account. That account separately lists $35,000 from individuals reporting Anthropic, $2,500 from Anthropic PAC and $1,500 from Meta PAC.
- **Evans.** The selected pre-vote records show $1,000 from an individual listing Meta. On October 21, Jobs and Democracy PAC reported spending against Evans totaling $599,445 for production and digital ads, filing 2037939. This happened **after** the committee vote. The filing identifies the electoral target and spending categories without establishing the bill as the reason.
- **TRACE and NVIDIA.** Gottheimer also received $1,500 from Meta PAC and $2,500 from Microsoft PAC. No corresponding a16z, Meta, Microsoft or NVIDIA matches appeared for Moolenaar in this comparison. Across the original 23 senators, the employer filter found $9,936 for NVIDIA, $28,405 for Meta and $21,000 for a16z. All of the latter went to Rounds. These figures exclude joint allocations and supplemental filings.

### Outside spending can point in opposite directions

```mermaid
flowchart TD
  A["A16Z Capital Management"] -->|Two payments of 25 million| L["Leading the Future<br/>C00916114"]
  B["Greg and Anna Brockman"] -->|12.5 million each| L
  L -->|24.5 million| T["Think Big<br/>C00923417"]
  L -->|22.5 million| M["American Mission<br/>C00916692"]
  T -->|Support · 638,280.16| N["Rob Menendez · No"]
  T -->|Support · 289,695.39| C["Yvette Clarke · No"]
  M -->|Support · 259,682.32| O["Jay Obernolte · Yes"]
  M -->|Support · 229,747.22| R["Mike Rounds"]
  M -->|Support · 212,297.49| H["Bill Hagerty"]
```

The arrows show separate filings, not earmarked paths. [Leading the Future](https://www.fec.gov/data/committee/C00916114/?cycle=2026) reported two $25 million A16Z payments on August 22, 2025 and February 11, 2026. The partnership attribution memos for Andreessen and Horowitz describe the same money. Counting them again would double it. The Brockmans gave personally. Transfers to other committees and purchases of ads must also stay separate. These are selected flows, not a complete balance sheet.

The recipients of favorable advertising include two no voters and one yes voter. No candidate received these sums as a campaign contribution. [Ad research](https://www.bellingcat.com/news/2026/11/02/ai-super-pacs-political-advertising/) illustrates why electoral spending by an AI-backed committee cannot automatically be classified as open-source advocacy. As a separate race comparison, the extract includes $8,042,236.57 in Think Big opposition entries targeting Alexander Bores in NY-12. He is outside the 77-member sample.

**How amendments change the answer.** [Early reporting](https://newjerseyglobe.com/congress/all-of-a-sudden-the-ai-industry-is-spending-big-on-rob-menendez/amp/) put the Menendez ad buy near $662,000. Filing 1985950 replaced 1976666. Using only the five replacement entries gives $638,280.16. Adding both versions would incorrectly report $1,300,179.01. The [FEC explains why both appear](https://www.fec.gov/campaign-finance-data/independent-expenditures-file-description/).

## 6. Assessing regulatory capture

- **Evidence for concern.** Registration could raise costs for open-weight distribution. Donors and policy groups supporting tighter controls have contributed to campaigns or publicly praised lawmakers. Some donors overlap across chambers.
- **Counterevidence.** Oversight preceded the first matching Moolenaar donation. Several critics had no matched contributions. Microsoft supported both cloud verification and an open-weights letter.
- **Missing evidence.** The records do not establish that Amodei, Anthropic or Microsoft directed TRACE drafting, arranged questioning or secured legislative language in return for money. Draft histories, meeting records, lobbying instructions or restricted spending records could test those claims.
- **Media funding.** [Tarbell lists Coefficient Giving](https://www.tarbellcenter.org/about) as a donor. A [Transformer editorial](https://www.transformernews.ai/p/jensen-huang-should-resign-nvidia-affair-megaspeed) called for Huang to resign on November 9. The institutional funding and editorial position are documented. No evidence reviewed establishes payment for that article. See the [editorial independence policy](https://www.tarbellcenter.org/editorial-independence).

## 7. Reproducing the analysis

1. Match principal committees using the [candidate file](https://www.fec.gov/files/bulk-downloads/2026/cn26.zip). Read only itcont.txt from the [individual archive](https://www.fec.gov/files/bulk-downloads/2026/indiv26.zip) to avoid duplicating date partitions. Include types 10, 15 and 15E with exact normalized employer matches. Exclude X memos and conduit-side 24T. Use 24K for [committee disbursements](https://www.fec.gov/files/bulk-downloads/2026/pas226.zip). Check unique FEC row IDs and keep negative reversals. Refunds were not fully traced. See [transaction codes](https://www.fec.gov/campaign-finance-data/transaction-type-code-descriptions/).
2. The bulk snapshot dates to December 6. The script accepts dates from January 1, 2025 through December 9, 2026, subject to reporting lag. Selected [daily electronic filings](https://www.fec.gov/data/browse-data/?tab=filings) supplement SA11AI and SA12. Deduplicate by filing and transaction ID. Keep joint gross receipts, allocations, leadership PACs and outside ads separate. Zero means no match within scope. Employer fields are self-reported.
3. data/summary.csv covers bulk data. data/comparison.csv separates supplements and attribution memos. Its amounts refer to Anthropic except for the last Microsoft PAC column. DailyArchive in data/filings.csv refers to the archive date, which may differ from signing. See [SHA-256 checksums](data/SHA256SUMS). The repository excludes large FEC archives.
4. Research used OMP through Token Gate with Grok and two routes to the same DeepSeek model, as well as Claude Opus and agy. Original filing 2039153 resolved conflicting accounts of the additional $3,750 in October.

### Open-model sample and corrections

[Vote coding](data/open-vote.txt) follows the committee PDF, saved as vote.pdf for hashing. The sample combines the original 29 lawmakers, the 47 voters and Cotton. The new tables use bulk records only, without the earlier filing supplements. The exclusive cutoffs are September 16 for voters, December 10 for Cotton and December 9 for the original 29, all in 2026. December 9 is a common comparison cutoff, not the hearing date. The December 6 snapshot may omit later filings. The earlier $31,750 Moolenaar total includes $3,750 outside this bulk extract.

The [extraction script](scripts/open_models.py) lists employer aliases and committee IDs. It reads [other committee transactions](https://www.fec.gov/files/bulk-downloads/2026/oth26.zip) and [independent expenditures](https://www.fec.gov/files/bulk-downloads/2026/independent_expenditure_2026.csv) in addition to the three bulk inputs above. Spending uses dissemination date where present, otherwise expense date. It excludes filings identified as superseded by the same spender. S means support and O means oppose. Bores and the post-vote Evans example use the December 9 cutoff. FEC files change over time. Match the saved checksums before comparing results.

**Correction.** The [candidate payment file](https://www.fec.gov/campaign-finance-data/contributions-committees-candidates-file-description/) has a candidate ID before the transaction ID. Correcting the column mapping restored the filing references and excluded two $5,000 SpaceX PAC memo entries for Bill Hagerty in filing 2010854. The original comparison now shows $10,000 instead of $20,000. No other original summary amount changed.

Searches for this comparison used agy, Claude Opus, and OMP with Token Gate Grok and Kimi K3.1 Pro at low reasoning effort. The calculations use FEC records, independently of model estimates.

Use Python 3 and Lean 4.36. With the included CSV files, run only the last two commands. A full rebuild requires cn26.zip, indiv26.zip, even-year pas214.zip through pas226.zip and the seven daily archives listed in scripts/filings.py. Example sources are https://www.fec.gov/files/bulk-downloads/2024/pas224.zip and https://www.fec.gov/files/bulk-downloads/electronic/20261022.zip.

```sh
python3 scripts/audit.py "$FEC_DIR"
python3 scripts/open_models.py "$FEC_DIR"
python3 scripts/history.py "$FEC_DIR"
python3 scripts/filings.py "$FEC_DIR"
python3 scripts/checks.py
lake build
```

The [statutory model](Capture/Trace.lean) checks origin, thresholds and platform scope under the stated reading. The [amount proofs](Capture/Amounts.lean) check selected receipts and dates. A [counterexample](Capture/Reason.lean) holds the observed facts constant while varying the influence flag. Lean cannot establish the truth of filings, the legal interpretation or actual motives.

### Interactive map

The map shows all 77 campaigns on one page. It uses the eleven organizations with matches in the bulk ledger. Profiles separate individuals by reported employer from tracked PACs. The report covers supplemental records separately. The first six featured members introduce the two inquiries. Other matches are ordered by amount. Selecting one organization orders the whole sample by amount.

Run `python3 scripts/preview.py` to reconcile the receipts and rebuild `people.json`. Serve the repository locally with `python3 -m http.server 8000 --bind 127.0.0.1`. The static site includes a bundled renderer. To rebuild it, install `three@0.187.0` and `esbuild@0.28.2` locally and run `npx esbuild scripts/scene.mjs --bundle --format=esm --minify --outfile=scene.js`.

The [Rail Island Capitol](https://factory.railisland.com/model/proc-building-us-capitol/) is CC0. [Congressional portraits](https://github.com/unitedstates/images) are mapped by Bioguide ID in [portraits.csv](data/portraits.csv). Street geometry comes from [DC GIS](https://opendata.dc.gov/). The map uses Three.js, Simple Icons, Inter, Source Serif 4 and IBM Plex Mono. Licenses are under `assets/`.

### Company sidebar

Select a company to open its policy sidebar. Close it to keep the filter, select the same company to reopen it, or choose All sources to reset. The two totals split self-reported employers and tracked PACs. A dash means the PAC is untracked. The list includes campaigns with nonzero net amounts, including negative adjustments. Member amounts use the cutoff for that campaign.

Statements that explicitly name the company in the displayed summary appear first. Other AI and oversight records follow, then other policy topics. Each group is sorted by net amount. The selection describes lawmakers with matching receipts. It does not establish that a lawmaker was speaking about that donor, that the donor supported the bill, or that funds influenced a decision.

The second tab links the TRACE Act, the [June 4 discussion draft of the Great American AI Act](https://trahan.house.gov/news/documentsingle.aspx?DocumentID=3783), the September committee vote on H.R. 10152 and the Senate companion S. 5896 when a matching member participated. The draft label refers to that release. It does not indicate a floor vote. Click a member for the full profile and filing dates.

### Languages and funding links

English is the default HTML language. Select English, Traditional Chinese, Spanish, German or French in the header. The selection stays in the URL and browser storage. Use [Traditional Chinese](https://open-legislation.infoflow.app/?lang=zh-TW), [Spanish](https://open-legislation.infoflow.app/?lang=es), [German](https://open-legislation.infoflow.app/?lang=de) or [French](https://open-legislation.infoflow.app/?lang=fr) for a direct link. The research report and source files remain in English.

Run `npm ci && npm run build` after editing the ICU messages under `locales/`. This checks keys and placeholders and bundles the Lingui runtime and catalogs into `lingui.js` for static hosting.

Hover over a portrait or focus it with the keyboard to see links to the selected sources. A dashed line identifies an individual donor's reported employer. A solid line identifies a tracked PAC payment. A campaign can have both. The individual donor made the contribution. The employer label does not establish corporate direction. Open a profile for the amounts and FEC receipt search.

The independent advertising panel shows selected 2025–26 transfers and support expenditures from sections above. Individual transfers, advertising and campaign receipts have separate totals. Rebuild `network.json` alongside `people.json` with `python3 scripts/preview.py`.

### Full-screen profiles

Open a portrait to see the organization's leadership, matching campaign receipts, and separate public events. The profile URL preserves the language and selected funding source. [Josh Gottheimer](https://open-legislation.infoflow.app/legislators/josh-gottheimer/) and [Mike Rounds](https://open-legislation.infoflow.app/legislators/mike-rounds/) illustrate the format. Static profile URLs provide Open Graph and X previews while preserving old fragment links. After changing the page shell, roster, portraits or domain, run `npm run social` with Chrome installed. This regenerates the static profile pages and 1200 × 630 JPEG cards. All language and funding filters share the same English preview for each legislator. Back and Forward navigate between the map and profiles.

A portrait identifies the leader of a named organization. A dashed link shows an individual donor’s reported employer. A PAC link identifies a committee. Neither establishes a personal donation by a company officer. Public hearing participation, joint fundraising, and independent ads are displayed separately from selected receipts. All leaders and co-founders link to their official biographies. See [photo credits and licenses](assets/leaders/CREDITS.md).

Each profile includes one selected public statement, interview, hearing exchange or written submission and a short career summary. [The editorial file](statements.json) links each account to its source. Four entries marked “Other policy” cover a different subject. The summaries are paraphrases. An allegation remains the speaker’s claim. The interface supports five languages. Biographies, state names, statement summaries and bill titles remain in English.

The December 12, 2026 snapshot covers the 119th Congress. The [GovInfo Bill Status archives](https://www.govinfo.gov/bulkdata/BILLSTATUS/119) supplied 17,330 H.R. and S. records. The 77 members sponsored 2,694 bills in this snapshot. The top card prioritizes the latest topic match and otherwise shows the latest sponsored bill. Expand the list to inspect the full titles and Congress.gov records. Resolutions and amendments are outside this sample.

Topic counts use the title variants and the regular expression in [scripts/bills.py](scripts/bills.py). The list includes 306 related cosponsorships after excluding withdrawals. Dates show introduction for sponsors and the date joined for cosponsors. Title searches can miss provisions or include unrelated uses of a term. These counts cannot measure AI expertise, voting intent or whether a bill became law. Service dates and districts use [Congress Legislators](https://unitedstates.github.io/congress-legislators/legislators-current.json). Senators represent a whole state.

For a rebuild, save the two Bill Status archives as `hr.zip` and `s.zip` and the current legislators JSON as `members.json` in a directory outside the publication. Run `python3 scripts/bills.py /path/to/directory`, then `npm run build && node scripts/check-profiles.mjs`. Live archives change. The published [bill list](bills.json) preserves the selected rows. The archive SHA-256 values were `ea31b70b47cdce6c33a1f3184b2a670f43bd9bd605b24d800d1f71a1b3be6cae` (House) and `ae509374d7e211fe48cfef06cc1a9794f70914f90473d6137c7667ace76cd0fa` (Senate).


### District relief and monthly receipts

The map highlights the 119th Congress seat. Gold covers an entire state for senators and at-large representatives. The outline uses the Census Bureau’s [2024 cartographic boundaries](https://www.census.gov/geographies/mapping-files/2024/geo/carto-boundary-file.html). Save the [states](https://www2.census.gov/geo/tiger/GENZ2024/shp/cb_2024_us_state_5m.zip) and [districts](https://www2.census.gov/geo/tiger/GENZ2024/shp/cb_2024_us_cd119_5m.zip) archives as `state.zip` and `cd119.zip`. Run `python3 scripts/geography.py /path/to/directory` and `npm run relief`. Lines are simplified for display. The height emphasizes the seat and has no quantitative meaning. The flat outline remains available without WebGL.

Each bar shows the net amount in USD for a month within the selected committee, source and date range. Heights are relative to the largest absolute monthly total in that view. Striped bars indicate negative totals. A partial month ends at the committee cutoff or latest available filing.
