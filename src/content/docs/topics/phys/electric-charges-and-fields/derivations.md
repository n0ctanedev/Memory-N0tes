---
title: "Electric Charges and Fields — Derivations"
description: "NCERT derivations and standard results for Class XII electrostatics"
sidebar:
  label: "Derivations"
  order: 3
---

# Electric Charges and Fields — Derivations

<small>Board-scope warning: the current CHSE rationalised theory outline does not list the dipole-field and Gauss-law derivations below. They are retained for complete NCERT/JEE/NEET revision.</small>

## Obtain the far-field of a short electric dipole on its axial line.

Place $+q$ and $-q$ at distances $a$ on either side of the centre. At an axial point distance $r$ from the centre, with $r\gg a$:

$
\begin{aligned}
E_{\mathrm{axial}}
&=kq\left[\frac{1}{(r-a)^2}-\frac{1}{(r+a)^2}\right]\\
&=kq\frac{(r+a)^2-(r-a)^2}{(r^2-a^2)^2}\\
&=kq\frac{4ar}{(r^2-a^2)^2}\\
&=\frac{2kpr}{(r^2-a^2)^2}
\end{aligned}
$

For $r\gg a$, $(r^2-a^2)^2\approx r^4$:

$
\boxed{E_{\mathrm{axial}}\approx\frac{2kp}{r^3}}
$

Direction is along the dipole moment on the positive axial side.

## Obtain the far-field of a short electric dipole on its equatorial line.

At an equatorial point, horizontal components of the two charge fields add while vertical components cancel. The distance from either charge is $\sqrt{r^2+a^2}$.

$
\begin{aligned}
E_{\mathrm{equatorial}} \\
&=2\left(k\frac{q}{r^2+a^2}\right)\frac{a}{\sqrt{r^2+a^2}} \\
&=\frac{2kqa}{(r^2+a^2)^{3/2}}
\end{aligned}
$

Since $p=2qa$:

$
E_{\mathrm{equatorial}}=\frac{kp}{(r^2+a^2)^{3/2}}
$

For $r\gg a$:

$
\boxed{E_{\mathrm{equatorial}}\approx\frac{kp}{r^3}}
$

Its direction is opposite to $\vec p$.

## Derive the torque on an electric dipole in a uniform electric field.

The forces on $+q$ and $-q$ are equal and opposite, each of magnitude $qE$. Their net force is zero, but they form a couple.

The perpendicular separation of their lines of action is $2a\sin\theta$:

$
\begin{aligned}
\tau&=qE(2a\sin\theta)\\
&=pE\sin\theta
\end{aligned}
$

Thus:

$
\boxed{\vec\tau=\vec p\times\vec E}
$

## Apply Gauss's law to an infinite straight line of charge.

Choose a coaxial cylindrical Gaussian surface of radius $r$ and length $l$. The field is radial and constant on its curved surface; flux through the flat ends is zero.

$
\begin{aligned}
\Phi_E&=E(2\pi rl)\\
q_{\mathrm{enc}}&=\lambda l\\
E(2\pi rl)&=\frac{\lambda l}{\varepsilon_0}
\end{aligned}
$

Therefore:

$
\boxed{E=\frac{|\lambda|}{2\pi\varepsilon_0r}}
$

## Apply Gauss's law to an infinite plane sheet.

Use a pillbox Gaussian surface of cross-sectional area $A$ crossing the sheet. Equal flux leaves both flat faces; the curved surface contributes zero.

$
2EA=\frac{|\sigma|A}{\varepsilon_0}
$

Therefore:

$
\boxed{E=\frac{|\sigma|}{2\varepsilon_0}}
$

## Obtain the field of a uniformly charged thin spherical shell.

For a spherical Gaussian surface of radius $r<R$, no charge is enclosed:

$
E(4\pi r^2)=0\quad\Longrightarrow\quad\boxed{E=0}
$

For $r>R$, the surface encloses the total charge $Q$:

$
E(4\pi r^2)=\frac{Q}{\varepsilon_0}
$

Hence:

$
\boxed{E=\frac{1}{4\pi\varepsilon_0}\frac{|Q|}{r^2}}
$

