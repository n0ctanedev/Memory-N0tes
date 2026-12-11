---
title: "Applications of Derivatives — Boards Questions"
description: "CHSE-pattern probable questions with complete worked answers for Applications of Derivatives."
sidebar:
  label: "Boards Questions"
  order: 4
---

# Applications of Derivatives — Boards Questions

## Quick navigation

- [Increasing and decreasing functions](#increasing-and-decreasing-functions)
- [Proof of monotonicity](#proof-of-monotonicity)
- [Maximum product](#maximum-product)
- [Maximum area of a rectangle](#maximum-area-of-a-rectangle)

## Increasing and decreasing functions

### Probable · Find the intervals of increase and decrease

For $f(x)=3x^4-4x^3-12x^2+5$, determine the intervals on which the function is increasing and decreasing.

**Answer**

Differentiate:

$
\begin{aligned}
f'(x)
&=12x^3-12x^2-24x\\
&=12x(x-2)(x+1).
\end{aligned}
$

The critical numbers are $x=-1,0,2$. Test the sign of $f'(x)$ on each interval.

| Interval | Sign of $f'(x)$ | Behaviour |
|---|---:|---|
| $(-\infty,-1)$ | $-$ | Decreasing |
| $(-1,0)$ | $+$ | Increasing |
| $(0,2)$ | $-$ | Decreasing |
| $(2,\infty)$ | $+$ | Increasing |

Hence the function is increasing on $(-1,0)\cup(2,\infty)$ and decreasing on $(-\infty,-1)\cup(0,2)$.

## Proof of monotonicity

### Probable · Show that the function is strictly increasing

Show that $f(x)=x^3-3x^2+3x$ is strictly increasing for all real $x$.

**Answer**

Rewrite the function:

$
f(x)=(x-1)^3+1.
$

Let $x_2>x_1$. Then $x_2-1>x_1-1$. Since the cubic function is strictly increasing,

$
(x_2-1)^3>(x_1-1)^3.
$

Adding $1$ to both sides gives $f(x_2)>f(x_1)$. Therefore,

$
\boxed{f\text{ is strictly increasing on }\mathbb{R}.}
$

## Maximum product

### Probable · Find two positive numbers with maximum product

Two positive numbers have sum $24$. Find the numbers for which their product is maximum.

**Answer**

Let the numbers be $x$ and $24-x$, where $0<x<24$.

$
\begin{aligned}
P(x)&=x(24-x)=24x-x^2,\\
P'(x)&=24-2x.
\end{aligned}
$

For a stationary point,

$
24-2x=0\quad\Longrightarrow\quad x=12.
$

The second derivative is

$
P''(x)=-2<0,
$

so the product is maximum at $x=12$. The second number is also $12$.

$
\boxed{\text{Numbers}=12,12}\qquad\boxed{P_{\max}=144}
$

## Maximum area of a rectangle

### Probable · Prove that a square has the greatest area for a fixed perimeter

Show that among all rectangles with a fixed perimeter $p$, the square has the greatest area.

**Answer**

Let the rectangle have length $x$ and breadth $y$. Its perimeter is

$
2(x+y)=p\quad\Longrightarrow\quad y=\frac{p}{2}-x.
$

Area as a function of $x$ is

$
\begin{aligned}
A(x)&=xy\\
&=x\left(\frac{p}{2}-x\right)\\
&=\frac{p}{2}x-x^2.
\end{aligned}
$

Differentiate:

$
A'(x)=\frac{p}{2}-2x.
$

At a stationary point,

$
A'(x)=0\quad\Longrightarrow\quad x=\frac{p}{4}.
$

Then

$
y=\frac{p}{2}-\frac{p}{4}=\frac{p}{4}.
$

Also,

$
A''(x)=-2<0,
$

so the area is maximum. The two sides are equal; therefore the rectangle is a square.

$
\boxed{x=y=\frac{p}{4}}\qquad\boxed{A_{\max}=\frac{p^2}{16}}
$
