# e0002 执行报告

日期：2026-12-04。五目标的实际操作、结果、统计与缺口逐项保留。

## E202 m⁶A下降定位

# E2-02｜m⁶A下降发生在哪里？

## 核心结果
- ★★★★★ 下降主线集中于参考DRACH，joint全A分母改变结论：同为cov≥5，DRACH模型全位置−0.596pp；joint参考DRACH内−0.557pp，参考外+0.124pp；joint全位置+0.075pp。主图1三列把这三个对象直接拆开。
- ★★★★★ 历史图谱支持层的下降明显集中：DRACH中Atlas＋ALS峰同时支持的65,784位置为−3.029pp；无两种支持的327,174位置为−0.026pp。joint同类双支持87,420位置为−2.342pp。峰支持单独一层的候选数和分母差别见表。
- ★★★★ 下降同时落在CDS和3′UTR，两个区域贡献最大：CDS对全局均差贡献−0.2582pp，3′UTR贡献−0.2100pp。按每个基因等权后，3′UTR的11,851基因均差-1.123pp，P=0.0286、q=0.343。
- ★★★★ 3′UTR靠近起点的bin下降更大：DRACH成熟3′UTR bin1为−1.782pp，bin10为−0.289pp；各bin基因集合和N逐项保存。末外显子bin曲线也保留，观察CDS末端到3′端的位置差。
- ★★★★ 局部上升和下降并存：固定全部10标签cov≥10，STARD13 / TPST1 / KMT5B大下降位置与MAP2K6 / GIN1 / RAPGEF3大上升位置共同展示；这6个位点按真实效应排序产生。
- ★★★ 覆盖门槛变化保留下降方向，候选资格改变效应幅度：DRACH在cov5／10／20的全位置均差持续为负；候选资格要求任一标签同位点≥3修饰reads且比例≥5%，均差幅度增大。所有control的mod0保持原值。

## 固定位置与组间差
- drach：固定全部10标签coverage≥5的555,095个位置，high−control均差-0.5957pp；参考DRACH内为-0.6016pp，外为-0.1577pp。
- joint：固定全部10标签coverage≥5的7,865,535个位置，high−control均差+0.0754pp；参考DRACH内为-0.5572pp，外为+0.1244pp。
- DRACH下降的最大负向贡献来自CDS＋stop：该区177,694个固定位置，区内平均差-0.8064pp，对全位置均差贡献-0.2582pp。

## 区域贡献
| 模型   | 区域               |   固定位置N |   high−control／pp |   对全位置均差贡献／pp |   升≥10pp |   降≥10pp |
|:-------|:-------------------|------------:|-------------------:|-----------------------:|----------:|----------:|
| drach  | CDS＋stop          |      177694 |             -0.806 |                -0.2582 |       599 |      5441 |
| drach  | 3′UTR              |      286017 |             -0.408 |                -0.21   |      3125 |      6808 |
| drach  | 所选主转录本范围外 |       50950 |             -0.902 |                -0.0828 |       581 |      2273 |
| drach  | 同链主基因范围重叠 |       13979 |             -0.9   |                -0.0227 |       106 |       552 |
| drach  | 5′UTR              |        7320 |             -0.88  |                -0.0116 |        35 |       244 |
| drach  | 主转录本内含子     |       19135 |             -0.301 |                -0.0104 |       346 |       508 |
| joint  | 5′UTR              |       94432 |              0.017 |                 0.0002 |       767 |       578 |
| joint  | 同链主基因范围重叠 |      193977 |              0.06  |                 0.0015 |       922 |       891 |
| joint  | CDS＋stop          |     2296368 |              0.007 |                 0.0021 |     10450 |     10037 |
| joint  | 主转录本内含子     |      291248 |              0.119 |                 0.0044 |      2528 |      1429 |
| joint  | 所选主转录本范围外 |      777633 |              0.088 |                 0.0087 |      6275 |      4842 |
| joint  | 3′UTR              |     4211877 |              0.109 |                 0.0585 |     17172 |     11558 |

## 3′UTR与末外显子位置曲线（★★★★）
- drach／mature_3UTR：bin1均差-1.782pp（8,032基因），bin10均差-0.289pp（9,587基因）。
- drach／terminal_exon：bin1均差-1.219pp（7,901基因），bin10均差-0.397pp（10,469基因）。
- joint／mature_3UTR：bin1均差-0.018pp（10,548基因），bin10均差+0.184pp（12,099基因）。
- joint／terminal_exon：bin1均差+0.020pp（9,692基因），bin10均差+0.163pp（12,349基因）。

## gene等权与覆盖加权对照
| model   | axis   | stratum   | metric        |   N_sites |   mean_delta_pp |         p |        q |
|:--------|:-------|:----------|:--------------|----------:|----------------:|----------:|---------:|
| drach   | all    | All       | site_mean_pct |    555095 |      -0.595662  | 0.0857143 | 0.54026  |
| drach   | all    | All       | pooled_pct    |    555095 |      -0.76161   | 0.114286  | 0.54026  |
| drach   | region | UTR3      | site_mean_pct |    286017 |      -0.407638  | 0.171429  | 0.636735 |
| drach   | region | UTR3      | pooled_pct    |    286017 |      -0.469003  | 0.0857143 | 0.54026  |
| joint   | all    | All       | site_mean_pct |   7865535 |       0.0754223 | 0.514286  | 0.742857 |
| joint   | all    | All       | pooled_pct    |   7865535 |       0.0928079 | 0.342857  | 0.69462  |
| joint   | region | UTR3      | site_mean_pct |   4211877 |       0.109273  | 0.2       | 0.636735 |
| joint   | region | UTR3      | pooled_pct    |   4211877 |       0.133907  | 0.142857  | 0.586466 |
基因等权3′UTR的DRACH均差−1.1227pp（11,851基因），其余基因等权区域见gene_equal_tests.tsv。

## 局部候选（★★★★）
local_candidates.png同时展示3个大下降和3个大上升位置，全部10标签coverage≥10；候选按绝对效应探索筛选，原值和覆盖全部给出。gene_examples.tsv按gene-region效应选8降8升，N固定位置≥3。

