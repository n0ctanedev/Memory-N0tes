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
v=\frac{ds}{dt},\qquad
a=\frac{dv}{dt}=\frac{d^2s}{dt^2},\qquad
\text{speed}=|v|
$

If acceleration is given: integrate $a$ to get $v$, then integrate $v$ to get $s$; use initial conditions to determine constants.

## Rate of change

$
\frac{dy}{dt}=\frac{dy}{dx}\frac{dx}{dt}
$

For a relation $F(x,y)=0$:

$
F_x\frac{dx}{dt}+F_y\frac{dy}{dt}=0
$

Common geometry:

| Quantity | Relation | Rate |
|---|---|---|
| Circle area | $A=\pi r^2$ | $\frac{dA}{dt}=2\pi r\frac{dr}{dt}$ |
| Sphere volume | $V=\frac43\pi r^3$ | $\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}$ |
| Sphere surface area | $S=4\pi r^2$ | $\frac{dS}{dt}=8\pi r\frac{dr}{dt}$ |
| Cube volume | $V=a^3$ | $\frac{dV}{dt}=3a^2\frac{da}{dt}$ |

## Tangent / normal

$
m_t=\left.\frac{dy}{dx}\right|_{P},\qquad
m_n=-\frac{1}{m_t}\quad(m_t\ne0)
$

$
y-y_1=m_t(x-x_1)
$

$
y-y_1=m_n(x-x_1)
$

For implicit curves, use implicit differentiation. For parametric curves:

$
\frac{dy}{dx}=\frac{dy/dt}{dx/dt}\quad(dx/dt\ne0)
$

## Monotonicity

- $f'(x)>0$ on an interval ⇒ increasing.
- $f'(x)<0$ on an interval ⇒ decreasing.
- Partition the domain at zeros and undefined points of $f'$.

## Maxima / minima

At an interior stationary point $c$: $f'(c)=0$.

| Test | Conclusion |
|---|---|
| $f'$ changes $+\to-$ | Local maximum |
| $f'$ changes $-\to+$ | Local minimum |
| $f''(c)<0$ and $f'(c)=0$ | Local maximum |
| $f''(c)>0$ and $f'(c)=0$ | Local minimum |
| $f''(c)=0$ | Inconclusive |

Absolute extrema on $[a,b]$: compare $f(a)$, $f(b)$ and $f(c)$ at every interior critical point.

## Differentials / errors

$
dy=f'(x)\,dx,\qquad
\Delta y\approx dy
$

$
\text{Relative error}\approx\left|\frac{dy}{y}\right|,
\qquad
\%\text{ error}\approx\left|\frac{dy}{y}\right|100\%
$

If $y=x^n$, then:

$
\frac{dy}{y}=n\frac{dx}{x}
$

## Indeterminate forms

- Quotient forms: $0/0$, $\infty/\infty$.
- Other common forms: $0\cdot\infty$, $\infty-\infty$, $0^0$, $1^\infty$, $\infty^0$.
- L'Hôpital applies to differentiable quotient forms $0/0$ or $\infty/\infty$ when its hypotheses are satisfied:

$
\lim\frac{f}{g}=\lim\frac{f'}{g'}
$

## CHSE scope cue

CHSE core: rate of change · increasing/decreasing · maxima/minima. Tangent/normal, differential-error and indeterminate-form material is retained for Elements textbook coverage and labelled as extension where relevant.
