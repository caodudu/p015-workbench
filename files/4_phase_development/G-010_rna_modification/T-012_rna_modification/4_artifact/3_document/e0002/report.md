# e0002 执行报告

日期：2026-12-04。实际操作、结果、统计与缺口逐项保留。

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

## E208 完整m⁶A差异

# E2-08 完整m6A差异分析

在547,719个固定可测DRACH位点中，high−Control下降≥10pp有15,711个（2.87%），上升≥10pp有4,698个（0.86%）；neg−Control分别3,530／3,498个。

## 已完成范围
- A007全2943行；当前参考DRACH固定全10标签coverage5位点及逐标签mod/cov/rate；三比较全量位置和gene。
- 效应5/10/20pp，coverage5/10；全量label置换P及全family BH；不按P/q截断候选。
- 区域内可测背景、Control基础率分层、跨组9模式、同坐标跨模型方向、gene>=3位点均差及gene内混合升降。
- GO BP2025与Hallmark2020，gene变化2/5pp，实际可测gene背景，上下分别Fisher/BH；全表与有限非冗余展示均保留。

## 计量与边界
- gene mean使用site等权；与其他板块mod/valid合并读段区域均值分别保留。
- gene背景为当前可测且>=3位点的gene，基因名重复者先取平均，用唯一符号作为富集单位。
- 功能富集表示被修饰改变涉及的RNA功能归属，未测定通路活性。
- 参考CLIP与事件不在本追加任务中重新分析。

## 功能核心
high-Control下调gene中，TNFalpha/NFkB集合47/165（28.5%），背景1908/12891（14.8%），fold1.9245，P4.101e-6，q0.000205。升高gene148个；上下分别分析，全部GO/Hallmark结果保存。

## 绘图修正
首轮render作业66842802因Axes.set不接收linthresh参数退出；改用set_yscale；功能图改用方向颜色和命中gene数直标，空可测区域标记N=0。未更改任何科学效应或富集值。

## 原表
| comparison     | direction   |   N_rows |   N_coordinates |   median_delta_pp |   min_delta_pp |   max_delta_pp |
|:---------------|:------------|---------:|----------------:|------------------:|---------------:|---------------:|
| TDPhighvCTL    | Down        |      885 |             885 |          -25.4808 |       -67.8571 |       -20      |
| TDPhighvCTL    | Up          |      200 |             200 |           24.6938 |        20.0234 |        73.148  |
| TDPhighvTDPneg | Down        |     1126 |            1126 |          -25.1796 |       -50.1749 |       -20      |
| TDPhighvTDPneg | Up          |      165 |             165 |           24.2574 |        20      |        42.7258 |
| TDPnegvCTL     | Down        |      268 |             268 |          -25.5243 |       -48.7208 |       -20      |
| TDPnegvCTL     | Up          |      299 |             299 |           25.1938 |        20      |        41.6422 |
| comparison     |   N_original |   N_current_assayed |   direction_agreement |   original_median_pp |   recomputed_median_pp |
|:---------------|-------------:|--------------------:|----------------------:|---------------------:|-----------------------:|
| TDPhighvCTL    |         1085 |                 507 |              1        |             -23.9502 |               -23.1616 |
| TDPhighvTDPneg |         1291 |                 617 |              1        |             -24.181  |               -21.1374 |
| TDPnegvCTL     |          567 |                 119 |              0.991597 |              20.6585 |                13.5643 |

## 位点全量计数
| comparison   |   cov_min |   threshold_pp | direction   |      N |   N_background |         pct |   median_delta_pp |   N_P05 |   N_q05 |
|:-------------|----------:|---------------:|:------------|-------:|---------------:|------------:|------------------:|--------:|--------:|
| high_control |         5 |              5 | Down        |  38586 |         547719 |  7.04485    |      -8.83172     |    5533 |       0 |
| high_control |         5 |              5 | Up          |  17076 |         547719 |  3.11766    |       7.49677     |    2168 |       0 |
| high_control |         5 |              5 | Small       | 492057 |         547719 | 89.8375     |       0           |    7049 |       0 |
| high_control |         5 |             10 | Down        |  15711 |         547719 |  2.86844    |     -13.8         |    3436 |       0 |
| high_control |         5 |             10 | Up          |   4698 |         547719 |  0.857739   |      13.0315      |     999 |       0 |
| high_control |         5 |             10 | Small       | 527310 |         547719 | 96.2738     |       0           |   10315 |       0 |
| high_control |         5 |             20 | Down        |   2344 |         547719 |  0.427957   |     -23.5729      |     869 |       0 |
| high_control |         5 |             20 | Up          |    475 |         547719 |  0.0867233  |      23.1699      |     179 |       0 |
| high_control |         5 |             20 | Small       | 544900 |         547719 | 99.4853     |      -0.0174307   |   13702 |       0 |
| high_control |        10 |              5 | Down        |  23676 |         389838 |  6.07329    |      -8.55323     |    4005 |       0 |
| high_control |        10 |              5 | Up          |   8537 |         389838 |  2.18988    |       7.38098     |    1414 |       0 |
| high_control |        10 |              5 | Small       | 357625 |         389838 | 91.7368     |      -0.0315357   |    6630 |       0 |
| high_control |        10 |             10 | Down        |   8873 |         389838 |  2.27607    |     -13.2716      |    2295 |       0 |
| high_control |        10 |             10 | Up          |   2120 |         389838 |  0.543816   |      12.6893      |     559 |       0 |
| high_control |        10 |             10 | Small       | 378845 |         389838 | 97.1801     |      -0.0503018   |    9195 |       0 |
| high_control |        10 |             20 | Down        |    866 |         389838 |  0.222144   |     -22.6045      |     392 |       0 |
| high_control |        10 |             20 | Up          |    146 |         389838 |  0.0374515  |      22.2193      |      70 |       0 |
| high_control |        10 |             20 | Small       | 388826 |         389838 | 99.7404     |      -0.0636194   |   11587 |       0 |
| neg_control  |         5 |              5 | Down        |  15903 |         547719 |  2.9035     |      -7.22152     |     678 |       0 |
| neg_control  |         5 |              5 | Up          |  15568 |         547719 |  2.84233    |       7.24796     |    1267 |       0 |
| neg_control  |         5 |              5 | Small       | 516248 |         547719 | 94.2542     |       0           |    5341 |       0 |
| neg_control  |         5 |             10 | Down        |   3530 |         547719 |  0.644491   |     -12.4465      |     285 |       0 |
| neg_control  |         5 |             10 | Up          |   3498 |         547719 |  0.638649   |      12.5138      |     480 |       0 |
| neg_control  |         5 |             10 | Small       | 540691 |         547719 | 98.7169     |       0           |    6521 |       0 |
| neg_control  |         5 |             20 | Down        |    220 |         547719 |  0.0401666  |     -22.4625      |      49 |       0 |
| neg_control  |         5 |             20 | Up          |    253 |         547719 |  0.0461916  |      22.4788      |      66 |       0 |
| neg_control  |         5 |             20 | Small       | 547246 |         547719 | 99.9136     |       0           |    7171 |       0 |
| neg_control  |        10 |              5 | Down        |   7723 |         389838 |  1.98108    |      -6.83976     |     355 |       0 |
| neg_control  |        10 |              5 | Up          |   7718 |         389838 |  1.9798     |       6.94634     |     685 |       0 |
| neg_control  |        10 |              5 | Small       | 374397 |         389838 | 96.0391     |      -0.00022178  |    4727 |       0 |
| neg_control  |        10 |             10 | Down        |   1216 |         389838 |  0.311924   |     -11.8792      |      98 |       0 |
| neg_control  |        10 |             10 | Up          |   1288 |         389838 |  0.330394   |      11.9541      |     199 |       0 |
| neg_control  |        10 |             10 | Small       | 387334 |         389838 | 99.3577     |      -0.000423446 |    5470 |       0 |
| neg_control  |        10 |             20 | Down        |     26 |         389838 |  0.00666944 |     -21.452       |       6 |       0 |
| neg_control  |        10 |             20 | Up          |     42 |         389838 |  0.0107737  |      22.1575      |      12 |       0 |
| neg_control  |        10 |             20 | Small       | 389770 |         389838 | 99.9826     |      -0.000286605 |    5749 |       0 |
| high_neg     |         5 |              5 | Down        |  37119 |         547719 |  6.77702    |      -8.43656     |       0 |       0 |
| high_neg     |         5 |              5 | Up          |  15202 |         547719 |  2.77551    |       7.20646     |       0 |       0 |
| high_neg     |         5 |              5 | Small       | 495398 |         547719 | 90.4475     |       0           |       0 |       0 |
| high_neg     |         5 |             10 | Down        |  13596 |         547719 |  2.48229    |     -13.5416      |       0 |       0 |
| high_neg     |         5 |             10 | Up          |   3579 |         547719 |  0.653437   |      12.8234      |       0 |       0 |
| high_neg     |         5 |             10 | Small       | 530544 |         547719 | 96.8643     |       0           |       0 |       0 |
| high_neg     |         5 |             20 | Down        |   1873 |         547719 |  0.341964   |     -23.0519      |       0 |       0 |
| high_neg     |         5 |             20 | Up          |    351 |         547719 |  0.064084   |      23.1913      |       0 |       0 |
| high_neg     |         5 |             20 | Small       | 545495 |         547719 | 99.594      |       0           |       0 |       0 |
| high_neg     |        10 |              5 | Down        |  22269 |         389838 |  5.71237    |      -8.08109     |       0 |       0 |
| high_neg     |        10 |              5 | Up          |   6675 |         389838 |  1.71225    |       6.93895     |       0 |       0 |
| high_neg     |        10 |              5 | Small       | 360894 |         389838 | 92.5754     |       0           |       0 |       0 |
| high_neg     |        10 |             10 | Down        |   7061 |         389838 |  1.81127    |     -12.8625      |       0 |       0 |
| high_neg     |        10 |             10 | Up          |   1240 |         389838 |  0.318081   |      12.2512      |       0 |       0 |
| high_neg     |        10 |             10 | Small       | 381537 |         389838 | 97.8707     |       0           |       0 |       0 |
| high_neg     |        10 |             20 | Down        |    563 |         389838 |  0.144419   |     -22.2891      |       0 |       0 |
| high_neg     |        10 |             20 | Up          |     63 |         389838 |  0.0161606  |      22.3062      |       0 |       0 |
| high_neg     |        10 |             20 | Small       | 389212 |         389838 | 99.8394     |       0           |       0 |       0 |