## 怎么读五张主图
1. scope_samples：每点一个样本，三列分别全位置、参考DRACH内／外；横线为组均值。
2. region_effects：互斥区域三组比较的平均差，单位pp。
3. position_changes：每gene先按bin汇总，再等权跨gene；横轴5′→3′bin，纵轴组间差。
4. sensitivity_evidence：上为coverage／候选资格变化，下为通用Atlas／ALS峰证据层。
5. local_candidates：真实位点10样本读数，保留两种方向。

## 方法
主分析固定同一坐标在全部10标签达到coverage门槛，主门槛5，另列10／20。mod=0保留，缺测位置不填零。主结果gate=all包含全部共同可测位置；mod≥1与同标签mod≥3且比例≥5%是候选资格敏感性对照。两个模型分别采用自身的固定集合；同参考DRACH范围对照另表保存。区域使用GENCODEv50、复用e0001选出的19,750条蛋白编码主转录本（MANE优先），按同链主基因范围唯一归属，CDS含stop；重叠基因范围为Ambiguous。区域互斥，贡献=N区域×区域平均差／全位置N，精确相加为全位置均差。Outside_selected_main包括其他转录本／其他基因类型等当前主结构之外坐标。逐gene区域分析要求至少3个固定位置；位置bin分析要求至少1个固定位置并按基因等权，10bin覆盖完整区域长度。

## 假设检验
P值以样本标签为置换单位，双侧统计量为组均值差绝对值；4vs3穷举35种，3vs3穷举20种标签分配。主门槛／全部位置的分层检验与其他门槛敏感性各为独立BH族，gene等权和位置bin各为独立族。报告标签层推断，供体／技术重复的确切对应仍缺来源表。位点数、基因数和reads数是支持量，未代替样本数。两模型来自同批材料，视为调用一致性。

## 结果身份
RNA寿命和加工变化是后续解释方向；本项计算的是m⁶A分类比例及其区域／分组差。数据没有RNA半衰期测量。图谱支持分别为m6AAtlas精确位点与GSE203580同链运动皮层C9-ALS富集区域，ALS峰内A是区域证据支持位置。

## 实际执行与修正
- 66821793写出输入schema后因自有inspect.py遮蔽标准库inspect而失败；改名后重跑见jobs.json，复用两模型union NPZ、motif和图谱缓存。
- 首轮66821839因本目录inspect.py遮蔽Python标准库inspect而失败；将自有脚本改名input_schema.py，取消自己的未启动依赖数组66821883。未改环境。
- 66821889完成主结构注释；66821890_0／_1完成两模型全部union块量化；后续汇总／图／报告均自有Slurm作业。job状态以jobs.json及日志为准。
- 没有安装、下载、新SSH、原始gzip重扫、其他task作业操作。
- 全部科学读取／计算／绘图在Slurm计算节点，原件只读。

## 结果文件
- strata_samples／effects／tests：所有门槛、候选资格、区域、motif与外部证据层。
- gene_effects.tsv.gz：主结构唯一归属、gene-region逐样本值与三组差。
- position_samples／effects：两区域十bin逐样本基因等权值与效应。
- 各模型*_genes.npz／*_bins.npz在远端保留，genes.tsv和annotation可复用。
- *_pair2.tsv是放宽为每侧至少2标签的额外完整空间比较。
- summary_check.json保存区域数和贡献相加核对。

## 有限门槛对照
| model   |   coverage | candidate_gate   |       N |   high_control_pp |
|:--------|-----------:|:-----------------|--------:|------------------:|
| drach   |          5 | all              |  555095 |        -0.595662  |
| drach   |         10 | all              |  393671 |        -0.543806  |
| drach   |         20 | all              |  263084 |        -0.492913  |
| drach   |          5 | mod1             |  485009 |        -0.681738  |
| drach   |          5 | mod3_frac5       |  164962 |        -1.89757   |
| joint   |          5 | all              | 7865535 |         0.0754223 |
| joint   |         10 | all              | 5600196 |         0.0834004 |
| joint   |         20 | all              | 3758375 |         0.0934206 |
| joint   |          5 | mod1             | 7256017 |         0.0817579 |
| joint   |          5 | mod3_frac5       | 2072532 |         0.180817  |

## 外部证据层
| model   | support       |       N |   control_pct |   high_pct |   neg_pct |   high_control_pp |   relative_change_pct |         P |        q |
|:--------|:--------------|--------:|--------------:|-----------:|----------:|------------------:|----------------------:|----------:|---------:|
| drach   | Neither       |  327174 |       2.30789 |    2.28141 |   2.30623 |        -0.0264756 |              -1.14718 | 0.657143  | 0.840281 |
| drach   | Atlas_only    |   87620 |       5.76869 |    5.62132 |   5.8363  |        -0.147369  |              -2.55463 | 0.485714  | 0.728571 |
| drach   | ALS_peak_only |   74517 |      11.9934  |   10.52    |  11.7426  |        -1.47349   |             -12.2858  | 0.0571429 | 0.54026  |
| drach   | Both          |   65784 |      31.6333  |   28.604   |  31.3332  |        -3.02922   |              -9.57607 | 0.0857143 | 0.54026  |
| joint   | Neither       | 6099460 |       2.27608 |    2.39948 |   2.20998 |         0.123408  |               5.42195 | 0.114286  | 0.54026  |
| joint   | Atlas_only    |  115972 |       5.60935 |    5.52691 |   5.6023  |        -0.0824389 |              -1.46967 | 0.571429  | 0.781955 |
| joint   | ALS_peak_only | 1562683 |       3.4357  |    3.47079 |   3.36892 |         0.0350916 |               1.02138 | 0.771429  | 0.925714 |
| joint   | Both          |   87420 |      25.8959  |   23.5537  |  25.6441  |        -2.34226   |              -9.04489 | 0.0857143 | 0.54026  |

## 精确双模型共同位置
| scope         | model   |      N | comparison   |   delta_pp |         P |
|:--------------|:--------|-------:|:-------------|-----------:|----------:|
| All           | drach   | 554871 | high_control | -0.595773  | 0.0857143 |
| All           | joint   | 554871 | high_control | -0.555952  | 0.114286  |
| Inside_DRACH  | drach   | 547499 | high_control | -0.601667  | 0.114286  |
| Inside_DRACH  | joint   | 547499 | high_control | -0.562516  | 0.114286  |
| Outside_DRACH | drach   |   7372 | high_control | -0.157996  | 0.0857143 |
| Outside_DRACH | joint   |   7372 | high_control | -0.0684733 | 0.657143  |

