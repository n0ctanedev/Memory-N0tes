---
title: "Electric Charges and Fields"
description: "NCERT Class XII Physics — charge, Coulomb force, electric field, dipoles, flux and Gauss's law"
sidebar:
  label: "Overview"
  order: 1
tags:
  - "Electric charges"
  - "Properties of electric charge"
  - "Conservation of charge"
  - "Quantisation of charge"
  - "Coulomb's law"
  - "Electric force"
  - "Electric field"
  - "Electric field intensity"
  - "Superposition principle"
  - "Electric field lines"
  - "Electric dipole"
  - "Dipole moment"
  - "Electric flux"
  - "Gauss's law"
  - "Gaussian surfaces"
  - "Standard Gauss-law results"

---

# Chapter map

- [Electric charge and its properties](#electric-charge-and-its-properties)
- [Coulomb's law](#coulombs-law)
- [Electric field and superposition](#electric-field-and-superposition)
- [Electric field lines](#electric-field-lines)
- [Electric dipole](#electric-dipole)
- [Electric flux and Gauss's law](#electric-flux-and-gausss-law)
- [Standard Gauss-law results](#standard-gauss-law-results)
- [Rapid revision](#rapid-revision)

# Electric Charges and Fields

<small>Primary source: NCERT Class XII Physics, Part I, Chapter 1, 2026–27 reprint. The board-scope note follows the CHSE Odisha rationalised Physics syllabus (2024).</small>

## Electric charge and its properties

- Two kinds: positive and negative. Like charges repel; unlike charges attract.
- **Additivity:** total charge is the algebraic sum of individual charges.
- **Conservation:** charge of an isolated system remains constant; charge transfers between bodies, it is not created or destroyed in ordinary charging.
- **Quantisation:** charge on a body is an integral multiple of elementary charge.

$
q=ne,\qquad e=1.602\times10^{-19}\ \mathrm C,\qquad n\in\mathbb Z
$

- Electron: $-e$; proton: $+e$; neutron: zero.
- SI unit: coulomb (C). One coulomb corresponds to approximately $6.24\times10^{18}$ elementary charges.
- **Conductors:** charges move freely through the material (e.g. metals). **Insulators:** charges are not free to move through the material (e.g. glass, rubber).
- Charging by friction, contact and induction redistributes electrons; an isolated system's net charge is conserved.

## Coulomb's law

For two stationary point charges separated by distance $r$ in vacuum:

$
F=\frac{1}{4\pi\varepsilon_0}\frac{|q_1q_2|}{r^2}=k\frac{|q_1q_2|}{r^2}
$

- $k=(4\pi\varepsilon_0)^{-1}\approx 8.99\times10^9\ \mathrm{N\,m^2\,C^{-2}}$.
- Force acts along the line joining the charges; like charges repel, unlike charges attract.
- In a uniform medium of relative permittivity $K$, $F_{\mathrm{medium}}=F_{\mathrm{vacuum}}/K$.
- Point-charge model requires charge dimensions to be negligible compared with their separation.
- Coulomb force is an inverse-square central force.

Vector form (position vector from $q_1$ to $q_2$ is $\vec r_{12}$):

$
\vec F_{12}=\frac{1}{4\pi\varepsilon_0}\frac{q_1q_2}{r_{12}^{3}}\vec r_{12}
$

## Electric field and superposition

- Electric field at a point: force on a small positive test charge divided by that charge.

$
\vec E=\lim_{q_0\to0}\frac{\vec F}{q_0}
$

- SI unit: $\mathrm{N\,C^{-1}}$ or $\mathrm{V\,m^{-1}}$.
- Field of a point charge $q$ at distance $r$:

$
\vec E=\frac{1}{4\pi\varepsilon_0}\frac{q}{r^2}\hat r
$

- Direction: away from a positive source; towards a negative source.
- **Superposition:** total field is the vector sum of fields due to each source charge.

$
\vec E_{\mathrm{net}}=\sum_i\vec E_i
$

For a continuous charge distribution, use the contribution of each small charge element and integrate:

$
\vec E=\frac{1}{4\pi\varepsilon_0}\int\frac{\hat r}{r^2}\,dq
$

Charge-density notation: linear $\lambda=dq/dl$, surface $\sigma=dq/dA$, volume $\rho=dq/dV$.

## Electric field lines

![Schematic electric field lines for an isolated positive charge, an isolated negative charge and an electric dipole; arrows show the field direction from positive to negative charge.](./assets/field-lines.svg)

- Tangent at any point gives the direction of $\vec E$.
- Lines start on positive charge and end on negative charge (or at infinity).
- Closer lines represent a stronger field; line density is proportional to field magnitude.
- Two field lines never intersect.
- In electrostatics, field lines do not form closed loops.
- Lines meet a conductor's surface normally in electrostatic equilibrium.

## Electric dipole

Two equal and opposite charges $+q$ and $-q$, separated by distance $2a$.

$
\vec p=q(2\vec a),\qquad p=2aq
$

- Direction of $\vec p$: from negative to positive charge.
- SI unit: $\mathrm{C\,m}$.
- Dipole field at a distant point ($r\gg a$):
  - Axial: $E_{\mathrm{axial}}\approx 2kp/r^3$, along $\vec p$ on the positive axial side.
  - Equatorial: $E_{\mathrm{equatorial}}\approx kp/r^3$, opposite to $\vec p$.
- Exact magnitudes on the axis and equatorial line:

$
\begin{gathered}
E_{\mathrm{axial}}=\frac{1}{4\pi\varepsilon_0}\frac{2pr}{(r^2-a^2)^2}, \\
\qquad \\
E_{\mathrm{equatorial}}=\frac{1}{4\pi\varepsilon_0}\frac{p}{(r^2+a^2)^{3/2}}
\end{gathered}
$

- Torque in a uniform field:

$
\vec\tau=\vec p\times\vec E,\qquad \tau=pE\sin\theta
$

- Potential energy in a uniform field: $U=-\vec p\cdot\vec E$.
- Net force on an ideal dipole in a **uniform** field is zero; torque may be non-zero.

## Electric flux and Gauss's law

Electric flux through a flat surface in a uniform field:

$
\Phi_E=\vec E\cdot\vec A=EA\cos\theta
$

- $\vec A$ is normal to the surface; $\theta$ is the angle between $\vec E$ and the outward normal.
- For a closed surface, outward area elements are used; unit: $\mathrm{N\,m^2\,C^{-1}}$.
- Flux is a scalar; it can be positive, negative or zero.

**Gauss's law:** total electric flux through any closed surface equals the enclosed charge divided by $\varepsilon_0$.

$
\oint_S\vec E\cdot d\vec A=\frac{q_{\mathrm{enclosed}}}{\varepsilon_0}
$

![Gaussian surfaces matched to an infinite line charge, an infinite plane sheet and a spherically symmetric charge distribution.](./assets/gaussian-surfaces.svg)

## Standard Gauss-law results

Use only when the geometry has the required symmetry.

| Charge distribution | Field magnitude |
|---|---|
| Infinitely long straight line, distance $r$ | $E=\dfrac{|\lambda|}{2\pi\varepsilon_0r}$ |
| Infinite non-conducting plane sheet, either side | $E=\dfrac{|\sigma|}{2\varepsilon_0}$ |
| Thin uniformly charged spherical shell, $r<R$ | $E=0$ |
| Thin uniformly charged spherical shell, $r>R$ | $E=k|Q|/r^2$ |

For a charged conductor in electrostatic equilibrium: field inside the conducting material is zero; excess charge lies on its surface. Do not use the infinite-sheet result as the field immediately outside a conducting surface without accounting for the conductor's two-sided boundary condition.

## CHSE Odisha board-scope boundary

The rationalised CHSE Physics syllabus lists for this chapter: electric charges, conservation of charge, Coulomb's law between two point charges, electric-field intensity, field due to a point charge and electric field lines. It does **not** list the full NCERT treatment of dipoles, flux, Gauss's law and its applications as current theory-board content. Those remain in the NCERT revision notes and may be useful for JEE/NEET, but they are not labelled compulsory CHSE board questions here.

## Rapid revision

| Remember | Result |
|---|---|
| Quantised charge | $q=ne$ |
| Coulomb force | $F=k|q_1q_2|/r^2$ |
| Point-charge field | $\vec E=kq\hat r/r^2$ |
| Superposition | $\vec E_{\rm net}=\sum_i\vec E_i$ |
| Dipole moment | $\vec p=q(2\vec a)$, from $-q$ to $+q$ |
| Dipole torque | $\vec\tau=\vec p\times\vec E$ |
| Flux | $\Phi_E=EA\cos\theta$ |
| Gauss | $\oint\vec E\cdot d\vec A=q_{\rm enc}/\varepsilon_0$ |