## 跨模型
| comparison   |   cov_min |   threshold_pp | direction   |   N_drach |   N_joint_same_sign |   N_joint_same_threshold |   same_sign_pct |   same_threshold_pct |   joint_median_pp |
|:-------------|----------:|---------------:|:------------|----------:|--------------------:|-------------------------:|----------------:|---------------------:|------------------:|
| high_control |         5 |              5 | Down        |     38576 |               38480 |                    34746 |         99.7511 |              90.0715 |          -8.56165 |
| high_control |         5 |              5 | Up          |     17065 |               17021 |                    14698 |         99.7422 |              86.1295 |           7.42473 |
| high_control |         5 |             10 | Down        |     15708 |               15706 |                    13776 |         99.9873 |              87.7005 |         -13.3465  |
| high_control |         5 |             10 | Up          |      4696 |                4694 |                     3996 |         99.9574 |              85.0937 |          12.7407  |
| high_control |         5 |             20 | Down        |      2342 |                2342 |                     1901 |        100      |              81.1699 |         -22.7208  |
| high_control |         5 |             20 | Up          |       475 |                 475 |                      385 |        100      |              81.0526 |          22.5264  |
| high_control |        10 |              5 | Down        |     23676 |               23661 |                    21471 |         99.9366 |              90.6868 |          -8.27393 |
| high_control |        10 |              5 | Up          |      8537 |                8523 |                     7530 |         99.836  |              88.2043 |           7.30819 |
| high_control |        10 |             10 | Down        |      8873 |                8873 |                     7782 |        100      |              87.7043 |         -12.8744  |
| high_control |        10 |             10 | Up          |      2120 |                2120 |                     1849 |        100      |              87.217  |          12.424   |
| high_control |        10 |             20 | Down        |       866 |                 866 |                      684 |        100      |              78.9838 |         -21.9531  |
| high_control |        10 |             20 | Up          |       146 |                 146 |                      114 |        100      |              78.0822 |          22.0217  |
| neg_control  |         5 |              5 | Down        |     15895 |               15838 |                    13265 |         99.6414 |              83.4539 |          -6.99192 |
| neg_control  |         5 |              5 | Up          |     15561 |               15505 |                    13178 |         99.6401 |              84.6861 |           7.06123 |
| neg_control  |         5 |             10 | Down        |      3529 |                3526 |                     2810 |         99.915  |              79.626  |         -12.008   |
| neg_control  |         5 |             10 | Up          |      3494 |                3490 |                     2797 |         99.8855 |              80.0515 |          12.0797  |
| neg_control  |         5 |             20 | Down        |       220 |                 220 |                      158 |        100      |              71.8182 |         -21.831   |
| neg_control  |         5 |             20 | Up          |       251 |                 250 |                      188 |         99.6016 |              74.9004 |          22.0881  |
| neg_control  |        10 |              5 | Down        |      7723 |                7712 |                     6396 |         99.8576 |              82.8176 |          -6.60471 |
| neg_control  |        10 |              5 | Up          |      7718 |                7706 |                     6564 |         99.8445 |              85.0479 |           6.76276 |
| neg_control  |        10 |             10 | Down        |      1216 |                1214 |                      922 |         99.8355 |              75.8224 |         -11.3744  |
| neg_control  |        10 |             10 | Up          |      1288 |                1288 |                      994 |        100      |              77.1739 |          11.5725  |
| neg_control  |        10 |             20 | Down        |        26 |                  26 |                       20 |        100      |              76.9231 |         -21.2301  |
| neg_control  |        10 |             20 | Up          |        42 |                  42 |                       31 |        100      |              73.8095 |          21.5433  |
| high_neg     |         5 |              5 | Down        |     37106 |               36980 |                    33071 |         99.6604 |              89.1257 |          -8.18258 |
| high_neg     |         5 |              5 | Up          |     15192 |               15112 |                    12741 |         99.4734 |              83.8665 |           7.09752 |
| high_neg     |         5 |             10 | Down        |     13588 |               13581 |                    11667 |         99.9485 |              85.8625 |         -13.098   |
| high_neg     |         5 |             10 | Up          |      3578 |                3571 |                     2947 |         99.8044 |              82.3644 |          12.5979  |
| high_neg     |         5 |             20 | Down        |      1871 |                1870 |                     1477 |         99.9466 |              78.9417 |         -22.5191  |
| high_neg     |         5 |             20 | Up          |       351 |                 351 |                      261 |        100      |              74.359  |          22.3214  |
| high_neg     |        10 |              5 | Down        |     22269 |               22243 |                    19915 |         99.8832 |              89.4293 |          -7.81676 |
| high_neg     |        10 |              5 | Up          |      6675 |                6660 |                     5664 |         99.7753 |              84.8539 |           6.87928 |
| high_neg     |        10 |             10 | Down        |      7061 |                7058 |                     6016 |         99.9575 |              85.2004 |         -12.4245  |
| high_neg     |        10 |             10 | Up          |      1240 |                1239 |                     1016 |         99.9194 |              81.9355 |          11.9831  |
| high_neg     |        10 |             20 | Down        |       563 |                 563 |                      446 |        100      |              79.2185 |         -21.7824  |
| high_neg     |        10 |             20 | Up          |        63 |                  63 |                       46 |        100      |              73.0159 |          21.4583  |

## 组间模式
| neg_control_class5   | high_control_class5   |      N |   median_neg_pp |   median_high_pp |
|:---------------------|:----------------------|-------:|----------------:|-----------------:|
| Down                 | Down                  |  10876 |        -7.61078 |       -11.2258   |
| Down                 | Small                 |   4438 |        -6.48607 |        -2.15681  |
| Down                 | Up                    |    589 |        -7.16617 |         8.13758  |
| Small                | Down                  |  25336 |        -1.3376  |        -8.11367  |
| Small                | Small                 | 479408 |         0       |         0        |
| Small                | Up                    |  11504 |         1.12049 |         6.9382   |
| Up                   | Down                  |   2374 |         7.2833  |        -8.7107   |
| Up                   | Small                 |   8211 |         6.86641 |         0.315657 |
| Up                   | Up                    |   4983 |         8.08908 |         9.39103  |

