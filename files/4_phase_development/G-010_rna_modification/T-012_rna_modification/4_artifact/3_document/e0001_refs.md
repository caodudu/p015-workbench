# e0001 公开参考与分析假设

## 已实际下载的数据

- m6AAtlas hg38 高分辨率位点表：https://rnamd.org/m6a/download/high/hg38/hg38_CL_Tech.txt.gz 。官方入口：https://rnamd.org/m6a/download_high.php 。保存服务器 refs/m6a.txt.gz，20,246,265 bytes。跨技术、组织公共坐标对照；每行同时保留序列背景、技术及细胞系字段。参考碱基匹配用于确认坐标起点。
- PolyASite 2.0 hg38 BED：https://polyasite.unibas.ch/download/atlas/2.0/GRCh38.96/atlas.clusters.2.0.GRCh38.96.bed.gz 。下载HTTP503失败，没有纳入计算。官方说明：https://polyasite.unibas.ch/atlas 。

## 本轮查阅的原始研究

1. EJC与剪接边界附近的m6A低谷：https://pmc.ncbi.nlm.nih.gov/articles/PMC9780246/ ，Exon junction complex shapes the m6A epitranscriptome。研究将EIF4A3定位、junction距离和m6A分布连接，通过局部阻挡METTL3解释边界附近的m6A抑制。用于解释本轮junction方向曲线的正/负轮廓，并纳入“剪接反向塑造修饰”的假设。
2. 外显子架构与m6A抑制：https://pubmed.ncbi.nlm.nih.gov/36705538/ ，Exon architecture controls mRNA m6A suppression and gene expression。
3. 边界与末外显子分布：https://www.nature.com/articles/s41467-023-39897-1 ，Exon-intron boundary inhibits m6A deposition, enabling m6A distribution hallmark, longer mRNA half-life and flexible protein coding。
4. APA的具体蛋白桥接路线：https://pmc.ncbi.nlm.nih.gov/articles/PMC9638877/ ，Nuclear m6A reader YTHDC1 suppresses proximal alternative polyadenylation sites by interfering with the 3′ processing machinery。YTHDC1接触FIP1L1，影响CPSF4招募，提供“修饰调控区域与加工位点可分离、蛋白在中间桥接”的机制范例。
5. APA与量的区别：https://pmc.ncbi.nlm.nih.gov/articles/PMC9934614/ ，CPA-Perturb-seq。位点信号变化可以来自基因总量、相对3′端使用或两者；本轮direct PAS缺完整gene denominator，因此将其原存数值关联与cDNA deltaPAU关联分开命名。

## 软件依据

- RNAfold官方手册：https://viennarna.readthedocs.io/latest/usage/man/RNAfold.html 。
- 修饰碱基API：https://viennarna.readthedocs.io/latest/api/modified_bases.html 。局部构象检查使用实际修饰参数，具体版本与验证由T011交接记录提供。

## 原始字段定义核对

- modkit官方pileup字段：https://github.com/nanoporetech/modkit/blob/master/README.md 。N_valid=mod+other+canonical；N_diff为不同canonical base的读段类别，N_nocall为该canonical base缺修饰调用，N_fail为未通过调用概率阈值。原始运行命令及BAM未交付，本轮按原表分别保留这些字段，不从累计N_diff反推编辑率或测序错误率。
