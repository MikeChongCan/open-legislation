# 谁在推动模型登记，谁在审查 NVIDIA？

**美国联邦调查笔记 · 截至 2026 年 12 月 12 日 · 金额均为美元**

两条线交于众议员 **John Moolenaar**。他参与调查 NVIDIA，也共同提出 TRACE Act。另一处交集是捐款人。两位自报在 Anthropic 工作的个人，分别在同一天给 Moolenaar 和参议员 Mike Rounds 的竞选账户各捐 7,000 美元。公开记录能证明资金和政策上的交集。尚未找到企业指令、法案代笔记录、利益交换协议或指挥媒体报道的证据。

[29 名议员分项表](data/comparison.csv) · [跨公司对照](data/summary.csv) · [FEC 逐笔](data/ledger.csv) · [原始申报补查](data/filings.csv) · [微软历年](data/microsoft.csv) · [Lean 校验](Capture/Amounts.lean)

## 1　同一批议员做了什么

图中实线表示有公开记录的行动，虚线表示政策主张。线上的动词界定关系。金额进入竞选委员会，不是议员个人收入。

```mermaid
flowchart TB
  J["Josh Gottheimer · 民主党"] -->|主提案| T["12 月 9 日 · TRACE Act<br/>H.R. 11301"]
  M["John Moolenaar · 共和党"] -->|原始共同提案| T
  J -->|主提案| C["6 月 30 日 · Cloud Security Act<br/>H.R. 9546"]
  M -->|共同提案| C
  M -->|参与要求出席| H["11 月 · 众院要求黄仁勋出席"]
  B["Brian Mast · Rick Crawford"] -->|共同要求| H
  H --> I["12 月 1 日 · 众院宣誓访谈"]
  M -->|与 Mast 公布笔录| I
  S["Tim Scott · Elizabeth Warren 等"] -->|12 月 3 日参院听证| N["黄仁勋与 NVIDIA<br/>芯片流向及出口管制"]
  I --> N
  A["Anthropic · Jack Clark"] -.主张限制部分权重出口.-> P["相关政策主张<br/>未确认参与 TRACE 起草"]
  W["微软 · Brad Smith"] -.主张云端客户核验.-> P
```