## E201 A2I与双链潜能

# E2-01｜A2I编辑与双链潜能

**核心结果：10个标签共同覆盖的3,758,375个位置，平均inosine比例为0.714–0.969%；局部IR-Alu编辑有升有降。24个实际序列构造I状态后，跨Alu臂的预期配对数下降4区、上升20区、变化≤0.1对0区。 连续比例模型的6项组对比（3个区域）平均只改变−0.303至+0.340个跨臂配对，整段双链潜能的组差在这个面板里较小。**

## 数据对象

- **读数对象：**joint模型的inosine分支；mod/valid是一个位置被判为inosine的比例。测量范围是已有bed/union缓存中可判读的A候选位置，背景包含mod=0。
- **比较单位：**10个原始标签：Control4、High3、Neg3；high/neg对应横断面pTDP-43病理负荷。供体/技术重复关系缺少完整映射，本报告采用标签重复。
- **结构对象：**同一gene跨度内相邻、反向、互不重叠的两段Alu及真实中间序列；对应潜在pre-RNA/基因组连续片段。成熟转录本是否同时保留两臂，需要转录本/逐分子支持。
- **状态身份：**真实观测：每个位点在每个标签的mod、valid和比例。计算构造：把满足比例门槛的若干A同时设为I；bed逐位点汇总缺少这些I是否同分子共现的信息。

## 先看全局：同一批位置上的编辑比例接近

![图](../../4_figure/e0002/editing/e01_burden.png)

- **读图：**左图：横轴是10个标签，纵轴是固定共同位置的平均编辑比例；所有标签用完全相同的位置，每标签cov≥20。右图：横轴是5种重复背景，纵轴为cov10位置平均编辑比例；每个位置等权、每个标签先独立计算，线为组均值，误差条为标签SD。
- **结果与意义：**预期：真有强烈全局位移时，一组标签应整体离开其他组。实际：共同位置各标签在0.714–0.969%，三组区间重叠；Alu及局部区域适合继续定位差异。
- **追线价值：**★★★☆☆：提供全局参照，后续主线聚焦具体区域。

## 位置变化：把升高、降低分开看

![图](../../4_figure/e0002/editing/e02_positions.png)

- **读图：**每幅是一项组比较。纵轴5种重复背景；横轴为位置数量，红色向右=目标组上升≥5pp，蓝色向左=下降≥5pp。计数背景是本项目每组≥2标签cov10的位置；类别机会数见site_summary.tsv。
- **结果与意义：**cov10同位点比较的Alu：High−Control平均+0.015pp（上升≥5pp 10,140位／下降8,144位）；Neg−Control +0.315pp（18,076／8,466）；High−Neg −0.299pp（6,961／12,416）。图1右使用每标签自身可测集合；本图在同一位置比较两组。
- **追线价值：**★★★★☆：把编辑变化定位到具体序列背景，保留双方向候选。

## 局部双链来源：IR-Alu的编辑变化

![图](../../4_figure/e0002/editing/e03_IR_changes.png)

- **读图：**横轴是区域比例的组间差（pp）；纵轴是相应IR-Alu区域数，使用symlog显示稀少大效应和中心大量小效应。每个标签先将两臂mod/valid汇总，再计算组差；0为两组平均相同。
- **结果与意义：**预期：找到全局均值掩盖的区域改变。下表给所有可比区域、5pp/10pp双向数量及P/q；候选按效应入场。
- **追线价值：**★★★★☆：候选与位置、链、Alu两臂和每标签支持量已经连接。

| 比较 | 可比IR-Alu区 | 上升≥5pp | 下降≥5pp | 上升≥10pp | 下降≥10pp | P<0.05 | q<0.05 | 中位差pp |
|---|---|---|---|---|---|---|---|---|
| high_ctl | 866 | 2 | 7 | 1 | 2 | 40 | 0 | -0.277 |
| high_neg | 812 | 6 | 10 | 0 | 0 | 51 | 0 | -0.809 |
| neg_ctl | 1057 | 16 | 5 | 0 | 0 | 32 | 0 | 0.587 |

## 把真实A改成真实I：结构方向由位置决定

![图](../../4_figure/e0002/editing/e04_native_I.png)

- **读图：**左图：24个实际序列的all-supported-I状态相对全A参考，横轴为预期跨Alu臂配对数变化；负值=两臂连接减弱，正值=增强。右图：三组的5%构造pattern相对参考；白格=模型位置/两臂覆盖不足。
- **结果与意义：**实际：10个标签共同覆盖的3,758,375个位置，平均inosine比例为0.714–0.969%；局部IR-Alu编辑有升有降。24个实际序列构造I状态后，跨Alu臂的预期配对数下降4区、上升20区、变化≤0.1对0区。 该计数描述选定面板及构造状态，未把24区外推成全转录组比例。
- **追线价值：**★★★★☆：真实I热力学计算已跑通，全部方向均保留可检索原值。

## 具体区域：先看编辑原值，再看配对数

![图](../../4_figure/e0002/editing/e05_examples.png)

- **读图：**每行一个区域。左图：横轴沿RNA方向的nt坐标，纵轴为模型位置的组平均编辑比例；阴影是两段Alu臂。右图：同一个实际序列在参考、all-I、各组5%pattern下的预期跨臂配对数。缺失的组柱对应支持不足。
- **结果与意义：**实例按结构减弱最大、增强最大、组pattern跨度最大选择；选择规则和区域坐标保存在selected_pairs.tsv。补充弧线图直接展示参考/I状态的MFE配对。
- **追线价值：**★★★★☆：将读数变化和具体结构改造放在同一RNA对象上。

## 编辑差与结构差直接连接

![编辑—结构差](../../4_figure/e0002/editing/s01_edit_fold_links.png)

横轴为实际区域组间编辑差，纵轴为相应两组5%构造pattern的预期跨臂配对数差；每个点是同一片段的一项组比较。数值/缺测保存在editing_structure_links.tsv。此面板回答相同区域的两类变化是否同向；它对应有限候选面板。

## 配对弧线

![结构弧线](../../4_figure/e0002/editing/s02_structure_arcs.png)

蓝弧跨越两段Alu；灰弧位于同臂/其他位置；红点是构造I位置。每行左右分别为参考和all-supported-I。

