---
title: "Solutions — Derivations"
description: "Question-led NCERT derivations for vapour pressure, colligative properties and abnormal molar masses"
sidebar:
  label: "Derivations"
  order: 3
---

# Solutions · Derivations

<small>Start from the NCERT law/definition, retain assumptions, and show every reproducible step.</small>

## Derive the total vapour pressure of a binary solution of two volatile liquids.

For an ideal binary solution, apply Raoult's law to each component:

$
p_1=x_1p_1^0,\qquad p_2=x_2p_2^0
$

By Dalton's law:

$
P=p_1+p_2=x_1p_1^0+x_2p_2^0
$

Since $x_1=1-x_2$:

$
P=(1-x_2)p_1^0+x_2p_2^0
$

$
\boxed{P=p_1^0+(p_2^0-p_1^0)x_2}
$

**Result:** total vapour pressure is linear in the liquid-phase mole fraction for an ideal binary solution.

For vapour composition, $p_i=y_iP$:

$
\boxed{y_i=\frac{p_i}{P}}
$

## Derive the relative lowering of vapour pressure for a non-volatile solute.

Only the volatile solvent (component 1) contributes to vapour pressure. By Raoult's law:

$
p_1=x_1p_1^0
$

Lowering:

$
\Delta p_1=p_1^0-p_1=p_1^0(1-x_1)
$

For a binary solution, $1-x_1=x_2$:

$
\boxed{\frac{\Delta p_1}{p_1^0}=x_2=\frac{n_2}{n_1+n_2}}
$

For a dilute solution, $n_2\ll n_1$:

$
\frac{\Delta p_1}{p_1^0}\approx\frac{n_2}{n_1}
$

Using $n_1=w_1/M_1$ and $n_2=w_2/M_2$:

$
\boxed{\frac{\Delta p_1}{p_1^0}\approx\frac{w_2M_1}{M_2w_1}}
$

Hence the approximate molar-mass expression:

$
\boxed{M_2\approx\frac{w_2M_1p_1^0}{w_1(p_1^0-p_1)}}
$

**Conditions:** solute is non-volatile; the final simplified expression assumes a dilute solution.

## Derive the molar mass of a solute from relative lowering of vapour pressure.

For a dilute solution:

$
\frac{\Delta p_1}{p_1^0}\approx\frac{n_2}{n_1}
$

Substitute mole expressions:

$
\begin{gathered}
\frac{\Delta p_1}{p_1^0} \\
=\frac{w_2/M_2}{w_1/M_1} \\
=\frac{w_2M_1}{M_2w_1}
\end{gathered}
$

Rearrange:

$
\boxed{M_2=\frac{w_2M_1p_1^0}{w_1(p_1^0-p_1)}}
$

The masses and vapour pressures must be in consistent units.

## Derive the molar mass of a solute from elevation of boiling point.

For a dilute solution:

$
\Delta T_b=K_bm
$

For $w_2$ g solute of molar mass $M_2$ in $w_1$ g solvent:

$
\begin{gathered}
m=\frac{w_2/M_2}{w_1/1000} \\
=\frac{1000w_2}{M_2w_1}
\end{gathered}
$

Substitute into the boiling-point relation:

$
\Delta T_b=K_b\frac{1000w_2}{M_2w_1}
$

Rearrange:

$
\boxed{M_2=\frac{1000K_bw_2}{\Delta T_bw_1}}
$

Here $\Delta T_b=T_b-T_b^0$. Use the same mass unit for $w_1$ and $w_2$.

## Derive the molar mass of a solute from depression of freezing point.

For a dilute solution:

$
\Delta T_f=K_fm
$

Substitute the molality expression:

$
m=\frac{1000w_2}{M_2w_1}
$

$
\Delta T_f=K_f\frac{1000w_2}{M_2w_1}
$

Therefore:

$
\boxed{M_2=\frac{1000K_fw_2}{\Delta T_fw_1}}
$

Here $\Delta T_f=T_f^0-T_f$.

## Obtain the molar mass of a solute from osmotic pressure.

