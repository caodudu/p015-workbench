# P015｜组学样本对应表

- 来源：用户在2026-12-03与沈博士会议后提供的截图。
- 原始截图：[sample_map.png](../../1_asset/sample_map.png)。
- 可读表保留各组学原始命名；TSV空单元格对应截图中的“—”。“—”表示截图未列出对应标签。
- 本记录保存样本标签之间的对应关系；供体身份、独立重复及技术重复信息按后续会议材料另行记录。

| Multiome | Longread（cDNA） | directRNA |
|---|---|---|
| Control-1 | Control_1 | CTL1 |
| Control-2 | — | — |
| Control-3 | — | CTL3 |
| Control-4 | Control_2 | CTL2 |
| Control-5 | — | CTL4 |
| TDPneg-1 | TDPneg_1 | TDPneg1 |
| TDPneg-2 | — | TDPneg3 |
| TDPneg-3 | TDPneg_2 | TDPneg2 |
| TDPhigh-1 | TDPhigh_1 | TDPhigh1 |
| TDPhigh-2 | TDPhigh_2 | TDPhigh2 |
| TDPhigh-3 | — | TDPhigh3 |

## 对齐时直接使用的对应关系

- `Control_2`（cDNA）与 `CTL2`（directRNA）对应 Multiome `Control-4`。
- `TDPneg_2`（cDNA）与 `TDPneg2`（directRNA）对应 Multiome `TDPneg-3`。
- Multiome `TDPneg-2` 对应 directRNA `TDPneg3`。
- 三列中的连字符、下划线及数字保留原样；对齐依据本表逐行匹配。

机器可读版本：[sample_map.tsv](sample_map.tsv)。