## 功能探索
| comparison   |   threshold_pp | direction   | library       | term                                                                                   |   overlap |   N_hits |   N_term |   N_background |     fold |           P | genes                                                                                                                                                                                                                                                                                           |   mean_delta_pp |           q |
|:-------------|---------------:|:------------|:--------------|:---------------------------------------------------------------------------------------|----------:|---------:|---------:|---------------:|---------:|------------:|:------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------:|------------:|
| high_control |              2 | Down        | GO_BP_2025    | Neural Crest Cell Migration (GO:0001755)                                               |        11 |     1908 |       28 |          12891 |  2.65426 | 0.00136191  | FOLR2;SEMA4A;SEMA4B;SEMA4C;SEMA4D;SEMA4F;SEMA5B;SEMA6B;SEMA6C;SEMA7A;SOX8                                                                                                                                                                                                                       |     -1.24662    | 1           |
| high_control |              2 | Down        | GO_BP_2025    | Sensory Organ Development (GO:0007423)                                                 |        13 |     1908 |       42 |          12891 |  2.09123 | 0.00602642  | ASCL1;BLOC1S3;CPAMD8;MEIS1;MEIS2;MSX1;NEUROD2;SALL2;SCO2;SH3PXD2B;SIPA1L3;SOX2;TGFB2                                                                                                                                                                                                            |     -1.17538    | 1           |
| high_control |              2 | Down        | GO_BP_2025    | Respiratory Chain Complex IV Assembly (GO:0008535)                                     |         9 |     1908 |       25 |          12891 |  2.43226 | 0.00724394  | CEP89;COA3;COA6;COA7;COX14;COX19;SCO2;SMIM20;TMEM223                                                                                                                                                                                                                                            |     -1.31546    | 1           |
| high_control |              2 | Down        | GO_BP_2025    | Proteoglycan Biosynthetic Process (GO:0030166)                                         |        13 |     1908 |       44 |          12891 |  1.99618 | 0.00922463  | B3GALT6;B4GAT1;CHST1;CHST10;CHST2;CHST5;CHST8;CSGALNACT1;EXT1;EXTL1;GAL3ST3;GAL3ST4;XYLT2                                                                                                                                                                                                       |     -1.25364    | 1           |
| high_control |              2 | Down        | GO_BP_2025    | Embryonic Heart Tube Development (GO:0035050)                                          |         5 |     1908 |       10 |          12891 |  3.37814 | 0.0092944   | CITED2;GATD3;MESP1;SOX17;SOX18                                                                                                                                                                                                                                                                  |     -1.7521     | 1           |
| high_control |              2 | Down        | GO_BP_2025    | Positive Regulation of Positive Chemotaxis (GO:0050927)                                |         5 |     1908 |       10 |          12891 |  3.37814 | 0.0092944   | KDR;NTRK3;PGF;SCG2;VEGFC                                                                                                                                                                                                                                                                        |     -1.56673    | 1           |
| high_control |              2 | Down        | Hallmark_2020 | TNF-alpha Signaling via NF-kB                                                          |        47 |     1908 |      165 |          12891 |  1.92452 | 4.10147e-06 | ACKR3;ATF3;BCL2A1;BHLHE40;BIRC2;CD83;CEBPB;CEBPD;CSF1;DNAJB4;DUSP5;FJX1;FOS;G0S2;GADD45A;GADD45B;GFPT2;HBEGF;ICOSLG;IER3;IER5;IFIT2;IFNGR2;JUN;JUNB;KLF2;LAMB3;MAP2K3;NFE2L2;NFIL3;NFKBIE;NINJ1;PANX1;PER1;PLAUR;PLK2;PNRC1;PPP1R15A;RHOB;RNF19B;SLC2A6;SPHK1;TGIF1;TNFSF9;TRAF1;TSC22D1;TUBB2A |     -1.23519    | 0.000205073 |
| high_control |              2 | Down        | Hallmark_2020 | p53 Pathway                                                                            |        36 |     1908 |      179 |          12891 |  1.35881 | 0.0318206   | ALOX15B;ATF3;BLCAP;CDK5R1;CDKN2AIP;COQ8A;DDIT3;DNTTIP2;FOS;GADD45A;H2AJ;HBEGF;IER3;IER5;IRAG2;JAG2;JUN;NINJ1;OSGIN1;PLK2;PPP1R15A;RAD9A;RALGDS;RGS16;RNF19B;RRAD;SEC61A1;SERTAD3;SPHK1;TNFSF9;TOB1;TRAF4;TRIAP1;TRIB3;TSC22D1;XPC                                                               |     -0.915372   | 0.795515    |
| high_control |              2 | Down        | Hallmark_2020 | Wnt-beta Catenin Signaling                                                             |         9 |     1908 |       38 |          12891 |  1.60017 | 0.098809    | AXIN1;CSNK1E;DLL1;FRAT1;JAG2;KAT2A;NOTCH4;TCF7;WNT5B                                                                                                                                                                                                                                            |     -1.09158    | 1           |
| high_control |              2 | Down        | Hallmark_2020 | Inflammatory Response                                                                  |        22 |     1908 |      128 |          12891 |  1.16124 | 0.255911    | ADORA2B;APLNR;C3AR1;CD14;CHST2;CSF1;FPR1;HBEGF;ICOSLG;IFNGR2;ITGA5;NDP;PLAUR;PVR;RGS16;RHOG;RTP4;SEMA4D;SLC31A2;SPHK1;TNFSF9;TPBG                                                                                                                                                               |     -0.700279   | 1           |
| high_control |              2 | Down        | Hallmark_2020 | TGF-beta Signaling                                                                     |         9 |     1908 |       51 |          12891 |  1.19229 | 0.339033    | APC;CDK9;ENG;IFNGR2;JUNB;NOG;PPP1R15A;SMURF1;TGIF1                                                                                                                                                                                                                                              |     -0.828177   | 1           |
| high_control |              2 | Down        | Hallmark_2020 | Unfolded Protein Response                                                              |        18 |     1908 |      109 |          12891 |  1.11572 | 0.345693    | ARFGAP1;ATF3;CEBPB;CHAC1;DDX10;DNAJB9;EIF4EBP1;EXOSC2;GEMIN4;H2AX;IFIT1;IMP3;POP4;PREB;SLC7A5;TATDN2;TUBB2A;WFS1                                                                                                                                                                                |     -0.811072   | 1           |
| high_control |              2 | Up          | GO_BP_2025    | Positive Regulation of Reproductive Process (GO:2000243)                               |         4 |      148 |       15 |          12891 | 23.227   | 2.06376e-05 | AGO2;CACNA1H;INHBB;LHFPL2                                                                                                                                                                                                                                                                       |      0.448239   | 0.0607158   |
| high_control |              2 | Up          | GO_BP_2025    | Phospholipase C-activating G Protein-Coupled Receptor Signaling Pathway (GO:0007200)   |         5 |      148 |       57 |          12891 |  7.64047 | 0.000482829 | ANO1;CMKLR1;DGKQ;EDNRA;GRM1                                                                                                                                                                                                                                                                     |     -0.697897   | 0.710241    |
| high_control |              2 | Up          | GO_BP_2025    | Intracellular Signaling Cassette (GO:0141124)                                          |        10 |      148 |      273 |          12891 |  3.19053 | 0.00120615  | ARHGAP1;ARHGAP27;BTK;CCR1;EDNRA;MAF;MAP2K6;PABPN1;PDE8B;TAB1                                                                                                                                                                                                                                    |     -0.53665    | 1           |
| high_control |              2 | Up          | GO_BP_2025    | Myeloid Cell Differentiation (GO:0030099)                                              |         4 |      148 |       44 |          12891 |  7.9183  | 0.00158524  | IKZF1;MAF;PRKX;RUNX1                                                                                                                                                                                                                                                                            |     -0.683598   | 1           |
| high_control |              2 | Up          | GO_BP_2025    | Regulatory ncRNA Processing (GO:0070918)                                               |         3 |      148 |       22 |          12891 | 11.8775  | 0.00194578  | AGO2;AGO3;TEX15                                                                                                                                                                                                                                                                                 |      0.146621   | 1           |
| high_control |              2 | Up          | GO_BP_2025    | Regulation of B Cell Proliferation (GO:0030888)                                        |         3 |      148 |       29 |          12891 |  9.01048 | 0.00435388  | CD22;GPR183;NFATC2                                                                                                                                                                                                                                                                              |     -0.631184   | 1           |
| high_control |              2 | Up          | Hallmark_2020 | Inflammatory Response                                                                  |         5 |      148 |      128 |          12891 |  3.4024  | 0.0159826   | CMKLR1;EBI3;GPR183;KCNMB2;RGS1                                                                                                                                                                                                                                                                  |     -0.700279   | 0.486257    |
| high_control |              2 | Up          | Hallmark_2020 | KRAS Signaling Up                                                                      |         5 |      148 |      150 |          12891 |  2.90338 | 0.0293262   | ANO1;CMKLR1;F13A1;IKZF1;PRDM1                                                                                                                                                                                                                                                                   |     -0.606487   | 0.486257    |
| high_control |              2 | Up          | Hallmark_2020 | IL-6/JAK/STAT3 Signaling                                                               |         3 |      148 |       59 |          12891 |  4.42888 | 0.0302059   | CCR1;EBI3;SOCS3                                                                                                                                                                                                                                                                                 |     -0.497621   | 0.486257    |
| high_control |              2 | Up          | Hallmark_2020 | Interferon Gamma Response                                                              |         5 |      148 |      162 |          12891 |  2.68831 | 0.0389005   | CMKLR1;ITGB7;SOCS3;TNFAIP2;TRIM14                                                                                                                                                                                                                                                               |     -0.575978   | 0.486257    |
| high_control |              2 | Up          | Hallmark_2020 | TNF-alpha Signaling via NF-kB                                                          |         4 |      148 |      165 |          12891 |  2.11155 | 0.12201     | GPR183;SOCS3;TNFAIP2;TNFAIP8                                                                                                                                                                                                                                                                    |     -1.23519    | 1           |
| high_control |              2 | Up          | Hallmark_2020 | Allograft Rejection                                                                    |         3 |      148 |      119 |          12891 |  2.19583 | 0.156806    | CCR1;INHBB;NCF4                                                                                                                                                                                                                                                                                 |     -0.374606   | 1           |
| high_neg     |              2 | Down        | GO_BP_2025    | Mitochondrial DNA Metabolic Process (GO:0032042)                                       |         6 |     1418 |       12 |          12891 |  4.54549 | 0.000900195 | ENDOG;LRIG3;MGME1;PRIMPOL;TEFM;TWNK                                                                                                                                                                                                                                                             |     -1.60481    | 1           |
| high_neg     |              2 | Down        | GO_BP_2025    | Glycerophospholipid Catabolic Process (GO:0046475)                                     |         7 |     1418 |       18 |          12891 |  3.53538 | 0.00204101  | ABHD12B;ENPP6;GDPD3;INPP5F;PLA2G15;PLA2G5;SMPD4                                                                                                                                                                                                                                                 |     -1.42969    | 1           |
| high_neg     |              2 | Down        | GO_BP_2025    | Mitochondrial Transcription (GO:0006390)                                               |         5 |     1418 |       11 |          12891 |  4.13226 | 0.00417878  | MTERF2;MTERF4;TEFM;TFB2M;TWNK                                                                                                                                                                                                                                                                   |     -1.48121    | 1           |
| high_neg     |              2 | Down        | GO_BP_2025    | Semaphorin-Plexin Signaling Pathway (GO:0071526)                                       |        10 |     1418 |       36 |          12891 |  2.52527 | 0.0043664   | PLXNA2;PLXND1;RNASE1;SEMA3F;SEMA4B;SEMA4C;SEMA4F;SEMA5B;SEMA6B;SEMA6C                                                                                                                                                                                                                           |     -1.15565    | 1           |
| high_neg     |              2 | Down        | GO_BP_2025    | DNA-templated DNA Replication Maintenance of Fidelity (GO:0045005)                     |         9 |     1418 |       31 |          12891 |  2.63931 | 0.00489544  | CDK9;DDX11;DONSON;EME2;ETAA1;FAM111A;POLK;PRIMPOL;SETMAR                                                                                                                                                                                                                                        |     -1.09255    | 1           |
| high_neg     |              2 | Down        | GO_BP_2025    | Cardiac Atrium Morphogenesis (GO:0003209)                                              |         5 |     1418 |       12 |          12891 |  3.78791 | 0.00652062  | DLL4;MESP1;NOG;TGFB2;ZFPM1                                                                                                                                                                                                                                                                      |     -1.80719    | 1           |
| high_neg     |              2 | Down        | Hallmark_2020 | TNF-alpha Signaling via NF-kB                                                          |        38 |     1418 |      165 |          12891 |  2.09368 | 6.79369e-06 | ATF3;BCL2A1;BHLHE40;BIRC2;CD83;CEBPB;CEBPD;CSF1;CXCL2;DRAM1;DUSP2;DUSP5;FJX1;G0S2;GADD45B;HBEGF;IER2;IER3;IER5;IFIT2;JUNB;KLF2;LAMB3;LDLR;MAP2K3;MYC;NFE2L2;NFIL3;PANX1;PFKFB3;PLAUR;PNRC1;PPP1R15A;RHOB;RNF19B;SPHK1;SPSB1;TNFSF9                                                              |     -1.05647    | 0.000339684 |
| high_neg     |              2 | Down        | Hallmark_2020 | Inflammatory Response                                                                  |        20 |     1418 |      128 |          12891 |  1.42046 | 0.0669649   | ADORA2B;APLNR;C3AR1;CHST2;CSF1;FPR1;HBEGF;IRAK2;ITGA5;LDLR;MYC;NDP;PDPN;PLAUR;RGS16;RHOG;SLC31A2;SPHK1;TNFSF9;TPBG                                                                                                                                                                              |     -0.690208   | 1           |
| high_neg     |              2 | Down        | Hallmark_2020 | Wnt-beta Catenin Signaling                                                             |         6 |     1418 |       38 |          12891 |  1.43542 | 0.235159    | DLL1;FRAT1;JAG2;MYC;NOTCH4;WNT5B                                                                                                                                                                                                                                                                |     -0.81526    | 1           |
| high_neg     |              2 | Down        | Hallmark_2020 | p53 Pathway                                                                            |        23 |     1418 |      179 |          12891 |  1.16811 | 0.244287    | ATF3;BLCAP;CDK5R1;CDKN2AIP;DDIT3;DRAM1;H2AJ;HBEGF;IER3;IER5;JAG2;PPP1R15A;RAB40C;RALGDS;RGS16;RNF19B;SERTAD3;SPHK1;ST14;TNFSF9;TOB1;TRIAP1;ZFP36L1                                                                                                                                              |     -0.690233   | 1           |
| high_neg     |              2 | Down        | Hallmark_2020 | KRAS Signaling Dn                                                                      |        13 |     1418 |       97 |          12891 |  1.21838 | 0.266655    | C5;CELSR2;CHST2;FGF22;GPR19;GPRC5C;KLK7;PLAG1;PRODH;SLC29A3;SPHK2;TCF7L1;TGFB2                                                                                                                                                                                                                  |     -0.548618   | 1           |
| high_neg     |              2 | Down        | Hallmark_2020 | Hypoxia                                                                                |        21 |     1418 |      168 |          12891 |  1.13637 | 0.29988     | ADORA2B;ATF3;B3GALT6;BHLHE40;CHST2;CHST3;CXCR4;DDIT3;GCK;IER3;NFIL3;PFKFB3;PGAM2;PGF;PIM1;PLAUR;PNRC1;PPP1R15A;TMEM45A;TPBG;ZNF292                                                                                                                                                              |     -0.627487   | 1           |
| high_neg     |              2 | Up          | GO_BP_2025    | Regulation of Neuron Apoptotic Process (GO:0043523)                                    |         4 |      127 |       99 |          12891 |  4.10117 | 0.0164867   | CASP10;FGF20;SYNGAP1;TOX3                                                                                                                                                                                                                                                                       |     -0.308537   | 1           |
| high_neg     |              2 | Up          | GO_BP_2025    | Adenylate Cyclase-Modulating G Protein-Coupled Receptor Signaling Pathway (GO:0007188) |         4 |      127 |      102 |          12891 |  3.98055 | 0.0182002   | ADGRG6;HTR6;LPAR2;RGS1                                                                                                                                                                                                                                                                          |     -0.689919   | 1           |
| high_neg     |              2 | Up          | GO_BP_2025    | Phospholipase C-activating G Protein-Coupled Receptor Signaling Pathway (GO:0007200)   |         3 |      127 |       57 |          12891 |  5.34231 | 0.0185669   | ANO1;EDNRA;GRM1                                                                                                                                                                                                                                                                                 |     -0.440678   | 1           |
| high_neg     |              2 | Up          | GO_BP_2025    | Positive Regulation of Cell Cycle Process (GO:0090068)                                 |         3 |      127 |       76 |          12891 |  4.00673 | 0.0390272   | CDC14A;CPAP;EGF                                                                                                                                                                                                                                                                                 |     -0.398394   | 1           |
| high_neg     |              2 | Up          | GO_BP_2025    | Transforming Growth Factor Beta Receptor Superfamily Signaling Pathway (GO:0141091)    |         3 |      127 |       91 |          12891 |  3.34628 | 0.060743    | INHBB;SMAD6;WFIKKN1                                                                                                                                                                                                                                                                             |     -0.454831   | 1           |
| high_neg     |              2 | Up          | GO_BP_2025    | Extracellular Matrix Organization (GO:0030198)                                         |         3 |      127 |      100 |          12891 |  3.04512 | 0.0759612   | COL5A2;COL9A1;EXOC8                                                                                                                                                                                                                                                                             |     -0.414741   | 1           |
| high_neg     |              2 | Up          | Hallmark_2020 | KRAS Signaling Dn                                                                      |         4 |      127 |       97 |          12891 |  4.18573 | 0.0154029   | CCNA1;EGF;HSD11B2;TEX15                                                                                                                                                                                                                                                                         |     -0.548618   | 0.770147    |
| high_neg     |              2 | Up          | Hallmark_2020 | Allograft Rejection                                                                    |         3 |      127 |      119 |          12891 |  2.55892 | 0.112872    | HLA-DMB;INHBB;NCF4                                                                                                                                                                                                                                                                              |     -0.228772   | 1           |
| high_neg     |              2 | Up          | Hallmark_2020 | Inflammatory Response                                                                  |         3 |      127 |      128 |          12891 |  2.379   | 0.132336    | HPN;KCNMB2;RGS1                                                                                                                                                                                                                                                                                 |     -0.690208   | 1           |
| high_neg     |              2 | Up          | Hallmark_2020 | KRAS Signaling Up                                                                      |         3 |      127 |      150 |          12891 |  2.03008 | 0.184164    | ANO1;ATG10;F13A1                                                                                                                                                                                                                                                                                |     -0.436373   | 1           |
| neg_control  |              2 | Down        | GO_BP_2025    | Embryonic Digit Morphogenesis (GO:0042733)                                             |         4 |      396 |       14 |          12891 |  9.30087 | 0.000687326 | MSX1;NOG;TWIST1;WNT7A                                                                                                                                                                                                                                                                           |     -0.562413   | 1           |
| neg_control  |              2 | Down        | GO_BP_2025    | Adenylate Cyclase-Modulating G Protein-Coupled Receptor Signaling Pathway (GO:0007188) |        10 |      396 |      102 |          12891 |  3.19147 | 0.00114981  | ADCY4;ADGRG6;FFAR4;FPR1;GNA11;GPR12;OPRL1;PTRH2;S1PR2;VIPR1                                                                                                                                                                                                                                     |     -0.342134   | 1           |
| neg_control  |              2 | Down        | GO_BP_2025    | Mitotic intra-S DNA Damage Checkpoint Signaling (GO:0031573)                           |         3 |      396 |       10 |          12891 |  9.76591 | 0.002939    | EME2;FANCD2;RAD9A                                                                                                                                                                                                                                                                               |     -1.85982    | 1           |
| neg_control  |              2 | Down        | GO_BP_2025    | Respiratory System Development (GO:0060541)                                            |         4 |      396 |       21 |          12891 |  6.20058 | 0.00346654  | CCDC40;FOXF1;GLI2;MSX1                                                                                                                                                                                                                                                                          |     -0.561428   | 1           |
| neg_control  |              2 | Down        | GO_BP_2025    | Embryonic Skeletal System Morphogenesis (GO:0048704)                                   |         3 |      396 |       12 |          12891 |  8.13826 | 0.00514729  | DSCAML1;NOG;TWIST1                                                                                                                                                                                                                                                                              |     -0.631425   | 1           |
| neg_control  |              2 | Down        | GO_BP_2025    | Glucosamine-Containing Compound Metabolic Process (GO:1901071)                         |         3 |      396 |       12 |          12891 |  8.13826 | 0.00514729  | CHST2;CHST5;CHST7                                                                                                                                                                                                                                                                               |     -0.874924   | 1           |
| neg_control  |              2 | Down        | Hallmark_2020 | Myc Targets V2                                                                         |         5 |      396 |       54 |          12891 |  3.01417 | 0.0246161   | BYSL;IPO4;RRP12;SLC29A2;SUPV3L1                                                                                                                                                                                                                                                                 |     -0.367603   | 1           |
| neg_control  |              2 | Down        | Hallmark_2020 | Wnt-beta Catenin Signaling                                                             |         3 |      396 |       38 |          12891 |  2.56998 | 0.110439    | HEY2;TCF7;WNT5B                                                                                                                                                                                                                                                                                 |     -0.276317   | 1           |
| neg_control  |              2 | Down        | Hallmark_2020 | KRAS Signaling Dn                                                                      |         5 |      396 |       97 |          12891 |  1.67799 | 0.177989    | CHST2;EGF;GPR19;HSD11B2;TEX15                                                                                                                                                                                                                                                                   |     -0.201271   | 1           |
| neg_control  |              2 | Down        | Hallmark_2020 | KRAS Signaling Up                                                                      |         5 |      396 |      150 |          12891 |  1.0851  | 0.490659    | GADD45G;GFPT2;MYCN;TMEM158;WNT7A                                                                                                                                                                                                                                                                |     -0.170114   | 1           |
| neg_control  |              2 | Down        | Hallmark_2020 | Inflammatory Response                                                                  |         4 |      396 |      128 |          12891 |  1.01728 | 0.556942    | CHST2;FPR1;ICOSLG;NDP                                                                                                                                                                                                                                                                           |     -0.0100714  | 1           |
| neg_control  |              2 | Up          | GO_BP_2025    | Cilium Assembly (GO:0060271)                                                           |        10 |      165 |      201 |          12891 |  3.88693 | 0.000260944 | CCNO;CEP41;CFAP70;CFAP74;FBXW8;FHDC1;MICALL1;SCLT1;UBXN10;WDR90                                                                                                                                                                                                                                 |     -0.010455   | 0.767697    |
| neg_control  |              2 | Up          | GO_BP_2025    | Lipid Metabolic Process (GO:0006629)                                                   |         7 |      165 |      169 |          12891 |  3.23604 | 0.00605129  | ALDH3B1;DGKQ;ENPP6;MLXIPL;NAAA;PLIN1;ZNF670                                                                                                                                                                                                                                                     |     -0.136323   | 1           |
| neg_control  |              2 | Up          | GO_BP_2025    | DNA-templated DNA Replication Maintenance of Fidelity (GO:0045005)                     |         3 |      165 |       31 |          12891 |  7.5607  | 0.00711572  | DDX11;DONSON;FAM111A                                                                                                                                                                                                                                                                            |      0.0326172  | 1           |
| neg_control  |              2 | Up          | GO_BP_2025    | Neuron Differentiation (GO:0030182)                                                    |         5 |      165 |      114 |          12891 |  3.42663 | 0.0155261   | ASCL2;INSM1;MYO7A;RUNX1;RUNX2                                                                                                                                                                                                                                                                   |     -0.121955   | 1           |
| neg_control  |              2 | Up          | GO_BP_2025    | Positive Regulation of Cell Differentiation (GO:0045597)                               |         7 |      165 |      218 |          12891 |  2.50867 | 0.0221222   | CMKLR1;INSM1;MMD2;RUNX2;TCF15;TENT5A;VWC2                                                                                                                                                                                                                                                       |     -0.141556   | 1           |
| neg_control  |              2 | Up          | GO_BP_2025    | Muscle Contraction (GO:0006936)                                                        |         3 |      165 |       59 |          12891 |  3.97257 | 0.0397388   | CACNA1H;PABPN1;TCAP                                                                                                                                                                                                                                                                             |      0.110956   | 1           |
| neg_control  |              2 | Up          | Hallmark_2020 | IL-6/JAK/STAT3 Signaling                                                               |         3 |      165 |       59 |          12891 |  3.97257 | 0.0397388   | EBI3;IL15RA;SOCS3                                                                                                                                                                                                                                                                               |      0.00928931 | 1           |
| neg_control  |              2 | Up          | Hallmark_2020 | Interferon Gamma Response                                                              |         5 |      165 |      162 |          12891 |  2.41134 | 0.0571547   | CD86;CMKLR1;IL15RA;ITGB7;SOCS3                                                                                                                                                                                                                                                                  |     -0.0588874  | 1           |
| neg_control  |              2 | Up          | Hallmark_2020 | Inflammatory Response                                                                  |         4 |      165 |      128 |          12891 |  2.44148 | 0.0819617   | CMKLR1;EBI3;IL15RA;IRAK2                                                                                                                                                                                                                                                                        |     -0.0100714  | 1           |
| neg_control  |              2 | Up          | Hallmark_2020 | DNA Repair                                                                             |         3 |      165 |      136 |          12891 |  1.7234  | 0.252732    | CCNO;POLH;RAD52                                                                                                                                                                                                                                                                                 |     -0.0776672  | 1           |
| neg_control  |              2 | Up          | Hallmark_2020 | E2F Targets                                                                            |         3 |      165 |      163 |          12891 |  1.43793 | 0.34695     | DONSON;TK1;WDR90                                                                                                                                                                                                                                                                                |     -0.0365563  | 1           |
| neg_control  |              2 | Up          | Hallmark_2020 | TNF-alpha Signaling via NF-kB                                                          |         3 |      165 |      165 |          12891 |  1.4205  | 0.353954    | IL15RA;SOCS3;TNFAIP8                                                                                                                                                                                                                                                                            |     -0.178719   | 1           |

