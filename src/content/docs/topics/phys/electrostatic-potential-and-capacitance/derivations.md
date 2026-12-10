---
title: "Electrostatic Potential and Capacitance — Derivations"
description: "NCERT derivations and standard capacitor results for Class XII Physics"
sidebar:
  label: "Derivations"
  order: 3
---

# Electrostatic Potential and Capacitance — Derivations

<small>For CHSE theory answers, note that the rationalised syllabus asks for capacitor energy formulae only and excludes their derivation. The derivations here are retained for NCERT/JEE/NEET understanding.</small>

## Obtain the potential due to a point charge.

For a source charge $q$, the radial electric field is $E= kq/r^2$. Potential at distance $r$, taking $V(\infty)=0$:

$
\begin{aligned}
V(r)-V(\infty)
&=-\int_\infty^r\vec E\cdot d\vec l\\
&=-\int_\infty^r\frac{kq}{r'^2}\,dr'\\
&=\left[\frac{kq}{r'}\right]_\infty^r\\
&=\frac{kq}{r}
\end{aligned}
$

Therefore:

$
\boxed{V=\frac{1}{4\pi\varepsilon_0}\frac qr}
$

## Obtain the capacitance of a parallel-plate capacitor.

For large parallel plates of area $A$, carrying charges $+Q$ and $-Q$, neglect edge effects. Surface charge density is $\sigma=Q/A$. The field between the plates is $E=\sigma/\varepsilon_0$.

Potential difference magnitude:

$
V=Ed=\frac{Qd}{\varepsilon_0A}
$

Therefore:

$
\boxed{C=\frac QV=\frac{\varepsilon_0A}{d}}
$

## Obtain the capacitance when the gap is completely filled by a dielectric.

For a dielectric of relative permittivity $K$, the capacitance is increased by a factor $K$:

$
\boxed{C=K\frac{\varepsilon_0A}{d}=KC_0}
$

## Obtain the equivalent capacitance for two capacitors in series.

In series, each capacitor carries the same magnitude of charge $Q$. Total potential difference:

$
V=V_1+V_2=\frac Q{C_1}+\frac Q{C_2}
$

Since $V=Q/C_{\mathrm{eq}}$:

$
\frac Q{C_{\mathrm{eq}}}=Q\left(\frac1{C_1}+\frac1{C_2}\right)
$

Thus:

$
\boxed{\frac1{C_{\mathrm{eq}}}=\frac1{C_1}+\frac1{C_2}}
$

## Obtain the equivalent capacitance for capacitors in parallel.

In parallel, each capacitor has the same potential difference $V$. Total charge is the sum:

$
Q=Q_1+Q_2=C_1V+C_2V
$

Since $Q=C_{\mathrm{eq}}V$:

$
\boxed{C_{\mathrm{eq}}=C_1+C_2}
$

## Obtain the three equivalent forms of capacitor energy.

The incremental work to move charge $dq$ onto a capacitor at potential $V=q/C$ is $dU=V\,dq$.

$
\begin{aligned}
U&=\int_0^Q\frac qC\,dq\\
&=\frac{Q^2}{2C}
\end{aligned}
$

Using $Q=CV$:

$
\boxed{U=\frac12QV=\frac12CV^2=\frac{Q^2}{2C}}
$

**CHSE note:** learn the three formulae for the Board syllabus; this derivation is not prescribed in the rationalised theory outline.