For a dilute solution:

$
\Pi=CRT
$

Since $C=n_2/V$:

$
\Pi=\frac{n_2RT}{V}
$

For $w_2$ g solute, $n_2=w_2/M_2$:

$
\Pi=\frac{w_2RT}{M_2V}
$

Hence:

$
\boxed{M_2=\frac{w_2RT}{\Pi V}}
$

**Unit condition:** $T$ must be in K; use the volume and pressure units compatible with the selected gas constant $R$.

For the thistle-funnel setup, the hydrostatic pressure difference is:

$
\boxed{\Pi=h\rho g}
$

## State the NCERT relations for the ebullioscopic and cryoscopic constants.

For a solvent of molar mass $M_1$:

$
\boxed{K_f=\frac{RM_1T_f^2}{1000\,\Delta_{\mathrm{fus}}H}}
$

$
\boxed{K_b=\frac{RM_1T_b^2}{1000\,\Delta_{\mathrm{vap}}H}}
$

- $T_f,T_b$: freezing and boiling temperatures of pure solvent in K.
- $\Delta_{\mathrm{fus}}H,\Delta_{\mathrm{vap}}H$: molar enthalpies of fusion and vaporisation.
- $R$: gas constant; use consistent units with the factor 1000 and the molar-mass convention.

## Derive the van't Hoff factor for association into a dimer.

Consider:

$
\ce{2A <=> A2}
$

Start with 1 mol of A. Let the degree of association be $\alpha$.

- Unassociated A remaining: $1-\alpha$ mol.
- Dimer formed: $\alpha/2$ mol.

Total moles of particles after association:

$
\begin{gathered}
n_{\mathrm{particles}}=1-\alpha+\frac{\alpha}{2} \\
=1-\frac{\alpha}{2}
\end{gathered}
$

Initial moles of particles = 1. Therefore:

$
\begin{gathered}
\boxed{i=1-\frac{\alpha}{2}} \\
\qquad \\
\boxed{\alpha=2(1-i)}
\end{gathered}
$

Association reduces particle count, so $i<1$.

## Derive the van't Hoff factor for dissociation into two ions.

Consider:

$
\ce{AB <=> A+ + B-}
$

Start with 1 mol AB and degree of dissociation $\alpha$.

- Undissociated AB: $1-\alpha$ mol.
- A⁺ formed: $\alpha$ mol.
- B⁻ formed: $\alpha$ mol.

Total particles:

$
n_{\mathrm{particles}}=(1-\alpha)+\alpha+\alpha=1+\alpha
$

Initial particles = 1. Hence:

$
\begin{gathered}
\boxed{i=1+\alpha} \\
\qquad \\
\boxed{\alpha=i-1}
\end{gathered}
$

Dissociation increases particle count, so $i>1$.

## Obtain the general van't Hoff relation for dissociation into $\nu$ particles.

For one formula unit that produces $\nu$ particles, let degree of dissociation be $\alpha$.

- Undissociated units: $1-\alpha$.
- Dissociated particles: $\nu\alpha$.

Total particles:

$
i=(1-\alpha)+\nu\alpha
$

$
\begin{gathered}
\boxed{i=1+(\nu-1)\alpha} \\
\qquad \\
\boxed{\alpha=\frac{i-1}{\nu-1}}
\end{gathered}
$

For $\ce{AB <=> A+ + B-}$, $\nu=2$, giving $i=1+\alpha$.

## Write the colligative-property equations after accounting for association or dissociation.

The van't Hoff factor corrects the effective number of solute particles. Multiply each ordinary dilute-solution relation by $i$:

$
\boxed{\frac{p_1^0-p_1}{p_1^0}=i\frac{n_2}{n_1}}
$

$
\begin{gathered}
\boxed{\Delta T_b=iK_bm} \\
\qquad \\
\boxed{\Delta T_f=iK_fm}
\end{gathered}
$

$
\boxed{\Pi=i\frac{n_2RT}{V}}
$

Check: $i=1$ → no abnormality; $i<1$ → association; $i>1$ → dissociation.