## 执行与核对
{
  "node": "node049.pi.sjtu.edu.cn",
  "seconds": 111.0577073097229,
  "N_original": 2943,
  "N_sites": 547719,
  "N_genes": 12892,
  "N_joint_matched": 547499,
  "models": "DRACH primary; joint same-position confirmation",
  "site_primary": "referenceDRACH all10cov5; all positions retained including observed mod0",
  "gene": "unique main gene >=3 fixed positions; site equal within gene; label means then group means",
  "functional": "GO_BP2025 and Hallmark2020 T009 A081/A082; gene mean effect 2/5pp; observed gene background; ORA separately up/down, BH within comparison/threshold/direction/library",
  "selection": "effect thresholds independent of P/q; permutation P for all eligible sites and genes",
  "input_original": "A007 2943 supplied candidate rows, separate pooled group construction",
  "checks": {
    "no_duplicate_sites": true,
    "mod_le_cov": true,
    "finite_effects": true,
    "three_contrast_identity": 7.105427357601002e-15,
    "region_partition": 547719,
    "pattern_partition": 547719
  }
}

## 文件
- [sites_all.tsv.gz](../../5_table/e0002/differential/sites_all.tsv.gz)
- [genes_all.tsv.gz](../../5_table/e0002/differential/genes_all.tsv.gz)
- [gene_regions.tsv.gz](../../5_table/e0002/differential/gene_regions.tsv.gz)
- [site_counts.tsv](../../5_table/e0002/differential/site_counts.tsv)
- [region_counts.tsv](../../5_table/e0002/differential/region_counts.tsv)
- [baseline_counts.tsv](../../5_table/e0002/differential/baseline_counts.tsv)
- [cross_model.tsv](../../5_table/e0002/differential/cross_model.tsv)
- [group_patterns.tsv](../../5_table/e0002/differential/group_patterns.tsv)
- [gene_patterns.tsv](../../5_table/e0002/differential/gene_patterns.tsv)
- [gene_counts.tsv](../../5_table/e0002/differential/gene_counts.tsv)
- [gene_leaders.tsv](../../5_table/e0002/differential/gene_leaders.tsv)
- [enrichment_all.tsv.gz](../../5_table/e0002/differential/enrichment_all.tsv.gz)
- [enrichment_selected.tsv](../../5_table/e0002/differential/enrichment_selected.tsv)
- [original_full.tsv.gz](../../5_table/e0002/differential/original_full.tsv.gz)
- [original_summary.tsv](../../5_table/e0002/differential/original_summary.tsv)
- [original_regions.tsv](../../5_table/e0002/differential/original_regions.tsv)
- [original_gene_membership.tsv.gz](../../5_table/e0002/differential/original_gene_membership.tsv.gz)
- [original_recomputed.tsv.gz](../../5_table/e0002/differential/original_recomputed.tsv.gz)
- [original_agreement.tsv](../../5_table/e0002/differential/original_agreement.tsv)
- [receipt.json](../../5_table/e0002/differential/receipt.json)



## E2-08完整差异追加交付（2026-12-04）

- 用户要求分析完整升降列表、功能与规律；当前新增E208六个问题组、7图，保持同一个HTML。原6例图保留并链接全量板块。
- A007原2943行全部保留。当前全量固定参考DRACH 547719位点、12892gene；10标签mod/cov/rate、三比较、原始P和BH q完整保存，效应门槛独立于P。
- high-Control≥10pp：15711降／4698升；neg-Control3530降／3498升；high-neg13596降／3579升。
- 5pp跨组分类：neg近Control而high下降25336位置，两组共同下降10876位置。
- high-Control的gene均差≥2pp：1908降／148升。TNFα–NFκB集合47/165下降（28.5%），背景1908/12891（14.8%），fold1.9245，P4.101e-6，q0.000205；high-neg同集合38gene，fold2.0937，q0.000340。甲基化与功能活性读数分别计量。
- 区域内可测背景、基础率分层、双模型同坐标支持、gene内混合方向、GO/Hallmark全表与5/10/20pp、cov5/10敏感性均已保留。
- 现有T009-A081/A082直接复用，对应T012 A033/A034；未安装、未原始gzip重扫、未新建SSH。Reactome由t009收到请求后下载，但本轮实际未使用。
- 科学计算66842743、核对66842856完成；首轮绘图66842802参数边界错误，改用set_yscale，最后图66842896完成；中间绘图仅修正颜色和文字/留白，不改科学值。
- 持久注册ART102报告、ART103位点全表、ART104 gene全表、ART105功能全表。T012保持active。


## E207 甲基化空间模式

# E2-07｜甲基化的注释3′UTR空间模式

## Material Passport
- 已执行，分析全体可测RNA主结构位置；rbp/cache仅技术缓存，无CLIP筛选。
- 输入：e0001三分支计数缓存，GENCODEv50主转录本与真实拼接UTR片段。

## 核心判定
high组m⁶A呈近端偏失：同6,911个gene，近端-1.379pp、远端-0.380pp。近端较高的起始水平放大绝对pp差；相对自身Control后，近端仍损失更多。
- ★★★★★ 固定gene后仍有近端偏失：DRACH近/远端-1.379/-0.380pp，空间差-0.999pp；joint为-1.304/-0.322pp，空间差-0.982pp。
- ★★★★★ 基线解释了部分绝对差，归一化后的偏失继续存在：DRACH两端Control≥5%的1,793gene：近/远绝对变化-2.595/-1.357pp，逐gene相对Control为-10.208%/-7.475%。同一子集绝对降幅比1.91，相对降幅比1.37。
- ★★★★ 10bin平衡集合控制组成：各bin可用gene数从bin1的7,680到bin10的9,157；10bin完全相同的2,073gene，bin1和bin10的high−control分别-1.587/-0.130pp。
- ★★★★ 实际nt距离证据：长UTR固定1,455gene，距3′UTR起点0–99nt为-1.814pp，500–999nt为-0.090pp；距注释末端0–99nt为-0.076pp。短、中、长UTR及从注释末端计距分别保留。
- ★★★★ 单gene模式并存：阈值1pp时，近端偏失2,478、远端偏失564、同步丢失266、其他／变化小或混合（含升高）3,603；均有连续近/远端Δ与原始样本。

