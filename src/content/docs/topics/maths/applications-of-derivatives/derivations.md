---
title: "Applications of Derivatives — Derivations"
description: "Question-led derivations and standard results from Elements Chapter 8, with CHSE core methods clearly identified."
sidebar:
  label: "Derivations"
  order: 3
---

# Applications of Derivatives — Derivations

These derivations follow **Elements of Mathematics, Class XII, Chapter 8**. Rates of change, monotonicity and extrema are CHSE core; tangents/normals, differentials and indeterminate forms are retained as wider Elements practice.

## How are velocity and acceleration obtained from displacement?

Let the displacement of a particle at time $t$ be $s=f(t)$.

The average velocity over a short interval $\Delta t$ is

$
\begin{gathered}
\frac{\Delta s}{\Delta t} \\
=\frac{f(t+\Delta t)-f(t)}{\Delta t}.
\end{gathered}
$

Taking the limit as $\Delta t\to0$ gives instantaneous velocity:

$
\boxed{v=\frac{ds}{dt}=f'(t)}.
$

Acceleration is the rate of change of velocity:

$
\boxed{a=\frac{dv}{dt}=\frac{d^2s}{dt^2}=f''(t)}.
$

**Remember:** speed is $|v|$; the sign of $v$ gives direction along the chosen axis.

## How is the equation of a tangent to a curve obtained? — Elements extension

At $P(x_1,y_1)$ on $y=f(x)$, the slope of the tangent is the limiting slope of secants:

$
m_t=\left.\frac{dy}{dx}\right|_{(x_1,y_1)}.
$

Using the point-slope equation of a straight line:

$
\boxed{y-y_1=m_t(x-x_1)}.
$

The normal is perpendicular to the tangent. When $m_t\ne0$, the product of their slopes is $-1$:

$
\begin{gathered}
m_t m_n=-1 \\
\quad\Longrightarrow\quad \\
\boxed{y-y_1=-\frac1{m_t}(x-x_1)}.
\end{gathered}
$

A horizontal tangent has a vertical normal; treat this case separately instead of dividing by zero.

## Why does the sign of the derivative determine monotonicity? — CHSE core

Suppose $f$ is continuous on $[x_1,x_2]$ and differentiable inside it. By the Mean Value Theorem, some $c\in(x_1,x_2)$ satisfies

$
f(x_2)-f(x_1)=f'(c)(x_2-x_1).
$

Since $x_2-x_1>0$:

- If $f'(x)>0$ throughout an interval, then $f(x_2)>f(x_1)$: $f$ is increasing.
- If $f'(x)<0$ throughout an interval, then $f(x_2)<f(x_1)$: $f$ is decreasing.

The sign must hold throughout the interval; checking only one point is insufficient.

## How do the first- and second-derivative tests classify stationary points? — CHSE core

At an interior stationary point $x=c$, $f'(c)=0$.

**First derivative test:** inspect the sign of $f'$ on either side.

- $+\to-$: the function rises and then falls, so $c$ is a local maximum.
- $-\to+$: the function falls and then rises, so $c$ is a local minimum.
- No sign change: neither conclusion follows.

**Second derivative test:** if $f''$ is continuous near $c$, Taylor's local expansion gives

$
\begin{gathered}
f(c+h)-f(c) \\
=\frac12 f''(c)h^2+o(h^2),
\end{gathered}
$

because $f'(c)=0$. For small non-zero $h$, the sign is therefore determined by $f''(c)$:

- $f''(c)<0$: local maximum.
- $f''(c)>0$: local minimum.
- $f''(c)=0$: test inconclusive.

For absolute extrema on a closed interval, compare every interior critical value with both endpoint values.

## How does a differential estimate a small change? — Elements extension

Let $y=f(x)$ and increase $x$ by a small amount $\Delta x$. Differentiability gives

$
\begin{gathered}
\Delta y=f(x+\Delta x)-f(x) \\
=f'(x)\Delta x+o(\Delta x).
\end{gathered}
$

The differential is defined by the linear part:

$
\boxed{dy=f'(x)\,dx}.
$

For a sufficiently small increment, take $dx=\Delta x$ and use $\Delta y\approx dy$.

For $y=x^n$:

$
\begin{gathered}
\frac{dy}{y} \\
=\frac{nx^{n-1}dx}{x^n} \\
=\boxed{n\frac{dx}{x}}.
\end{gathered}
$

Thus the approximate percentage error in $y=x^n$ is $n$ times the percentage error in $x$, for small relative error.

