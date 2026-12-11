---
title: "Applications of Derivatives — Derivations"
description: "Full, reproducible derivations and standard results for the CHSE Class XII Applications of Derivatives syllabus."
sidebar:
  label: "Derivations"
  order: 3
---

# Applications of Derivatives — Derivations

These derivations focus on the CHSE Class XII scope: rates of change, increasing/decreasing functions, and maxima/minima.

## How is the rate of change of a dependent quantity obtained?

Let $y=f(x)$, where $x$ is itself a function of time $t$. By the chain rule,

$
\boxed{\frac{dy}{dt}=\frac{dy}{dx}\frac{dx}{dt}}
$

For two related quantities satisfying $F(x,y)=0$, differentiate both sides with respect to $t$:

$
\begin{aligned}
\frac{d}{dt}F(x(t),y(t))&=0,\\
\frac{\partial F}{\partial x}\frac{dx}{dt}
+
\frac{\partial F}{\partial y}\frac{dy}{dt}&=0.
\end{aligned}
$

This relation connects their instantaneous rates. Substitute the known values only after differentiating.

**Example — rate of change of a circle's area**

$
\begin{aligned}
A&=\pi r^2,\\
\frac{dA}{dt}&=2\pi r\frac{dr}{dt}.
\end{aligned}
$

At $r=5\ \mathrm{cm}$ and $dr/dt=0.2\ \mathrm{cm\,s^{-1}}$:

$
\boxed{\frac{dA}{dt}=2\pi\ \mathrm{cm^2\,s^{-1}}}
$

## Why does the sign of the derivative determine monotonicity?

Let $f$ be continuous on $[a,b]$ and differentiable on $(a,b)$. By the Mean Value Theorem, there is some $c\in(a,b)$ such that

$
f(b)-f(a)=f'(c)(b-a).
$

Since $b-a>0$:

- If $f'(x)>0$ throughout the interval, then $f'(c)>0$ and $f(b)>f(a)$. Hence $f$ is strictly increasing.
- If $f'(x)<0$ throughout the interval, then $f'(c)<0$ and $f(b)<f(a)$. Hence $f$ is strictly decreasing.

The sign condition must hold throughout the interval, not merely at one selected point.

## How does the first derivative test classify a stationary point?

Let $f'(c)=0$ at an interior point $c$. Examine the sign of $f'$ on the two sides of $c$.

- If $f'$ changes from positive to negative, the function increases before $c$ and decreases after it. Therefore, $c$ is a local maximum.
- If $f'$ changes from negative to positive, the function decreases before $c$ and increases after it. Therefore, $c$ is a local minimum.
- If the sign does not change, the test does not establish a local extremum.

The sign change is essential; $f'(c)=0$ alone is not enough.

## How does the second derivative test classify a stationary point?

Suppose $f'(c)=0$ and $f''$ is continuous near $c$. Taylor's expansion about $c$ gives

$
\begin{aligned}
f(c+h)-f(c)
&=f'(c)h+\frac{1}{2}f''(c)h^2+o(h^2)\\
&=\frac{1}{2}f''(c)h^2+o(h^2).
\end{aligned}
$

For sufficiently small non-zero $h$, the sign is determined by $f''(c)$:

- $f''(c)<0$: local maximum.
- $f''(c)>0$: local minimum.
- $f''(c)=0$: inconclusive; use another test.

For absolute extrema on a closed interval, this test does not replace checking both endpoints.

## How is the maximum product of two numbers with a fixed sum found?

Let two positive numbers have sum $S$. If one number is $x$, the other is $S-x$.

$
\begin{aligned}
P(x)&=x(S-x)=Sx-x^2,\\
P'(x)&=S-2x,\\
P'(x)=0&\Longrightarrow x=\frac{S}{2}.
\end{aligned}
$

Since

$
P''(x)=-2<0,
$

the stationary point gives a maximum. Therefore the product is greatest when the two numbers are equal.

$
\boxed{P_{\max}=\frac{S^2}{4}}
$
