---
title: "Electrostatic Potential and Capacitance — Formula Sheet"
description: "Conditions and final results for electrostatic potential, potential energy, capacitance and capacitor combinations."
sidebar:
  label: "Formula Sheet"
  order: 3
tags:
  - "Electrostatic potential"
  - "Potential difference"
  - "Point-charge potential"
  - "Dipole potential"
  - "Shell potential"
  - "Potential energy"
  - "Dipole potential energy"
  - "Capacitance"
  - "Parallel-plate capacitor"
  - "Dielectric-filled capacitor"
  - "Layered dielectric"
  - "Series capacitors"
  - "Parallel capacitors"
  - "Capacitor energy"
  - "Energy density"
---

# Electrostatic Potential and Capacitance — Formula Sheet

Use SI units unless stated otherwise. Each boxed expression is a final result; definitions, sign conventions and conditions are kept outside the boxes. CHSE requires capacitor energy formulae, not their derivation.

## Potential and potential difference

With zero potential at infinity, work done by an external agent per unit positive test charge:

<!-- formula-result -->
$
\boxed{V=\frac{W_{\mathrm{ext}}}{q_0}}
$

Potential difference between A and B:

<!-- formula-result -->
$
\boxed{V_B-V_A=-\int_A^B\vec E\cdot d\vec l}
$

One-dimensional field-potential relation:

<!-- formula-result -->
$
\boxed{E_x=-\frac{dV}{dx}}
$

Potential due to a point charge $q$ at distance $r$:

<!-- formula-result -->
$
\boxed{V=k\frac qr}
$

For a set of point charges, $r_i$ is the distance from the i-th charge:

<!-- formula-result -->
$
\boxed{V=\sum_i k\frac{q_i}{r_i}}
$

Short dipole, distant point ($r\gg a$), angle $\theta$ from $\vec p$:

<!-- formula-result -->
$
\boxed{V=k\frac{p\cos\theta}{r^2}}
$

Potential of a thin uniformly charged spherical shell of radius $R$ and total charge $Q$:

<!-- formula-result -->
$
\boxed{
V=
\begin{cases}
kQ/R,&r\le R\\
kQ/r,&r>R
\end{cases}
}
$

## Potential energy

Charge $q$ at potential $V$:

<!-- formula-result -->
$
\boxed{U=qV}
$

Two point charges $q_1$ and $q_2$ separated by $r$:

<!-- formula-result -->
$
\boxed{U=k\frac{q_1q_2}{r}}
$

Dipole of moment $p$ in a uniform field $E$, at angle $\theta$:

<!-- formula-result -->
$
\boxed{U=-pE\cos\theta}
$

## Capacitance

Definition:

<!-- formula-result -->
$
\boxed{C=\frac QV}
$

Large parallel plates, vacuum between plates, fringing neglected:

<!-- formula-result -->
$
\boxed{C_0=\frac{\varepsilon_0A}{d}}
$

Completely filled by a dielectric of relative permittivity $K$:

<!-- formula-result -->
$
\boxed{C=K\frac{\varepsilon_0A}{d}=KC_0}
$

Isolated conducting sphere of radius $R$:

<!-- formula-result -->
$
\boxed{C=4\pi\varepsilon_0R}
$

## Layered dielectric

For dielectric thickness $d_1$, air thickness $d_2$ and full plate area $A$:

<!-- formula-result -->
$
\boxed{\frac1{C_{\mathrm{eq}}}=\frac{d_1}{K\varepsilon_0A}+\frac{d_2}{\varepsilon_0A}}
$

For the dielectric filling half the separation:

<!-- formula-result -->
$
\boxed{C_{\mathrm{eq}}=\frac{2K}{K+1}C_0}
$

## Capacitor combinations

Series combination:

<!-- formula-result -->
$
\boxed{\frac1{C_{\mathrm{eq}}}=\sum_i\frac1{C_i}}
$

Two capacitors in series:

<!-- formula-result -->
$
\boxed{C_{\mathrm{eq}}=\frac{C_1C_2}{C_1+C_2}}
$

Parallel combination:

<!-- formula-result -->
$
\boxed{C_{\mathrm{eq}}=\sum_i C_i}
$

## Stored energy and energy density

For any ideal linear capacitor:

<!-- formula-result -->
$
\boxed{U=\frac12QV=\frac12CV^2=\frac{Q^2}{2C}}
$

For a linear dielectric medium:

<!-- formula-result -->
$
\boxed{u=\frac12\varepsilon E^2}
$

In vacuum, put $\varepsilon=\varepsilon_0$. With the battery connected, $V$ stays fixed; when disconnected, $Q$ stays fixed.
