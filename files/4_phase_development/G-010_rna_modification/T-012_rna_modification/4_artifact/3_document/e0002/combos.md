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
