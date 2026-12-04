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
