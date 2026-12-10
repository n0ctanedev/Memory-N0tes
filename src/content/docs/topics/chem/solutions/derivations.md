---
title: "Solutions — Important Derivations"
description: "NCERT-supported derivations and formula results for Class XII Chemistry: Solutions"
sidebar:
  label: "Derivations"
  order: 2
---

# Solutions · Derivations

<small>Only the mathematical steps needed to reproduce the NCERT results.</small>

## 1 · Total vapour pressure of two volatile liquids

For binary components 1 and 2, Raoult's law:

\[
p_1=x_1p_1^0,\qquad p_2=x_2p_2^0
\]

By Dalton's law:

\[
p_{\rm total}=p_1+p_2
\]

\[
=x_1p_1^0+x_2p_2^0
\]

Since \(x_1=1-x_2\),

\[
=(1-x_2)p_1^0+x_2p_2^0
\]

\[
\boxed{p_{\rm total}=p_1^0+(p_2^0-p_1^0)x_2}
\]

**Result:** total vapour pressure varies linearly with mole fraction for an ideal binary solution.

Vapour composition follows Dalton's law:

\[
p_i=y_i p_{\rm total}
\quad\Rightarrow\quad
\boxed{y_i=\frac{p_i}{p_{\rm total}}}
\]

## 2 · Relative lowering of vapour pressure

For a non-volatile solute, only solvent 1 contributes to vapour pressure.

\[
p_1=x_1p_1^0
\]

Lowering:

\[
\Delta p_1=p_1^0-p_1
=p_1^0-p_1^0x_1
\]

\[
=p_1^0(1-x_1)=p_1^0x_2
\]

Divide by \(p_1^0\):

\[
\boxed{\frac{\Delta p_1}{p_1^0}=x_2}
\]

For binary solution:

\[
\boxed{\frac{\Delta p_1}{p_1^0}
=\frac{n_2}{n_1+n_2}}
\]

For dilute solution \(n_2\ll n_1\), neglect \(n_2\) in denominator:

\[
\frac{\Delta p_1}{p_1^0}\approx\frac{n_2}{n_1}
\]

Using \(n_1=w_1/M_1\), \(n_2=w_2/M_2\):

\[
\boxed{\frac{\Delta p_1}{p_1^0}
=\frac{w_2M_1}{M_2w_1}}
\]

Hence:

\[
\boxed{M_2=\frac{w_2M_1p_1^0}{w_1(p_1^0-p_1)}}
\]

**Conditions:** non-volatile solute; dilute approximation only in the final simplified forms.

## 3 · Elevation of boiling point and molar mass

For dilute solution:

\[
\Delta T_b\propto m
\quad\Rightarrow\quad
\boxed{\Delta T_b=K_bm}
\]

For \(w_2\) g solute of molar mass \(M_2\) in \(w_1\) g solvent:

\[
m=\frac{\text{moles of solute}}{\text{kg solvent}}
=\frac{w_2/M_2}{w_1/1000}
\]

\[
m=\frac{1000w_2}{M_2w_1}
\]

Substitute:

\[
\Delta T_b
=K_b\frac{1000w_2}{M_2w_1}
\]

\[
\boxed{M_2=\frac{1000K_bw_2}{\Delta T_bw_1}}
\]

\[
\Delta T_b=T_b-T_b^0
\]

**Unit check:** \(K_b\): K kg mol⁻¹; \(\Delta T_b\): K; \(w_1,w_2\): same mass unit (commonly g).

## 4 · Depression of freezing point and molar mass

For dilute solution:

\[
\Delta T_f\propto m
\quad\Rightarrow\quad
\boxed{\Delta T_f=K_fm}
\]

Use:

\[
m=\frac{w_2/M_2}{w_1/1000}
=\frac{1000w_2}{M_2w_1}
\]

Then:

\[
\Delta T_f
=K_f\frac{1000w_2}{M_2w_1}
\]

\[
\boxed{M_2=\frac{1000K_fw_2}{\Delta T_fw_1}}
\]

\[
\Delta T_f=T_f^0-T_f
\]

## 5 · Relations for \(K_f\) and \(K_b\)

NCERT expressions:

\[
\boxed{K_f=\frac{R\,M_1T_f^2}{1000\,\Delta_{\rm fus}H}}
\]

\[
\boxed{K_b=\frac{R\,M_1T_b^2}{1000\,\Delta_{\rm vap}H}}
\]

- \(M_1\): molar mass of solvent.
- \(T_f,T_b\): freezing / boiling point of pure solvent in K.
- \(\Delta_{\rm fus}H,\Delta_{\rm vap}H\): enthalpies of fusion / vaporisation.
- \(R\): gas constant.

## 6 · Osmotic pressure and molar mass

For dilute solution, experimentally:

\[
\Pi\propto C
\quad\Rightarrow\quad
\boxed{\Pi=CRT}
\]

Since \(C=n_2/V\):

\[
\Pi=\frac{n_2}{V}RT
\]

For \(w_2\) g solute of molar mass \(M_2\), \(n_2=w_2/M_2\):

\[
\Pi=\frac{w_2RT}{M_2V}
\]

\[
\boxed{M_2=\frac{w_2RT}{\Pi V}}
\]

**Symbols / units:** \(V\) in L when \(R\) is in L bar mol⁻¹ K⁻¹; \(T\) in K; \(\Pi\) in the pressure unit matching \(R\).

Hydrostatic form for the thistle-funnel arrangement:

\[
\boxed{\Pi=h\rho g}
\]

## 7 · van't Hoff factor: particle counting

\[
\boxed{i=
\frac{\text{observed colligative property}}
{\text{calculated colligative property}}
=\frac{\text{normal molar mass}}{\text{abnormal molar mass}}}
\]

### Association into a dimer

\[
2A\rightleftharpoons A_2
\]

Start with 1 mol A; degree of association \(=\alpha\).

\[
n(A)=1-\alpha,\qquad n(A_2)=\frac{\alpha}{2}
\]

Total particles:

\[
i=1-\alpha+\frac{\alpha}{2}
=1-\frac{\alpha}{2}
\]

\[
\boxed{\alpha=2(1-i)}
\]

Association ⇒ fewer particles ⇒ \(i<1\).

### Dissociation into two ions

\[
AB\rightleftharpoons A^++B^-
\]

Start with 1 mol AB; degree of dissociation \(=\alpha\).

\[
n(AB)=1-\alpha,\quad n(A^+)=\alpha,\quad n(B^-)=\alpha
\]

Total particles:

\[
i=1-\alpha+\alpha+\alpha=1+\alpha
\]

\[
\boxed{\alpha=i-1}
\]

Dissociation ⇒ more particles ⇒ \(i>1\).

## 8 · Colligative equations after association / dissociation

The van't Hoff factor multiplies each ordinary colligative expression:

\[
\boxed{\frac{p_1^0-p_1}{p_1^0}=i\frac{n_2}{n_1}}
\]

\[
\boxed{\Delta T_b=iK_bm}
\qquad
\boxed{\Delta T_f=iK_fm}
\]

\[
\boxed{\Pi=i\frac{n_2RT}{V}}
\]

**Fast check:** \(i=1\) → ordinary formula; \(i<1\) → association; \(i>1\) → dissociation.
