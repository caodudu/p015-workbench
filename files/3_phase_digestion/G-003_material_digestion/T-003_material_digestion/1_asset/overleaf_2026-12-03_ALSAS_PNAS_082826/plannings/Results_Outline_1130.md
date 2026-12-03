
# Rising TDP-43 pathology shifts the C9orf72 ALS/FTD cortex from a nuclear stress response to cell-type-specific RNA processing failure

## 1. Matched single-nucles long-read and multiome profiling defines the transcript isoform landscape of the C9orf72 ALS/FTD cortex

[Design and data overview]
- Study design, pathological groups defined by cortical pTDP-43 burden (Control, TDPneg, TDPhigh), and the donor × data-modality matrix
- Number of nuclei retained after QC; seven major cortical cell types; 98.7% cell-type label concordance with our previous multiome data (UMAP)

[Catalog construction and support]
- Direct RNA sequencing as the backbone: number of isoforms and genes
- SQANTI3 QC, known polyadenylation sites, CAGE peak
- Cross-modality validation: How many got cDNA end support, how many got cDNA full-splice-chain support, how many got ATAC peak at the start 
- Also established a PAS catalog, TSS catalog

  
[Catalog novelty]
- Catalog composition by event type, compared with reference (alternative TSS, internal splicing, alternative 3' end/APA)
- show some examples for each catagory, such as STMN2
- Show APA is a big portion
- Show half the APA is companied by other events
-  Overlap with other reference sets, such as BA9, AD, etc.

how many genes got alt-PAS, how many of the PAS not in reference; how many genes got alt-TSS, how many not in reference
how many got se/ri/mx/..., how many not in reference
how many got cryptic exon
how many isoforms got combination of events

## Stage-related events
[PSI for events]
- Show a volcano plot for each event, and show apa changed the most during progression

  for increased end, how many got a unique isoform.
  if multiple, how many got another event increased
for other events with sigchanges during progression, show how many of them is coupled with its increased end (if its end is unique)

here we got a solid isoform usage increased with events specified, and we can show combination 

[events and TDP-43 motif]


[isoform/events enriched in a certain cluster]

[those events whether they differe between celltypes]


## APA in EX




## Alt-start in ODC


## 



## 3. An adapative state before high TDP-43 burden 
[Opening]
- Given that TDP-43-regulated genes depend on cell-type-specific isoform usage in the normal cortex, we asked how isoform usage changes with increasing pTDP-43 burden.

[3.1 Early and late stages remodel distinct isoforms]
- Differential transcript usage (DTU) in direct RNA for TDPneg vs Control and TDPhigh vs Control (after removing switches explained by cell-composition changes; Methods): number of genes and switches per stage
- Limited overlap between stages; direction consistency among shared genes
- Event-type composition of switches (alternative TSS, internal splicing, alternative 3′ end/APA) differs between stages
- TDP-43 targets (published targets / CLIP-bound genes) are enriched among late but not early switches
- Brief characterization of early switches (cell types, pathways); detailed in Section 4
- Conclusion: late, but not early, isoform remodelling carries TDP-43-associated features

[3.2 A TDP-43 loss-of-function isoform signature emerges in specific
     cell types at high pTDP-43 burden]
- Reference: isoform and event changes upon TDP-43 depletion from published knockdown datasets
- Signature strength for each stage × cell type: weak across cell types at the early stage; strong in [cell types] at the late stage
- Isoform-level resolution: specific full-length isoform switches (direct RNA) contributing to the signature, beyond individual exon-level events
- Controls: random gene sets; knockdown signatures of unrelated RNA-binding proteins
- Conclusion: TDP-43 loss of function emerges late and is concentrated in [cell types]

## 3. Loss of TDP-43 function shifts the isoform identity of ODC at high pTDP-43 burden

[Opening]
- Given that TDP-43-regulated genes depend on cell-type-specific isoform usage in the normal cortex, we asked how isoform usage changes with increasing pTDP-43 burden.

[3.1 Early and late stages remodel distinct isoforms]
- Differential transcript usage (DTU) in direct RNA for TDPneg vs Control and TDPhigh vs Control (after removing switches explained by cell-composition changes; Methods): number of genes and switches per stage
- Limited overlap between stages; direction consistency among shared genes
- Event-type composition of switches (alternative TSS, internal splicing, alternative 3′ end/APA) differs between stages
- TDP-43 targets (published targets / CLIP-bound genes) are enriched among late but not early switches
- Brief characterization of early switches (cell types, pathways); detailed in Section 4
- Conclusion: late, but not early, isoform remodelling carries TDP-43-associated features

[3.2 A TDP-43 loss-of-function isoform signature emerges in specific
     cell types at high pTDP-43 burden]
- Reference: isoform and event changes upon TDP-43 depletion from published knockdown datasets
- Signature strength for each stage × cell type: weak across cell types at the early stage; strong in [cell types] at the late stage
- Isoform-level resolution: specific full-length isoform switches (direct RNA) contributing to the signature, beyond individual exon-level events
- Controls: random gene sets; knockdown signatures of unrelated RNA-binding proteins
- Conclusion: TDP-43 loss of function emerges late and is concentrated in [cell types]

[3.3 TDP-43 loss of function shifts cellular isoform identity]
- Direction of isoform-usage shifts in cell types with a strong loss-of-function signature, relative to Section 2 cell-type
  programmes and a developmental isoform reference: loss of cell-type-specific isoforms, convergence towards [another cell
  type], or reversion to a developmental pattern, or an emgerence of a new cluster
- Contribution of TDP-43-dependent cell-type isoform programmes (Section 2) to the identity shift, compared with other programmes
- Across cell types, stronger loss-of-function signature associates with larger identity shifts
- Controls: ambient RNA (level and direction), high-quality nuclei only, per-donor consistency
- Example: a TDP-43 target whose cell-type-preferred isoform is lost or reversed at the late stage
- Conclusion: loss of TDP-43 function dismantles TDP-43-dependent cell-type isoform programmes and shifts cellular isoform identity

[Summary]
- At high pTDP-43 burden, a TDP-43 loss-of-function isoform signature emerges in [cell types], where it dismantles TDP-43-dependent cell-type isoform programmes and shifts cellular isoform identity.

## 4. Loss of TDP-43 function drives extensive APA in EX




