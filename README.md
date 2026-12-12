# The TRACE Act, NVIDIA oversight and campaign donations

**United States · December 12, 2026 · All amounts in US dollars**

Rep. **John Moolenaar** connects the two inquiries. He helped lead the House investigation of NVIDIA and cosponsored a bill to require registration for some AI model downloads. Two donors who listed Anthropic as their employer each gave $7,000 to both Moolenaar and Sen. Mike Rounds on matching dates.

The filings establish overlap. They do not show that a company directed the donations, wrote the bill, arranged the questioning, bought coverage or secured a policy concession.

[29 lawmakers](data/comparison.csv) · [Company comparison](data/summary.csv) · [FEC transactions](data/ledger.csv) · [Supplemental filings](data/filings.csv) · [Microsoft history](data/microsoft.csv) · [Lean checks](Capture/Amounts.lean)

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

## 5. Assessing regulatory capture

- **Evidence for concern.** Registration could raise costs for open-weight distribution. Donors and policy groups supporting tighter controls have contributed to campaigns or publicly praised lawmakers. Some donors overlap across chambers.
- **Counterevidence.** Oversight preceded the first matching Moolenaar donation. Several critics had no matched contributions. Microsoft supported both cloud verification and an open-weights letter.
- **Missing evidence.** The records do not establish that Amodei, Anthropic or Microsoft directed TRACE drafting, arranged questioning or secured legislative language in return for money. Draft histories, meeting records, lobbying instructions or restricted spending records could test those claims.
- **Media funding.** [Tarbell lists Coefficient Giving](https://www.tarbellcenter.org/about) as a donor. A [Transformer editorial](https://www.transformernews.ai/p/jensen-huang-should-resign-nvidia-affair-megaspeed) called for Huang to resign on November 9. The institutional funding and editorial position are documented. No evidence reviewed establishes payment for that article. See the [editorial independence policy](https://www.tarbellcenter.org/editorial-independence).

## 6. Reproducing the analysis

1. Match principal committees using the [candidate file](https://www.fec.gov/files/bulk-downloads/2026/cn26.zip). Read only itcont.txt from the [individual archive](https://www.fec.gov/files/bulk-downloads/2026/indiv26.zip) to avoid duplicating date partitions. Include types 10, 15 and 15E with exact normalized employer matches. Exclude X memos and conduit-side 24T. Use 24K for [committee disbursements](https://www.fec.gov/files/bulk-downloads/2026/pas226.zip). Check unique FEC row IDs and keep negative reversals. Refunds were not fully traced. See [transaction codes](https://www.fec.gov/campaign-finance-data/transaction-type-code-descriptions/).
2. The bulk snapshot dates to December 6. The script accepts dates from January 1, 2025 through December 9, 2026, subject to reporting lag. Selected [daily electronic filings](https://www.fec.gov/data/browse-data/?tab=filings) supplement SA11AI and SA12. Deduplicate by filing and transaction ID. Keep joint gross receipts, allocations, leadership PACs and outside ads separate. Zero means no match within scope. Employer fields are self-reported.
3. data/summary.csv covers bulk data. data/comparison.csv separates supplements and attribution memos. Its amounts refer to Anthropic except for the last Microsoft PAC column. DailyArchive in data/filings.csv refers to the archive date, which may differ from signing. See [SHA-256 checksums](data/SHA256SUMS). The repository excludes large FEC archives.
4. Research used OMP through Token Gate with Grok and two routes to the same DeepSeek model, as well as Claude Opus and agy. Original filing 2039153 resolved conflicting accounts of the additional $3,750 in October.

Use Python 3 and Lean 4.36. With the included CSV files, run only the last two commands. A full rebuild requires cn26.zip, indiv26.zip, even-year pas214.zip through pas226.zip and the seven daily archives listed in scripts/filings.py. Example sources are https://www.fec.gov/files/bulk-downloads/2024/pas224.zip and https://www.fec.gov/files/bulk-downloads/electronic/20261022.zip.

```sh
python3 scripts/audit.py "$FEC_DIR"
python3 scripts/history.py "$FEC_DIR"
python3 scripts/filings.py "$FEC_DIR"
python3 scripts/checks.py
lake build
```

The [statutory model](Capture/Trace.lean) checks origin, thresholds and platform scope under the stated reading. The [amount proofs](Capture/Amounts.lean) check selected receipts and dates. A [counterexample](Capture/Reason.lean) holds the observed facts constant while varying the influence flag. Lean cannot establish the truth of filings, the legal interpretation or actual motives.
