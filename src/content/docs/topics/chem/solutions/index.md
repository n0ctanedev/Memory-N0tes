---
title: "Solutions"
description: "Complete compressed NCERT Class XII Chemistry notes on solutions, concentration, solubility and colligative properties"
sidebar:
  label: "Overview"
  order: 1
tags:
  - "Solutions"
  - "Types of solutions"
  - "Concentration terms"
  - "Mole fraction"
  - "Molarity"
  - "Molality"
  - "Solubility"
  - "Henry's law"
  - "Raoult's law"
  - "Ideal solutions"
  - "Non-ideal solutions"
  - "Azeotropes"
  - "Colligative properties"
  - "Relative lowering of vapour pressure"
  - "Elevation of boiling point"
  - "Depression of freezing point"
  - "Osmotic pressure"
  - "van't Hoff factor"

---

# 1 · Solutions

<small>NCERT Chemistry Part I · Class XII · Unit 1</small>

## Chapter map

- [1.1 Types of solutions](#types-of-solutions)
- [1.2 Expressing concentration](#expressing-concentration-of-solutions)
- [1.3 Solubility](#solubility)
- [1.4 Vapour pressure and Raoult's law](#vapour-pressure-of-liquid-solutions)
- [1.5 Ideal and non-ideal solutions](#ideal-and-non-ideal-solutions)
- [1.6 Colligative properties](#colligative-properties)
- [1.7 Osmotic pressure and osmosis](#osmotic-pressure-and-osmosis)
- [1.8 Abnormal molar masses](#abnormal-molar-masses)
- [Final revision map](#final-revision-map)

## Types of solutions

**Solution** = homogeneous mixture of two or more components; uniform composition and properties throughout.

- **Binary solution:** exactly two components.
- **Solvent:** component generally present in the largest amount; determines the physical state.
- **Solute:** the other component(s).
- Components may be gases, liquids or solids.

| Solution state | Solute | Solvent | NCERT example |
|---|---|---|---|
| Gas | Gas | Gas | Oxygen + nitrogen |
| Gas | Liquid | Gas | Chloroform in nitrogen |
| Gas | Solid | Gas | Camphor in nitrogen |
| Liquid | Gas | Liquid | Oxygen in water |
| Liquid | Liquid | Liquid | Ethanol in water |
| Liquid | Solid | Liquid | Glucose in water |
| Solid | Gas | Solid | Hydrogen in palladium |
| Solid | Liquid | Solid | Mercury in sodium (amalgam) |
| Solid | Solid | Solid | Copper in gold |

~~~mermaid
mindmap
  root((Solution))
    Gas
      Gas in gas
      Liquid in gas
      Solid in gas
    Liquid
      Gas in liquid
      Liquid in liquid
      Solid in liquid
    Solid
      Gas in solid
      Liquid in solid
      Solid in solid
~~~

<a id="expressing-concentration-of-solutions"></a>

## Expressing concentration of solutions

Let component 1 = solvent and component 2 = solute. Use $w$ for mass, $n$ for amount (mol), $V$ for volume and $M_m$ for molar mass.

| Term | Definition / relation | Unit |
|---|---|---|
| Mass percentage | $\dfrac{w_{\text{component}}}{w_{\text{solution}}}\times100$ | % |
| Volume percentage | $\dfrac{V_{\text{component}}}{V_{\text{solution}}}\times100$ | % |
| Mass by volume percentage | g solute per 100 mL solution | % (w/V) |
| Parts per million | $\dfrac{\text{parts of component}}{\text{total parts}}\times10^6$ | ppm |
| Mole fraction | $x_i=\dfrac{n_i}{\sum n_i}$ | dimensionless |
| Molarity | $M=\dfrac{n_2}{V_{\text{solution}}(\mathrm L)}$ | $\mathrm{mol\,L^{-1}}$ |
| Molality | $m=\dfrac{n_2}{w_1(\mathrm{kg})}$ | $\mathrm{mol\,kg^{-1}}$ |

For a binary solution:

$
\begin{gathered}
x_1=\frac{n_1}{n_1+n_2},\qquad \\
x_2=\frac{n_2}{n_1+n_2},\qquad \\
\boxed{x_1+x_2=1}
\end{gathered}
$

Mass to moles: $n=\dfrac{w}{M_m}$.

**Temperature dependence**

- Temperature-independent: mass %, ppm, mole fraction and molality are based on masses/mole ratios.
- Volume-based concentration expressions can vary with temperature when the measured volume changes.
- **Molarity is temperature-dependent:** solution volume changes with temperature.
- Do not interchange denominators: molarity uses L of **solution**; molality uses kg of **solvent**.

~~~text
Molarity → mol solute / L solution  |  Molality → mol solute / kg solvent
~~~

**Dilute aqueous approximation:** for very dilute solutions, density may be close to $1\,\mathrm{g\,mL^{-1}}$; use only when the problem permits the approximation.

## Solubility

**Solubility** = maximum amount of solute that dissolves in a specified amount of solvent at a specified temperature (and pressure), forming a saturated solution.

### Solid in liquid

- Like dissolves like: similar polarity/intermolecular interactions favour mixing.
- Dissolution: solute enters solution.
- Crystallisation: dissolved solute separates from solution.
- In a saturated solution, dissolution and crystallisation continue at equal rates: **dynamic equilibrium**.
- Unsaturated: more solute can dissolve at the same conditions.
- Pressure has no significant effect on solid-in-liquid solubility; solids and liquids are nearly incompressible.

Temperature effect depends on enthalpy of solution:

| Dissolution | On increasing temperature |
|---|---|
| $\Delta_{\mathrm{sol}}H>0$ (endothermic) | Solubility generally increases |
| $\Delta_{\mathrm{sol}}H<0$ (exothermic) | Solubility generally decreases |

### Gas in liquid

Gas solubility increases with pressure. At constant temperature, **Henry's law**:

$
\boxed{p=K_Hx}
$

- $p$: partial pressure of gas in vapour phase.
- $x$: mole fraction of dissolved gas in solution.
- $K_H$: Henry's law constant; depends on gas, solvent and temperature.
- $p$ vs $x$: straight line through origin; slope = $K_H$.
- At fixed $p$, larger $K_H$ gives smaller $x$ → lower gas solubility.
- For gases such as nitrogen and oxygen in water, $K_H$ increases with temperature → solubility decreases on heating.

~~~text
At fixed pressure: ↑K_H → ↓ dissolved mole fraction → ↓ gas solubility
~~~

**NCERT applications**

- Carbonated drinks: CO₂ is dissolved under high pressure.
- Scuba diving: high pressure increases gases dissolved in blood. Rapid ascent reduces pressure; dissolved nitrogen forms bubbles → *bends*. The cited tank mixture is 11.7% He, 56.2% N₂ and 32.1% O₂.
- High altitude: lower partial pressure of O₂ → less oxygen dissolved in blood → *anoxia*.
- Aquatic species are more comfortable in cold water because gas solubility is higher.

~~~mermaid
flowchart TB
  P["Increase gas partial pressure"] --> X["More gas dissolves at constant temperature"]
  X --> H["Henry's law: p = K_H x"]
  T["Increase temperature"] --> K["K_H increases for the gases discussed"]
  K --> D["Dissolved mole fraction decreases at fixed pressure"]
~~~

## Vapour pressure of liquid solutions

### Two volatile liquids

**Raoult's law:** for an ideal solution, partial vapour pressure of each volatile component is proportional to its mole fraction in the liquid.

$
p_1=x_1p_1^0,\qquad p_2=x_2p_2^0
$

$p_i^0$ = vapour pressure of pure component $i$ at the same temperature.

By Dalton's law:

$
P=p_1+p_2=x_1p_1^0+x_2p_2^0
$

Using $x_1=1-x_2$:

$
\boxed{P=p_1^0+(p_2^0-p_1^0)x_2}
$

For an ideal binary solution, total vapour pressure varies linearly with liquid-phase mole fraction.

**Vapour composition**

$
\begin{gathered}
p_i=y_iP \\
\qquad\Longrightarrow\qquad \\
\boxed{y_i=\frac{p_i}{P}}
\end{gathered}
$

- $y_i$: mole fraction of component $i$ in vapour.
- Vapour phase is richer in the **more volatile** component (higher pure-component vapour pressure).

### Raoult's law and Henry's law

Both have the proportional form $p=Kx$.

- Henry's law: $p=K_Hx$.
- Raoult's law: $p_i=p_i^0x_i$.
- Raoult's law is the limiting/special case when $K_H=p_i^0$.

### Non-volatile solute in a volatile solvent

Only solvent 1 contributes to vapour pressure:

$
p_1=x_1p_1^0
$

Lowering:

$
\Delta p_1=p_1^0-p_1=p_1^0(1-x_1)=x_2p_1^0
$

**Relative lowering of vapour pressure (RLVP)**

$
\begin{gathered}
\boxed{\frac{p_1^0-p_1}{p_1^0}=x_2 = \frac{n_2}{n_1+n_2}}
\end{gathered}
$

For a dilute solution, $n_2\ll n_1$:

$
\begin{aligned}
\frac{\Delta p_1}{p_1^0}\approx\frac{n_2}{n_1} \\
&=\frac{w_2M_1}{M_2w_1}
\end{aligned}
$

RLVP depends on the number of solute particles, not their chemical identity.

## Ideal and non-ideal solutions

### Ideal solution

- Obeys Raoult's law over the **entire composition range**.
- $\Delta_{\mathrm{mix}}H=0$ and $\Delta_{\mathrm{mix}}V=0$.
- No heat change on mixing; total volume is the sum of component volumes.
- A–B attractions are nearly equal to A–A and B–B attractions.
- NCERT examples: n-hexane + n-heptane; bromoethane + chloroethane; benzene + toluene.

### Non-ideal solution

Does not obey Raoult's law over the entire composition range.

| Feature | Positive deviation | Negative deviation |
|---|---|---|
| Vapour pressure | Above Raoult prediction | Below Raoult prediction |
| A–B attraction | Weaker than A–A / B–B | Stronger than A–A / B–B |
| Escaping tendency | Increases | Decreases |
| Mixing enthalpy | $\Delta_{\mathrm{mix}}H>0$ | $\Delta_{\mathrm{mix}}H<0$ |
| NCERT examples | Ethanol + acetone; CS₂ + acetone | Chloroform + acetone; phenol + aniline |

**Interaction examples**

- Ethanol + acetone: acetone disrupts some hydrogen bonding between ethanol molecules → weaker A–B interactions → positive deviation.
- Chloroform + acetone: intermolecular hydrogen bonding between chloroform and the carbonyl oxygen of acetone → stronger A–B interactions → negative deviation.

~~~text
Positive: weaker A–B → higher vapour pressure  |  Negative: stronger A–B → lower vapour pressure
~~~
~~~mermaid
mindmap
  root((Non-ideal solution))
    Positive deviation
      Weaker A-B attraction
      Higher vapour pressure
      Positive mixing enthalpy
      Minimum-boiling azeotrope
    Negative deviation
      Stronger A-B attraction
      Lower vapour pressure
      Negative mixing enthalpy
      Maximum-boiling azeotrope
~~~

### Azeotropes

Binary liquid mixtures in which liquid and vapour have the **same composition**; they boil at a constant temperature.

- Fractional distillation cannot separate an azeotrope: vapour composition equals liquid composition.
- **Minimum-boiling azeotrope:** large positive deviation; NCERT example ethanol–water (about 95% ethanol by volume).
- **Maximum-boiling azeotrope:** large negative deviation; NCERT example HNO₃–water (about 68% HNO₃ and 32% water by mass; boiling point 393.5 K).

## Colligative properties

**Colligative properties** depend on the relative number of solute particles, not their chemical identity.

The four properties:

1. Relative lowering of vapour pressure.
2. Elevation of boiling point.
3. Depression of freezing point.
4. Osmotic pressure.

### Relative lowering of vapour pressure

$
\frac{p_1^0-p_1}{p_1^0}=x_2
$

For dilute solution:

$
\begin{aligned}
\frac{p_1^0-p_1}{p_1^0}\approx\frac{n_2}{n_1} \\
&=\frac{w_2M_1}{M_2w_1}
\end{aligned}
$

### Elevation of boiling point — ebullioscopy

A non-volatile solute lowers solvent vapour pressure. Higher temperature is required for the solution vapour pressure to reach external pressure.

$
\Delta T_b=T_b-T_b^0
$

For dilute solutions:

$
\boxed{\Delta T_b=K_bm}
$

- $K_b$: molal elevation / ebullioscopic constant.
- Unit: $\mathrm{K\,kg\,mol^{-1}}$.
- $T_b^0$: boiling point of pure solvent; $T_b$: boiling point of solution.

For $w_2$ g solute in $w_1$ g solvent:

$
\begin{gathered}
m=\frac{1000w_2}{M_2w_1} \\
\qquad\Longrightarrow\qquad \\
\boxed{M_2=\frac{1000K_bw_2}{\Delta T_bw_1}}
\end{gathered}
$

### Depression of freezing point — cryoscopy

The solution freezes at a lower temperature than the pure solvent.

$
\Delta T_f=T_f^0-T_f
$

For dilute solutions:

$
\boxed{\Delta T_f=K_fm}
$

- $K_f$: molal depression / cryoscopic constant.
- Unit: $\mathrm{K\,kg\,mol^{-1}}$.

$
\boxed{M_2=\frac{1000K_fw_2}{\Delta T_fw_1}}
$

### Relations for the constants

$
\begin{gathered}
\boxed{K_f=\frac{R M_1T_f^2}{1000\,\Delta_{\mathrm{fus}}H}} \\
\qquad \\
\boxed{K_b=\frac{R M_1T_b^2}{1000\,\Delta_{\mathrm{vap}}H}}
\end{gathered}
$

$M_1$ = molar mass of solvent; $T_f,T_b$ = freezing/boiling temperatures of pure solvent in K; $\Delta_{\mathrm{fus}}H,\Delta_{\mathrm{vap}}H$ = molar enthalpies of fusion/vaporisation. Use mutually consistent units.

### Selected NCERT solvent constants

| Solvent | $K_b$ | $K_f$ |
|---|---:|---:|
| Water | 0.52 | 1.86 |
| Ethanol | 1.20 | 1.99 |
| Cyclohexane | 2.79 | 20.00 |
| Benzene | 2.53 | 5.12 |
| Chloroform | 3.63 | 4.79 |
| Carbon tetrachloride | 5.03 | 31.8 |
| Carbon disulphide | 2.34 | 3.83 |
| Diethyl ether | 2.02 | 1.79 |
| Acetic acid | 2.93 | 3.90 |

All $K_b$ and $K_f$ values are in $\mathrm{K\,kg\,mol^{-1}}$.

## Osmotic pressure and osmosis

- **Semipermeable membrane (SPM):** permits solvent molecules, hinders solute particles.
- **Osmosis:** solvent flows through an SPM from pure solvent / dilute solution towards the more concentrated solution.
- **Osmotic pressure $\Pi$:** excess pressure applied to the solution that just stops osmosis.
- In the thistle-funnel arrangement, $\Pi=h\rho g$.

For dilute solutions:

$
\boxed{\Pi=CRT=\frac{n_2RT}{V}}
$

For $w_2$ g solute of molar mass $M_2$:

$
\begin{gathered}
\Pi=\frac{w_2RT}{M_2V} \\
\qquad\Longrightarrow\qquad \\
\boxed{M_2=\frac{w_2RT}{\Pi V}}
\end{gathered}
$

Use $T$ in K and choose $R$, pressure and volume units consistently.

~~~mermaid
flowchart TB
  D["Pure solvent or dilute solution"] -->|SPM: solvent passes| C["More concentrated solution"]
  C -->|Apply pressure greater than osmotic pressure| R["Reverse osmosis"]
  R -->|Solvent is forced back through SPM| W["Separated solvent"]
~~~

**Tonicity**

- **Isotonic:** same osmotic pressure at the same temperature; no net osmosis between them across an SPM.
- **Hypertonic:** higher solute concentration; water leaves a cell → it shrinks.
- **Hypotonic:** lower solute concentration; water enters a cell → it swells.
- NCERT example: 0.9% (w/V) NaCl solution is normal saline and is isotonic with blood-cell fluid.

**Reverse osmosis**

- Apply pressure greater than $\Pi$ on the solution side → solvent is forced through the SPM in the reverse direction.
- NCERT application: desalination of sea water using a cellulose acetate membrane.

**Why osmotic pressure is useful for macromolecular molar masses**

- Measurable near room temperature.
- Appreciable even for very dilute solutions.
- Avoids high temperatures that may affect proteins/polymers.

<a id="abnormal-molar-masses"></a>

## Abnormal molar masses

Observed colligative properties differ from values calculated using the normal formula when solute particles **associate** or **dissociate**.

| Process | Number of particles | Colligative effect | Apparent molar mass |
|---|---|---|---|
| Association | Decreases | Lower | Higher |
| Dissociation | Increases | Higher | Lower |

**van't Hoff factor $i$**

$
\begin{gathered}
\boxed{i=\frac{\text{observed colligative property}}{\text{calculated colligative property}} = \frac{\text{normal molar mass}}{\text{observed molar mass}}}
\end{gathered}
$

Also, $i$ is the ratio of actual moles of particles in solution to moles expected before association/dissociation.

- Association: $i<1$.
- No association/dissociation: $i=1$.
- Dissociation: $i>1$.
- NCERT examples: ethanoic acid in benzene associates (dimerisation); electrolytes such as KCl dissociate.

**Modified colligative relations**

$
\frac{p_1^0-p_1}{p_1^0}=i\frac{n_2}{n_1}
$

$
\begin{gathered}
\Delta T_b=iK_bm \\
\qquad \\
\Delta T_f=iK_fm
\end{gathered}
$

$
\Pi=i\frac{n_2RT}{V}
$

**Dimerisation:** $\ce{2A <=> A2}$. Starting with 1 mol A and degree of association $\alpha$:

- Unassociated A: $1-\alpha$ mol.
- Dimers: $\alpha/2$ mol.
- Total particles: $1-\alpha+\alpha/2=1-\alpha/2$ mol.

$
\begin{gathered}
\boxed{i=1-\frac{\alpha}{2}} \\
\qquad \\
\boxed{\alpha=2(1-i)}
\end{gathered}
$

**Dissociation into $\nu$ particles:** for one formula unit producing $\nu$ particles, degree of dissociation $\alpha$:

$
\begin{gathered}
\boxed{i=1+(\nu-1)\alpha} \\
\qquad \\
\boxed{\alpha=\frac{i-1}{\nu-1}}
\end{gathered}
$

For $\ce{AB <=> A+ + B-}$, $\nu=2$: $i=1+\alpha$.

**Selected NCERT van't Hoff factors**

| Salt | 0.1 m | 0.01 m | 0.001 m | Complete dissociation |
|---|---:|---:|---:|---:|
| NaCl | 1.87 | 1.94 | 1.97 | 2 |
| KCl | 1.85 | 1.94 | 1.98 | 2 |
| MgSO₄ | 1.21 | 1.53 | 1.82 | 2 |
| K₂SO₄ | 2.32 | 2.70 | 2.84 | 3 |

For these electrolytes, $i$ approaches the complete-dissociation value as the solution becomes more dilute.

<a id="final-revision-map"></a>

## Final revision map

| Topic | Must-recall result |
|---|---|
| Binary mole fractions | $x_1+x_2=1$ |
| Molarity / molality | mol solute per L solution / kg solvent |
| Temperature | M changes; molality and mole fraction do not |
| Solid solubility | Like dissolves like; pressure effect negligible |
| Gas solubility | $p=K_Hx$; higher $p$ increases solubility |
| Volatile binary | $P=x_1p_1^0+x_2p_2^0$ |
| Non-volatile solute | RLVP $=x_2$ |
| Ideal solution | Raoult's law throughout; $\Delta H_{\mathrm{mix}}=\Delta V_{\mathrm{mix}}=0$ |
| Deviations | Positive: weaker A–B; negative: stronger A–B |
| Azeotrope | Liquid composition = vapour composition; not separated by fractional distillation |
| Colligative properties | RLVP, $\Delta T_b$, $\Delta T_f$, $\Pi$ |
| Boiling / freezing | $\Delta T_b=K_bm$; $\Delta T_f=K_fm$ |
| Osmotic pressure | $\Pi=CRT$; reverse osmosis needs applied pressure $>\Pi$ |
| van't Hoff factor | Association: $i<1$; dissociation: $i>1$ |
| Modified relations | Multiply each colligative expression by $i$ |

**Numerical discipline:** use kg solvent for molality, L solution for molarity/osmotic pressure, K for temperature and mutually consistent $R$, pressure and volume units.
