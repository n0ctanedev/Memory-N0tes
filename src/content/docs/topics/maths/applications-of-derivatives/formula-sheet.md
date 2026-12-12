---
title: "Applications of Derivatives — Formula Sheet"
description: "Final results for rates of change, monotonicity, extrema and optimisation, with unboxed conditions and working cues."
sidebar:
  label: "Formula Sheet"
  order: 2
tags:
  - "Rate of change"
  - "Related rates"
  - "Chain rule"
  - "Implicit time differentiation"
  - "Circle area rate"
  - "Sphere volume rate"
  - "Increasing functions"
  - "Decreasing functions"
  - "First derivative test"
  - "Second derivative test"
  - "Local maximum"
  - "Local minimum"
  - "Absolute extrema"
  - "Maximum product"
  - "Optimisation"
---

# Applications of Derivatives — Formula Sheet

The setup and conditions are shown first. Only the final result to remember is boxed.

## Rate of change

**Chain rule**

Let $y=y(x)$ and $x=x(t)$. The rate with respect to time is

<!-- formula-result -->
$
\boxed{\frac{dy}{dt}=\frac{dy}{dx}\frac{dx}{dt}}
$

**Related variables**

If $F(x,y)=0$ and both $x$ and $y$ vary with time, differentiate the relation with respect to $t$:

<!-- formula-result -->
$
\boxed{F_x\frac{dx}{dt}+F_y\frac{dy}{dt}=0}
$

**Circle**

Area setup: $A=\pi r^2$.

<!-- formula-result -->
$
\boxed{\frac{dA}{dt}=2\pi r\frac{dr}{dt}}
$

**Sphere**

Volume setup: $V=\frac{4}{3}\pi r^3$.

<!-- formula-result -->
$
\boxed{\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}}
$

## Increasing and decreasing functions

For a function differentiable on an interval:

<!-- formula-result -->
$
\boxed{f'(x)>0\;\Longrightarrow\;f\text{ is strictly increasing}}
$

<!-- formula-result -->
$
\boxed{f'(x)<0\;\Longrightarrow\;f\text{ is strictly decreasing}}
$

Stationary-point condition: $f'(c)=0$.

A critical point may also occur where $f'$ does not exist, provided $f$ itself is defined there. Check the domain before making an interval claim.

## Maxima and minima

**First derivative test**

The sign pattern is the condition; the conclusion is the result.

$
f':+\;\longrightarrow\;-
$

<!-- formula-result -->
$
\boxed{\text{Local maximum at }x=c}
$

$
f':-\;\longrightarrow\;+
$

<!-- formula-result -->
$
\boxed{\text{Local minimum at }x=c}
$

No sign change means this test gives neither a local maximum nor a local minimum.

**Second derivative test**

At a stationary point $c$, first require $f'(c)=0$.

$
f''(c)<0
$

<!-- formula-result -->
$
\boxed{\text{Local maximum at }x=c}
$

$
f''(c)>0
$

<!-- formula-result -->
$
\boxed{\text{Local minimum at }x=c}
$

When $f''(c)=0$, the test is inconclusive.

**Absolute extrema on a closed interval**

For continuous $f$ on $[a,b]$, compare $f(a)$, $f(b)$ and the values at every interior critical point. The greatest and least values are the absolute maximum and absolute minimum.

## Optimisation

**Two positive numbers with fixed sum**

Let the fixed sum be $S$ and the first number be $x$. The second is $S-x$.

Product setup:

$
P(x)=x(S-x)
$

Stationary point:

$
x=\frac{S}{2}
$

Maximum product:

<!-- formula-result -->
$
\boxed{P_{\max}=\frac{S^2}{4}}
$

The maximum occurs when the two numbers are equal.
