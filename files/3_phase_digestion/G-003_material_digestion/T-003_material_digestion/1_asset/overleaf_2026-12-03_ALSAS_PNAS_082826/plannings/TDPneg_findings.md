## Guidelines for Interpreting Isoform Changes Across Control, TDPneg, and TDPhigh

### 1. Shared Alterations: Early or Pathology-Independent Molecular Changes

**Pattern:** Isoform changes observed in both TDPneg and TDPhigh relative to Control.

- Identify RNA processing alterations that are already detectable in C9orf72 expansion carriers with minimal BA9 TDP-43 pathology and persist in those with substantial pathology.
- These events may represent **C9orf72-associated molecular changes that emerge before overt local TDP-43 pathology**, or alterations that occur independently of its severity.
- Such events may also represent molecular processes that are particularly sensitive to C9orf72-associated cellular stress.

**Key interpretation:** Candidate early or persistent C9orf72-associated RNA dysregulation, without assuming a proven temporal sequence or TDP-43 independence.

### 2. Late-Associated Disruption: Loss of Previously Preserved Molecular Functions

**Pattern:** Isoform usage remains relatively normal in Control and TDPneg but becomes altered in TDPhigh.

- Identify molecular functions that remain preserved in low-pathology samples but become disrupted in samples with substantial TDP-43 pathology.
- Prioritize events affecting neuronal function, RNA metabolism, mitochondrial homeostasis, proteostasis, and other disease-relevant pathways.
- Determine whether these changes reflect direct consequences of TDP-43 loss of function or secondary responses to cellular dysfunction.
- Investigate whether these alterations contribute to functional impairment potentially associated with greater local pathology burden.

**Key interpretation:** Candidate pathology-associated molecular dysfunction that may contribute to neuronal impairment and disease phenotypes.

### 3. TDPneg-Specific Alterations: Potential Adaptive, Compensatory, or Protective States

**Pattern:** Isoform changes specifically enriched in TDPneg but absent or substantially reduced in both Control and TDPhigh.

- Identify molecular programs uniquely activated or altered in C9orf72 expansion carriers with minimal BA9 TDP-43 pathology.
- Investigate whether these changes represent **adaptive stress responses, compensatory mechanisms, or potentially protective molecular programs**.
- Alternatively, these events may reflect transient disease-associated states or distinct molecular subtypes rather than protective responses.
- Prioritize candidate isoforms that may influence TDP-43 nuclear localization, protein homeostasis, cellular stress tolerance, or susceptibility to neurodegeneration.

**Key interpretation:** Candidate low-pathology-specific molecular states that may reveal mechanisms of cellular adaptation or differential vulnerability to TDP-43 proteinopathy.

---

**Overall principle:** These three categories distinguish persistent C9orf72-associated alterations, molecular dysfunction associated with high TDP-43 pathology, and low-pathology-specific regulatory programs. Because the samples are cross-sectional, temporal progression, protective effects, and causal relationships must be established through independent validation and functional experiments.










## 2. TDP-43 sensitive events

### observations
not found/few in TDPneg

## 1. NEAT1

### observations
- in ASC NEAT1 overall expression significantly increased, and NEAT1_2(4x) increased more than NEAT1_1 (2x). Not observed in other celltypes
- NEAT1_2 ratio increase started in TDPneg in directRNA, also observed in cDNA. but overall expression increase only observed in TDPhigh

<!-- Although mature NEAT1_2 lacks a canonical poly(A) tail, its genomically encoded A-rich 3′ end may permit low-efficiency adapter annealing and ligation during direct RNA library preparation. Our libraries were prepared from rRNA-depleted RNA rather than poly(A)-selected RNA, retaining nonpolyadenylated species that could otherwise be lost during poly(A) enrichment. Together, these features offer a possible explanation for the detection of NEAT1_2-associated reads clustered near its annotated 3′ end, although endogenous adenylation and technical artifacts cannot yet be excluded. -->

