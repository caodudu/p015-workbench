# Proposed Results Outline — C9orf72 ALS/FTD Long-Read Transcriptomics

**Narrative:** Discovery and neuronal vulnerability → late-stage RNA-processing dysregulation and potential consequences → early alterations and their connections to late pathology → candidate regulatory mechanisms → RNA modifications.

**Organization:** Present the extensive DTU signal in **TDPhigh** first, then return to the earlier **TDPneg** state to ask how early alterations might connect to the late-stage phenotype. Throughout, describe associations with pathology groups rather than treating cross-sectional donor comparisons as proof of temporal progression or causation.

## Part 1 — Overview and selective neuronal vulnerability

### Single-nucleus long-read sequencing reveals disease-associated isoform alterations linked to selective neuronal vulnerability

**Goal:** Establish the dataset, characterize the isoform landscape, and introduce a biologically meaningful connection to neurodegeneration.

#### 1.1 Introduce the sn-cDNA and direct RNA sequencing datasets, disease groups.

#### 1.2 Construct and characterize the isoform catalog, including novel transcript structures.

#### 1.3 DTU on directRNA, 
- structure categories such as cryptic exon/alternative first exon/alternative last exon/exon-skipping/intron-retention/APA across pathology groups,
- Found that APA and alternatvie first exon are two major splicing dysreglution groups

#### 1.4 cell-type annotations, Find some way to map the DTUs back to celltypes.
- Show celltype-specific burden, TDP-43 related splicing, show that TDP-43 loss mainly in EX/IN, very very little in ASC? And in EX, the most vulunerable population is CUX2+, consistent with the previous finding.
- Overview of structural events in different celltypes
- **Key biological question:** Are disease-associated isoform alterations enriched in selectively vulnerable neuronal populations?

**Role in the story:** Show *what was measured and discovered*, and end with the observation/hypothesis that transcript-level dysregulation may be relevant to neuronal vulnerability. Leave detailed characterization of late-stage changes for Part 2.


## Part 2 — Late-stage RNA-processing dysregulation

### Extensive cell-type-specific splicing and polyadenylation remodeling accompanies pTDP-43 accumulation

**Opening / rationale — Why focus on TDPhigh first?**

- Compare DTU burdens between **Control vs. TDPneg** and **TDPneg vs. TDPhigh** across cell types.
- Establish the working observation that **substantially more DTU events occur in the high-pTDP-43 group** than in the low-pTDP-43 group, while reporting donor-aware statistics and coverage thresholds.
- Use this contrast to motivate a focused characterization of **late-stage DTUs** and ask: *Which RNA-processing changes may be consequential for cellular dysfunction and neuronal vulnerability?*

#### 2.1 Which genes and pathways are affected by late-stage DTUs?

**Analyses**
- Map significant DTUs to their corresponding genes and quantify affected genes by cell type.
- Perform pathway / functional enrichment, using an appropriate **expressed-and-testable gene background** per cell type.
- Examine overlap with **known ALS/FTD genes** and genes prioritized by **ALS GWAS**; distinguish gene-set overlap from locus-to-gene/causal evidence.
- Highlight genes with large **isoform usage shifts**, including **loss of canonical-isoform usage** and gain of alternative forms.
- Compare DTU-derived pathways against **differentially expressed genes (DEGs)** to identify RNA-processing changes that would be missed at the gene-expression level.

**Main message to test:** Key neuronal and glial functions, including established ALS-associated pathways, may be disrupted at the **isoform-usage level even when total gene expression changes little**. Identify pathways emphasized by DTU but not DEG analysis.

**Possible results displays:** DTU-versus-DEG pathway comparison; canonical-to-alternative usage shifts for representative genes; enrichment of known ALS-associated genes.

#### 2.2 What are the predicted functional consequences of altered isoforms?

