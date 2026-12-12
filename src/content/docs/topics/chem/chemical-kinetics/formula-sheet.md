---
title: "Chemical Kinetics — Formula Sheet"
description: "Reaction-rate, rate-law, zero- and first-order, half-life and Arrhenius reference relations."
sidebar:
  label: "Formula Sheet"
  order: 2
tags:
  - "Chemical kinetics"
  - "Reaction rate"
  - "Rate law"
  - "Order of reaction"
  - "Rate constant units"
  - "Zero-order reaction"
  - "First-order reaction"
  - "Half-life"
  - "Arrhenius equation"
  - "Activation energy"
  - "Pseudo-first-order reaction"
---

# Chemical Kinetics · Formula Sheet

Use concentration in $\mathrm{mol\,L^{-1}}$, time in a consistent unit and temperature in kelvin. The CHSE integrated forms below are limited to zero- and first-order reactions.

## Reaction rate

For $aA+bB\rightarrow cC+dD$:

<!-- formula-result -->
$
\boxed{
\begin{aligned}
r&=-\frac{1}{a}\frac{d[A]}{dt}\\
&=-\frac{1}{b}\frac{d[B]}{dt}\\
&=\frac{1}{c}\frac{d[C]}{dt}\\
&=\frac{1}{d}\frac{d[D]}{dt}
\end{aligned}
}
$

Average disappearance rate of A:

<!-- formula-result -->
$
\boxed{r_{\mathrm{avg},A}=-\frac{1}{a}\frac{\Delta[A]}{\Delta t}}
$

## Rate law and order

For an experimentally determined law $r=k[A]^m[B]^n$:

<!-- formula-result -->
$
\boxed{\text{Overall order}=m+n}
$

For overall order $n$:

<!-- formula-result -->
$
\boxed{[k]=(\mathrm{mol\,L^{-1}})^{1-n}\,\mathrm{time^{-1}}}
$

| Order | Unit of $k$ when time is s |
|---:|---|
| Zero | $\mathrm{mol\,L^{-1}\,s^{-1}}$ |
| First | $\mathrm{s^{-1}}$ |
| Second | $\mathrm{L\,mol^{-1}\,s^{-1}}$ |
| Third | $\mathrm{L^2\,mol^{-2}\,s^{-1}}$ |

## Zero-order reaction

<!-- formula-result -->
$
\boxed{[A]_t=[A]_0-kt}
$

<!-- formula-result -->
$
\boxed{k=\frac{[A]_0-[A]_t}{t}}
$

<!-- formula-result -->
$
\boxed{t_{1/2}=\frac{[A]_0}{2k}}
$

## First-order reaction

<!-- formula-result -->
$
\boxed{\ln\frac{[A]_0}{[A]_t}=kt}
$

<!-- formula-result -->
$
\boxed{k=\frac{2.303}{t}\log_{10}\frac{[A]_0}{[A]_t}}
$

<!-- formula-result -->
$
\boxed{t_{1/2}=\frac{0.693}{k}}
$

For a first-order plot, slope of $\ln[A]$ vs $t$ is $-k$; slope of $\log_{10}[A]$ vs $t$ is $-k/2.303$.

## Pseudo-first-order reaction

When reactant B is in large excess and its concentration is effectively constant:

<!-- formula-result -->
$
\boxed{k_{\mathrm{obs}}=k[B]^n}
$

The observed rate law then depends only on the concentration of the reactant whose concentration changes appreciably.

## Arrhenius equation

<!-- formula-result -->
$
\boxed{k=Ae^{-E_a/(RT)}}
$

<!-- formula-result -->
$
\boxed{\ln k=\ln A-\frac{E_a}{RT}}
$

<!-- formula-result -->
$
\boxed{\log_{10}k=\log_{10}A-\frac{E_a}{2.303RT}}
$

<!-- formula-result -->
$
\boxed{\ln\frac{k_2}{k_1}=\frac{E_a}{R}\left(\frac{1}{T_1}-\frac{1}{T_2}\right)}
$

For the plot of $\ln k$ against $1/T$:

<!-- formula-result -->
$
\boxed{\text{slope}=-\frac{E_a}{R}}
$

Use $R=8.314\ \mathrm{J\,mol^{-1}\,K^{-1}}$ when $E_a$ is in joules per mole, or use a consistent energy unit throughout.
