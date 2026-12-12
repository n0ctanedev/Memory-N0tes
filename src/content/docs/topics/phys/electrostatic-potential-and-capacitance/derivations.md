---
title: "Electrostatic Potential and Capacitance — Derivations"
description: "Step-by-step derivations of electric potential, parallel-plate capacitance, capacitor combinations and stored energy."
sidebar:
  label: "Derivations"
  order: 4
---

# Electrostatic Potential and Capacitance — Derivations

**CHSE reminder:** the rationalised Board outline includes the formulae for energy stored in a capacitor but does not require the energy derivation. The derivation below is retained for NCERT/JEE/NEET understanding.

## Potential due to a point charge

For a point charge $q$, the electric field at radial distance $r'$ is $E_r= kq/r'^2$. Taking $V(\infty)=0$, the potential at distance $r$ is

$
\begin{aligned}
V(r)-V(\infty)
&=-\int_\infty^r\vec E\cdot d\vec l\\
&=-\int_\infty^r\frac{kq}{r'^2}\,dr'\\
&=\left[\frac{kq}{r'}\right]_\infty^r\\
&=\frac{kq}{r}
\end{aligned}
$

Therefore,

$
\boxed{V=\frac{1}{4\pi\varepsilon_0}\frac qr}
$

The sign of $V$ is the sign of $q$.

## Potential difference in a uniform electric field

Let a positive test charge move through displacement $d$ parallel to a uniform field $\vec E$. The work done by the field is $W_{\mathrm{field}}=qEd$. Potential difference is negative work per unit charge:

$
V_B-V_A=-\frac{W_{\mathrm{field}}}{q}
$

Hence,

$
\boxed{V_B-V_A=-Ed}
$

For displacement at angle $\theta$ to the field, replace $d$ by the component $d\cos\theta$.

## Potential on the axial line of a short dipole

Let the dipole charges $+q$ and $-q$ be at distances $a$ on either side of the centre. At an external axial point on the positive side, with $r>a$:

$
\begin{aligned}
V
&=k\left(\frac{q}{r-a}-\frac{q}{r+a}\right)\\
&=kq\frac{(r+a)-(r-a)}{r^2-a^2}\\
&=\frac{2kqa}{r^2-a^2}\\
&=\frac{kp}{r^2-a^2}
\end{aligned}
$

For a short dipole, $r\gg a$, so $r^2-a^2\approx r^2$:

$
\boxed{V_{\mathrm{axial}}\approx\frac{kp}{r^2}}
$

On the negative axial side the potential has the opposite sign.

## Potential of a uniformly charged thin spherical shell

For $r>R$, the field is $E=kQ/r^2$. Taking zero at infinity:

$
\begin{aligned}
V(r)&=-\int_\infty^r\frac{kQ}{r'^2}\,dr'\\
&=\frac{kQ}{r}
\end{aligned}
$

Inside the shell, the electric field is zero. Thus the potential is constant and equals the surface value $kQ/R$:

$
\boxed{
V=
\begin{cases}
kQ/R,&r\le R\\
kQ/r,&r>R
\end{cases}
}
$

## Capacitance of a parallel-plate capacitor

For large parallel plates of area $A$, separated by $d$ in vacuum, the magnitude of the field between them is $E=\sigma/\varepsilon_0$. If the plates carry charges $\pm Q$, then $\sigma=Q/A$.

The potential difference magnitude is

$
V=Ed=\frac{Qd}{\varepsilon_0A}
$

Since $C=Q/V$:

$
\boxed{C_0=\frac{\varepsilon_0A}{d}}
$

The result neglects fringing at the plate edges.

## Capacitance with a completely filling dielectric

A dielectric with relative permittivity $K$ increases capacitance by factor $K$ when it fills the entire gap:

$
\boxed{C=K C_0=K\frac{\varepsilon_0A}{d}}
$

## Equivalent capacitance in series

For two capacitors in series, the same magnitude of charge $Q$ appears on each. Their potential differences add:

$
\begin{aligned}
V&=V_1+V_2\\
&=\frac Q{C_1}+\frac Q{C_2}\\
&=\frac Q{C_{\mathrm{eq}}}
\end{aligned}
$

Cancel $Q$:

$
\boxed{\frac1{C_{\mathrm{eq}}}=\frac1{C_1}+\frac1{C_2}}
$

For $n$ capacitors, add all reciprocal capacitances.

## Equivalent capacitance in parallel

Each parallel capacitor has the same potential difference $V$. Their charges add:

$
\begin{aligned}
Q&=Q_1+Q_2\\
&=C_1V+C_2V\\
&=C_{\mathrm{eq}}V
\end{aligned}
$

Therefore,

$
\boxed{C_{\mathrm{eq}}=C_1+C_2}
$

## Energy stored in a capacitor — extended derivation

This derivation is for NCERT/entrance understanding; it is **not required by the rationalised CHSE theory outline**.

When a small charge $dq$ is transferred to an initially uncharged capacitor, the potential difference at that instant is $V=q/C$. The incremental work is $dU=V\,dq$.

$
\begin{aligned}
U&=\int_0^Q\frac qC\,dq\\
&=\frac1C\left[\frac{q^2}{2}\right]_0^Q\\
&=\frac{Q^2}{2C}
\end{aligned}
$

Using $Q=CV$ gives the equivalent forms:

$
\boxed{U=\frac{Q^2}{2C}=\frac12QV=\frac12CV^2}
$