**Analyses**
- Annotate consequences of altered isoform usage, including:
  - **Nonsense-mediated decay (NMD) susceptibility**;
  - **Coding-to-noncoding transcript changes** / loss of predicted coding potential;
  - **Protein truncation**, ORF changes, and altered functional domains;
  - **RNA stability** (e.g., 3′UTR changes and predicted regulatory elements);
  - **Subcellular localization** (predicted RNA localization or protein localization changes, as applicable).
- Quantify the **percentage of DTUs / altered isoforms** assigned to each consequence category, with clear denominators and acknowledgment that categories may overlap.
- Provide **representative gene/isoform examples** for each major consequence class, preferably with read support and independent validation.

**Main message to test:** Increased usage of an aberrant isoform is biologically meaningful only if its predicted or observed consequences can be connected to loss, gain, or alteration of a gene's function. Distinguish **computational predictions** from experimentally demonstrated effects.

**Possible results displays:** Consequence-category proportions; structural schematics and isoform-usage plots for selected loci.

#### 2.3 In which cell populations do the consequential isoform changes occur?

**Analyses**
- Map candidate DTUs and potentially consequential isoforms to **major cell types** and, where coverage permits, **neuronal and glial subclusters**.
- Test whether altered-isoform burden is enriched in **neuronal populations that decline with pathology burden**.
- Assess whether specific glial cell types or states show DTUs involving **support, homeostasis, inflammatory, or other relevant functions**.
- Explore whether different cell populations exhibit distinct combinations of pathway disruptions, consistent with a broader pattern of **cell-type-specific dysfunction**.
- Control for **cell-type abundance, read depth, gene expression, isoform detectability, donor effects**, and uncertainty in subcluster assignments.

**Main message to test:** Beyond identifying dysregulated pathways, determine **where** the potentially harmful changes occur and whether their distribution tracks **selective neuronal vulnerability** or changes in glial function. Enrichment in depleted populations is *association*, not proof of selective cell death caused by splicing.

**Possible results displays:** Cell-type/subcluster DTU burden map; vulnerable-versus-less-vulnerable neuronal comparisons; representative neuronal and glial loci.

#### 2.4 Do particular aberrant isoform structures dominate in TDPhigh?

**Analyses**
- Categorize altered isoforms or their component events by structure:
  - **Alternative polyadenylation (APA)** / 3′-end changes;
  - **Cryptic exons**;
  - **Exon skipping**;
  - **Intron retention**;
  - **Transposable-element (TE)-associated sequence or exonization**;
  - **Antisense transcripts**;
  - **Alternative transcription starts / 5′-end changes**;
  - **Combinations of multiple events within the same isoform** (including coordinated exon skipping).
- Compare **frequency, magnitude of usage change, and functional-consequence enrichment** among structural classes, against an appropriate detectable-isoform background.
- Ask whether specific structural signatures are disproportionately associated with **TDPhigh**, particular cell types, or vulnerable populations.
- Use **direct RNA support** where feasible, especially for 3′ ends, and treat uncertain 5′ ends cautiously in 3′-biased libraries.

**Main message / transition:** Is there a recurring structural signature of late-stage RNA dysregulation? Are the patterns compatible with **TDP-43 dysfunction alone**, or do they suggest other regulators? Carry those mechanistic questions into Part 4.

## Part 3 — Early RNA-processing alterations

### Early RNA processing alterations precede cortical pTDP-43 accumulation

**Goal:** Identify RNA-processing abnormalities already present in **TDPneg** samples and examine how they may relate to the extensive alterations in **TDPhigh**.

- Identify and characterize **TDPneg-associated** DTU, AS, and APA events by cell type.
- Compare **early-only, shared/persistent, and late-only** events and pathways; examine whether early events are maintained, amplified, reversed, or no longer detectable in TDPhigh.
- Ask whether early alterations occur in **RNA-processing machinery or stress-response pathways** that could sensitize cells to subsequent dysregulation.
- Investigate early-event functional consequences and whether they involve cell types later showing strong vulnerability or glial dysfunction.
- Explicitly consider competing interpretations of **TDPneg-only events**: early pathogenic changes, adaptive/protective responses, or selective loss of affected cells from the sampled population.