## 连续编辑比例：保留差异，避免5%二值饱和

5%二值pattern出现饱和：多组都把前20个高编辑位置设成I，编辑比例差被压成相同结构输入。因此补做连续比例构造：在每项比较的共同可测A位置上，按实际组均值作为独立Bernoulli概率，每组32次，同一随机数配对两组；每项比较取2个共同位点差最大的候选，共6项对比、3个实际区域。

![连续比例构造](../../4_figure/e0002/editing/s03_continuous.png)

- **读图：**左：横轴为前20个共同模型位置的组平均编辑比例差，纵轴为区域/比较；右：同一对象32次构造的平均跨臂配对数差，误差条为构造状态SD。两个横轴的对象是同一批共同位置。
- **结果：**实际结果：共同位点平均编辑差为−6.193至+12.681pp，平均跨臂配对数差为−0.303至+0.340对；构造状态SD为0.829–1.588对。此面板的组间编辑比例变化，对整段Alu双臂预期配对总数的改变量较小。SD描述构造状态分散；MC积分SE描述32次模拟的计算精度。分子内编辑位点按独立方式组合是本次模型假设。
- **追线价值：**★★★☆☆：把“编辑比例变化”和“整段双链解体”拆开量化；当前片段显示前者变化大于后者。

| 区域 | gene | 比较 | 共同位点编辑差pp | 平均配对数差 | 构造状态SD | MC积分SE |
|---|---|---|---|---|---|---|
| IR02 | ENSG00000297440 | high_ctl | 4.546 | -0.066 | 0.844 | 0.149 |
| IR02 | ENSG00000297440 | high_neg | -6.193 | -0.237 | 0.926 | 0.164 |
| IR02 | ENSG00000297440 | neg_ctl | 9.394 | 0.239 | 0.950 | 0.168 |
| IR03 | FOXRED2 | high_neg | -3.810 | 0.078 | 0.829 | 0.147 |
| IR22 | CA5B | high_ctl | 12.681 | -0.303 | 0.946 | 0.167 |
| IR22 | CA5B | neg_ctl | 10.625 | 0.340 | 1.588 | 0.281 |

## 全部方法

- **参考与新增资产：**hg38 primary FASTA、GENCODE v50；UCSC hg38 rmsk T009-A083（2022-10-19快照，2026-12-04获取）。主染色体RepeatMasker记录5,317,291条，其中Alu 1,181,072条。
- **可测位置与效应：**单标签cov≥5/10/20；组比较至少2标签/组可测；mod=0保留。位置效应=目标组位置比例均值−对照组均值。5pp/10pp用来计数方向与规模，P值未用于候选入场。
- **IR-Alu候选：**Alu臂100–400nt，间隔≤500nt，总跨度≤1200nt，方向相反，位于同一gene跨度。得到135,578个gene-strand区域。区间统计仅计两臂，间隔不计；一个Alu可与左右邻居分别成对。
- **区域读数：**每个标签的区域比例=sum(mod)/sum(valid)；单标签至少3个可测位置、sum(valid)≥50；每组至少2标签可比。所有135,578候选按3覆盖门槛、3比较保留完整结果。
- **检验：**重复背景：标签均值差，穷举标签置换，双侧P；每覆盖门槛15个背景/比较一起BH。区域：标签为单位Welch t检验；各覆盖门槛/比较内全部eligible且P有效区域一起BH。表内同时给效应、P/q及每标签覆盖。
- **结构面板：**cov10区域按三比较各取上升3/下降3，再加高编辑区域，避免相同gene重复，限序列≤1000nt，得到24区。单位置需≥2标签cov10且至少1标签mod≥3；仅参考RNA为A的位置进入模型；按最高观察比例取前20位。
- **编辑状态：**all_supported_I：前20位全部同时设I，作为编辑能力诊断。标签pattern：比例≥5%、mod≥3。组pattern：≥2标签的等权平均比例≥5%/10%。标签/组至少观测80%模型位置且两臂均有cov10位置，才计算相应状态。
- **结构支持覆盖：**24区的5%组pattern具备足够位置和双臂支持：Control11区、Neg8区、High3区。前20个高编辑位置在多组均超过5%时，二值pattern完全相同；另做连续比例构造检验这种饱和。
- **参考碱基核对：**24区提取的4060个位点记录中，参考RNA为A3180个、G554个、U181个、C145个；建模仅使用参考A。非A读数与参考/读段序列差异保留在原表。
- **真实I参数：**ViennaRNA2.8.0，37°C默认RNA模型、无假结；A作为参考，G拓扑编码叠加sc_mod_inosine的I-C/I-U最近邻参数校正。RNAfold的I字符串输入对照一致。I在A-U背景可削弱配对，在A-C错配背景可增强配对；方向交给实际序列计算。
- **配对增加的直接来源：**在all-supported-I的MFE构造中，122个编辑位置从参考未配对变为跨臂I-C，236个位置维持跨臂I-U；另有19个原A-U位置变为未配对。这些是具体序列折叠的伙伴变化计数，详见I_partner_transitions.tsv。
- **输出指标：**主指标=两段Alu臂之间所有配对概率之和，即预期跨臂配对数；补充给MFE、全RNA预期配对数、MFE最长连续跨臂配对长度、编辑位点平均配对概率。MFE单位kcal/mol。

## 已执行操作

- 复用398个inosine union NPZ；全景定量扫描一次，24区提取再扫相同缓存的位置/计数字段；未重扫原40gz。
- 先做软件/字段探查；合成序列A、G、真实I对照；真实序列另以RNAfold I输入核对3例。
- 首个定量作业66821892在准备阶段取消：修正分染色体previous-end shift；修正作业66821905产出科学结果。
- 汇总66822092在全部图/表产出后遇到numpy int64序列化错误；66822308修复重跑，66822309完成2160项精确计数与3例真实序列I-CLI核对；原失败日志保留。
- 66822446提取构造I位点的MFE配对伙伴变化；66822416为有限6组case×contrast的连续比例构造，32次/组。
- T009按已授权协作下载/建档rmsk；T012读取与统计全部在计算节点。ViennaRNA由现有p015-als环境提供；本目标无自行安装软件。
- 结构66822013、汇总66822092、核验66822210；完整作业编号见jobs.tsv。所有科学读取、计数、检验、折叠和绘图在自有Slurm作业中运行。

