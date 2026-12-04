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
