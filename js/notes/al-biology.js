/* AS and A Level Biology: CIE 9700 (AS topics 1 to 11, A2 topics 12 to 19) */
(function (N) {
  const c = (t) => `cie/as/biology/-/${t}`;
  const c2 = (t) => `cie/a2/biology/-/${t}`;

  /* ============================== AS ============================== */

  N(c('Cell Structure'), [
    'Magnification = image size ÷ actual size. Resolution is the ability to distinguish two points close together as separate.',
    'Light microscopes resolve about 200 nm (limited by the wavelength of light); electron microscopes resolve about 0.5 nm because electrons have a much shorter wavelength.',
    'Use an eyepiece graticule calibrated against a stage micrometer to measure cells: 1 mm = 1000 μm, 1 μm = 1000 nm.',
    'Animal and plant cells (eukaryotic) contain a nucleus, rough and smooth ER, Golgi body, mitochondria, ribosomes (80S), lysosomes and a cell surface membrane.',
    'Plant cells also have a cellulose cell wall, chloroplasts, a large permanent vacuole (tonoplast) and plasmodesmata; animal cells have centrioles.',
    'Mitochondria and chloroplasts contain circular DNA and 70S ribosomes, supporting the endosymbiotic theory.',
    'Prokaryotes have no nucleus or membrane-bound organelles, circular DNA, 70S ribosomes, a peptidoglycan (murein) cell wall, and may have plasmids, a capsule, pili and flagella.',
    'Viruses are non-cellular: nucleic acid (DNA or RNA) inside a protein capsid, sometimes with a lipid envelope; they only replicate inside host cells.',
    'ATP is made in mitochondria (and chloroplasts) and used for active transport, synthesis and movement.'
  ], [
    ['Formula for magnification?', 'Image size ÷ actual size.'],
    ['Why does an electron microscope have higher resolution?', 'Electrons have a much shorter wavelength than light.'],
    ['Size of ribosomes in prokaryotes and in eukaryotic cytoplasm?', '70S in prokaryotes; 80S in eukaryotic cytoplasm.'],
    ['Function of the Golgi body?', 'Modifies proteins (e.g. adds carbohydrate), packages them into vesicles, and makes lysosomes.'],
    ['Three features of all viruses?', 'Nucleic acid, protein capsid, no cell structure (some have an envelope).']
  ], [
    ['An image is 15 mm long and the magnification is ×3000. Actual length:', ['5 μm', '50 μm', '0.5 μm', '45 μm'], 0, '15 000 μm ÷ 3000 = 5 μm.'],
    ['Which structure is found in a prokaryotic cell?', ['Nucleolus', 'Mitochondrion', '70S ribosome', 'Golgi body'], 2, 'Prokaryotes have small 70S ribosomes but no membrane-bound organelles.'],
    ['Which is the best resolution of a light microscope?', ['0.5 nm', '200 nm', '2 μm', '20 μm'], 1, 'Resolution is limited to about half the wavelength of visible light.'],
    ['Which organelle contains hydrolytic enzymes?', ['Lysosome', 'Ribosome', 'Centriole', 'Smooth ER'], 0, 'Lysosomes are vesicles of digestive enzymes.'],
    ['Which feature is shared by chloroplasts and mitochondria?', ['Cristae', 'Thylakoids', 'Circular DNA', '80S ribosomes'], 2, 'Both contain their own circular DNA and 70S ribosomes.']
  ]);

  N(c('Biological Molecules'), [
    'Benedict’s test (heat): reducing sugars give green, yellow, orange, then brick red. Non-reducing sugars: boil with acid, neutralise, then repeat Benedict’s.',
    'Iodine turns blue-black with starch; biuret turns lilac with protein; the emulsion test (ethanol then water) gives a milky white emulsion with lipids.',
    'α-glucose and β-glucose differ in the position of the OH on carbon 1. Glycosidic bonds form by condensation and break by hydrolysis.',
    'Starch (amylose: unbranched, 1,4 helix; amylopectin: branched with 1,6 bonds) and glycogen (more branched) are compact, insoluble energy stores of α-glucose.',
    'Cellulose is β-glucose with alternate monomers inverted; chains are held by hydrogen bonds into microfibrils with high tensile strength.',
    'A triglyceride is glycerol + 3 fatty acids joined by ester bonds. Phospholipids have one fatty acid replaced by a phosphate group: hydrophilic head, hydrophobic tails.',
    'Amino acids join by peptide bonds. Protein structure: primary (sequence), secondary (α-helix, β-pleated sheet, hydrogen bonds), tertiary (hydrogen, ionic, disulfide bonds and hydrophobic interactions), quaternary (more than one chain).',
    'Haemoglobin is a globular, soluble protein with 4 chains and haem groups (Fe²⁺) that bind O₂; collagen is a fibrous protein of 3 helical chains (glycine every third amino acid) with high tensile strength.',
    'Water is polar and forms hydrogen bonds: a good solvent, high specific heat capacity and high latent heat of vaporisation.'
  ], [
    ['Test for a non-reducing sugar?', 'Negative Benedict’s, then boil with dilute HCl, neutralise with NaHCO₃, and Benedict’s turns brick red.'],
    ['Bond between two monosaccharides?', 'Glycosidic bond, formed by condensation.'],
    ['Which bonds stabilise tertiary structure?', 'Hydrogen, ionic and disulfide bonds, plus hydrophobic interactions.'],
    ['Why is glycogen a good energy store?', 'Highly branched (rapid hydrolysis), compact and insoluble, so it does not affect water potential.'],
    ['Why does water have a high specific heat capacity?', 'Hydrogen bonds must be broken to raise its temperature.']
  ], [
    ['Which reagent detects protein?', ['Iodine', 'Biuret', 'Benedict’s', 'Ethanol'], 1, 'Biuret reacts with peptide bonds to give lilac.'],
    ['Cellulose is made of', ['α-glucose with 1,6 bonds', 'β-glucose with 1,4 bonds', 'fructose', 'α-glucose with 1,4 bonds only'], 1, 'Alternate β-glucose molecules are inverted to form straight chains.'],
    ['Which bond is formed between glycerol and a fatty acid?', ['Peptide', 'Glycosidic', 'Ester', 'Phosphodiester'], 2, 'Condensation between an OH and a COOH gives an ester bond.'],
    ['Which level of structure does haemoglobin have that myoglobin lacks?', ['Primary', 'Secondary', 'Tertiary', 'Quaternary'], 3, 'Haemoglobin has four polypeptide chains.'],
    ['Which property of water lets sweating cool the body?', ['High latent heat of vaporisation', 'Low density of ice', 'Cohesion', 'Polarity as a solvent'], 0, 'Much heat energy is needed to evaporate water.']
  ]);

  N(c('Enzymes'), [
    'Enzymes are globular proteins that act as biological catalysts by lowering activation energy. They work intracellularly or extracellularly.',
    'Lock and key: the active site is complementary to the substrate. Induced fit: the active site changes shape slightly as the substrate binds, forming an enzyme–substrate complex.',
    'Rate rises with temperature until the optimum; above it, bonds holding the tertiary structure break, the active site changes shape and the enzyme is denatured.',
    'pH changes affect ionic and hydrogen bonds, altering the active site. Each enzyme has an optimum pH.',
    'Rate increases with substrate concentration until all active sites are occupied (Vmax); then enzyme concentration is limiting.',
    'Competitive inhibitors resemble the substrate and bind the active site; their effect is overcome by more substrate. Non-competitive inhibitors bind elsewhere and change the active site shape.',
    'Km is the substrate concentration giving ½Vmax. A low Km means high affinity of the enzyme for its substrate.',
    'Immobilised enzymes (e.g. in alginate beads) can be reused, do not contaminate the product and are often more stable to temperature and pH.'
  ], [
    ['Define Km.', 'The substrate concentration at which the rate is half of Vmax.'],
    ['How does a competitive inhibitor affect Vmax and Km?', 'Vmax unchanged; Km increases.'],
    ['How does a non-competitive inhibitor affect Vmax?', 'Vmax decreases; Km unchanged.'],
    ['Why does an enzyme denature at high temperature?', 'Hydrogen and ionic bonds break, changing the tertiary structure and active site.'],
    ['Two advantages of immobilised enzymes?', 'Reusable, product not contaminated (also more stable).']
  ], [
    ['Enzymes speed up reactions by', ['raising temperature', 'lowering activation energy', 'increasing substrate energy', 'shifting equilibrium'], 1, 'They provide an alternative pathway with lower activation energy.'],
    ['Increasing substrate concentration overcomes', ['denaturation', 'non-competitive inhibition', 'competitive inhibition', 'low enzyme concentration'], 2, 'Substrate outcompetes the inhibitor for active sites.'],
    ['Enzyme A has Km 2 mmol dm⁻³ and enzyme B has Km 8 mmol dm⁻³. Which is true?', ['A has higher affinity', 'B has higher affinity', 'A has higher Vmax', 'They have equal affinity'], 0, 'Lower Km means higher affinity.'],
    ['At Vmax, rate is limited by', ['substrate concentration', 'enzyme concentration', 'product concentration', 'activation energy'], 1, 'All active sites are occupied.'],
    ['A non-competitive inhibitor binds to', ['the active site', 'the substrate', 'an allosteric site', 'the product'], 2, 'It binds away from the active site and changes its shape.']
  ]);

  N(c('Cell Membranes and Transport'), [
    'Fluid mosaic model: a phospholipid bilayer with proteins moving within it; cholesterol regulates fluidity, glycoproteins and glycolipids act in cell recognition and signalling.',
    'Channel and carrier proteins allow polar molecules and ions to cross; receptors bind signal molecules (cell signalling: ligand → receptor → response inside the cell).',
    'Simple diffusion: net movement down a concentration gradient, passive. Facilitated diffusion uses channel or carrier proteins, still passive.',
    'Osmosis: net movement of water from higher (less negative) to lower (more negative) water potential across a partially permeable membrane. Pure water has ψ = 0.',
    'Animal cells burst (lysis) in dilute solutions and shrink (crenate) in concentrated ones; plant cells become turgid or plasmolysed (membrane pulls from the wall).',
    'Active transport moves substances against a concentration gradient using carrier proteins and ATP, e.g. the Na⁺/K⁺ pump (3 Na⁺ out, 2 K⁺ in).',
    'Endocytosis (phagocytosis, pinocytosis) and exocytosis move bulk materials in vesicles and need ATP.',
    'Surface area to volume ratio falls as size increases, so larger cells or organisms need specialised exchange surfaces.'
  ], [
    ['Role of cholesterol in membranes?', 'Regulates fluidity and stability (reduces permeability to ions and water).'],
    ['Water potential of pure water?', '0 kPa (the highest possible).'],
    ['Difference between facilitated diffusion and active transport?', 'Facilitated diffusion is passive and down the gradient; active transport needs ATP and goes against the gradient.'],
    ['What happens to a plant cell in a concentrated sucrose solution?', 'Water leaves by osmosis and it becomes plasmolysed.'],
    ['Why do glycoproteins matter?', 'Cell recognition, cell signalling (receptors) and as antigens.']
  ], [
    ['Water moves from a cell with ψ = −300 kPa to one with ψ = −700 kPa because', ['it moves to lower water potential', 'it moves to higher water potential', 'active transport', 'solutes move too'], 0, 'Water moves down a water potential gradient.'],
    ['Which process needs ATP?', ['Osmosis', 'Facilitated diffusion', 'Exocytosis', 'Simple diffusion'], 2, 'Vesicle movement and fusion use energy.'],
    ['Oxygen crosses membranes by', ['active transport', 'simple diffusion through the bilayer', 'channel proteins', 'pinocytosis'], 1, 'O₂ is small and non-polar.'],
    ['A cube of side 2 cm has SA:V of', ['1:1', '2:1', '3:1', '6:1'], 2, '24 cm² ÷ 8 cm³ = 3.'],
    ['Red blood cells placed in distilled water will', ['crenate', 'burst', 'plasmolyse', 'stay the same'], 1, 'Water enters by osmosis and there is no cell wall.']
  ]);

  N(c('The Mitotic Cell Cycle'), [
    'Chromosomes in a dividing cell are two identical sister chromatids joined at the centromere. Telomeres at the ends stop genes being lost during replication.',
    'Cell cycle: interphase (G1 growth, S DNA replication, G2 growth and preparation), mitosis, then cytokinesis.',
    'Prophase: chromosomes condense, nuclear envelope breaks down, spindle forms from centrioles (in animal cells).',
    'Metaphase: chromosomes line up on the equator attached to spindle fibres at centromeres. Anaphase: centromeres divide and chromatids are pulled to opposite poles.',
    'Telophase: chromatids reach the poles, nuclear envelopes reform, chromosomes uncoil; cytokinesis divides the cytoplasm.',
    'Mitosis produces two genetically identical diploid cells: used for growth, repair, replacement of cells, asexual reproduction and clonal expansion of lymphocytes.',
    'Stem cells can divide repeatedly and differentiate into specialised cell types (e.g. bone marrow cells into blood cells).',
    'Cancer results from uncontrolled mitosis caused by mutations in genes that control the cell cycle, forming a tumour.'
  ], [
    ['In which phase does DNA replicate?', 'S phase of interphase.'],
    ['Role of telomeres?', 'Protect chromosome ends so genes are not lost when DNA replicates.'],
    ['What happens in anaphase?', 'Centromeres split and sister chromatids are pulled to opposite poles by spindle fibres.'],
    ['Define a stem cell.', 'An unspecialised cell that can divide by mitosis and differentiate into specialised cells.'],
    ['What causes cancer?', 'Mutations in genes controlling the cell cycle, leading to uncontrolled mitosis.']
  ], [
    ['Chromosomes line up on the equator during', ['prophase', 'metaphase', 'anaphase', 'telophase'], 1, 'Spindle fibres hold them at the metaphase plate.'],
    ['A cell with 46 chromosomes divides by mitosis. Each daughter has', ['23', '46', '92', '69'], 1, 'Mitosis keeps the chromosome number.'],
    ['Which is not a role of mitosis?', ['Growth', 'Repair', 'Producing gametes', 'Asexual reproduction'], 2, 'Gametes are made by meiosis.'],
    ['The mass of DNA in a cell doubles during', ['G1', 'S', 'G2', 'cytokinesis'], 1, 'DNA replication occurs in S phase.'],
    ['The nuclear envelope breaks down in', ['prophase', 'metaphase', 'anaphase', 'telophase'], 0, 'This lets spindle fibres reach the chromosomes.']
  ]);

  N(c('Nucleic Acids and Protein Synthesis'), [
    'A nucleotide is a pentose sugar, phosphate and nitrogenous base. Purines (A, G) have two rings; pyrimidines (C, T, U) have one.',
    'DNA is a double helix of antiparallel polynucleotide strands held by hydrogen bonds between complementary bases: A–T (2 bonds), C–G (3 bonds). Phosphodiester bonds form the backbone.',
    'RNA is single-stranded, has ribose and uracil instead of thymine. ATP is a phosphorylated nucleotide (adenine, ribose, 3 phosphates).',
    'Semi-conservative replication: helicase unwinds and breaks hydrogen bonds; DNA polymerase adds free nucleotides 5′ to 3′; leading strand is continuous, lagging strand is in fragments joined by ligase.',
    'A gene is a sequence of nucleotides coding for a polypeptide. The genetic code is a triplet code, degenerate and non-overlapping.',
    'Transcription: RNA polymerase makes mRNA complementary to the template strand in the nucleus; introns are removed from pre-mRNA (splicing) in eukaryotes.',
    'Translation: mRNA binds a ribosome; tRNA with complementary anticodons brings specific amino acids; peptide bonds form between them.',
    'A gene mutation changes the base sequence: substitution may be silent, missense or nonsense; insertion or deletion causes a frameshift. Sickle cell anaemia results from a substitution in the β-globin gene.'
  ], [
    ['Why is DNA replication called semi-conservative?', 'Each new molecule has one original strand and one new strand.'],
    ['Bonds between complementary bases?', 'Hydrogen bonds: two between A and T, three between C and G.'],
    ['What is an anticodon?', 'Three bases on tRNA complementary to an mRNA codon.'],
    ['Why might a substitution have no effect?', 'The code is degenerate, so the new codon may code for the same amino acid.'],
    ['Where does transcription occur in eukaryotes?', 'In the nucleus.']
  ], [
    ['DNA has 30% adenine. Percentage of guanine:', ['20%', '30%', '40%', '70%'], 0, 'A = T = 30%, leaving 40% split equally between C and G.'],
    ['Which enzyme joins Okazaki fragments?', ['Helicase', 'DNA polymerase', 'DNA ligase', 'RNA polymerase'], 2, 'Ligase forms phosphodiester bonds between fragments.'],
    ['The mRNA codon AUG pairs with the anticodon', ['TAC', 'UAC', 'AUG', 'UTC'], 1, 'tRNA uses uracil and complementary bases.'],
    ['Which mutation usually has the largest effect?', ['Silent substitution', 'Deletion of one base', 'Deletion of three bases', 'Missense substitution'], 1, 'A single deletion shifts the reading frame of every codon after it.'],
    ['Which is a pyrimidine?', ['Adenine', 'Guanine', 'Cytosine', 'Purine'], 2, 'C, T and U are single-ring pyrimidines.']
  ]);

  N(c('Transport in Plants'), [
    'Xylem carries water and mineral ions up from roots; it is made of dead, hollow vessel elements with lignified walls and pits. Phloem carries assimilates (sucrose, amino acids).',
    'Water enters root hair cells by osmosis and crosses the cortex by the apoplast (cell walls) and symplast (cytoplasm via plasmodesmata) pathways.',
    'The Casparian strip (suberin) in the endodermis blocks the apoplast, forcing water into the symplast so mineral uptake is controlled.',
    'Transpiration: water evaporates from mesophyll cell walls into air spaces and diffuses out through stomata, down a water potential gradient.',
    'Cohesion–tension: transpiration pulls water up the xylem as a continuous column, held by cohesion (hydrogen bonds) and adhesion to xylem walls.',
    'Transpiration increases with higher temperature, light intensity and wind speed, and lower humidity. Measured with a potometer (water uptake).',
    'Xerophytes reduce water loss with thick waxy cuticles, sunken stomata, rolled leaves, hairs and fewer stomata.',
    'Translocation: companion cells actively load sucrose into sieve tubes (proton pump and cotransporters), lowering ψ; water enters by osmosis and mass flow carries sap from source to sink.'
  ], [
    ['Role of the Casparian strip?', 'Blocks the apoplast pathway so water and ions must pass through cell membranes in the endodermis.'],
    ['What is translocation?', 'Movement of assimilates such as sucrose in phloem from source to sink.'],
    ['Why is xylem lignified?', 'Strength to stop collapse under tension, and waterproofing.'],
    ['Two xerophytic adaptations?', 'Sunken stomata and rolled leaves (also thick cuticle, hairs).'],
    ['What does a potometer measure?', 'Rate of water uptake, which approximates transpiration.']
  ], [
    ['Which increases transpiration?', ['High humidity', 'Low light', 'Higher wind speed', 'Low temperature'], 2, 'Wind removes humid air, steepening the gradient.'],
    ['Sucrose is loaded into sieve tubes by', ['osmosis', 'cotransport with H⁺', 'simple diffusion', 'cohesion'], 1, 'H⁺ is pumped out, then re-enters with sucrose.'],
    ['Water moves up xylem mainly due to', ['root pressure', 'active transport', 'cohesion–tension', 'capillarity alone'], 2, 'Evaporation at leaves pulls the cohesive water column.'],
    ['Which tissue is living and has sieve plates?', ['Xylem vessel', 'Phloem sieve tube', 'Tracheid', 'Cortex'], 1, 'Sieve tube elements are living cells joined end to end by sieve plates.'],
    ['Water passing through cell walls only is using the', ['symplast', 'apoplast', 'vacuolar pathway', 'phloem'], 1, 'The apoplast is the cell wall pathway.']
  ]);

  N(c('Transport in Mammals'), [
    'Mammals have a closed double circulation: pulmonary (heart to lungs) and systemic (heart to body).',
    'Arteries have thick walls with elastic tissue and smooth muscle to withstand and maintain high pressure; veins have thin walls, wide lumens and valves; capillaries are one cell thick for exchange.',
    'Tissue fluid forms at the arterial end of capillaries where hydrostatic pressure exceeds the osmotic effect of plasma proteins; most returns at the venous end, the rest drains into lymph.',
    'Red blood cells are biconcave with no nucleus and contain haemoglobin. Neutrophils and monocytes are phagocytes; lymphocytes make antibodies or kill cells.',
    'Haemoglobin dissociation curve is S-shaped (cooperative binding). The Bohr shift: higher CO₂ moves the curve right, so more O₂ is released in respiring tissues.',
    'CO₂ is carried mainly as HCO₃⁻: carbonic anhydrase forms H₂CO₃, which dissociates; H⁺ binds haemoglobin (haemoglobinic acid) and Cl⁻ moves in (chloride shift). Some CO₂ forms carbaminohaemoglobin.',
    'Cardiac cycle: SAN (pacemaker) starts a wave of excitation across the atria; the AVN delays it; then the Purkyne tissue carries it down the septum so ventricles contract from the apex upward.',
    'Atrioventricular valves close when ventricular pressure exceeds atrial pressure; semilunar valves close when arterial pressure exceeds ventricular pressure.'
  ], [
    ['Why does the AVN delay the impulse?', 'So the atria finish contracting and the ventricles fill before they contract.'],
    ['What is the Bohr shift?', 'Higher CO₂ concentration lowers haemoglobin’s affinity for O₂, shifting the curve right.'],
    ['Enzyme that forms carbonic acid in red blood cells?', 'Carbonic anhydrase.'],
    ['Why do veins have valves?', 'Blood pressure is low, so valves prevent backflow.'],
    ['How does tissue fluid form?', 'High hydrostatic pressure at the arterial end forces fluid out of capillaries.']
  ], [
    ['Which vessel has the thickest muscle and elastic layer?', ['Vein', 'Artery', 'Capillary', 'Venule'], 1, 'Arteries carry blood at high pressure.'],
    ['The left ventricle wall is thicker than the right because it', ['holds more blood', 'pumps blood round the whole body', 'receives deoxygenated blood', 'contracts first'], 1, 'Systemic circulation needs higher pressure.'],
    ['The chloride shift moves', ['Cl⁻ into red blood cells', 'Cl⁻ out of red blood cells', 'HCO₃⁻ into red blood cells', 'H⁺ out of red blood cells'], 0, 'Cl⁻ enters to balance the HCO₃⁻ leaving.'],
    ['Semilunar valves close when', ['ventricles contract', 'arterial pressure exceeds ventricular pressure', 'atria contract', 'the SAN fires'], 1, 'Blood tries to flow back into the ventricles.'],
    ['The heart’s pacemaker is the', ['AVN', 'SAN', 'Purkyne tissue', 'bundle of His'], 1, 'The sinoatrial node starts each heartbeat.']
  ]);

  N(c('Gas Exchange'), [
    'Air passes through the trachea, bronchi, bronchioles to the alveoli.',
    'Cartilage (C-shaped rings in the trachea) keeps airways open; smooth muscle in bronchi and bronchioles controls their diameter.',
    'Goblet cells secrete mucus that traps dust and pathogens; ciliated epithelium beats to move mucus up to the throat.',
    'Elastic fibres in alveoli stretch on inhalation and recoil to help push air out.',
    'Alveoli are adapted for diffusion: large surface area, thin walls (squamous epithelium, one cell thick), close to capillaries, and ventilation plus blood flow maintain a steep gradient.',
    'Squamous cells form the alveolar wall; surfactant reduces surface tension so alveoli do not collapse.',
    'Fick’s law: rate of diffusion ∝ (surface area × concentration difference) ÷ diffusion distance.'
  ], [
    ['Role of goblet cells?', 'Secrete mucus to trap dust and pathogens.'],
    ['Why is cartilage C-shaped in the trachea?', 'It keeps the airway open but lets the oesophagus expand when swallowing.'],
    ['Role of elastic fibres in alveoli?', 'Stretch during inhalation and recoil to help expel air.'],
    ['Three features of an efficient gas exchange surface?', 'Large surface area, short diffusion distance, steep concentration gradient.']
  ], [
    ['Which tissue is absent from bronchioles?', ['Smooth muscle', 'Elastic fibres', 'Cartilage', 'Epithelium'], 2, 'Small bronchioles have no cartilage.'],
    ['Cilia in the airways', ['secrete mucus', 'move mucus upward', 'exchange gases', 'contract the airway'], 1, 'They beat in a coordinated way to move mucus to the throat.'],
    ['Which maintains a steep O₂ gradient at alveoli?', ['Cartilage', 'Ventilation and blood flow', 'Goblet cells', 'Thick walls'], 1, 'Fresh air arrives and oxygenated blood is carried away.'],
    ['The alveolar wall is made of', ['ciliated epithelium', 'squamous epithelium', 'cartilage', 'smooth muscle'], 1, 'Flattened cells give a short diffusion distance.']
  ]);

  N(c('Infectious Diseases'), [
    'Cholera: caused by the bacterium Vibrio cholerae; spread by contaminated water and food (faecal–oral). Toxin causes severe watery diarrhoea.',
    'Malaria: caused by Plasmodium (protoctist), transmitted by the female Anopheles mosquito (vector).',
    'Tuberculosis (TB): caused by Mycobacterium tuberculosis (and M. bovis), spread by airborne droplets, and from cattle via unpasteurised milk.',
    'HIV/AIDS: HIV (a virus) spread by unprotected sex, sharing needles, blood products and from mother to child; it destroys helper T cells.',
    'Measles: caused by morbillivirus, spread by airborne droplets; most common in crowded, malnourished populations.',
    'Antibiotics kill or inhibit bacteria, e.g. penicillin stops cell wall (peptidoglycan) formation, so bacteria burst by osmosis. They do not affect viruses.',
    'Antibiotic resistance arises by random mutation and spreads by natural selection when antibiotics are overused; resistance genes can pass between bacteria on plasmids.',
    'Control: clean water and sanitation (cholera), nets and insecticides (malaria), BCG vaccine and contact tracing (TB), condoms and testing (HIV), vaccination (measles).'
  ], [
    ['Causative agent of malaria?', 'Plasmodium (a protoctist), spread by the Anopheles mosquito.'],
    ['How does penicillin kill bacteria?', 'It inhibits cell wall synthesis, so bacteria burst by osmotic lysis.'],
    ['Why do antibiotics not work on viruses?', 'Viruses have no cell wall, ribosomes or metabolism to target.'],
    ['How does antibiotic resistance spread?', 'Resistant mutants survive and reproduce (natural selection); genes can transfer on plasmids.'],
    ['How is TB transmitted?', 'Airborne droplets; also unpasteurised milk from infected cattle.']
  ], [
    ['Which disease is caused by a bacterium?', ['Malaria', 'Measles', 'Cholera', 'HIV/AIDS'], 2, 'Vibrio cholerae is a bacterium.'],
    ['The vector of malaria is', ['Vibrio', 'female Anopheles mosquito', 'cattle', 'contaminated water'], 1, 'The mosquito carries Plasmodium between hosts.'],
    ['HIV mainly destroys', ['red blood cells', 'helper T cells', 'B cells', 'neutrophils'], 1, 'It infects T helper cells, weakening the immune response.'],
    ['Which action most reduces antibiotic resistance?', ['Using antibiotics for viral infections', 'Stopping treatment early', 'Completing the full course', 'Using antibiotics in animal feed'], 2, 'It reduces the chance of resistant bacteria surviving.'],
    ['Cholera is best controlled by', ['mosquito nets', 'treating water and sewage', 'BCG vaccine', 'condoms'], 1, 'It spreads by faecal contamination of water.']
  ]);

  N(c('Immunity'), [
    'Phagocytes (neutrophils and macrophages) engulf pathogens by phagocytosis; lysosomes fuse with the phagosome and hydrolyse the pathogen.',
    'An antigen is a molecule (often a protein) that triggers an immune response. Self antigens are not attacked; non-self antigens are.',
    'B lymphocytes mature in bone marrow and become plasma cells secreting antibodies, plus memory B cells. T lymphocytes mature in the thymus.',
    'Helper T cells release cytokines that stimulate B cells and phagocytes; killer (cytotoxic) T cells destroy infected cells.',
    'Clonal selection and expansion: a lymphocyte with a complementary receptor is selected and divides by mitosis to form a clone.',
    'Antibodies have 2 heavy and 2 light chains, variable regions (antigen-binding sites) and constant regions. They cause agglutination, neutralise toxins and mark pathogens for phagocytosis.',
    'The secondary response is faster and larger than the primary because memory cells are present.',
    'Active immunity: own antibodies made (natural by infection, artificial by vaccination); long-lasting. Passive immunity: antibodies received (natural via placenta or breast milk, artificial by injection); short-lived.',
    'Monoclonal antibodies come from one clone of B cells (hybridoma cells) and are used in diagnosis (e.g. pregnancy tests) and treatment. Autoimmune diseases such as myasthenia gravis attack self antigens.'
  ], [
    ['Role of helper T cells?', 'Release cytokines to stimulate B cells to divide and phagocytes to engulf pathogens.'],
    ['Why is the secondary response faster?', 'Memory cells recognise the antigen and divide quickly.'],
    ['Difference between active and passive immunity?', 'Active: body makes its own antibodies and memory cells; passive: antibodies are given and no memory cells form.'],
    ['What is a hybridoma?', 'A fused plasma cell and cancer cell that divides indefinitely and makes one type of antibody.'],
    ['What is myasthenia gravis?', 'An autoimmune disease in which antibodies block ACh receptors at neuromuscular junctions.']
  ], [
    ['Antibodies are secreted by', ['T helper cells', 'plasma cells', 'macrophages', 'memory T cells'], 1, 'Plasma cells come from activated B cells.'],
    ['A baby gets antibodies from breast milk. This is', ['natural active', 'artificial active', 'natural passive', 'artificial passive'], 2, 'Antibodies are received naturally.'],
    ['The antigen-binding site of an antibody is in the', ['constant region', 'variable region', 'hinge region', 'disulfide bond'], 1, 'Its shape is complementary to one antigen.'],
    ['T lymphocytes mature in the', ['bone marrow', 'thymus', 'spleen', 'liver'], 1, 'B cells mature in bone marrow; T cells in the thymus.'],
    ['Vaccination gives', ['natural active immunity', 'artificial active immunity', 'artificial passive immunity', 'natural passive immunity'], 1, 'The body makes its own antibodies and memory cells.']
  ]);

  /* ============================== A2 ============================== */

  N(c2('Energy and Respiration'), [
    'ATP is the universal energy currency: hydrolysis to ADP + Pi releases energy in small, manageable amounts; it is made by substrate-level phosphorylation and chemiosmosis.',
    'Glycolysis (cytoplasm): glucose is phosphorylated (2 ATP), split into 2 triose phosphate, oxidised to 2 pyruvate; net gain 2 ATP and 2 reduced NAD.',
    'Link reaction (matrix): pyruvate is decarboxylated and dehydrogenated, then joins coenzyme A to form acetyl CoA; gives CO₂ and reduced NAD.',
    'Krebs cycle (matrix): acetyl (2C) + oxaloacetate (4C) → citrate (6C); decarboxylation and dehydrogenation regenerate oxaloacetate, giving 2 CO₂, 3 reduced NAD, 1 reduced FAD and 1 ATP per turn.',
    'Oxidative phosphorylation (inner membrane): electrons from reduced NAD and FAD pass along the electron transport chain; energy pumps H⁺ into the intermembrane space; H⁺ flow back through ATP synthase makes ATP. O₂ is the final electron acceptor, forming water.',
    'Anaerobic respiration: in mammals, pyruvate → lactate (lactate dehydrogenase); in yeast and plants, pyruvate → ethanol + CO₂. Both regenerate NAD so glycolysis continues, giving only 2 ATP.',
    'Respiratory quotient RQ = CO₂ produced ÷ O₂ consumed: carbohydrate 1.0, lipid about 0.7, protein about 0.9. Lipids release most energy per gram (more hydrogen).',
    'Rice is adapted to flooded fields: aerenchyma in stems carries O₂ to roots, and roots tolerate ethanol (high alcohol dehydrogenase activity).'
  ], [
    ['Where does the Krebs cycle take place?', 'Mitochondrial matrix.'],
    ['What is the final electron acceptor?', 'Oxygen, which forms water.'],
    ['Why is NAD regenerated in anaerobic respiration?', 'So glycolysis can continue to make ATP.'],
    ['RQ of lipid?', 'About 0.7.'],
    ['What is chemiosmosis?', 'ATP synthesis driven by H⁺ diffusing back through ATP synthase down their gradient.']
  ], [
    ['Net ATP gain from glycolysis per glucose?', '2 ATP', '4 ATP are made but 2 are used to phosphorylate glucose.'],
    ['Name the 6C compound formed at the start of the Krebs cycle.', 'Citrate', 'Acetyl (2C) combines with oxaloacetate (4C).'],
    ['What product of anaerobic respiration builds up in mammalian muscle?', 'Lactate', 'Pyruvate is reduced by reduced NAD to lactate.'],
    ['A seed uses 20 cm³ O₂ and gives out 14 cm³ CO₂. Calculate the RQ.', '0.7', '14 ÷ 20 = 0.7, so it is respiring lipid.'],
    ['Which enzyme makes ATP using the proton gradient?', 'ATP synthase', 'H⁺ flowing through it drives phosphorylation of ADP.']
  ]);

  N(c2('Photosynthesis'), [
    'Chloroplasts have thylakoid membranes (stacked into grana) for the light-dependent stage and a stroma for the light-independent stage (Calvin cycle).',
    'Photosynthetic pigments: chlorophyll a and b and carotenoids absorb different wavelengths, mainly red and blue. Separated by chromatography and compared using Rf values.',
    'Light-dependent stage: light excites electrons in photosystems; photolysis of water gives H⁺, electrons and O₂; ATP is made by photophosphorylation (chemiosmosis) and NADP is reduced.',
    'Cyclic photophosphorylation uses photosystem I only and makes ATP only; non-cyclic uses PSII and PSI and makes ATP, reduced NADP and O₂.',
    'Calvin cycle: rubisco fixes CO₂ with RuBP (5C) to make 2 GP (3C); GP is reduced to triose phosphate using ATP and reduced NADP; most TP regenerates RuBP using ATP.',
    'Triose phosphate is used to make glucose, sucrose, starch, cellulose, lipids and amino acids.',
    'Limiting factors: light intensity, CO₂ concentration and temperature. The factor in shortest supply limits the rate.',
    'C4 plants such as maize and sorghum fix CO₂ in mesophyll cells using PEP carboxylase and pass it to bundle sheath cells, keeping rubisco away from O₂ and reducing photorespiration at high temperatures.'
  ], [
    ['Products of the light-dependent stage used in the Calvin cycle?', 'ATP and reduced NADP.'],
    ['What is photolysis?', 'Splitting of water by light into H⁺, electrons and O₂.'],
    ['Enzyme that fixes CO₂ in the Calvin cycle?', 'Rubisco.'],
    ['Why are C4 plants efficient in hot climates?', 'Rubisco is kept in bundle sheath cells at high CO₂, so photorespiration is reduced.'],
    ['Define a limiting factor.', 'The factor in shortest supply that limits the rate of a process.']
  ], [
    ['Name the 5C compound that accepts CO₂ in the Calvin cycle.', 'RuBP (ribulose bisphosphate)', 'Rubisco combines CO₂ with RuBP.'],
    ['Where in the chloroplast does photolysis occur?', 'Thylakoid (lumen side of PSII)', 'It is part of the light-dependent stage.'],
    ['Which photosystem is used in cyclic photophosphorylation?', 'Photosystem I', 'Electrons return to PSI, so only ATP is made.'],
    ['What happens to GP levels when light is switched off?', 'GP increases', 'Without ATP and reduced NADP, GP is not reduced to triose phosphate.'],
    ['Name the enzyme that first fixes CO₂ in maize.', 'PEP carboxylase', 'It has no affinity for O₂, unlike rubisco.']
  ]);

  N(c2('Homeostasis'), [
    'Homeostasis keeps the internal environment (temperature, blood glucose, water potential) within narrow limits using negative feedback: receptor, coordinator, effector.',
    'The liver deaminates excess amino acids to form ammonia, which enters the ornithine cycle to make urea.',
    'Kidney nephron: ultrafiltration in the glomerulus (high hydrostatic pressure, narrow efferent arteriole) through the basement membrane and podocytes into Bowman’s capsule.',
    'Selective reabsorption in the proximal convoluted tubule: all glucose and amino acids and much water and Na⁺ are reabsorbed using microvilli, many mitochondria and cotransporters.',
    'The loop of Henle creates a low water potential in the medulla (countercurrent multiplier), so water is reabsorbed from the collecting duct by osmosis.',
    'Osmoregulation: osmoreceptors in the hypothalamus detect low ψ; the posterior pituitary releases ADH; ADH causes aquaporins to be inserted into collecting duct membranes, so more water is reabsorbed.',
    'Blood glucose: high levels trigger β cells to secrete insulin (more uptake via GLUT4, glycogenesis); low levels trigger α cells to secrete glucagon (glycogenolysis, gluconeogenesis). Glucagon uses cAMP as a second messenger.',
    'Glucose test strips and biosensors use glucose oxidase and peroxidase; test strips also detect protein in urine.',
    'Plants: guard cells open stomata by pumping K⁺ in, lowering ψ so water enters; abscisic acid (ABA) closes stomata during water stress.'
  ], [
    ['Where is urea made?', 'In the liver, by the ornithine cycle.'],
    ['Role of ADH?', 'Makes collecting duct walls more permeable to water by inserting aquaporins.'],
    ['What is the second messenger for glucagon?', 'Cyclic AMP (cAMP).'],
    ['Why is the efferent arteriole narrower than the afferent?', 'To build up high hydrostatic pressure in the glomerulus for ultrafiltration.'],
    ['How do stomata close in drought?', 'ABA causes K⁺ to leave guard cells, water follows, and they lose turgor.']
  ], [
    ['Which hormone lowers blood glucose?', 'Insulin', 'It increases glucose uptake and glycogenesis.'],
    ['Where is ADH released from?', 'Posterior pituitary gland', 'It is made in the hypothalamus and stored there.'],
    ['Which part of the nephron reabsorbs all the glucose?', 'Proximal convoluted tubule', 'Cotransport with Na⁺ reabsorbs glucose there.'],
    ['What type of feedback restores a set point?', 'Negative feedback', 'A change triggers a response that reverses it.'],
    ['Name the plant hormone that closes stomata in water stress.', 'Abscisic acid (ABA)', 'It reduces water loss by transpiration.']
  ]);

  N(c2('Control and Coordination'), [
    'Nervous control is fast, short-lived and localised; hormonal (endocrine) control is slower, longer lasting and widespread.',
    'Resting potential (about −70 mV) is kept by the Na⁺/K⁺ pump and more K⁺ leaking out. An action potential: Na⁺ channels open (depolarisation to about +30 mV), then K⁺ channels open (repolarisation), with hyperpolarisation.',
    'The refractory period ensures impulses travel one way and are discrete. Myelination allows saltatory conduction between nodes of Ranvier, speeding transmission.',
    'At a cholinergic synapse: Ca²⁺ enters the presynaptic knob, vesicles release acetylcholine by exocytosis, ACh binds receptors and opens Na⁺ channels; acetylcholinesterase breaks ACh down.',
    'Sensory receptors are transducers, e.g. chemoreceptors in taste buds; a stimulus above threshold gives a generator potential leading to action potentials.',
    'Muscle contraction (sliding filament): Ca²⁺ binds troponin, tropomyosin moves exposing binding sites on actin, myosin heads bind, pivot (power stroke) and use ATP to detach.',
    'The menstrual cycle is controlled by FSH, LH, oestrogen and progesterone; contraceptive pills use synthetic oestrogen and progesterone to inhibit FSH and LH.',
    'Plant responses: auxin (IAA) causes elongation by acidifying cell walls (proton pumps, expansins); gibberellin breaks seed dormancy by stimulating amylase production; Venus fly trap closes by action potentials and rapid turgor changes.'
  ], [
    ['Why are action potentials one-way?', 'The region behind is in its refractory period.'],
    ['What is saltatory conduction?', 'Impulses jump between nodes of Ranvier in myelinated neurones.'],
    ['Role of Ca²⁺ at a synapse?', 'Causes vesicles of neurotransmitter to fuse with the presynaptic membrane.'],
    ['Role of ATP in muscle contraction?', 'Detaches myosin heads from actin and re-cocks them.'],
    ['How does gibberellin break seed dormancy?', 'It causes the aleurone layer to make amylase, which hydrolyses starch to maltose for the embryo.']
  ], [
    ['Which ion floods in during depolarisation?', 'Na⁺', 'Voltage-gated Na⁺ channels open.'],
    ['Name the enzyme that breaks down acetylcholine.', 'Acetylcholinesterase', 'This stops continuous stimulation of the postsynaptic neurone.'],
    ['Which protein does Ca²⁺ bind to in muscle?', 'Troponin', 'This moves tropomyosin away from actin binding sites.'],
    ['Which hormone surge triggers ovulation?', 'LH', 'A peak of LH causes the follicle to release the egg.'],
    ['Name the plant hormone responsible for cell elongation in shoots.', 'Auxin (IAA)', 'It stimulates H⁺ pumping, loosening cell walls.']
  ]);

  N(c2('Inheritance'), [
    'Meiosis produces four genetically different haploid cells: crossing over (prophase I) and independent assortment (metaphase I) create variation, as does random fertilisation.',
    'Gene: length of DNA coding for a polypeptide; allele: a variant of a gene; genotype: alleles present; phenotype: observable features.',
    'Monohybrid cross of two heterozygotes gives a 3:1 phenotype ratio; a dihybrid cross of two double heterozygotes gives 9:3:3:1.',
    'Codominance: both alleles expressed in the heterozygote (e.g. ABO blood groups, Iᴬ Iᴮ). Multiple alleles: more than two alleles at a locus.',
    'Sex linkage: genes on the X chromosome (e.g. haemophilia, red-green colour blindness) are more often expressed in males, who have only one X.',
    'Autosomal linkage: genes on the same chromosome are inherited together unless separated by crossing over, giving unexpected ratios.',
    'Epistasis: one gene affects the expression of another gene.',
    'The chi-squared test compares observed with expected results: χ² = Σ (O − E)² ÷ E. If χ² is below the critical value at p = 0.05, the difference is due to chance.',
    'Gene control: in bacteria the lac operon is switched on when lactose binds the repressor; in eukaryotes transcription factors control gene expression, e.g. gibberellin causes DELLA protein breakdown.'
  ], [
    ['Two sources of variation in meiosis?', 'Crossing over and independent assortment.'],
    ['Ratio from a dihybrid cross of two double heterozygotes?', '9:3:3:1.'],
    ['Why are sex-linked conditions more common in males?', 'Males have only one X, so one recessive allele is expressed.'],
    ['What is epistasis?', 'Interaction where one gene affects the expression of another.'],
    ['How is the lac operon switched on?', 'Lactose binds the repressor so it cannot bind the operator; RNA polymerase transcribes the genes.']
  ], [
    ['What phenotype ratio comes from a test cross of a heterozygote (Aa × aa)?', '1:1', 'Half the offspring are Aa and half are aa.'],
    ['A man with blood group AB and a woman with group O have a child. Possible blood groups?', 'A or B', 'Child gets Iᴬ or Iᴮ from the father and Iᴼ from the mother.'],
    ['Formula for the chi-squared statistic?', 'Σ (O − E)² ÷ E', 'It measures how far observed results are from expected.'],
    ['Probability a carrier woman and a normal man have a haemophiliac son (out of all children)?', '1/4', 'XᴴXʰ × XᴴY gives XʰY in one quarter of children.'],
    ['When does independent assortment occur?', 'Metaphase I of meiosis', 'Homologous pairs line up randomly on the equator.']
  ]);

  N(c2('Selection and Evolution'), [
    'Continuous variation (e.g. height) is quantitative, controlled by many genes (polygenes) and environment; discontinuous variation (e.g. blood group) has distinct categories, few genes.',
    'Use the t-test to compare means of two samples of continuous data.',
    'Natural selection: variation exists, organisms overproduce, there is competition, those with advantageous alleles survive and reproduce, passing them on; allele frequencies change.',
    'Stabilising selection favours intermediates; directional selection favours one extreme; disruptive selection favours both extremes.',
    'Genetic drift is a random change in allele frequency, important in small populations (founder effect, bottleneck).',
    'Hardy–Weinberg: p + q = 1 and p² + 2pq + q² = 1; it assumes a large population, random mating, no mutation, migration or selection.',
    'Artificial selection: humans choose individuals with desired traits to breed, e.g. disease-resistant wheat and rice, high milk yield in cattle. Inbreeding and hybridisation (outbreeding) are used.',
    'Speciation: allopatric (geographical isolation) or sympatric (reproductive isolation in the same area, e.g. polyploidy or behaviour). Isolated populations accumulate different mutations and selection pressures.',
    'Molecular comparisons (DNA and protein sequences) show evolutionary relationships.'
  ], [
    ['What is genetic drift?', 'A random change in allele frequency, greatest in small populations.'],
    ['Hardy–Weinberg equations?', 'p + q = 1 and p² + 2pq + q² = 1.'],
    ['Difference between allopatric and sympatric speciation?', 'Allopatric involves geographical separation; sympatric happens in the same place by reproductive isolation.'],
    ['Which selection favours the mean phenotype?', 'Stabilising selection.'],
    ['Which test compares two means?', 'The t-test.']
  ], [
    ['In a population, 16% show the recessive phenotype. Find q.', '0.4', 'q² = 0.16, so q = 0.4.'],
    ['Using q = 0.4, what is the frequency of heterozygotes?', '0.48', '2pq = 2 × 0.6 × 0.4.'],
    ['Name the type of selection where both extremes are favoured.', 'Disruptive selection', 'It can lead to two distinct forms and speciation.'],
    ['What type of variation is controlled by many genes and the environment?', 'Continuous variation', 'Polygenes each add a small effect.'],
    ['Name the effect when a few individuals start a new isolated population.', 'Founder effect', 'Their allele frequencies may differ from the original population.']
  ]);

  N(c2('Classification, Biodiversity and Conservation'), [
    'A species is a group of organisms with similar features that can interbreed to produce fertile offspring.',
    'Taxonomic hierarchy: domain, kingdom, phylum, class, order, family, genus, species.',
    'Three domains: Bacteria, Archaea and Eukarya. Eukarya contains four kingdoms: Protoctista, Fungi, Plantae, Animalia. Viruses are classified by nucleic acid type, not into domains.',
    'Biodiversity includes ecosystem and habitat diversity, species diversity (richness and evenness) and genetic diversity within species.',
    'Sampling: quadrats (random, using random numbers), line and belt transects, mark–release–recapture (N = n₁ × n₂ ÷ m). Simpson’s index D = 1 − Σ(n/N)²; values near 1 mean high diversity.',
    'Spearman’s rank correlation tests a correlation between two variables in non-linear data; Pearson’s for linearly related normally distributed data.',
    'Threats: habitat loss, climate change, overexploitation, pollution and invasive alien species.',
    'Conservation: protected areas, zoos and captive breeding, botanic gardens, seed banks, frozen zoos, IVF and embryo transfer, and international agreements such as CITES.',
    'Culling and contraception can control populations of invasive or overabundant species; restoration of degraded habitats increases biodiversity.'
  ], [
    ['Define a species.', 'Organisms with similar features that can interbreed to produce fertile offspring.'],
    ['The three domains?', 'Bacteria, Archaea and Eukarya.'],
    ['Formula for Simpson’s index of diversity?', 'D = 1 − Σ(n/N)².'],
    ['Formula for mark–release–recapture?', 'Population = (number first marked × number second caught) ÷ number marked in second sample.'],
    ['Role of CITES?', 'Controls international trade in endangered species.']
  ], [
    ['30 snails are marked; later 40 are caught, 10 of them marked. Estimate the population.', '120', '30 × 40 ÷ 10.'],
    ['Which rank comes between order and genus?', 'Family', 'Domain, kingdom, phylum, class, order, family, genus, species.'],
    ['A Simpson’s index close to 1 shows what?', 'High biodiversity', 'Many species with even abundance.'],
    ['Which statistical test is used to find a correlation in field data that may not be linear?', 'Spearman’s rank correlation', 'It works on ranks rather than raw values.'],
    ['Which domain contains organisms with membrane-bound nuclei?', 'Eukarya', 'Bacteria and Archaea are prokaryotes.']
  ]);

  N(c2('Genetic Technology'), [
    'Recombinant DNA contains DNA from two different sources. Restriction enzymes cut DNA at specific sites, often leaving sticky ends; DNA ligase joins fragments.',
    'Insulin production: human insulin gene (from mRNA with reverse transcriptase), inserted into a plasmid with a promoter, transformed into bacteria, and transformed cells identified with marker genes (e.g. GFP or antibiotic resistance).',
    'PCR amplifies DNA: denature at 95 °C, anneal primers at about 55 °C, extend at 72 °C with Taq polymerase (thermostable). Each cycle doubles the DNA.',
    'Gel electrophoresis separates DNA fragments by length: DNA is negatively charged and moves to the anode; smaller fragments move further.',
    'Microarrays detect which genes are expressed or present by hybridisation of fluorescently labelled DNA or cDNA.',
    'Bioinformatics stores and analyses biological data, e.g. comparing genome and protein sequences in databases.',
    'Genetic screening and gene therapy: screening detects alleles for conditions (e.g. BRCA1, Huntington’s); gene therapy uses vectors (viruses, liposomes) to insert functioning alleles, e.g. for SCID; social and ethical issues apply.',
    'GM crops: Bt maize produces insecticidal toxin; herbicide-resistant soybean; Golden Rice makes β-carotene. GM salmon grows faster. Concerns include gene flow, resistance and monopoly of seed.'
  ], [
    ['Role of reverse transcriptase?', 'Makes cDNA from an mRNA template.'],
    ['Why is Taq polymerase used in PCR?', 'It is thermostable, so it is not denatured at 95 °C.'],
    ['Why do DNA fragments move to the anode?', 'Phosphate groups make DNA negatively charged.'],
    ['What are sticky ends?', 'Short single-stranded overhangs left by some restriction enzymes that pair with complementary ends.'],
    ['Why use GFP as a marker?', 'Cells that took up the gene fluoresce, so they are easy to identify without antibiotics.']
  ], [
    ['Which enzyme joins sugar-phosphate backbones of DNA fragments?', 'DNA ligase', 'It forms phosphodiester bonds.'],
    ['At what temperature are DNA strands separated in PCR?', 'About 95 °C', 'Heat breaks the hydrogen bonds between bases.'],
    ['Starting with one DNA molecule, how many copies after 5 PCR cycles?', '32', 'Copies double each cycle: 2⁵.'],
    ['Which fragments travel furthest in gel electrophoresis?', 'The smallest', 'They move more easily through the gel pores.'],
    ['Name the GM crop engineered to produce β-carotene.', 'Golden Rice', 'It helps prevent vitamin A deficiency.']
  ]);
})(window.StudyApp.notes.N);
