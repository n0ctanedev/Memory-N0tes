---
title: "Electric Charges and Fields — Derivations"
description: "Reproducible derivations for electric-dipole fields, dipole torque and Gauss-law applications."
sidebar:
  label: "Derivations"
  order: 3
---

# Electric Charges and Fields — Derivations

The rationalised CHSE theory outline does not list the dipole-field or Gauss-law derivations in this chapter. They are included here for NCERT continuity and JEE/NEET preparation. Use the CHSE scope note on the overview page when planning board answers.

## Field on the axial line of a short dipole

Place $+q$ and $-q$ at $x=+a$ and $x=-a$, respectively. Let P lie on the positive axial side at coordinate $r$, where $r>a$. The fields due to the two charges are along opposite directions.

$
\begin{aligned}
E_{\mathrm{axial}}
&=kq\left[\frac{1}{(r-a)^2}-\frac{1}{(r+a)^2}\right]\\
&=kq\frac{(r+a)^2-(r-a)^2}{(r^2-a^2)^2}\\
&=kq\frac{4ar}{(r^2-a^2)^2}\\
&=k\frac{2pr}{(r^2-a^2)^2}
\end{aligned}
$

For a short dipole, $r\gg a$, so $(r^2-a^2)^2\approx r^4$.

$
\boxed{E_{\mathrm{axial}}\approx\frac{2kp}{r^3}}
$

The field on the positive axial side points along the dipole moment.

## Field on the equatorial line of a short dipole

Let P lie on the perpendicular bisector at distance $r$ from the dipole centre. Its distance from either charge is $\sqrt{r^2+a^2}$. The components perpendicular to the dipole axis cancel; the components parallel to the axis add, opposite to $\vec p$.

$
\begin{aligned}
E_{\mathrm{equatorial}}
&=2\left(\frac{kq}{r^2+a^2}\right)
\frac{a}{\sqrt{r^2+a^2}}\\
&=\frac{2kqa}{(r^2+a^2)^{3/2}}\\
&=\frac{kp}{(r^2+a^2)^{3/2}}
\end{aligned}
$

For $r\gg a$:

$
\boxed{E_{\mathrm{equatorial}}\approx\frac{kp}{r^3}}
$

Its direction is opposite to $\vec p$.

## Torque on an electric dipole in a uniform field

A dipole with charges $+q$ and $-q$ separated by $2a$ is placed in a uniform field $\vec E$ at angle $\theta$ to $\vec p$. Each charge experiences a force of magnitude $qE$ in opposite directions. The resultant force is zero, but the perpendicular separation of the lines of action is $2a\sin\theta$.

$
\begin{aligned}
\tau&=qE(2a\sin\theta)\\
&=(2aq)E\sin\theta\\
&=pE\sin\theta
\end{aligned}
$

Using the right-hand rule:

$
\boxed{\vec\tau=\vec p\times\vec E}
$

## Field due to an infinitely long straight line of charge

Take a coaxial cylindrical Gaussian surface of radius $r$ and length $l$ around a line charge of uniform density $\lambda$. By cylindrical symmetry, the electric field is radial and has constant magnitude on the curved surface. The flux through both end faces is zero.

$
\begin{aligned}
\Phi_E&=E(2\pi rl)\\
q_{\mathrm{enc}}&=\lambda l\\
E(2\pi rl)&=\frac{\lambda l}{\varepsilon_0}
\end{aligned}
$

Therefore, the magnitude is

$
\boxed{E=\frac{|\lambda|}{2\pi\varepsilon_0r}}
$

## Field due to an infinite plane sheet

Use a pillbox Gaussian surface of cross-sectional area $A$ crossing an infinite non-conducting sheet. The field is perpendicular to the sheet and has equal magnitude on both sides. The curved surface contributes zero flux.

$
\begin{aligned}
\Phi_E&=EA+EA=2EA\\
q_{\mathrm{enc}}&=\sigma A\\
2EA&=\frac{\sigma A}{\varepsilon_0}
\end{aligned}
$

Hence,

$
\boxed{E=\frac{|\sigma|}{2\varepsilon_0}}
$

Do not confuse this result with the field immediately outside a conducting surface, where the boundary condition gives $E=\sigma/\varepsilon_0$ in vacuum.

## Field of a uniformly charged thin spherical shell

For a concentric Gaussian sphere of radius $r<R$, the enclosed charge is zero. Spherical symmetry makes the field magnitude constant on the Gaussian surface.

$
E(4\pi r^2)=0
$

$
\boxed{E=0\quad(r<R)}
$

For $r>R$, the Gaussian sphere encloses the full charge $Q$:

$
\begin{aligned}
E(4\pi r^2)&=\frac{Q}{\varepsilon_0}\\
E&=\frac{1}{4\pi\varepsilon_0}\frac{|Q|}{r^2}
\end{aligned}
$

$
\boxed{E=k\frac{|Q|}{r^2}\quad(r>R)}
$
