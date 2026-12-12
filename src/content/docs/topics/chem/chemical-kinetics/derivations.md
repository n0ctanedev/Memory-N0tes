---
title: "Chemical Kinetics — Derivations"
description: "Step-by-step integrated rate equations, half-life relations and Arrhenius temperature relation."
sidebar:
  label: "Derivations"
  order: 3
---

# Chemical Kinetics · Derivations

## Integrated rate equation for a zero-order reaction

For a zero-order reaction in A, the rate is independent of the concentration of A:

$
-\frac{d[A]}{dt}=k.
$

Rearrange:

$
-d[A]=k\,dt.
$

Integrate between $[A]_0$ at $t=0$ and $[A]_t$ at time $t$:

$
-\int_{[A]_0}^{[A]_t}d[A]=k\int_0^t dt.
$

$
-[A]_t+[A]_0=kt.
$

Therefore:

$
\boxed{[A]_t=[A]_0-kt}.
$

**Half-life:** at $t=t_{1/2}$, the concentration is $[A]_0/2$:

$
\frac{[A]_0}{2}=[A]_0-kt_{1/2}.
$

$
\boxed{t_{1/2}=\frac{[A]_0}{2k}}.
$

The half-life of a zero-order reaction depends directly on the initial concentration.

## Integrated rate equation for a first-order reaction

For a first-order reaction:

$
-\frac{d[A]}{dt}=k[A].
$

Separate the variables:

$
-\frac{d[A]}{[A]}=k\,dt.
$

Integrate from $[A]_0$ at $t=0$ to $[A]_t$ at time $t$:

$
-\int_{[A]_0}^{[A]_t}\frac{d[A]}{[A]}=k\int_0^t dt.
$

$
-\left(\ln[A]_t-\ln[A]_0\right)=kt.
$

Using the logarithm quotient rule:

$
\boxed{\ln\frac{[A]_0}{[A]_t}=kt}.
$

Convert to common logarithms using $\ln x=2.303\log_{10}x$:

$
\boxed{k=\frac{2.303}{t}\log_{10}\frac{[A]_0}{[A]_t}}.
$

**Half-life:** substitute $[A]_t=[A]_0/2$:

$
kt_{1/2}=\ln\frac{[A]_0}{[A]_0/2}=\ln2.
$

$
\boxed{t_{1/2}=\frac{\ln2}{k}=\frac{0.693}{k}}.
$

The initial concentration cancels. First-order half-life is therefore independent of the initial concentration.

## Linear plots used to identify order

From the zero-order integrated expression:

$
[A]_t=[A]_0-kt,
$

a graph of $[A]$ against $t$ is a straight line with intercept $[A]_0$ and slope $-k$.

From the first-order expression:

$
\ln[A]_t=\ln[A]_0-kt,
$

a graph of $\ln[A]$ against $t$ is a straight line with intercept $\ln[A]_0$ and slope $-k$. For common logarithms, the slope is $-k/2.303$.

## Arrhenius equation and activation energy

Start with the Arrhenius equation:

$
k=Ae^{-E_a/(RT)}.
$

Take natural logarithms:

$
\ln k=\ln A-\frac{E_a}{RT}.
$

Compare with the straight-line equation $y=c+mx$ by plotting $\ln k$ on the vertical axis against $1/T$ on the horizontal axis:

- intercept $=\ln A$;
- slope $=-E_a/R$.

Therefore, if the measured slope is $m$:

$
\boxed{E_a=-mR}.
$

For two temperatures, write the equation twice:

$
\begin{aligned}
\ln k_1&=\ln A-\frac{E_a}{RT_1},\\
\ln k_2&=\ln A-\frac{E_a}{RT_2}.
\end{aligned}
$

Subtract the first equation from the second:

$
\begin{aligned}
\ln\frac{k_2}{k_1}
&=\frac{E_a}{R}\left(\frac{1}{T_1}-\frac{1}{T_2}\right).
\end{aligned}
$

Thus:

$
\boxed{
\begin{aligned}
E_a&=\frac{R\ln(k_2/k_1)}{(1/T_1)-(1/T_2)}.
\end{aligned}
}
$

Use absolute temperatures. The result has units consistent with the chosen value of $R$.