## 固定端点原值与组差
| model   | comparison   |   N_genes |   control_proximal_pct |   control_distal_pct |   proximal_delta_pp |   distal_delta_pp |   gradient_delta_pp |   P_gradient |   q_gradient |
|:--------|:-------------|----------:|-----------------------:|---------------------:|--------------------:|------------------:|--------------------:|-------------:|-------------:|
| drach   | high_control |      6911 |               15.7825  |              5.98098 |          -1.37933   |        -0.379893  |         -0.999433   |    0.0285714 |     0.187013 |
| drach   | neg_control  |      6911 |               15.7825  |              5.98098 |          -0.0631287 |        -0.016507  |         -0.0466216  |    0.942857  |     1        |
| drach   | high_neg     |      6911 |               15.7825  |              5.98098 |          -1.3162    |        -0.363386  |         -0.952812   |    0.2       |     0.423529 |
| joint   | high_control |      6911 |               15.9219  |              6.38588 |          -1.30405   |        -0.32246   |         -0.981587   |    0.0285714 |     0.187013 |
| joint   | neg_control  |      6911 |               15.9219  |              6.38588 |          -0.0610037 |        -0.0425286 |         -0.0184751  |    1         |     1        |
| joint   | high_neg     |      6911 |               15.9219  |              6.38588 |          -1.24304   |        -0.279932  |         -0.963112   |    0.2       |     0.423529 |
| m5c     | high_control |      9893 |                1.19171 |              1.02829 |           0.0273191 |         0.0857157 |         -0.0583966  |    0.0285714 |     0.187013 |
| m5c     | neg_control  |      9893 |                1.19171 |              1.02829 |          -0.101768  |        -0.0964017 |         -0.00536622 |    0.857143  |     1        |
| m5c     | high_neg     |      9893 |                1.19171 |              1.02829 |           0.129087  |         0.182117  |         -0.0530304  |    0.2       |     0.423529 |

## 同一基线稳定子集：绝对与相对变化
| model   | comparison   |   N_genes |   proximal_delta_pp |   distal_delta_pp |   relative_proximal_change_pct |   relative_distal_change_pct |   relative_gradient_pct |
|:--------|:-------------|----------:|--------------------:|------------------:|-------------------------------:|-----------------------------:|------------------------:|
| drach   | high_control |      1793 |          -2.59477   |        -1.35703   |                     -10.2083   |                    -7.4752   |               -2.73307  |
| drach   | neg_control  |      1793 |          -0.389949  |        -0.139475  |                      -0.737932 |                    -0.2097   |               -0.528232 |
| drach   | high_neg     |      1793 |          -2.20482   |        -1.21756   |                      -9.47033  |                    -7.2655   |               -2.20483  |
| joint   | high_control |      1968 |          -2.37479   |        -1.13637   |                      -9.22849  |                    -6.08995  |               -3.13854  |
| joint   | neg_control  |      1968 |          -0.320567  |        -0.146869  |                      -0.543899 |                    -0.375168 |               -0.168731 |
| joint   | high_neg     |      1968 |          -2.05422   |        -0.989502  |                      -8.68459  |                    -5.71478  |               -2.96981  |
| m5c     | high_control |      6211 |           0.0121784 |         0.0978848 |                       1.84544  |                     7.99777  |               -6.15233  |
| m5c     | neg_control  |      6211 |          -0.128053  |        -0.127479  |                      -9.28758  |                    -9.97168  |                0.684092 |
| m5c     | high_neg     |      6211 |           0.140231  |         0.225364  |                      11.133    |                    17.9694   |               -6.83642  |

## bin组成核对
| model   | cohort             |   bin |   N_genes |   N_sites |   control_pct |     delta_pp |         P |        q |
|:--------|:-------------------|------:|----------:|----------:|--------------:|-------------:|----------:|---------:|
| drach   | per_bin_available  |     1 |      7680 |     30220 |      19.6152  | -1.77784     | 0.0857143 | 0.367347 |
| drach   | per_bin_available  |    10 |      9157 |     38971 |       4.99972 | -0.284945    | 0.0571429 | 0.367347 |
| drach   | paired_gene_pool   |     1 |      5796 |     24598 |      20.3199  | -1.7856      | 0.0857143 | 0.43769  |
| drach   | paired_gene_pool   |    10 |      6118 |     26791 |       4.58186 | -0.2318      | 0.0857143 | 0.43769  |
| drach   | all10bins_balanced |     1 |      2073 |      9925 |      20.3978  | -1.58673     | 0.0857143 | 0.685714 |
| drach   | all10bins_balanced |    10 |      2073 |      9655 |       3.99125 | -0.130496    | 0.2       | 0.793985 |
| joint   | per_bin_available  |     1 |      7680 |     30220 |      19.6675  | -1.6707      | 0.0857143 | 0.467532 |
| joint   | per_bin_available  |    10 |      9157 |     38971 |       5.40122 | -0.229894    | 0.114286  | 0.527473 |
| joint   | paired_gene_pool   |     1 |      5796 |     24598 |      20.3424  | -1.674       | 0.0857143 | 0.514286 |
| joint   | paired_gene_pool   |    10 |      6118 |     26791 |       5.03163 | -0.187993    | 0.114286  | 0.596273 |
| joint   | all10bins_balanced |     1 |      2073 |      9925 |      20.4296  | -1.51818     | 0.114286  | 0.941176 |
| joint   | all10bins_balanced |    10 |      2073 |      9655 |       4.46634 | -0.131257    | 0.2       | 0.941176 |
| m5c     | per_bin_available  |     1 |     10090 |    333484 |       1.38123 |  0.0227836   | 0.857143  | 0.930834 |
| m5c     | per_bin_available  |    10 |     11406 |    371560 |       1.01197 |  0.099881    | 0.371429  | 0.598274 |
| m5c     | paired_gene_pool   |     1 |      9106 |    293702 |       1.39396 |  0.020268    | 0.885714  | 0.961862 |
| m5c     | paired_gene_pool   |    10 |      9403 |    280448 |       1.05016 |  0.103378    | 0.342857  | 0.575425 |
| m5c     | all10bins_balanced |     1 |      6755 |    189197 |       1.40461 |  0.000448928 | 1         | 1        |
| m5c     | all10bins_balanced |    10 |      6755 |    150636 |       1.06557 |  0.101686    | 0.428571  | 0.681173 |

## 实际nt距离与长度
| model   | length_group   | comparison   |   N_genes |   proximal_delta_pp |   distal_delta_pp |   gradient_delta_pp |
|:--------|:---------------|:-------------|----------:|--------------------:|------------------:|--------------------:|
| drach   | Short_under500 | high_control |       600 |         -1.85588    |        -0.713409  |         -1.14247    |
| drach   | Short_under500 | neg_control  |       600 |         -0.432067   |        -0.310835  |         -0.121232   |
| drach   | Short_under500 | high_neg     |       600 |         -1.42382    |        -0.402574  |         -1.02124    |
| drach   | Mid_500_1499   | high_control |      2529 |         -1.71722    |        -0.612151  |         -1.10507    |
| drach   | Mid_500_1499   | neg_control  |      2529 |         -0.226103   |        -0.105452  |         -0.120651   |
| drach   | Mid_500_1499   | high_neg     |      2529 |         -1.49112    |        -0.506699  |         -0.98442    |
| drach   | Long_1500plus  | high_control |      3782 |         -1.07777    |        -0.171673  |         -0.906102   |
| drach   | Long_1500plus  | neg_control  |      3782 |          0.104382   |         0.0896637 |          0.0147181  |
| drach   | Long_1500plus  | high_neg     |      3782 |         -1.18216    |        -0.261336  |         -0.92082    |
| joint   | Short_under500 | high_control |       600 |         -1.76406    |        -0.590782  |         -1.17328    |
| joint   | Short_under500 | neg_control  |       600 |         -0.420547   |        -0.316407  |         -0.10414    |
| joint   | Short_under500 | high_neg     |       600 |         -1.34352    |        -0.274375  |         -1.06914    |
| joint   | Mid_500_1499   | high_control |      2529 |         -1.62103    |        -0.5415    |         -1.07953    |
| joint   | Mid_500_1499   | neg_control  |      2529 |         -0.211539   |        -0.131038  |         -0.0805006  |
| joint   | Mid_500_1499   | high_neg     |      2529 |         -1.40949    |        -0.410461  |         -0.999026   |
| joint   | Long_1500plus  | high_control |      3782 |         -1.01911    |        -0.133422  |         -0.885684   |
| joint   | Long_1500plus  | neg_control  |      3782 |          0.0966985  |         0.060107  |          0.0365915  |
| joint   | Long_1500plus  | high_neg     |      3782 |         -1.1158     |        -0.193529  |         -0.922276   |
| m5c     | Short_under500 | high_control |      2605 |          0.0409889  |         0.147799  |         -0.10681    |
| m5c     | Short_under500 | neg_control  |      2605 |         -0.134723   |        -0.122227  |         -0.0124953  |
| m5c     | Short_under500 | high_neg     |      2605 |          0.175711   |         0.270026  |         -0.0943146  |
| m5c     | Mid_500_1499   | high_control |      3133 |          0.00271371 |         0.076322  |         -0.0736083  |
| m5c     | Mid_500_1499   | neg_control  |      3133 |         -0.0985803  |        -0.0996719 |          0.00109155 |
| m5c     | Mid_500_1499   | high_neg     |      3133 |          0.101294   |         0.175994  |         -0.0746998  |
| m5c     | Long_1500plus  | high_control |      4155 |          0.037302   |         0.0538755 |         -0.0165735  |
| m5c     | Long_1500plus  | neg_control  |      4155 |         -0.0835104  |        -0.0777444 |         -0.00576598 |
| m5c     | Long_1500plus  | high_neg     |      4155 |          0.120812   |         0.13162   |         -0.0108075  |

## 每gene模式
| model   | region      | comparison   |   threshold_pp | pattern              |   N_genes |   N_zero_mod |   N_total |
|:--------|:------------|:-------------|---------------:|:---------------------|----------:|-------------:|----------:|
| drach   | mature_3UTR | high_control |            1   | Proximal_biased_loss |      2478 |            0 |      6911 |
| drach   | mature_3UTR | high_control |            1   | Distal_biased_loss   |       564 |            0 |      6911 |
| drach   | mature_3UTR | high_control |            1   | Shared_loss          |       266 |            0 |      6911 |
| drach   | mature_3UTR | high_control |            1   | Small_or_mixed       |      3603 |            0 |      6911 |
| joint   | mature_3UTR | high_control |            1   | Proximal_biased_loss |      2483 |            0 |      6911 |
| joint   | mature_3UTR | high_control |            1   | Distal_biased_loss   |       561 |            0 |      6911 |
| joint   | mature_3UTR | high_control |            1   | Shared_loss          |       252 |            0 |      6911 |
| joint   | mature_3UTR | high_control |            1   | Small_or_mixed       |      3615 |            0 |      6911 |
| m5c     | mature_3UTR | high_control |            0.1 | Proximal_biased_loss |      1917 |            0 |      9893 |
| m5c     | mature_3UTR | high_control |            0.1 | Distal_biased_loss   |       766 |            0 |      9893 |
| m5c     | mature_3UTR | high_control |            0.1 | Shared_loss          |       169 |            0 |      9893 |
| m5c     | mature_3UTR | high_control |            0.1 | Small_or_mixed       |      7041 |            0 |      9893 |

## 实际gene实例
| gene_name   |   UTR3_bp |   N_proximal_sites |   N_distal_sites |   proximal_delta_pp |   distal_delta_pp |   gradient_delta_pp | pattern_absolute     |
|:------------|----------:|-------------------:|-----------------:|--------------------:|------------------:|--------------------:|:---------------------|
| RBMX2       |       808 |                  4 |                7 |          -2.95168   |       -0.00492377 |          -2.94676   | Proximal_biased_loss |
| MLC1        |      2192 |                 10 |               15 |          -0.262887  |       -2.80081    |           2.53792   | Distal_biased_loss   |
| ABR         |      2561 |                 13 |               17 |          -2.22448   |       -1.86679    |          -0.357694  | Shared_loss          |
| TBL1XR1     |      6154 |                 37 |               33 |           0.0537252 |        0.0620163  |          -0.0082911 | Small_or_mixed       |