### hypothesis
C9orf72-associated molecular stress (Repeat RNA toxicity / DPRs / altered RBP activity) 
-> NEAT1_2 usage and abundance ↑ in TDPneg [https://pmc.ncbi.nlm.nih.gov/articles/PMC6776546]


**TO-DO**
- What cell popluation is NEAT1_2 usage upregulated? ASC most significant， but also in other glial
- NEAT1_2 upregulation indicates early TDP-43 loss-of-function? Or NEAT1_2 is also a result of TDP-43 early loss? or NEAT1_2 is promoting TDP-43 loss? look at how TDP-43 signatures correlated with NEAT1_2? Since ASC doesn't have or have little TDP-43 loss, we can say that NEAT1_2 increase is not related to TDP-43 loss?
- Potential changes in nuclear RBP availability (TDP-43, SFPQ, NONO, HNRNPK, FUS) [https://pmc.ncbi.nlm.nih.gov/articles/PMC6561722/]
-> Widespread AS/APA remodeling in TDPhigh

### writing

To investigate NEAT1 regulation beyond gene-level expression, we used single-nucleus long-read sequencing to distinguish the short NEAT1_1 isoform from the long, paraspeckle-forming NEAT1_2 isoform. Cell-type-resolved analysis identified increased NEAT1_2 usage in astrocytes from TDPneg samples compared with controls. In the complementary multiome cohort, mean astrocytic NEAT1 gene-level expression in TDPneg samples was only 62% of the control mean. By contrast, TDPhigh samples showed a 3.14-fold increase, with all three donors exceeding the control range. Thus, preferential usage of the paraspeckle-forming isoform was already detectable in astrocytes at low cortical pTDP-43 burden, whereas pronounced gene-level upregulation characterized the high-burden group. These findings extend the gene-level NEAT1 expression pattern by revealing isoform regulation in astrocytes from samples with low cortical pTDP-43 pathology.




  

## 2. NOVA1/NOVA2

### background
We find high levels of the RNA-binding proteins NOVA1, NOVA2, and RBFOX2 in the insoluble protein fractions and observe that AS events in ALS-associated MNs are enriched for binding sites of these proteins (https://pmc.ncbi.nlm.nih.gov/articles/PMC9381448/)

### observations
apa events for NOVA1 and NOVA2


**TO-DO**
- look at NOVA1/NOVA2 binding sites?


## 3. SEZ6L2 and C3

### hypothesis
We hypothesize that SEZ6L2 in excitatory neurons modulates susceptibility to complement-mediated synaptic loss in C9orf72-associated ALS/FTD. Studies in C9orf72-deficient mice implicate microglial complement dysregulation in synaptic loss, while separate experiments demonstrate that SEZ6L2 inhibits complement activation and cell-surface C3b/iC3b deposition. Together, these findings suggest that altered SEZ6L2 expression or isoform usage in excitatory neurons could modify local complement inhibition, influencing the vulnerability of their synapses to microglial engulfment.

## 3. RIGI / DDX58

### background

TDP-43 depletion causes abnormal endogenous RNA accumulation and a RIG-I-dependent interferon response and cell death in cell models (Dunker et al., 2021, *Cell Reports*). Cytoplasmic dsRNA, partly derived from C9orf72 repeat transcripts, has also been detected in C9-ALS/FTD brains, although its dependence on RIG-I sensing was not established (Rodriguez et al., 2021, *Science Translational Medicine*). Short DDX58 3′UTRs increased reporter RNA abundance and protein output, without a significant difference in translation efficiency, suggesting that APA could regulate sensor expression (Jia et al., 2017, *Nature Communications*).

### observations

Increased RIGI PAS usage at **chr9:32455705** in TDPneg versus Control: **10.31% → 38.75% (+28.44 percentage points)**. Its correspondence to the experimentally studied short 3′UTR remains unconfirmed.

### TO-DO

- Map this PAS to the transcript structure and compare it with the published short and long 3′UTRs.
- If shortening is confirmed, examine potential miRNA/RBP regulatory sites lost from the shortened region.
- Check donor consistency and whether increased short-form abundance accompanies higher RIGI expression and an interferon-response signature within the same cell type.