**Main question:** *How might RNA-processing alterations observed before substantial cortical pTDP-43 accumulation set the stage for, or otherwise relate to, the later molecular phenotype?*

**Interpretation guardrail:** TDPneg and TDPhigh are **cross-sectional pathology-defined groups**, so a causal early-to-late sequence remains a hypothesis.

## Part 4 — Candidate mechanisms of stage-specific RNA alterations

### Potential molecular mechanisms underlying stage-specific RNA alterations

**Goal:** Evaluate whether early and late RNA-processing patterns are consistent with **TDP-43-dependent** mechanisms, other RNA-binding proteins, or more general neurodegenerative responses.

- **TDP-43 perturbation overlap:** Compare disease-associated DTUs / splice events / APA changes with public **TDP-43 knockout, knockdown, or nuclear depletion** datasets; evaluate direction and event-level agreement, not just gene overlap.
- **Other disease datasets:** Compare with **Alzheimer's disease (AD)** and other relevant neurodegenerative datasets to distinguish potentially shared RNA-processing stress signatures from ALS/FTD- or pTDP-43-associated events. Account for cell type and data modality.
- **RBP enrichment:** Assess **RBP-binding sites (e.g., CLIP-seq), sequence motifs, and regulatory-factor target sets** around affected splice sites and PASs.
- Test whether different structural event classes or cell types point to **distinct regulators**; consider candidate splicing factors and APA regulators where supported by the results.
- Integrate the evidence into a **stage-aware working model** that separates directly supported regulatory connections from hypotheses.

**Main question:** *How much of the observed RNA-processing dysregulation can be explained by TDP-43 loss of function, and what additional mechanisms might contribute?*

## Part 5 — RNA modifications

### RNA modifications are associated with disease-stage-specific RNA processing

**Goal:** Use nanopore direct RNA data to investigate whether RNA modifications offer an additional regulatory layer for the AS and APA changes described above.

- Characterize modification profiles (including **m6A** and other modifications with reliable calling) across **Control, TDPneg, and TDPhigh**.
- Examine modifications near **alternative splice sites, cryptic exons, and proximal/distal PASs**.
- Test whether changes in modification levels or distribution correlate with **isoform usage shifts** or particular aberrant structural classes.
- Prioritize loci with both well-supported RNA-processing alterations and interpretable modification evidence.
- Connect candidate modification-mediated effects to relevant RBP / APA regulatory models, where justified.

**Main question:** *Could RNA modifications modulate the RNA-processing programs associated with pTDP-43 pathology?*

**Interpretation guardrail:** Correlation between modification calls and isoform usage does not itself establish modification-driven causality; assess coverage and modification-calling uncertainty.


## Part x
#### x.1 DTU events co-ocurrence 
- Also found that APA often companies many other events
- high co-ocurrence of ES-ES,ES-IR,IR-IR, give some examples

#### x.2 TE incorporation
- big portion of LINE and SINE incorportion

---

## Storyline at a glance

1. **Discovery:** What isoforms and RNA-processing alterations exist, and do they relate to neuronal vulnerability?
2. **Late-stage consequences:** Which extensive TDPhigh DTUs affect important genes/pathways, what might they do, where do they occur, and what structures generate them?
3. **Early alterations:** Which changes occur before substantial cortical pTDP-43 accumulation, and how might they connect to the late phenotype?
4. **Regulatory mechanisms:** Which changes align with TDP-43 depletion, shared neurodegenerative signatures, or other RBP regulatory programs?
5. **RNA modifications:** Do direct RNA modification patterns provide an additional possible regulatory layer?

> **Working outline, not completed findings:** Several proposed analyses—especially selective-vulnerability enrichment, functional consequences, specific regulatory drivers, and the role of RNA modifications—remain hypotheses or planned tests. Final subsection titles and claims should reflect the evidence obtained.