## 直接数据身份与缺口

- **编辑读数：**joint inosine模型分类；参考A位置建模，不把输出自动等同于ADAR实验验证位点。
- **分子共现：**bed汇总缺少逐read编辑组合；组/标签pattern是明确构造状态。
- **RNA对象：**gene跨度内连续序列含可能内含子；各成熟转录本保留关系属于独立输入。
- **结构结果：**序列热力学预测的配对潜能；实验dsRNA丰度、MDA5结合、细胞免疫反应未测量。
- **病例单位：**标签到供体/技术重复的完整映射未提供；P/q采用当前标签重复单位。

## 来源

- [UCSC hg38 rmsk原表](https://hgdownload.soe.ucsc.edu/goldenPath/hg38/database/rmsk.txt.gz)：T009-A083。
- [ViennaRNA modified bases](https://www.tbi.univie.ac.at/RNA/ViennaRNA/doc/html/modified_bases.html)：I专属能量校正。
- [Wright等2018 I-C热力学](https://academic.oup.com/nar/article/46/22/12099/5144962)。
- [Liddicoat等2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC5444807/)：ADAR1编辑内源dsRNA与MDA5感知的实验背景。

## 文件

- report.md、section.html：本目标报告。
- repeat_samples.tsv / repeat_tests.tsv / site_summary.tsv：所有背景与阈值。
- pair_results.tsv.gz：135,578候选×3门槛×3比较全结果；pair_top.tsv为各比较/门槛前100。
- selected_pairs.tsv / selected_sites.tsv.gz / modeled_sites.tsv.gz：结构候选与逐位置原值。
- structure_inputs.json / structures.json / fold_results.tsv / state_support.tsv：序列、状态、dot-bracket、结构指标和缺测。
- continuous_inputs.json / continuous_draws.tsv / continuous_summary.tsv：连续比例构造及全部抽样。
- I_partner_transitions.tsv / I_partner_summary.tsv：I位点配对伙伴变化。
- editing_structure_links.tsv / validation.json / jobs.tsv：直接连接、实际核验及执行记录。

## 实际核验与显示调整

- 24个选定区域×10标签×3门槛×3计数项，共2160项计数与独立逐位置提取完全一致。
- 3个实际区域的native-I MFE与RNAfold的I字符串结果一致；数值见validation.json。
- 66822644把IR-Alu效应直方图横轴缩到全部实际效应范围，bin改为0.5pp，并标出±5pp；数据与比较对象保持相同。
- 图1、图3、图4、图5及连续比例图已经图像检查，标签和数值对象与说明对应。


## E203 ALS基因局部变化

# E2-03 ALS基因局部差异

状态：实际计算、图表、独立计数复核已执行。

- 输入：e0001已建的272个唯一基因主转录本区间、三套ALS名单映射、五模型NPZ；原始材料只读。
- obs：10个directRNA标签；var：基因×区域／bin×模型×coverage；数值：每标签Σmod/Σvalid，组间按标签均值相减。
- 三套名单保留重叠，汇总展开为283名单成员；最后外显子与3′UTR各10bin，输出5660区间行。
- 固定位置要求三组各至少2标签cov达标；门槛5/10/20。每样本零计入、缺测保留。未用P筛候选。
- 输出：84900样本区域行、25470区域效应行、254700 bin效应行；13张图（含后补真实坐标结构与背景排名）。
- high−Control：Brain260 DRACH最后外显子平均−1.444pp（N228），3′UTR−1.320pp（N224）；下降≥5pp分别21／17个，上升≥5pp均0。
- TARDBP主区域：DRACH最后外显子+0.985pp，3′UTR+0.203pp；基础高排名与差异幅度分别记录。
- FOXF2 3′UTR−11.400pp（P0.00843,q0.204）；TIAM2最后外显子−12.063pp（P0.165,q0.348）；TUBA4A 3′UTR−8.477pp（P0.0665,q0.252）。完整样本、位点支持、留一与多门槛见表。
- 统计：Welch t按样本标签检验；BH范围为名单/模型/coverage/比较/区域类型；候选按效应而非显著性筛选。
- 核查：独立布尔选择48组合×30字段与前缀和定量完全一致，check.json记录计算节点。
- 真实坐标扩展：从e0001 TARDBP逐位置cov/mod和完整转录本metadata读取两个模型三组位置均值；主结构与三个不同最长跨度isoform分别绘制。背景排名由所有可测gene span的绝对差确定，图展示名单成员。extra_receipt.json记录输入与选择。
- 执行：66821823数组5模型完成；66821885遇映射字段input_symbol缺失，显式合并名单映射后66821891完成；66821999增加留一分析；66822090独立核查完成；66822269补实际位置结构与背景排名完成。未重跑原始40文件扫描。
- 缺口：精确供体与技术重复关系未定位，统计单位保留文件标签；主转录本固定区间用于可比的区域观察，异构体端点变化本身另见E2-04。
- 追线价值：局部候选4星；NG分化3星；TARDBP基础／差异区分3星。

逐图解释、单位和结果见同目录section.html；完整数值表与英文图保存在本目录，最终持久镜像由主报告统一收录。


## E204 AS／APA／DTU组合

# E2-04 局部修饰—加工事件组合：实际运行报告

**核心结果：已经把“病理分组—局部修饰—事件使用”落实为同一张可逐样本检查的表。** AS、APA、DTU三条连接均实际跑通；一条组合同时记录局部M、明确方向的U、六样本身份、两端支持数、三个组对比以及四方向分类。

## 1. 已经产出的真实资产 ⭐⭐⭐⭐⭐

- 结构端：raw计数重建80,028个AS事件、6,609个原DTU target；junction版本重建79,502个AS、6,596个DTU target。
- 对接后：20,520个AS事件/6,231gene，4,918个cDNA PAS/2,778gene，2,193个DTU target/1,969gene进入至少一种修饰的可比较组合。
- 总表：302,550行组合×修饰模型×对比；2,086,782行逐样本状态；74,780个不同局部区域—事件key；涉及8,231gene。
- 逐样本U并非空接口：npz保存inc、exc、usage或transcript count、gene total、usage；definition保存真实include/exclude tids与坐标。
- bulk PAS另有2,881个PAS/1,987gene，U保留原quantity单位。

**矩阵结构**：原始ISOFORM为18,417核×332,308转录本；AS导出为6样本×80,028事件；DTU为6样本×6,609 target；M按样本×局部区域×修饰模型连接。全表缺失值保留，不补零。

## 2. high-control已有多少局部组合？ ⭐⭐⭐⭐

下表固定m6A DRACH、100bp半径；AS一个事件可有两个anchor，APA同PAS可有多个cell context，因此组合数和事件数分别列出。

| 对象 | 局部组合 | 事件/PAS/target | gene | 全六标签中有效配对样本中位数 |
| --- | --- | --- | --- | --- |
| APA | 3347 | 2770 | 1823 | 2.0 |
| AS | 3891 | 2323 | 993 | 6.0 |
| DTU | 729 | 729 | 700 | 6.0 |
| PAS-raw | 1294 | 1294 | 995 | 7.0 |

### 四方向与单端变化

判定阈值：|ΔM|≥5pp、|ΔU|≥10pp；所有连续值同时保留。它们是概览参数。

| 对象 | 分类 | 组合数 | 涉及事件数 |
| --- | --- | --- | --- |
| APA | M_down_U_down | 53 | 47 |
| APA | M_down_U_up | 67 | 60 |
| APA | M_up_U_down | 36 | 32 |
| APA | M_up_U_up | 34 | 33 |
| APA | both_small | 1203 | 1084 |
| APA | event_only | 1883 | 1602 |
| APA | mod_only | 71 | 71 |
| AS | M_down_U_down | 56 | 50 |
| AS | M_down_U_up | 11 | 10 |
| AS | M_up_U_down | 5 | 5 |
| AS | M_up_U_up | 9 | 6 |
| AS | both_small | 2620 | 1608 |
| AS | event_only | 1023 | 627 |
| AS | mod_only | 167 | 139 |
| DTU | M_down_U_down | 10 | 10 |
| DTU | M_down_U_up | 1 | 1 |
| DTU | both_small | 488 | 488 |
| DTU | event_only | 197 | 197 |
| DTU | mod_only | 33 | 33 |
| PAS-raw | M_down_U_down | 24 | 24 |
| PAS-raw | M_down_U_up | 45 | 45 |
| PAS-raw | M_up_U_down | 11 | 11 |
| PAS-raw | M_up_U_up | 15 | 15 |
| PAS-raw | both_small | 1 | 1 |
| PAS-raw | event_only | 1198 | 1198 |

**读到的主要现象**：AS四个双端方向都有实际对象，m6A下降/纳入比例下降最多（56个局部组合）。DTU的双端变化集中在m6A下降一侧（10降降、1降升）。APA四个方向均出现，PAS选择与局部修饰的方向关系更分散。

**分母**：AS/DTU两组各要求两个有效样本；APA使用原表可用的1–2个control和case。APA high-control这批组合的六标签有效配对样本中位数为2，精确n_base、n_target在每行记录。局部组合数体现可探索范围，患者数仍由真实标签决定。

## 3. 大组差异和逐样本关系，是两件不同的事 ⭐⭐⭐⭐⭐

- 示例NMT1：high-neg的M46.81→36.66%，U2.37→28.73%；ΔM−10.15pp、ΔU+26.35pp。六样本rho=0.029：这个大组差异组合没有形成六个点的单调关系。
- 示例ZNF280D RI：neg-control的M46.08→53.48%，U54.24→2.98%；ΔM+7.41pp、ΔU−51.26pp；六样本rho=−0.886，最小事件分母27、最小mod-valid28。
- 示例PPP1R15B：high-control的ΔM−7.03pp、ΔU−14.81pp，六样本rho=0.845，最小mod-valid25。
- `candidates.tsv`按两端大效应选择六个示例；`relation_candidates.tsv`额外用支持量、效应量及样本关系排序，展示25项（AS10/APA5/DTU10）。排序清单中各项rho保留原值。

| 对象 | gene | 对比 | M基线% | M目标% | U基线% | U目标% | 六样本rho | 最小事件分母 | 最小修饰valid |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AS | ZNF280D | neg-control | 46.08 | 53.48 | 54.24 | 2.98 | -0.89 | 27.0 | 28.0 |
| AS | APC | high-neg | 17.86 | 8.14 | 26.18 | 53.50 | -0.71 | 75.0 | 47.0 |
| APA | PPP4R2 | neg-control | 28.05 | 37.16 | 49.39 | 100.00 | 0.58 | 25.0 | 115.0 |
| AS | PPP1R15B | high-control | 16.03 | 9.00 | 100.00 | 85.19 | 0.85 | 21.0 | 25.0 |
| DTU | SRP19 | high-control | 15.58 | 10.02 | 38.33 | 14.99 | 0.66 | 81.0 | 342.0 |
| DTU | TOPORS | high-neg | 26.16 | 17.44 | 15.62 | 28.48 | -0.66 | 22.0 | 843.0 |

每一项的真实样本M/U、Nmod、Nvalid、callable_sites、事件分母均在`states.tsv.gz`；示例另有`candidate_states.tsv`、`relation_states.tsv`。图中每点是一份真实标签。灰色CTL、红色TDPhigh、蓝色TDPneg。

## 4. raw与junction计数改变了多少事件量？ ⭐⭐⭐⭐⭐

**AS变化的可重复性明显高于DTU。** 共同有计数支持的AS ΔU相关为0.624–0.696；DTU为0.0008–0.317。raw中|ΔU|≥10pp对象，AS方向一致78.6–85.1%，DTU62.1–65.9%。

| 对象 | 对比 | 两矩阵共同支持 | ΔU Spearman | raw大效应方向一致比例 |
| --- | --- | --- | --- | --- |
| AS | high-control | 1474 | 0.696 | 0.851 |
| AS | high-neg | 1515 | 0.624 | 0.807 |
| AS | neg-control | 7607 | 0.648 | 0.786 |
| DTU | high-control | 432 | 0.317 | 0.659 |
| DTU | high-neg | 429 | 0.001 | 0.621 |
| DTU | neg-control | 1947 | 0.060 | 0.656 |

计数总量raw37,757,023，junction6,543,438。raw六标签事件分母≥10的AS有6,543，junction有1,463；DTU相应2,549和429。raw/junction是实际敏感参数，已经逐事件导出，候选的稳定性用同一event key比较。

**逐候选的实际变化**：ZNF280D RI的raw ΔU−51.26pp在junction变为0，两矩阵事件总量均≥10；漂亮的六点raw关系由此具有明确版本敏感性。NACA A5 high-neg的M16.45→23.63%、U72.16→38.86%；raw ΔU−33.30pp、junction−34.90pp，最小事件总量20/15。DOCK3 DTU raw ΔU+15.37pp、junction−15.79pp，方向发生翻转。逐候选版本对照见`relation_matrix.tsv`。

**独立算式检查**：3个起始SE与2个主示例，直接从真实pseudobulk逐tid求和；inc/ex两端最大误差均为0（`numerator_checks.tsv`）。

## 5. 局部窗口有多敏感？ ⭐⭐⭐⭐

- 50bp对250bp的ΔM相关：DRACH0.585、joint0.628。
- 100bp主窗口|ΔM|≥5pp时，50/250bp变化方向一致率DRACH86.7%、joint88.9%。空间尺度影响明显，已保留连续结果。
- 原窗口与同gene exonic/intronic交集：ΔM rho分别0.99998/0.99997，中位valid保留比例均1.0。这里的大多数读数来自事件gene覆盖范围。
- 主窗口：同chr/strand、anchor±100bp。它定义“事件邻域”，DTU使用gene内unique段。图中红色阴影就是该修饰量的取样区间。

## 6. 单细胞结构事件有cell-type背景，修饰是bulk ⭐⭐⭐⭐

高组1的EX核数为20，对照为1,597/2,141；高组1 ODC为758，对照425/136。已经把主AS示例按EX/ODC/ASC/MG重新计算真实inclusion count share，图上只画事件分母≥10的样本点。`candidate_celltype.tsv`保留全部96条cell-type状态。

**观测单位**：当前组合把同样本bulk修饰与all-nuclei AS/DTU、或特定cell-context PAU相连；cell-type图揭示结构端内部差异；cell-type特异M未由bulk表提供。

## 7. 组别是否改变关系斜率？ ⭐⭐

- 六标签AS/DTU/cDNA PAU：三组各独立截距和斜率需6参数，N=6的残差df=0。输出真实散点、总体rho和去组均值描述量，不拟合该交互。
- 十标签bulk PAS quantity：实际跑通2,500个完整秩、N≥8且残差df≥2的交互F检验。nominal P<0.05为238，BH q<0.05为0。单位仍是原quantity，这一结果单独归档，不混入PAU四象限结论。

## 8. 图的顺序与读法

1. c01：计数层及支持事件规模；两种颜色raw/junction，纵轴对数事件数。
2. c02：每点一个局部组合；横轴ΔM，纵轴ΔU；列为三组对比，行为AS/APA/DTU；虚线5/10pp概览阈值。
3. c08：high-control五种修饰分支的分类比例；分母是各自有有效观测的组合。
4. c03：按大效应选出的六个组合的真实样本散点；可直接看大组差异与点间关系的区别。
5. c09：关系排序后的示例散点；仍显示真实N与rho。
6. c06：真实include/exclude转录本结构；红色窗口取M，蓝/棕版本规定U方向。
7. c04：同一事件raw ΔU对junction ΔU；虚线一致线。
8. c05：同一局部组合50bp与250bp的ΔM；空间尺度敏感性。
9. c07：同AS事件在不同cell type的使用，颜色区分真实样本；只显示事件分母≥10。

## 9. 当前输出的解释层级

- 已实算：结构兼容、计数重建、局部配对、三组比较、样本关系、窗口和计数版本敏感性。
- 修饰端：bulk局部read加权比例；结构端：all-nuclei计数派生事件量或原PAU；两端观测分辨率明确保留。
- AS输入：catalog派生的事件；原有AS目录和量化表保留，输出名字使用inclusion_count_share，和原始PSI区分。
- 生物实验因果方向：当前材料未提供扰动实验；本报告输出配对关联及支持数。


# E2-04 实际计算口径

## 输入与对象

- T009 A075 `longread.rds`：Seurat对象；明确选择ISOFORM assay的counts层。默认SCT assay只提供data层。
- T009 A076 `longread_count_adjusted.rds`：相同18,417个核、相同六样本，ISOFORM的counts.junction1层。
- A005对应combo GTF的332,308个转录本ID与A075全部feature一一相同。A076缺617个feature；涉及缺失feature的AS事件整项剔除，DTU记录gene catalog完整性。
- 来源版本：对象里保存的feature集合与结构目录可直接连接；原始catalog版本号未在此次RDS metadata中给出。
- 六样本顺序固定：Control_1、Control_2、TDPhigh_1、TDPhigh_2、TDPneg_1、TDPneg_2。对应direct RNA的CTL1、CTL2、TDPhigh1、TDPhigh2、TDPneg1、TDPneg2。Control_2对应Multiome Control-4；TDPneg_2对应Multiome TDPneg-3。

## 事件量 U

- AS：用真实combo GTF生成的include_tids/exclude_tids集合，分别累加ISOFORM计数。`U=100×include/(include+exclude)`。inc/ex集合重叠或feature缺失时剔除。这个量是catalog派生的inclusion count share。SE正方向为指定外显子纳入；RI为指定内含子保留；A3/A5/MX正方向由definition中include_tids明确固定。所有定义和原始分子计数均保留。
- DTU：`U=100×指定转录本计数/同gene目录全部转录本计数`。只取已有DTU候选中的转录本，局部修饰使用该转录本相对同gene其他版本的unique段；目录完整性单列记录。
- cDNA APA：使用原表`PAU__sample`，实际数值范围0–100；分母使用`gene_total__sample`。同PAS、同cell context跨比较合并样本值；重复值冲突时剔除并记录。该输入从已有显著PAS表进入，分母不是全基因组全部PAS。
- bulk PAS：原表十样本quantity独立保存。原quantity缺逐样本gene denominator，因此该分支使用原quantity单位，不将它标成PAU或usage。
- AS/DTU/cDNA PAU：每样本事件分母≥10进入有效U。观察某一组差异，AS/DTU要求两组各两个样本；cDNA PAU允许已有材料的一control加case组合，并明确记录n。阈值不等于生物真假的分界。

## 局部修饰量 M 与连接键

- AS/PAS：`chrom+strand+anchor`连接修饰窗口；主半径100bp，m6A另算50/250bp。窗口是`[anchor-radius, anchor+radius+1)`。
- DTU：同gene、同strand的transcript unique段连接修饰位点，区别于全部gene或所有外显子。
- `M=100×ΣNmod/ΣNvalid`，按read支持量汇总；底层位点沿用e0001 cov≥5口径，mod=0位点也参与分母。
- 组合进入候选集合：至少一个对应样本存在正Nmod；其他样本的真实0继续保留。Nvalid=0为缺失。
- window缓存按chr/strand/坐标汇总；anchor有明确gene，窗口内每个位点未重新逐个指派gene。另算同gene exonic/intronic交集的敏感性；DTU unique段已经处于本gene的模型内。
- 同一AS事件可有多个anchor，因此“局部组合数”与“事件数”分别报告。

## 比较、分类与样本关系

- 对比：high-control、neg-control、high-neg；每个组合保留两端连续组均值与ΔM、ΔU。
- 概览阈值：|ΔM|≥5个百分点，|ΔU|≥10个百分点。组合分类为M升U升、M升U降、M降U升、M降U降、仅M明显、仅U明显、两端较小。原始连续值完整保留。
- 组间P：样本数允许时，两端分别Welch t检验；BH按kind×model×comparison计算。候选不以P或q作为唯一入口。
- 单组合样本关系：真正成对的六个样本M/U计算Spearman，散点逐样本标注。跨事件ΔM/ΔU散点用于组合概览，不替代单组合关系。
- 每病理组只有两个cDNA样本；三组分别拟合截距与斜率需要六个参数，六个样本给零残差自由度。该交互模型没有拟合；组内两个点的±1相关系数没有列为生物结论。
- 补充实际候选的去组均值关系：只给描述量，不加组内相关显著性声明。

## 实际执行与修正

- 初次RDS检查：默认assay为SCT且无counts，任务报错；改为枚举assay并明确提取ISOFORM真实层。
- 两次量化优化：移除每事件/每DTU反复构建332,308-feature set的操作，取消本代理自己的旧job及其等待job；数学定义保持相同。
- count sensitivity首次读取自建npz中的object型ID数组报错；对本次生成的可信缓存允许pickle读取后完成。
- 所有数据解析、量化、统计及作图使用Slurm计算节点。登录节点只传文件、提交任务、读已产出日志。没有安装软件、下载外部数据或改动原始数据。


完整任务与失败修正见`jobs.tsv`；执行脚本inspect.R、quant_events.py、pairs.py、sensitivity.py、finish.py、context.py、relations.py、extra.py均随资产保留。

## RBP分析边界

本轮未对候选执行RBP peak／motif重叠或中介检验；本项交付局部位置、事件量、真实样本关系与计数版本敏感性。


## E205 多修饰局部共变

# E2-05 非m6A与跨修饰探索

状态：whole-gene与局部窗口计算和图表已执行。

- obs：10个directRNA标签；var：protein-coding基因区间、PAS±100nt窗口、DTU转录本区间；值：每标签比例及组间均值差pp。
- whole-gene输入：e0001 refs/bg五模型逐标签表，≥20有效读数、每比较组≥2标签、累计≥100 site-label观测；六修饰配对×三对比×0.5/2/5pp方向统计。
- DRACH high−Control基因均值−0.822pp；Psi+0.091、m5C+0.015、I−0.043、joint+0.078。DRACH下降≥2pp3244/14884，Psi上升≥2pp17/15634。
- 跨基因相关：drach/Psi rho0.100、drach/m5C0.330、drach/I0.0052。Spearman单位为基因；Fisher量化方向共现，原始P及计数全表保留；未进行多重校正。数值下溢P=0在阅读器解释为P<1e-300。
- whole-gene结果稀释局部幅度，追加有限的局部窗口分析：复用e0001 struct/apa_results.tsv.gz及dtu_results.tsv.gz，去除context重复后的同物理PAS或tid/gene/region。每比较组至少2标签有值。
- high−Control：PAS100 7514窗口中，drach下降/Psi上升两端≥0.5pp为664、≥2pp34、≥5pp1。全方向和其余模型配对均保存。
- 例子：OLFM3 PAS m6A−13.702pp/Psi+2.940；MTG2−7.206/+5.145；EMILIN1特异区间−11.873/+2.199。
- 追加66822417实际样本图：四个局部候选逐标签比例输出local_sample_rates.tsv。EMILIN1的3/3 high保持两端方向，OLFM3的2/2有效high保持；SURF1的m6A只有1/3 high低于Control均值，样本支撑较弱。没有补造缺少的Nmod/Nvalid。
- 局部候选筛选m6A<=−2pp且Psi>=0.5pp，排序min(-drach,4*Psi)。没有P筛选。
- joint分类组成另存：m6A与I同一有效覆盖，canonical=100-m6A-I，核查无负比例；不推断单分子修饰相互转化。
- 局部输入为已有候选区间，并非全基因组随机背景；各模型可判定碱基不同。局部摘要缺逐窗口Nmod/Nvalid，实际样本比例与坐标已保留；统计范围在页面明确。
- 作业66821984 whole-gene完成、66822025局部扩展完成、66822417实际样本图完成，计算节点见receipt.json/local_receipt.json/samples_receipt.json。原始40文件无新增扫描。
- 追线价值：局部窗口共变4星、总体参照3星、具体坐标候选3星。

主图与完整下载由最终HTML收录；每一步与结果均在本目录实际保留。


## 交付组装与镜像

- 五目标分项报告、55张实际图文件、46张嵌入图与完整表已进入持久产物；注册ART-084至ART-092。
- 浏览器检查28个结果块与268个本地链接，点击隔离/深链接/手机宽度均通过。
- 镜像作业66822729完成；计算节点核查66822735逐项检查195个文件大小，异常0；HTML与脚本包SHA-256和本地相同。
- 检查凭据：[web_check.json](../../2_persist/e0002/web_check.json)、[mirror_check.json](../../2_persist/e0002/mirror_check.json)。
- 本轮未对加工候选新增RBP peak/motif重叠或中介检验；该边界已在E2-04明示。其余实际失败、修复、负结果与参数敏感性均在分项报告保留。