## 有限coverage核对
| model   |   coverage | comparison   |   N_genes |   proximal_delta_pp |   distal_delta_pp |   gradient_delta_pp |   P_gradient |   q_gradient |
|:--------|-----------:|:-------------|----------:|--------------------:|------------------:|--------------------:|-------------:|-------------:|
| drach   |          5 | high_control |      5340 |          -1.36292   |        -0.381343  |         -0.981578   |    0.0857143 |     0.313043 |
| drach   |          5 | neg_control  |      5340 |          -0.0607621 |        -0.0355317 |         -0.0252304  |    0.942857  |     1        |
| drach   |          5 | high_neg     |      5340 |          -1.30216   |        -0.345811  |         -0.956348   |    0.2       |     0.436364 |
| drach   |         10 | high_control |      5340 |          -1.32649   |        -0.382219  |         -0.944271   |    0.0857143 |     0.329143 |
| drach   |         10 | neg_control  |      5340 |          -0.0519954 |        -0.0289859 |         -0.0230095  |    0.971429  |     1        |
| drach   |         10 | high_neg     |      5340 |          -1.27449   |        -0.353233  |         -0.921262   |    0.3       |     0.553846 |
| joint   |          5 | high_control |      5340 |          -1.28047   |        -0.328692  |         -0.95178    |    0.0857143 |     0.313043 |
| joint   |          5 | neg_control  |      5340 |          -0.0534793 |        -0.0617192 |          0.0082399  |    1         |     1        |
| joint   |          5 | high_neg     |      5340 |          -1.22699   |        -0.266973  |         -0.96002    |    0.3       |     0.54     |
| joint   |         10 | high_control |      5340 |          -1.24548   |        -0.330333  |         -0.915144   |    0.0857143 |     0.329143 |
| joint   |         10 | neg_control  |      5340 |          -0.0461749 |        -0.0568892 |          0.0107143  |    1         |     1        |
| joint   |         10 | high_neg     |      5340 |          -1.1993    |        -0.273444  |         -0.925858   |    0.3       |     0.553846 |
| m5c     |          5 | high_control |      8202 |           0.0186656 |         0.0858748 |         -0.0672091  |    0.0285714 |     0.228571 |
| m5c     |          5 | neg_control  |      8202 |          -0.105178  |        -0.102846  |         -0.00233219 |    0.942857  |     1        |
| m5c     |          5 | high_neg     |      8202 |           0.123844  |         0.188721  |         -0.0648769  |    0.2       |     0.436364 |
| m5c     |         10 | high_control |      8202 |           0.0206866 |         0.0849229 |         -0.0642363  |    0.0285714 |     0.205714 |
| m5c     |         10 | neg_control  |      8202 |          -0.0993029 |        -0.100567  |          0.00126429 |    0.971429  |     1        |
| m5c     |         10 | high_neg     |      8202 |           0.11999   |         0.18549   |         -0.0655006  |    0.2       |     0.464516 |

## 方法
- 输入身份：GENCODEv50所选19750条蛋白编码主转录本；m6a/genes.tsv与annotation轨道。原始测量来自e0001的两m6A模型和m5C NPZ，复用rbp/cache逐chr存储，分析无CLIP区间限制。
- 主坐标：两m⁶A模型同一参考DRACH坐标、相同链和位置、全部10标签coverage≥5；唯一主gene归属。m5C使用独立C坐标。cov10按同样规则固定。
- 几何：3′UTR用真实拼接片段的RNA方向offset，10bin按成熟长度；末外显子另按其自身长度。两个结构只使用有注释3′UTR的主转录本。注释UTR端点作为统一参考，各样本APA端点未参与本项几何。
- 端点配对：近端前30%、远端后30%；每端≥2固定位置，逐gene逐label汇总mod/valid，再gene等权。控制与疾病组使用同一批位置和gene。
- 相对量：每gene先计算组间pp变化／该gene该端Control均值，再乘100并gene等权。两端Control均通过门槛才进入相对集合；同子集的绝对值一并给出。bin／nt汇总相对列也保留其Control分母及门槛。
- 统计：文件标签4 control／3 neg／3 high；双侧穷举置换分别35／35／20分配。空间差检验使用每标签近端−远端差。相对集合由Control基线筛选，作为描述性归一化；样本标签P只在覆盖规则定义的cohort上计算。每gene探索P/q单列，分类不使用P。供者与技术重复完整来源表仍需原始元数据对应。
- BH：端点统计按coverage×cohort校正；bin与nt统计按model×cohort校正；gene检验按model、结构、比较及指标分别校正。原始P与q共同输出。
- 模式阈值：m⁶A主判定1pp，数量敏感性0.5/1/2pp；m5C为0.05/0.1/0.2pp。相对模式阈值10%相对Control，保留连续值与低分母身份。

## 实际执行与修正
- 66839400_5／_10完成共同m6A坐标、m5C计数、成熟3′UTR／末外显子10bin和起止nt分档聚合。所有科学读取与运算在自有Slurm计算节点。
- 66840117在BH收到relative_eligible全NaN空P族时失败；该cohort按设计为描述性归一化。增加空P族判断、对低分母采用where除法后66840232完成。
- 初次检查66840408对全10标签近远端mod全0的空gene集合求最大值而失败；此集合本轮实际为空。改为空集检查规则后66840494完成。单个位置或单个标签的mod0继续保留。
- 10bin的参考核苷机会宽度按floor(offset×10/L)的对应ceil边界修正；只更新支持量N_reference_nt，不改任何比例、组差、P/q。
- 完成实际坐标几何范围、两m6A位置计数一致、固定gene、P−D算术及分类数量相加的检查，见checks.json。
- cov10同步保存聚合矩阵，结果仅用于已规定的端点和共有gene有限核对；没有扩展新控制。
- 分别输出全部配对gene、relative子集、全10bin平衡／逐bin宽松集合，以及实际nt两方向共同gene；长度分层全部保留。
- 每gene每label原始mod/valid、比率、近/远变化、relative标记、模式与探索P/q均输出；未按P筛掉对象。
- 图内英文、报告中文；所有原值结果链接指向本目录实际文件。大型聚合矩阵留在远端aggregate，可复用。
- 未安装软件、未下载数据、未新建SSH、未重扫40个原始gzip；未改旧五目标/RBP科学结果或总HTML。

## 文件与状态
- jobs.json／slurm_status.txt：实际作业账。
- receipt.json／presentation_check.json：交付与图表检查。
- aggregate：3模型×2门槛的复用矩阵。

## 覆盖核对的直接结果
同一批5,340个gene，DRACH的high−control近远端空间差在cov5为−0.982pp、cov10为−0.944pp；joint为−0.952／−0.915pp。覆盖收紧后近端偏失方向保留。


## 逐bin Control标化曲线

用户要求将端点柱图改为与原图相同的10bin曲线。新增[曲线](../../4_figure/e0002/spatial/relative_curves.png)及[全部数值](../../5_table/e0002/spatial/relative_curves.tsv)。固定all10bins_balanced集合，按gene等权得到各标签修饰率，再按组求均值；各比较统一除以同bin Control均值。该图使用组平均的比值；原端点图使用逐gene相对值的平均。二者汇总单位分别标明。所有分析与绘图在计算节点作业66842590执行。


逐bin标化曲线已新增：固定2073基因成熟3UTR，DRACH high-Control首bin −7.779%、末bin −3.270%；joint −7.431%/−2.939%。末外显子固定2285基因。曲线计算为组平均差除以同bin Control组平均，与原端点逐gene比值平均分别标注。Slurm66842590 COMPLETED；新增曲线与原值表，原柱图保留。


## E206 RBP结合区与邻域

# E2-06｜全数据库RBP参考结合区修饰比较

## Material Passport
- 类型：已执行探索分析；输入T012 A-032／T009 A-035，252个公开CLIP实验、168个RBP。
- 原始材料只读；所有科学读取、匹配、统计和绘图在自有Slurm节点。

## 核心结果
RBM15结合邻域在high组额外下降，幅度对背景匹配参数敏感；TDP43峰内额外升高、较远外圈接近背景，±100nt累计平均会稀释这一位置差别。本轮覆盖252个公开CLIP实验、168个RBP。

| dataset     | rbp    | biosample   | experiment   |   N_matched_drach |   residual_delta_pp_drach |   N_matched_joint |   residual_delta_pp_joint | same_direction   |   min_abs_effect |
|:------------|:-------|:------------|:-------------|------------------:|--------------------------:|------------------:|--------------------------:|:-----------------|-----------------:|
| ENCFF765PIF | SRSF9  | HepG2       | ENCSR773KRC  |               496 |                 -1.37707  |               509 |                 -1.46471  | True             |         1.37707  |
| ENCFF932UXC | YWHAG  | K562        | ENCSR867ZVK  |               247 |                  1.3399   |               257 |                  1.32994  | True             |         1.32994  |
| ENCFF597MMG | RBM15  | K562        | ENCSR196INN  |             11358 |                 -1.22641  |             11601 |                 -1.28626  | True             |         1.22641  |
| ENCFF054VLU | RBM15  | HepG2       | ENCSR754NDA  |              2253 |                 -1.17172  |              2243 |                 -1.11143  | True             |         1.11143  |
| ENCFF141DOI | CSTF2T | HepG2       | ENCSR919HSE  |              1140 |                  0.660773 |              1175 |                  0.506413 | True             |         0.506413 |

EEF2（K562，额外-1.802pp，N=31）；BCCIP（HepG2，额外-1.734pp，N=32）；DDX47（K562，额外+1.798pp，N=24）；XRCC6（HepG2，额外+1.601pp，N=24）

HepG2/ENCSR187VEQ：保留2332/2821位置（82.7%），峰邻域Δ+0.055pp、背景Δ-0.041pp、额外Δ+0.096pp；K562/ENCSR720BJU：保留1125/1363位置（82.5%），峰邻域Δ+0.055pp、背景Δ+0.067pp、额外Δ-0.012pp；K562/ENCSR584TCR：保留2402/2833位置（84.8%），峰邻域Δ+0.109pp、背景Δ-0.107pp、额外Δ+0.216pp

## 全体扫描主结果
| rbp    | biosample     | experiment   |   N_raw |   N_matched |   N_genes_matched |   N_background_pool |   match_retention |   matched_delta_pp |   background_delta_pp |   residual_delta_pp |   residual_P |   residual_q |
|:-------|:--------------|:-------------|--------:|------------:|------------------:|--------------------:|------------------:|-------------------:|----------------------:|--------------------:|-------------:|-------------:|
| EEF2   | K562          | ENCSR004VIR  |      58 |          31 |                11 |                 201 |          0.534483 |          -2.43138  |            -0.628946  |           -1.80243  |    0.6       |     0.989107 |
| BCCIP  | HepG2         | ENCSR485QCG  |      58 |          32 |                12 |                 132 |          0.551724 |          -1.77107  |            -0.0367439 |           -1.73433  |    0.114286  |     0.923842 |
| METTL1 | K562          | ENCSR498DQS  |     125 |          78 |                 8 |                 162 |          0.624    |          -0.63352  |             0.850965  |           -1.48449  |    0.2       |     0.923842 |
| SRSF9  | HepG2         | ENCSR773KRC  |     705 |         496 |               122 |                1773 |          0.703546 |          -2.02657  |            -0.649509  |           -1.37707  |    0.0571429 |     0.923842 |
| RBM15  | K562          | ENCSR196INN  |   14902 |       11358 |              1842 |               30699 |          0.76218  |          -2.72378  |            -1.49736   |           -1.22641  |    0.0571429 |     0.923842 |
| DDX47  | K562          | ENCSR631HUN  |      53 |          24 |                 6 |                  36 |          0.45283  |           0.747422 |            -1.05099   |            1.79841  |    0.657143  |     1        |
| XRCC6  | HepG2         | ENCSR571ROL  |      46 |          24 |                 6 |                 115 |          0.521739 |          -0.314376 |            -1.91527   |            1.6009   |    0.485714  |     0.982922 |
| YWHAG  | K562          | ENCSR867ZVK  |     308 |         247 |                33 |                 674 |          0.801948 |           0.406224 |            -0.933679  |            1.3399   |    0.714286  |     1        |
| DGCR8  | adrenal gland | ENCSR634MFO  |     203 |          47 |                 9 |                 122 |          0.231527 |           0.351975 |            -0.888709  |            1.24068  |    0.171429  |     0.923842 |
| UTP18  | HepG2         | ENCSR488JKQ  |      44 |          21 |                 7 |                  57 |          0.477273 |           0.284253 |            -0.554925  |            0.839178 |    0.714286  |     1        |