- **时间线先于这轮捐款。** [2025 年 4 月 16 日信函](https://selectcommitteeontheccp.house.gov/sites/evo-subsites/selectcommitteeontheccp.house.gov/files/evo-media-document/Nvidia%20Letter.pdf)已要求黄仁勋说明芯片客户等信息。本次主账户中首笔匹配的 Anthropic 员工给 Moolenaar 的钱在当年 9 月 29 日。不能用这笔钱解释 4 月发函。
- 2025 年 6 月 25 日，Anthropic 联合创始人 Jack Clark 在众院[书面证词](https://docs.house.gov/meetings/ZS/ZS00/20250625/118428/HHRG-119-ZS00-Wstate-ClarkJ-20250625.pdf)中主张加强算力出口管制，对特定模型权重实施出口限制。2026 年 1 月，Dario Amodei 公开[反对允许向中国出售 NVIDIA H200](https://www.axios.com/2026/01/20/anthropic-ceo-admodei-nvidia-chips-china-trump)。2026 年 6 月两名 TRACE 作者已经合作提出[云服务法案](https://www.govinfo.gov/content/pkg/BILLS-119hr9546ih/pdf/BILLS-119hr9546ih.pdf)。
- 2026 年 11 月，众院外交、中国问题、情报三个委员会主席[宣布黄仁勋及法律总顾问同意出席](https://intelligence.house.gov/2026/11/17/jensen-huang-and-nvidia-agree-to-appear-before-congress/)。调查涉及芯片可能被转运至中国、客户尽调和国家安全。12 月 1 日为闭门宣誓访谈。12 月 4 日 [Mast 和 Moolenaar 公布笔录](https://chinaselectcommittee.house.gov/media/press-releases/chairmen-moolenaar-and-mast-release-complete-transcript-of-jensen-huang-transcribed-interview)。质询和指控都不等于违法认定。
- 12 月 3 日为独立的[参院银行委员会听证](https://www.banking.senate.gov/hearings/protecting-americas-ai-advantage-oversight-of-us-export-controls)。参见[黄仁勋证词](https://www.banking.senate.gov/imo/media/doc/huang_testimony_12-3-26.pdf)、[Warren 的质询](https://www.banking.senate.gov/newsroom/minority/warren-closing-questions-for-nvidia-ceo-jensen-huang/)、[主席 Scott 要求保存文件](https://www.scott.senate.gov/wp-content/uploads/12.3.2026-Document-Preservation-Letter-NVIDIA.pdf)。这 23 人是发言样本，不能当成 TRACE 的参院提案人或赞成票。

## 2　TRACE Act 会限制哪些开放权重模型

[登记信息与提案人](https://legilist.com/bill/119/hr/11301)显示，法案于 12 月 9 日转交众院能源和商业委员会，尚未生效。[提案人公告](https://gottheimer.house.gov/posts/release-gottheimer-moolenaar-introduce-bipartisan-legislation-to-stop-cybercriminals-from-using-open-source-ai-hacking-tools)点名 GitHub、Hugging Face，理由是追溯滥用和应对外国网络威胁。以下按[议员办公室公布的 11 页文本](https://d12t4t5x3vyizu.cloudfront.net/gottheimer.house.gov/uploads/2026/12/TRACE_Act_xml.pdf)第 2 条解读。该 PDF 页脚是 **12 月 7 日**，早于微软 12 月 8 日公开倡议。不能单凭隔天提案推断微软发文触发了起草。

```mermaid
flowchart TD
  A["平台在美国或服务美国用户<br/>向公众或账户持有人分发下载"] --> B{"法定对象与来源<br/>是否同时满足？"}
  B -->|否| X["本条不要求登记"]
  B -->|是| C{"属于基础模型吗？"}
  C -->|是| D{"达到参数门槛、被指定<br/>或上传者声明特定用途？"}
  D -->|否| X
  D -->|任一满足| R["上传或下载须登记"]
  C -->|法定智能体或工具| R
  R --> U["个人上传者交政府证件<br/>机构验证登记与受益人"]
  R --> V["下载者交姓名、国家、所属机构如有<br/>已验证邮箱和电话、适用时付款资料"]
```

**来源条件**为法定受关注外国实体开发或提供，或从这类实体的基础模型派生。微调、蒸馏、合并、量化均可构成派生。若法案生效，商务部应在一年内落实要求，平台须在上传或下载前收集资料。不能仅凭开源许可证、中文名称或模型国别认定。参数门槛由商务部后续确定，至少每年更新。按第 2(f)(5) 的语法，额外门槛只适用于基础模型。指定权如何与来源条件衔接，仍有解释空间。

**实际影响**在于下载权重的摩擦。网页、命令行、API 传输权重或文件都在下载定义内。单纯远程推理、持有本地文件与下载权重是不同动作。平台可能为减少合规成本，统一加登录墙或下架难分类的派生版。这会使小型分发站成本上升，托管 API 相对受益。这是竞争风险预测。文本没有全面禁止开源，也未要求每个下载者交政府证件。

**限制与保障并存。** 平台每次违规最高罚 50,000，用户明知而填假资料最高罚 10,000。第 2(d) 条设有条件免责。登记资料定义包括时间、IP 和模型标识，限制出售、广告、训练和披露，账户最后访问后最迟两年删除。第 2(e) 条不授权拒绝合规者，也不要求上传前审批。这里与 12 月 2 日 Jacobs、Maloy、Beyer 公布的[联邦 SAFE AI 讨论稿](https://sarajacobs.house.gov/imo/media/doc/safe_ai_act.pdf)以及[加州 AB 1、SB 27](https://oag.ca.gov/news/press-releases/attorney-general-bonta-sponsors-ai-bills-urgently-needed-respond-evolving-risks)分开计算。

## 3　钱从哪里来

```mermaid
flowchart LR
  A["Anthropic 公司"] -->|两次共 4,000 万<br/>限定政策教育用途| P["Public First Action"]
  P -->|已确认感谢广告| G["Gottheimer"]
  P -->|列入宣传计划| M["Moolenaar"]
  P -->|列入宣传计划| B["Mast"]
  D["Dario Amodei 个人"] -->|5 月 4 日 · 100 万| F["Public First<br/>联邦委员会 C00930503"]
  E["自报 Anthropic 的个人"] -->|14,000| G
  E -->|31,750| M
  E -->|26,000 · 严格雇主栏| B
  MS["微软 MSVPAC"] -->|本周期 2,500| G
  MS -->|本周期 10,000| B
  AP["Anthropic PAC"] -->|2,500| B
  AP -->|1,000| R["Crawford"]
```

**公司、创始人、员工、PAC 分四条线。** [Anthropic 的两笔公司拨款](https://www.anthropic.com/news/donation-public-first-action)按公司声明限制用途。[ABC 采访](https://abcnews.com/Politics/ai-industry-2026-midterms-government-regulations-looming/story?id=131610305)证实 Public First Action 已投放感谢 Gottheimer 的广告。该组织的[7 月计划](https://publicfirstaction.us/news/public-first-action-launches-15-million-conservative-ai-consensus-project)列出 Moolenaar 和 Mast。计划名单不能证明每人实际获得多少广告支出。没有把 4,000 万分摊给任何议员。Dario 个人给 [Public First](https://www.fec.gov/data/committee/C00930503/?cycle=2026) 的 100 万见 FEC 申报 2020830，交易 SA11AI.4169，影像 202610139908697620。两个收款实体不能合并。

### 众院主竞选账户

|议员|自报 Anthropic 的个人直接记录|Anthropic PAC|微软 PAC|其他例子或重要差异|
|---|---:|---:|---:|---|
|Josh Gottheimer|14,000|0|2,500|Google PAC 4,500，Meta PAC 1,500。另有 Jersey Values PAC 个人收款 15,000，单列|
|John Moolenaar|31,750|0|0|SpaceX PAC 15,000，Amazon PAC 1,000。含 10 月新增 3,750|
|Brian Mast|26,000|2,500|10,000|职业栏填 Anthropic 的另 14,000。Mast Victory 收到 17,000，不能再把全部算进主账户|
|Rick Crawford|7,000|1,000|0|Crawford Victory 收到 35,000，主账户申报归属其中 3,500|

[逐笔底表](data/ledger.csv)及[电子申报](data/filings.csv)。本表只显示 2025–26 周期选定渠道，未扣所有退款。联合筹款分配不在个人直接栏。Mast 采用严格雇主栏为 26,000，接受雇主与职业填反的记录则为 40,000。Crawford 的 35,000 为联合账户收款，参见 2053957 号申报 SA12.16844。另列两名众院相关委员会民主党高层 Meeks、Himes 作对照，未把他们列为共同要求出席的三位主席。

**微软的历史记录。** [Gottheimer 简历](https://gottheimer.house.gov/about-josh)确认他曾任微软公司战略总经理。按[微软 PAC 付款端 24K](data/microsoft.csv)，2014–24 选举周期对 Gottheimer、Moolenaar 分别为 13,000 和 15,000，2026 周期分别为 2,500 和 0。不能拿多年数额代表本次立法前一年。微软[12 月 8 日原文](https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/)主张云客户核验及政府延迟危险模型发布；[支持开放权重的联名信](https://images.nvidia.com/pdf/Open-Weights-and-American-AI-Leadership.pdf)又同时列出微软、GitHub、NVIDIA。云客户核验不等于 TRACE 下载登记。三家公司还存在[投资和算力合作](https://blogs.nvidia.com/blog/microsoft-nvidia-anthropic-announce-partnership/)。

### 跨院交集

```mermaid
flowchart LR
  X["5 月 19 日 · Trenton Bricken"] -->|7,000| H["众院 · Moolenaar"]
  X -->|两笔各 3,500| S["参院 · Mike Rounds"]
  Y["5 月 20 日 · Peter Lofgren"] -->|7,000| H
  Y -->|两笔各 3,500| S
  Y -->|10 月 5 日 · 两笔共 35,000| J["Crawford Victory 联合筹款"]
  J -->|主账户分配备注 3,500| R["众院 · Crawford"]
  Y -->|6 月 8 日 · 999,900| P["Public First"]
```

上图按 FEC 同名及相同雇主匹配，未用地址识别个人。同日捐给两院议员是可查的筹款集中现象。它不能单独证明雇主组织捐款。见 [FEC 个人明细](https://www.fec.gov/files/bulk-downloads/2026/indiv26.zip)中 Moolenaar 影像 202607159875161808、202607159875161810，以及 Rounds 的 1997215 号申报。两位 TRACE 作者的另外四笔较大个人收款来自 Steven Bills、Todor Markov（各 7,000，给 Gottheimer），Daniel Ziegler、Tao Lin（各 7,000，给 Moolenaar）。10 月新增两笔来自 Collin Burns 和 Sihao Huang，见 [10 月 22 日原始包](https://www.fec.gov/files/bulk-downloads/electronic/20261022.zip)中 2039153.fec。

## 4　23 名参议员收到多少

选用 [Kadoa 列出的 23 名发言者](https://www.kadoa.com/congress/insights/ai-donations-huang-hearing)。主账户在 [FEC 批量表](https://www.fec.gov/data/browse-data/?tab=bulk-data)中匹配 Anthropic 雇主个人记录 **222,100**，Anthropic PAC **26,500**（11 人）。同口径微软 PAC **32,500**。原始申报补查还发现 32,000 的个人记录，以及 237,700 的联合筹款归属备注。补查仅覆盖选定申报，可能有后续修订，不能作为完整净收入或全部政治影响的总数。

|参议员|个人批量表|个人补查|联合筹款归属备注|Anthropic PAC|微软 PAC|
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

**读表例子。** Warner 的三类 Anthropic 相关记录为 59,500 + 35,000 + 2,500 = 97,000。Rounds 仅算到第三季度为 61,600 + 23,500 + 1,500 = 86,600，另在选前报告 2037744 找到 17,500 的分配备注。不能按原始捐款日期推定款项到账日。Banks 的 1994865 号二季报中有 31,500 直接申报与 14,000 分配备注，未在个人批量表复现这两组，保留为单独证据。Warren、Gallego、Kennedy 在所查的两类 Anthropic 主账户记录均为零，仍公开批评过黄仁勋。没有证据表明收到钱是严厉质询的必要条件。

```mermaid
flowchart LR
  E["自报 Anthropic 的个人"] -->|100,000 毛额| J["Pete Ricketts Victory Fund"]
  J -->|主账户归属记录<br/>二季度 35,000 · 三季度 17,500| P["Pete Ricketts for Senate"]
  A["Anthropic PAC"] -->|9 月 25 日 · 2,000| P
  E -->|另有选前申报 500| P
  P -->|仅截至三季度| R["52,500 + 2,000 = 54,500<br/>不再加联合账户的 100,000"]
```

**为什么流传着不同数字？** [Kevin Bass 的原帖](https://x.com/kevinnbass/status/2128592676119351630)给出 19 人、约 120 万，包含更广的筹款组织和游说人员。[Kadoa](https://www.kadoa.com/congress/insights/ai-donations-huang-hearing)把主账户和领导人 PAC 放在一起，报员工 578,600、PAC 30,000。[BeInCrypto](https://beincrypto.com/anthropic-donations-senators-jensen-huang-hearing/)查主账户，报约 481,000。三者覆盖对象不同。本研究独立核对原始记录，不认可把 120 万全部称为 Anthropic 公司直接给参议员的款项。另核对了 [Bass 数据集](https://github.com/kevinnbass/anthropic-network-money-congress/tree/c8b3e2bc655463bc95e607739c7b9117010b8b0a)的成员和部分金额，未将其关系网直接作为捐款证据。

## 5　对“监管俘获”假说的判断

- **有证据的部分**。开放权重分发面临额外成本。部分主张收紧管制的公司、个人及政策组织确实向有关议员的委员会捐款或公开支持议员。两院部分议员之间存在捐款人重合。
- **反向证据**。关键议员在本轮已知捐款之前就已追查 NVIDIA。多名没有匹配款项的议员也严厉质询。微软既支持云端核验，也签署了开放权重联名信。直接把所有参与者分成两个阵营会漏掉这些事实。
- **待证环节**。目前未见 Dario、Anthropic 或微软指示撰写 TRACE、安排针对黄仁勋的质询或以捐款换取条文。若要支持这个更强的结论，需要草案修订历史、会面记录、具体游说委托或资金用途文件。仅靠发言顺序、金额和商业受益推断不够。
- **媒体支线**。[Tarbell 公开列出 Coefficient Giving](https://www.tarbellcenter.org/about)为资助方。[Transformer 社论](https://www.transformernews.ai/p/jensen-huang-should-resign-nvidia-affair-megaspeed)于 11 月 9 日要求黄仁勋辞职。这能证明机构资助背景和编辑立场。未见为该文章定向付费的记录。参见[编辑独立政策](https://www.tarbellcenter.org/editorial-independence)。

## 6　复核说明

1. [候选人表](https://www.fec.gov/files/bulk-downloads/2026/cn26.zip)匹配主委员会。[个人明细](https://www.fec.gov/files/bulk-downloads/2026/indiv26.zip)只读 itcont.txt，不重复读取按日期拆分的副本。取 10、15、15E 类型，雇主名归一后精确匹配，去掉 X 备注与中转端 24T。[委员会付款](https://www.fec.gov/files/bulk-downloads/2026/pas226.zip)取 24K。以 FEC 行 ID 检查重复。保留冲销负数，未完全追踪退款。详见[FEC 类型释义](https://www.fec.gov/campaign-finance-data/transaction-type-code-descriptions/)。
2. 批量快照日期为 12 月 6 日，脚本交易窗口为 2025 年 1 月 1 日至 2026 年 12 月 9 日，实际因申报周期滞后。额外核对部分[逐日电子申报包](https://www.fec.gov/data/browse-data/?tab=filings)的 SA11AI 与 SA12。账目按申报编号和交易编号去重。未将联合筹款毛额、归属备注、领导人 PAC、外部广告相加。零表示该查询无匹配，不能排除其他账户或后续修订。个人任职以申报字段为准，不能代表雇主意志。
3. data/summary.csv 是批量表对照。data/comparison.csv 在此基础上单列补查和备注，除末列微软 PAC 外均指 Anthropic 相关记录。data/filings.csv 的日包列是文件名日期，未必等于签署日期。原始包可能更新，见 [快照 SHA-256](data/SHA256SUMS)。不要把表内数字当成实时余额。
4. 使用 Token Gate 的 OMP Grok、DeepSeek 及 DeepSeek Fireworks 分线检索。两个 DeepSeek 通道使用同一模型。前期也使用 Claude Opus 和 agy 低思考模式。结论以可追溯材料为准。模型对 3,750 差额的解释曾冲突，原始文件确认是 10 月新增记录。

使用 Python 3 标准库与 Lean 4.36。已有 CSV 时只需运行最后两行。重建原始数据时，目录内放 cn26.zip、indiv26.zip、pas214.zip 至 pas226.zip（偶数年），及 scripts/filings.py 列出的七个日包。历史包网址格式为 https://www.fec.gov/files/bulk-downloads/2024/pas224.zip ，日包网址格式为 https://www.fec.gov/files/bulk-downloads/electronic/20261022.zip 。

```sh
python3 scripts/audit.py "$FEC_DIR"
python3 scripts/history.py "$FEC_DIR"
python3 scripts/filings.py "$FEC_DIR"
python3 scripts/checks.py
lake build
```

[条文形式化](Capture/Trace.lean)在既定解释下检查来源、门槛与平台范围。[金额证明](Capture/Amounts.lean)核对选定收款记录和日期。[因果反例](Capture/Reason.lean)构造观察记录相同、影响标记相反的两个情形。Lean 不验证申报真实性、法律解释或现实动机。
