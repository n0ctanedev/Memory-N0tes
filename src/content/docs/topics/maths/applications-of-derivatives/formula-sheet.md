---
title: "Applications of Derivatives — Formula Sheet"
description: "Compact Class XII formula sheet for Applications of Derivatives from Odisha Elements."
sidebar:
  label: "Formula Sheet"
  order: 2
---

# Applications of Derivatives — Formula Sheet

[Full notes and method examples](/topics/maths/applications-of-derivatives/) · [Solved board questions](/topics/maths/applications-of-derivatives/boards-questions/)

## Motion

$
\begin{gathered}
\boxed{v=\frac{ds}{dt}} \\
\boxed{a=\frac{dv}{dt}=\frac{d^2s}{dt^2}} \\
\boxed{\text{speed}=|v|}
\end{gathered}
$

If acceleration is given: integrate $\boxed{a}$ to get $\boxed{v}$, then integrate $\boxed{v}$ to get $\boxed{s}$; use initial conditions to determine constants.

## Rate of change

$
\boxed{\frac{dy}{dt}=\frac{dy}{dx}\frac{dx}{dt}}
$

For a relation $\boxed{F(x,y)=0}$:

$
\boxed{F_x\frac{dx}{dt}+F_y\frac{dy}{dt}=0}
$

Common geometry:

| Quantity | Relation | Rate |
|---|---|---|
| Circle area | $\boxed{A=\pi r^2}$ | $\boxed{\frac{dA}{dt}=2\pi r\frac{dr}{dt}}$ |
| Sphere volume | $\boxed{V=\frac43\pi r^3}$ | $\boxed{\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}}$ |
| Sphere surface area | $\boxed{S=4\pi r^2}$ | $\boxed{\frac{dS}{dt}=8\pi r\frac{dr}{dt}}$ |
| Cube volume | $\boxed{V=a^3}$ | $\boxed{\frac{dV}{dt}=3a^2\frac{da}{dt}}$ |

## Tangent / normal

$
\begin{gathered}
\boxed{m_t=\left.\frac{dy}{dx}\right|_{P}} \\
\boxed{m_n=-\frac{1}{m_t}\quad(m_t\ne0)}
\end{gathered}
$

$
\boxed{y-y_1=m_t(x-x_1)}
$

$
\boxed{y-y_1=m_n(x-x_1)}
$

For implicit curves, use implicit differentiation. For parametric curves:

$
\boxed{\frac{dy}{dx}=\frac{dy/dt}{dx/dt}\quad(dx/dt\ne0)}
$

## Monotonicity

- $\boxed{f'(x)>0}$ on an interval ⇒ increasing.
- $\boxed{f'(x)<0}$ on an interval ⇒ decreasing.
- Partition the domain at zeros and undefined points of $\boxed{f'}$.

## Maxima / minima

At an interior stationary point $\boxed{c}$: $\boxed{f'(c)=0}$.

| Test | Conclusion |
|---|---|
| $\boxed{f'}$ changes $\boxed{+\to-}$ | Local maximum |
| $\boxed{f'}$ changes $\boxed{-\to+}$ | Local minimum |
| $\boxed{f''(c)<0}$ and $\boxed{f'(c)=0}$ | Local maximum |
| $\boxed{f''(c)>0}$ and $\boxed{f'(c)=0}$ | Local minimum |
| $\boxed{f''(c)=0}$ | Inconclusive |

Absolute extrema on $\boxed{[a,b]}$: compare $\boxed{f(a)}$, $\boxed{f(b)}$ and $\boxed{f(c)}$ at every interior critical point.

## Differentials / errors

$
\begin{gathered}
\boxed{dy=f'(x)\,dx} \\
\boxed{\Delta y\approx dy}
\end{gathered}
$

$
\begin{gathered}
\boxed{\text{Relative error}\approx\left|\frac{dy}{y}\right|, \\
\qquad \\
\%\text{ error}\approx\left|\frac{dy}{y}\right|100\%}
\end{gathered}
$

If $\boxed{y=x^n}$, then:

$
\boxed{\frac{dy}{y}=n\frac{dx}{x}}
$

## Indeterminate forms

- Quotient forms: $\boxed{0/0}$, $\boxed{\infty/\infty}$.
- Other common forms: $\boxed{0\cdot\infty}$, $\boxed{\infty-\infty}$, $\boxed{0^0}$, $\boxed{1^\infty}$, $\boxed{\infty^0}$.
- L'Hôpital applies to differentiable quotient forms $\boxed{0/0}$ or $\boxed{\infty/\infty}$ when its hypotheses are satisfied:

$
\boxed{\lim\frac{f}{g}=\lim\frac{f'}{g'}}
$

## CHSE scope cue

CHSE core: rate of change · increasing/decreasing · maxima/minima. Tangent/normal, differential-error and indeterminate-form material is retained for Elements textbook coverage and labelled as extension where relevant.