## 两模型同方向的较大额外变化
| dataset     | rbp      | biosample     | experiment   |   N_matched_drach |   residual_delta_pp_drach |   N_matched_joint |   residual_delta_pp_joint | same_direction   |   min_abs_effect |
|:------------|:---------|:--------------|:-------------|------------------:|--------------------------:|------------------:|--------------------------:|:-----------------|-----------------:|
| ENCFF993VRZ | XRCC6    | HepG2         | ENCSR571ROL  |                24 |                  1.6009   |                25 |                  1.85239  | True             |         1.6009   |
| ENCFF125IDN | METTL1   | K562          | ENCSR498DQS  |                78 |                 -1.48449  |                79 |                 -1.56016  | True             |         1.48449  |
| ENCFF252CWU | DDX47    | K562          | ENCSR631HUN  |                24 |                  1.79841  |                31 |                  1.417    | True             |         1.417    |
| ENCFF765PIF | SRSF9    | HepG2         | ENCSR773KRC  |               496 |                 -1.37707  |               509 |                 -1.46471  | True             |         1.37707  |
| ENCFF932UXC | YWHAG    | K562          | ENCSR867ZVK  |               247 |                  1.3399   |               257 |                  1.32994  | True             |         1.32994  |
| ENCFF597MMG | RBM15    | K562          | ENCSR196INN  |             11358 |                 -1.22641  |             11601 |                 -1.28626  | True             |         1.22641  |
| ENCFF553PTT | DGCR8    | adrenal gland | ENCSR634MFO  |                47 |                  1.24068  |                48 |                  1.15911  | True             |         1.15911  |
| ENCFF054VLU | RBM15    | HepG2         | ENCSR754NDA  |              2253 |                 -1.17172  |              2243 |                 -1.11143  | True             |         1.11143  |
| ENCFF114EUH | SDAD1    | K562          | ENCSR906ZJF  |                30 |                 -1.01645  |                31 |                 -2.30082  | True             |         1.01645  |
| ENCFF822NWY | TAF15    | K562          | ENCSR568DZW  |                37 |                 -0.999913 |                36 |                 -1.38468  | True             |         0.999913 |
| ENCFF134LIU | BCCIP    | HepG2         | ENCSR485QCG  |                32 |                 -1.73433  |                32 |                 -0.891466 | True             |         0.891466 |
| ENCFF957AOZ | FKBP4    | HepG2         | ENCSR018ZUE  |                94 |                  0.785594 |               104 |                  1.09738  | True             |         0.785594 |
| ENCFF889AWX | HNRNPUL1 | K562          | ENCSR571VHI  |                42 |                  0.620957 |                38 |                  0.634283 | True             |         0.620957 |
| ENCFF953WTP | SAFB     | K562          | ENCSR484LAB  |               222 |                 -0.618255 |               231 |                 -0.682139 | True             |         0.618255 |
| ENCFF783INO | UTP18    | K562          | ENCSR964VOX  |                44 |                  0.559087 |                41 |                  1.53591  | True             |         0.559087 |
| ENCFF594EDV | SAFB2    | K562          | ENCSR943MHU  |               537 |                  0.553616 |               554 |                  0.673251 | True             |         0.553616 |
| ENCFF198ULC | DDX52    | K562          | ENCSR154CSN  |               164 |                  0.52383  |               139 |                  0.920241 | True             |         0.52383  |
| ENCFF623WGE | SLBP     | K562          | ENCSR483NOP  |                43 |                  0.522847 |                33 |                  0.806695 | True             |         0.522847 |
| ENCFF007VPS | DDX1     | K562          | ENCSR293FWY  |               188 |                  0.515409 |               186 |                  0.82436  | True             |         0.515409 |
| ENCFF141DOI | CSTF2T   | HepG2         | ENCSR919HSE  |              1140 |                  0.660773 |              1175 |                  0.506413 | True             |         0.506413 |

## 距离直接给出的主要认识
主匹配下，DRACH三个TARDBP来源峰内high−control额外变化为HepG2 +0.425pp（388位置）、K562-BJU +0.311pp（179位置）、K562-TCR +0.485pp（631位置）；joint峰内也均正向。6–50／51–100外圈多接近背景，±100nt累计平均把峰内差别稀释。1–5nt外环：HepG2 +0.576pp（74位置）、K562-TCR +0.994pp（72位置），K562-BJU −0.112pp（37位置），三个参考源分别保留。

## TARDBP逐距离主结果
| biosample   | experiment   | band           |   N_raw |   N_matched |   N_background_pool |   matched_delta_pp |   background_delta_pp |   residual_delta_pp |   residual_P |   residual_q |
|:------------|:-------------|:---------------|--------:|------------:|--------------------:|-------------------:|----------------------:|--------------------:|-------------:|-------------:|
| HepG2       | ENCSR187VEQ  | Inside         |     510 |         388 |                3959 |         0.652474   |            0.227082   |           0.425393  |    0.257143  |     0.944053 |
| HepG2       | ENCSR187VEQ  | Outside_1_5    |      93 |          74 |                1222 |         0.802926   |            0.226651   |           0.576276  |    0.171429  |     0.923842 |
| HepG2       | ENCSR187VEQ  | Outside_6_50   |     988 |         819 |                6804 |        -0.107386   |           -0.183586   |           0.0761995 |    0.428571  |     0.972291 |
| HepG2       | ENCSR187VEQ  | Outside_51_100 |    1230 |        1051 |                8947 |        -0.101657   |           -0.0646244  |          -0.0370331 |    0.685714  |     1        |
| HepG2       | ENCSR187VEQ  | Cumulative_5   |     603 |         462 |                4491 |         0.685348   |            0.221964   |           0.463383  |    0.228571  |     0.944053 |
| HepG2       | ENCSR187VEQ  | Cumulative_50  |    1591 |        1281 |                7780 |         0.182941   |           -0.0329134  |           0.215854  |    0.142857  |     0.923842 |
| HepG2       | ENCSR187VEQ  | Cumulative_100 |    2821 |        2332 |               10907 |         0.0550887  |           -0.0412057  |           0.0962943 |    0.285714  |     0.944053 |
| K562        | ENCSR720BJU  | Inside         |     254 |         179 |                1563 |         0.650099   |            0.338615   |           0.311483  |    0.571429  |     0.989107 |
| K562        | ENCSR720BJU  | Outside_1_5    |      45 |          37 |                 496 |         0.00894247 |            0.120714   |          -0.111771  |    0.8       |     1        |
| K562        | ENCSR720BJU  | Outside_6_50   |     493 |         405 |                2953 |         0.0548607  |            0.0292983  |           0.0255623 |    0.942857  |     1        |
| K562        | ENCSR720BJU  | Outside_51_100 |     571 |         504 |                3766 |        -0.164891   |           -0.00563873 |          -0.159252  |    0.428571  |     0.972291 |
| K562        | ENCSR720BJU  | Cumulative_5   |     299 |         216 |                1770 |         0.543659   |            0.296278   |           0.247381  |    0.485714  |     0.982922 |
| K562        | ENCSR720BJU  | Cumulative_50  |     792 |         621 |                3479 |         0.221968   |            0.125009   |           0.0969589 |    0.714286  |     1        |
| K562        | ENCSR720BJU  | Cumulative_100 |    1363 |        1125 |                4761 |         0.0554002  |            0.0669588  |          -0.0115585 |    0.942857  |     1        |
| K562        | ENCSR584TCR  | Inside         |     757 |         631 |                4979 |         0.365202   |           -0.119424   |           0.484626  |    0.0285714 |     0.923842 |
| K562        | ENCSR584TCR  | Outside_1_5    |      89 |          72 |                1208 |         0.607437   |           -0.386792   |           0.994228  |    0.0857143 |     0.923842 |
| K562        | ENCSR584TCR  | Outside_6_50   |     952 |         813 |                6332 |         0.00513503 |           -0.11736    |           0.122495  |    0.0571429 |     0.923842 |
| K562        | ENCSR584TCR  | Outside_51_100 |    1035 |         886 |                6767 |        -0.0221265  |           -0.0677275  |           0.0456009 |    0.771429  |     1        |
| K562        | ENCSR584TCR  | Cumulative_5   |     846 |         703 |                5300 |         0.394422   |           -0.144001   |           0.538423  |    0.0285714 |     0.923842 |
| K562        | ENCSR584TCR  | Cumulative_50  |    1798 |        1516 |                7446 |         0.185303   |           -0.12915    |           0.314454  |    0.0285714 |     0.923842 |
| K562        | ENCSR584TCR  | Cumulative_100 |    2833 |        2402 |                9375 |         0.108957   |           -0.106586   |           0.215543  |    0.0571429 |     0.923842 |

## 匹配结构归属与排除
| biosample   | experiment   |   N_raw |   N_unique_main |   N_outside_main |   N_ambiguous |   N_unique_main_no_background |   N_matched |
|:------------|:-------------|--------:|----------------:|-----------------:|--------------:|------------------------------:|------------:|
| HepG2       | ENCSR187VEQ  |    2821 |            2644 |              134 |            43 |                           312 |        2332 |
| K562        | ENCSR720BJU  |    1363 |            1295 |               53 |            15 |                           170 |        1125 |
| K562        | ENCSR584TCR  |    2833 |            2702 |               84 |            47 |                           300 |        2402 |
N_outside_main包含非编码、其他isoform和当前主结构外坐标；raw均保留，匹配使用唯一蛋白主结构。

## 主候选门槛／基础值敏感性
| rbp    | biosample   | model   | variant   |   N_matched |   matched_delta_pp |   background_delta_pp |   residual_delta_pp |
|:-------|:------------|:--------|:----------|------------:|-------------------:|----------------------:|--------------------:|
| CSTF2T | HepG2       | drach   | base5     |        1140 |           0.128461 |           -0.532312   |            0.660773 |
| CSTF2T | HepG2       | drach   | base10    |         936 |           0.206031 |           -0.646087   |            0.852118 |
| CSTF2T | HepG2       | drach   | baseline5 |         811 |           0.231794 |           -0.00798729 |            0.239782 |
| CSTF2T | HepG2       | joint   | base5     |        1175 |           0.152894 |           -0.35352    |            0.506413 |
| CSTF2T | HepG2       | joint   | base10    |         983 |           0.186246 |           -0.375858   |            0.562104 |
| CSTF2T | HepG2       | joint   | baseline5 |         816 |           0.298551 |            0.145944   |            0.152607 |
| SRSF9  | HepG2       | drach   | base5     |         496 |          -2.02657  |           -0.649509   |           -1.37707  |
| SRSF9  | HepG2       | drach   | base10    |         407 |          -2.03621  |           -1.51042    |           -0.525789 |
| SRSF9  | HepG2       | drach   | baseline5 |         369 |          -0.936946 |           -0.771079   |           -0.165867 |
| SRSF9  | HepG2       | joint   | base5     |         509 |          -1.94116  |           -0.476454   |           -1.46471  |
| SRSF9  | HepG2       | joint   | base10    |         411 |          -2.0343   |           -1.20485    |           -0.829453 |
| SRSF9  | HepG2       | joint   | baseline5 |         371 |          -0.843102 |           -0.422438   |           -0.420663 |
| RBM15  | HepG2       | drach   | base5     |        2253 |          -3.60222  |           -2.43051    |           -1.17172  |
| RBM15  | HepG2       | drach   | base10    |        1789 |          -3.62336  |           -2.15005    |           -1.47331  |
| RBM15  | HepG2       | drach   | baseline5 |        1225 |          -2.41392  |           -1.95888    |           -0.455035 |
| RBM15  | K562        | drach   | base5     |       11358 |          -2.72378  |           -1.49736    |           -1.22641  |
| RBM15  | K562        | drach   | base10    |        8823 |          -2.74205  |           -1.55149    |           -1.19056  |
| RBM15  | K562        | drach   | baseline5 |        7035 |          -1.51137  |           -1.16099    |           -0.350378 |
| RBM15  | HepG2       | joint   | base5     |        2243 |          -3.35745  |           -2.24602    |           -1.11143  |
| RBM15  | HepG2       | joint   | base10    |        1813 |          -3.36712  |           -2.16436    |           -1.20276  |
| RBM15  | HepG2       | joint   | baseline5 |        1263 |          -2.46797  |           -1.94174    |           -0.526233 |
| RBM15  | K562        | joint   | base5     |       11601 |          -2.60287  |           -1.31661    |           -1.28626  |
| RBM15  | K562        | joint   | base10    |        9043 |          -2.60898  |           -1.41469    |           -1.19429  |
| RBM15  | K562        | joint   | baseline5 |        7320 |          -1.48513  |           -1.08522    |           -0.399909 |
| YWHAG  | K562        | drach   | base5     |         247 |           0.406224 |           -0.933679   |            1.3399   |
| YWHAG  | K562        | drach   | base10    |         148 |           0.385735 |           -1.01031    |            1.39605  |
| YWHAG  | K562        | drach   | baseline5 |         186 |          -1.40206  |           -1.12665    |           -0.275408 |
| YWHAG  | K562        | joint   | base5     |         257 |           0.421839 |           -0.908103   |            1.32994  |
| YWHAG  | K562        | joint   | base10    |         159 |           0.587115 |           -1.37468    |            1.96179  |
| YWHAG  | K562        | joint   | baseline5 |         188 |          -1.38896  |           -0.919647   |           -0.469309 |

