---
title: "Electrostatic Potential and Capacitance"
description: "NCERT Class XII Physics — electric potential, conductors, dielectrics and capacitors"
sidebar:
  label: "Overview"
  order: 1
tags:
  - "Electrostatic potential"
  - "Potential difference"
  - "Potential due to a point charge"
  - "Potential due to charge distributions"
  - "Equipotential surfaces"
  - "Electrostatic potential energy"
  - "Potential energy of a system of charges"
  - "Conductors in electrostatic equilibrium"
  - "Dielectrics"
  - "Relative permittivity"
  - "Capacitance"
  - "Parallel-plate capacitor"
  - "Capacitors in series"
  - "Capacitors in parallel"
  - "Stored energy"
  - "Energy density"
  - "Dielectric slab"
  - "Capacitor colour code"

---

# Chapter map

- [Electrostatic potential and potential difference](#electrostatic-potential-and-potential-difference)
- [Potential due to charge distributions](#potential-due-to-charge-distributions)
- [Equipotential surfaces](#equipotential-surfaces)
- [Potential energy](#potential-energy)
- [Conductors and dielectrics](#conductors-and-dielectrics)
- [Capacitance and parallel-plate capacitors](#capacitance-and-parallel-plate-capacitors)
- [Combinations and stored energy](#combinations-and-stored-energy)
- [Rapid revision](#rapid-revision)

# Electrostatic Potential and Capacitance

<small>Primary source: NCERT Class XII Physics, Part I, Chapter 2, 2026–27 reprint. CHSE board-scope statements follow the rationalised Odisha Physics syllabus.</small>

## Electrostatic potential and potential difference

- Potential at a point: work done by an external agent per unit positive test charge in bringing it from infinity to the point, with no change in kinetic energy.

$
V=\frac{W_{\mathrm{ext}}}{q_0}
$

- Potential difference $V_B-V_A$ equals negative work done by the electric field per unit positive test charge in moving from A to B.

$
V_B-V_A=-\int_A^B\vec E\cdot d\vec l
$

- Electric field points in the direction of decreasing potential.

$
\vec E=-\nabla V,\qquad E_x=-\frac{dV}{dx}
$

- SI unit: volt (V) = joule per coulomb (J C⁻¹). Potential is a scalar.

## Potential due to charge distributions

Point charge $q$ at distance $r$:

$
V=\frac{1}{4\pi\varepsilon_0}\frac{q}{r}=k\frac qr
$

For multiple point charges, add potentials algebraically:

$
V=\sum_i k\frac{q_i}{r_i}
$

For a short dipole at a distant point ($r\gg a$):

$
V=\frac{1}{4\pi\varepsilon_0}\frac{p\cos\theta}{r^2}
$

- The potential is positive/negative according to the sign of the source charge.
- For an ideal dipole, potential is zero on its equatorial plane.
- A thin spherical shell's potential is constant everywhere inside and equals its surface potential: $V=kQ/R$.

## Equipotential surfaces

- Every point on an equipotential surface has the same potential.
- Work done in moving a test charge along an equipotential surface is zero.
- Electric field is perpendicular to an equipotential surface.
- Two equipotential surfaces never intersect.
- For a point charge, equipotential surfaces are concentric spheres; in a uniform field they are parallel planes perpendicular to the field.

## Potential energy

For a charge $q$ at potential $V$:

$
U=qV
$

For two point charges separated by $r$:

$
U=k\frac{q_1q_2}{r}
$

For a system of point charges, sum the pair-interaction energies once per pair:

$
U=\sum_{i<j}k\frac{q_iq_j}{r_{ij}}
$

For a dipole in a uniform external field:

$
U=-\vec p\cdot\vec E=-pE\cos\theta
$

- Work done by an external agent in slowly assembling a configuration equals its electrostatic potential energy (with zero chosen at infinite separation).
- Like-charge pair energy is positive; unlike-charge pair energy is negative.

## Conductors and dielectrics

**Conductors in electrostatic equilibrium**
- Electric field inside the conducting material is zero.
- Excess charge resides on the outer surface of an isolated conductor.
- The conductor and its surface are equipotential.
- Field just outside a conductor is normal to the surface; for local surface charge density $\sigma$, $E=\sigma/\varepsilon_0$ in vacuum.
- Electrostatic shielding: the field in an empty cavity inside a conductor is zero when no charge is placed in the cavity and the conductor is in electrostatic equilibrium.

**Dielectrics / insulators**
- Dielectric molecules polarise in an external field; induced bound charges appear on surfaces.
- Relative permittivity $K=\varepsilon/\varepsilon_0$.
- For a completely filled parallel-plate capacitor, $C=K\varepsilon_0A/d$.
- Dielectric reduces the field inside the material compared with the applied field when the polarisation is allowed to establish.

## Capacitance and parallel-plate capacitors

Capacitance is the magnitude of charge on either plate divided by the potential difference:

$
C=\frac QV
$

- SI unit: farad (F). Capacitance depends on geometry and dielectric medium, not on the charge stored.
- Parallel plates (edge effects neglected):

$
C_0=\frac{\varepsilon_0A}{d}
$

- Fully filled by a dielectric of relative permittivity $K$:

$
C=K\frac{\varepsilon_0A}{d}=KC_0
$

- Isolated conducting sphere of radius $R$:

$
C=4\pi\varepsilon_0R
$

![Cross-section of a parallel-plate capacitor with positive and negative plates, an electric field between them, and a dielectric slab filling half the plate gap.](./assets/capacitor-dielectric.svg)

**Layered dielectric:** when two layers are stacked along the field direction, they behave as capacitors in series. For a slab of dielectric constant $K$ and thickness $d_1$ in a gap $d=d_1+d_2$:

$
\frac{1}{C_{\mathrm{eq}}}=\frac{d_1}{K\varepsilon_0A}+\frac{d_2}{\varepsilon_0A}
$

For a slab filling half the separation, $d_1=d_2=d/2$:

$
C_{\mathrm{eq}}=\frac{2K}{K+1}C_0
$

## Combinations and stored energy

**Series**
- Same charge magnitude on each capacitor.
- Potential differences add.

$
\frac{1}{C_{\mathrm{eq}}}=\sum_i\frac{1}{C_i}
$

**Parallel**
- Same potential difference across each capacitor.
- Charges add.

$
C_{\mathrm{eq}}=\sum_iC_i
$

Energy stored:

$
U=\frac12QV=\frac12CV^2=\frac{Q^2}{2C}
$

Energy density in vacuum:

$
u=\frac12\varepsilon_0E^2
$

- Battery connected: $V$ remains fixed while geometry/dielectric changes.
- Battery disconnected: $Q$ remains fixed; changing $C$ changes $V=Q/C$ and stored energy $U=Q^2/(2C)$.

## CHSE Odisha board-scope boundary

The rationalised CHSE outline includes potential and potential difference, potential due to a point charge, potential energy of two point charges and a dipole in an electric field, conductors/insulators and free/bound charges, capacitors and capacitance, series/parallel combinations, capacitor energy **formulae only (no derivation)**, and capacitor colour code. The full NCERT dipole-potential, equipotential, dielectric and extended capacitor treatment is retained for JEE/NEET understanding; do not assume every NCERT detail is a current CHSE theory-board question.

**Capacitor colour code:** the CHSE syllabus names this item, but NCERT's chapter does not provide a universal colour-band decoding table. Capacitor markings depend on component type and manufacturer; use the actual lab component's datasheet/legend rather than applying resistor colour bands blindly.

## Rapid revision

| Result | Formula |
|---|---|
| Potential | $V=W/q$ |
| Point charge | $V=kq/r$ |
| Potential difference | $V_B-V_A=-\int_A^B\vec E\cdot d\vec l$ |
| Field-potential relation | $\vec E=-\nabla V$ |
| Pair energy | $U=kq_1q_2/r$ |
| Dipole energy | $U=-pE\cos\theta$ |
| Capacitance | $C=Q/V$ |
| Parallel plate | $C_0=\varepsilon_0A/d$ |
| Dielectric-filled | $C=K\varepsilon_0A/d$ |
| Series / parallel | $1/C_s=\sum1/C_i$; $C_p=\sum C_i$ |
| Stored energy | $U=\frac12CV^2=\frac12QV=Q^2/(2C)$ |