## 有限局部补充
2018个可测DRACH合并区间，1001个前景支持；同方向大下降12个、大上升11个，展示4个去重例子。
| genes   | biosample   | experiment   |   chr |    start0 |      end0 | strand   |   N_raw |   N_matched |   N_background_pool |   matched_delta_pp |   background_delta_pp |   residual_delta_pp |   residual_P |   residual_q | background_support                        |
|:--------|:------------|:-------------|------:|----------:|----------:|:---------|--------:|------------:|--------------------:|-------------------:|----------------------:|--------------------:|-------------:|-------------:|:------------------------------------------|
| SERTAD3 | K562        | ENCSR584TCR  |    19 |  40441281 |  40441347 | -        |       3 |           3 |                   1 |           -13.0389 |              1.43305  |            -14.4719 |    0.0285714 |     0.887574 | Fewer than20 matched background positions |
| TBC1D16 | HepG2       | ENCSR187VEQ  |    17 |  79939945 |  79940020 | -        |       4 |           4 |                  16 |           -11.7621 |             -1.13348  |            -10.6286 |    0.266667  |     0.95498  | Fewer than20 matched background positions |
| AFDN    | K562        | ENCSR584TCR  |     6 | 167963323 | 167963387 | +        |       3 |           3 |                   7 |            14.4445 |              0.294059 |             14.1505 |    0.0571429 |     0.887574 | Fewer than20 matched background positions |
| XPO1    | K562        | ENCSR720BJU  |     2 |  61537827 |  61537921 | -        |       4 |           4 |                   2 |            12.2435 |             -1.18172  |             13.4252 |    0.0285714 |     0.887574 | Fewer than20 matched background positions |

## 方法
- 输入实体：T012 A-032链接T009 A-035；单件T009-A084—A335。252个released GRCh38 eCLIP实验，每experiment一份双生物重复IDR峰，168个RBP。保留HepG2、K562、adrenal gland与实验/file accession；TARDBP两个K562实验分别计算。
- 测量对象：公开CLIP给参考结合区间，本项目10个bulk directRNA文件给这些坐标上的修饰比例。公开实验的biosample是坐标来源身份，control/neg/high是本项目修饰测量分组。
- 可测集合：逐位置每组至少2个标签coverage≥5；每标签coverage不足为缺测，mod0保留。主门槛5、有限门槛10敏感性。候选范围固定后，各标签使用实际可测位置；背景对齐其可测标签模式。
- 距离实体：同链峰重叠／相接先合并；峰内部距离0，区间外从最近峰边缘计1–5、6–50、51–100nt；另报峰＋±5／50／100累计。RNA方向upstream/downstream独立保存。峰中心和第10列没有被当作精确交联位点。
- 匹配背景：同一RBP实验所有峰扩大100nt以外；同gene、同RNA区域、同参考DRACH类别、同覆盖档（中位有效coverage的<10/10–19/20–49/50–99/≥100）和同10标签可测bitmask。逐匹配层按峰／距离环的位点数加权背景均值。匹配注释为19,750条蛋白编码主转录本的唯一同链归属；范围外或重叠基因位置保留raw读数，匹配保留率单列。
- 基础值敏感性：仅增加一次control基础修饰水平档匹配（<1、1–5、5–10、10–20、20–40、40–60、60–80、≥80%），与主匹配和coverage10并列。
- 核心量：每样本先得matched peak比例和加权background比例；额外Δ＝峰／环的组间Δ−背景组间Δ。例：TARDBP K562/ENCSR720BJU，±100nt的峰Δ+0.055pp、背景Δ+0.067pp，额外−0.012pp。
- 统计单位：4个control、3个neg、3个high文件标签。穷举双侧标签置换；实际可用标签数逐项保存。BH按model×variant×scope及全RBP／TARDBP区域族分别校正，族内保留全部距离和三种对比。位点与read计数作为支持量；供者／技术重复完整来源表仍缺。
- 局部对象：仅TARDBP三个公开实验。单个同链合并区间及其0/±5/±50/±100邻域；重叠邻域位点按最近区间边缘归属，平距选前一基因组区间，每实验每窗口中每位点一票。
- 局部例子规则：至少3个可匹配位置，比较双方各≥2标签在该对象内有≥2位置且有效判定数≥20；按额外Δ排序，展示峰自身Δ和额外Δ同方向且幅度均≥5pp的最多2降2升。背景机会<20作为显式标记保留，例子之间±100邻域去重。
- UG-rich身份：本项CLIP参考区间与R18的UG-rich序列环境分别保存；UG-rich位点没有替代CLIP结合区间。

## 实际执行与修正
- 复用e0001三模型NPZ，一次生成每组≥2标签可测的位点与背景池缓存；没有原始gz重扫。
- TARDBP先行3实验与其余249实验13批分别量化；完整输出521,020逐样本聚合行、156,306对比行。
- 完成峰内、互斥外环、累计窗口、有符号方向、区域、模型与有限匹配敏感性。
- 仅TARDBP补充19,197个model-window区间对象、191,970逐样本行，57,591对比行。
- 为细分raw到匹配的损失原因，补记唯一主结构／主结构外／歧义／同层缺背景的精确计数；复用同一缓存和距离规则，原始效应与统计表保持身份。
- 局部gene_index在CSV中出现浮点形式，按原始整数索引恢复真实基因名；只修正连接字段。
- 局部候选试过背景机会≥20的展示门槛，实际会去掉全部较大下降例子；最终将背景机会量显式标记、保留前景支持对象，同时要求峰自身变化和额外变化同方向，避免把背景大幅下降误称为峰上升。完整局部结果不筛掉。
- 代码写入阶段遇一次本地长中文stdin编码错误，改为文件写入；发生于运行前。科学Slurm作业状态逐项见jobs.json／slurm_status.txt。
- 没有安装软件、外部自行下载、新SSH或全局HTML改写。
- 完整区间坐标记录在远端parts/tardbp/tardbp_*.tsv.gz；可重用位点池在cache。持久报告链接指向本目录实际已输出表。

## 追线价值
- ★★★★ 全RBP额外Δ扫描与背景镜像分解；所有实验、距离和方向都有原值／N／P/q。
- ★★★★ TARDBP总体与局部分层：累计平均较小，正负局部事件同时保留。
- ★★★ 背景机会少的局部负向候选：前景样本实值已给出，背景量标记。

## 来源
- T012 A-032 ← T009 A-035；单件T009-A084—A335，file/experiment/URL见manifest。
- TARDBP：T009-A084 HepG2 ENCSR187VEQ/ENCFF673QBV；A085 K562 ENCSR584TCR/ENCFF037TVC；A086 K562 ENCSR720BJU/ENCFF593RED。
- https://www.nature.com/articles/s41586-020-2077-3

## 调度与产物检查补记
- 已结束作业的afterok依赖提交被调度器拒绝；sacct确认前序COMPLETED后，直接提交报告作业。科学统计无失败作业。
- 9张英文图均已查看；6个article、图片和结果链接均对应实际文件。最后局部分布图上排为局部自身Δ，下排为额外Δ。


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

## 首次五目标交付的RBP边界

首次五目标交付未对候选执行RBP peak／motif重叠或中介检验；当时交付局部位置、事件量、真实样本关系与计数版本敏感性。随后用户明确追加数据库范围RBP结合区与邻域的分组修饰比较，独立结果见E2-06。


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


## 五目标首次交付组装与镜像

- 五目标分项报告、55张实际图文件、46张嵌入图与完整表已进入持久产物；注册ART-084至ART-092。
- 浏览器检查28个结果块与268个本地链接，点击隔离/深链接/手机宽度均通过。
- 镜像作业66822729完成；计算节点核查66822735逐项检查195个文件大小，异常0；HTML与脚本包SHA-256和本地相同。
- 检查凭据：[web_check.json](../../2_persist/e0002/web_check.json)、[mirror_check.json](../../2_persist/e0002/mirror_check.json)。
- 首次五目标交付没有数据库范围RBP扫描；用户随后追加的参考CLIP结合区与邻域分析另列E2-06。其余实际失败、修复、负结果与参数敏感性均在分项报告保留。


## RBP追加交付

- 用户明确要求后补完252个ENCODE GRCh38双重复IDR实验/168 RBP，T012输入A-032链接T009 A-035；单件T009-A084—A335。
- m6A两模型/m5C，峰内、互斥距离环1–5/6–50/51–100、累计±5/50/100及RNA方向；相同gene/区域/测量支持的背景、control基础率匹配和coverage10有限敏感性。
- TARDBP总体/区域/局部均有实际结果，局部例子的少量背景支持明确保留。原五目标数据和图均保留；新增E206置于m6A板块之后。
- 图内英文/HTML中文；RBP第三知识块把距离发现放在来源清单之前。
- 追加后浏览器检查34个结果块、55张嵌入图、347个本地链接；图文件共64个，完整表和凭据索引243项。没有破图、缺失链接、重复ID、页面脚本错误或手机横向溢出。
- 新注册ART-093报告、ART-094完整效应、ART-095 TARDBP局部效应、ART-096参考来源表。首次网页/镜像凭据另存web_initial.json和mirror_initial.json。


RBP追加镜像与核对：66839105、66839120均COMPLETED；243项文件大小一致，HTML及脚本包SHA-256一致。当前网页检查34结果块、55嵌入图、347本地链接；原五目标的初始检查另存initial凭据。


## 甲基化空间模式追加交付

- 用户追加的E2-07已执行，固定共6911gene的近远端、2073gene的10bin完整集合、实际拼接RNA距离与长度层、相对Control归一化、模式和有限coverage对照均有实际结果。
- 9张英文图，5知识块，31个原值/支持/检验/模式/执行记录链接；统计不按P筛对象。几何和共同坐标计数、P−D算式、固定gene、分类相加以及整数bin机会宽度检查均记录。
- 跳过设计为描述性相对集合的空P族、空全零gene集合边界和ceil支持量修复都写入spatial/report.md；比例、效应和P/q未被支持量修正改变。
- 主线程将E207a的空间实际发现置于图解前；完整数值表折叠展示、图直接呈现，未删表。原五目标/RBP内容保留。
- 新网页通过39结果块、64嵌入图、420本地链接检查；全部73图文件及285项文件索引保留。旧RBP检查另存web_rbp.json/mirror_rbp.json。
- ART-098至ART-101已注册；全部科学作业结束，镜像与核对由主线程收尾。


## E2-07镜像交付记录

镜像作业66841485与验证作业66841527均COMPLETED。计算节点核对285项文件，差异0；HTML和代码包SHA256一致。网页39个结果块、64幅嵌入图、420个本地链接检查通过。当前空间模式资产已交付，停止于本次结果。


逐bin标化曲线已新增：固定2073基因成熟3UTR，DRACH high-Control首bin −7.779%、末bin −3.270%；joint −7.431%/−2.939%。末外显子固定2285基因。曲线计算为组平均差除以同bin Control组平均，与原端点逐gene比值平均分别标注。Slurm66842590 COMPLETED；新增曲线与原值表，原柱图保留。


## E2-08完整差异追加交付（2026-12-04）

- 用户要求分析完整升降列表、功能与规律；当前新增E208六个问题组、7图，保持同一个HTML。原6例图保留并链接全量板块。
- A007原2943行全部保留。当前全量固定参考DRACH 547719位点、12892gene；10标签mod/cov/rate、三比较、原始P和BH q完整保存，效应门槛独立于P。
- high-Control≥10pp：15711降／4698升；neg-Control3530降／3498升；high-neg13596降／3579升。
- 5pp跨组分类：neg近Control而high下降25336位置，两组共同下降10876位置。
- high-Control的gene均差≥2pp：1908降／148升。TNFα–NFκB集合47/165下降（28.5%），背景1908/12891（14.8%），fold1.9245，P4.101e-6，q0.000205；high-neg同集合38gene，fold2.0937，q0.000340。甲基化与功能活性读数分别计量。
- 区域内可测背景、基础率分层、双模型同坐标支持、gene内混合方向、GO/Hallmark全表与5/10/20pp、cov5/10敏感性均已保留。
- 现有T009-A081/A082直接复用，对应T012 A033/A034；未安装、未原始gzip重扫、未新建SSH。Reactome由t009收到请求后下载，但本轮实际未使用。
- 科学计算66842743、核对66842856完成；首轮绘图66842802参数边界错误，改用set_yscale，最后图66842896完成；中间绘图仅修正颜色和文字/留白，不改科学值。
- 持久注册ART102报告、ART103位点全表、ART104 gene全表、ART105功能全表。T012保持active。


E208最终交付核对：网页46结果块、72嵌入图、479本地链接通过；所有图已实际查看。服务器镜像66842942、计算节点核对66842948均COMPLETED，323文件差异0，HTML/代码SHA256一致。本次完整差异资产交付结束。
