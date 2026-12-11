---
title: "Applications of Derivatives — Boards Questions"
description: "Two authenticated CHSE PYQs and twenty-eight CHSE-pattern probable questions with complete worked solutions across the full chapter."
sidebar:
  label: "Boards Questions"
  order: 4
---

# Applications of Derivatives — Boards Questions

## Quick navigation

- [Increasing and decreasing functions](#increasing-and-decreasing-functions)
- [Rates of change](#rates-of-change)
- [Maxima, minima and optimisation](#maxima-minima-and-optimisation)

## Increasing and decreasing functions

### Q01 — Interval of increase of the logarithmic function

<badge>CHSE PYQ · 2025 · Set A · Group A Q1(o)</badge>

In which interval is $f(x)=\ln x$, $x\in\mathbb{R}^{+}$, increasing?

**Answer**

The domain is $(0,\infty)$. Differentiate:

$
f'(x)=\frac{1}{x}.
$

For every $x>0$, $f'(x)>0$. Hence the function is strictly increasing throughout its domain.

$
\boxed{(0,\infty)}
$

### Q02 — Decreasing interval from an antiderivative

<badge>CHSE PYQ · 2026 · Set A · Group A Q1(h)</badge>

Let $F$ be an antiderivative of $e^x(x-1)(x-2)$. Find the interval in which $F$ is decreasing.

**Answer**

By the Fundamental Theorem of Calculus,

$
F'(x)=e^x(x-1)(x-2).
$

Since $e^x>0$ for all real $x$, the sign of $F'(x)$ is the sign of $(x-1)(x-2)$.

- For $x<1$, both factors are negative, so $F'(x)>0$.
- For $1<x<2$, the factors have opposite signs, so $F'(x)<0$.
- For $x>2$, both factors are positive, so $F'(x)>0$.

Therefore,

$
\boxed{F\text{ is decreasing on }(1,2).}
$

### Q03 — Monotonicity of a quartic polynomial

<badge>Probable</badge>

For $f(x)=x^4-4x^3-6x^2+20$, find all intervals of increase and decrease.

**Answer**

$
\begin{aligned}
f'(x)&=4x^3-12x^2-12x\\
&=4x(x^2-3x-3).
\end{aligned}
$

The critical numbers are

$
x=0,\qquad x=\frac{3-\sqrt{21}}{2},\qquad x=\frac{3+\sqrt{21}}{2}.
$

Let these numbers be $a<0<b$. The sign of $f'(x)$ changes as follows:

| Interval | Sign of $f'(x)$ | Behaviour |
|---|---:|---|
| $(-\infty,a)$ | $-$ | Decreasing |
| $(a,0)$ | $+$ | Increasing |
| $(0,b)$ | $-$ | Decreasing |
| $(b,\infty)$ | $+$ | Increasing |

Hence the function increases on $(a,0)\cup(b,\infty)$ and decreases on $(-\infty,a)\cup(0,b)$.

### Q04 — Increasing and decreasing intervals of a cubic

<badge>Probable</badge>

Find the intervals of increase and decrease of $f(x)=x^3-12x+5$.

**Answer**

$
f'(x)=3x^2-12=3(x-2)(x+2).
$

The critical numbers are $-2$ and $2$.

- If $x<-2$, both factors are negative, so $f'(x)>0$.
- If $-2<x<2$, the factors have opposite signs, so $f'(x)<0$.
- If $x>2$, both factors are positive, so $f'(x)>0$.

$
\boxed{\text{Increasing: }(-\infty,-2)\cup(2,\infty)}
$

$
\boxed{\text{Decreasing: }(-2,2)}
$

### Q05 — Monotonicity of a trigonometric expression

<badge>Probable</badge>

Show that $f(x)=\sin^2x-x$ is strictly decreasing on $\mathbb{R}$.

**Answer**

Differentiate:

$
f'(x)=2\sin x\cos x-1=\sin 2x-1.
$

Since $-1\le\sin 2x\le1$,

$
f'(x)\le0
$

for all real $x$. Equality occurs only at isolated values of $x$; the derivative is not identically zero on any interval. Therefore, for any $a<b$,

$
f(b)-f(a)=\int_a^b(\sin 2x-1)\,dx<0.
$

Thus,

$
\boxed{f\text{ is strictly decreasing on }\mathbb{R}.}
$

### Q06 — Proving strict increase using a positive derivative

<badge>Probable</badge>

Prove that $f(x)=2x^3+3x-7$ is strictly increasing for all real $x$.

**Answer**

$
f'(x)=6x^2+3.
$

Since $x^2\ge0$,

$
f'(x)=6x^2+3\ge3>0
$

for every real $x$. Therefore,

$
\boxed{f\text{ is strictly increasing on }\mathbb{R}.}
$

### Q07 — Parameter condition for an increasing cubic

<badge>Probable</badge>

Find the values of $a$ for which $f(x)=x^3+ax^2+3x$ is increasing on all of $\mathbb{R}$.

**Answer**

$
f'(x)=3x^2+2ax+3.
$

For this quadratic to be non-negative for every real $x$, its leading coefficient must be positive and its discriminant must not be positive.

$
\begin{aligned}
\Delta&=(2a)^2-4(3)(3)\\
&=4a^2-36\le0.
\end{aligned}
$

Thus $a^2\le9$, so

$
\boxed{-3\le a\le3.}
$

### Q08 — Sign chart for a fourth-degree function

<badge>Probable</badge>

Find the intervals of increase and decrease of $f(x)=x^4-4x^2+1$.

**Answer**

$
f'(x)=4x^3-8x=4x(x-\sqrt2)(x+\sqrt2).
$

The critical numbers are $-\sqrt2,0,\sqrt2$.

| Interval | Sign of $f'(x)$ | Behaviour |
|---|---:|---|
| $(-\infty,-\sqrt2)$ | $-$ | Decreasing |
| $(-\sqrt2,0)$ | $+$ | Increasing |
| $(0,\sqrt2)$ | $-$ | Decreasing |
| $(\sqrt2,\infty)$ | $+$ | Increasing |

Hence,

$
\boxed{\text{Increasing: }(-\sqrt2,0)\cup(\sqrt2,\infty)}
$

$
\boxed{\text{Decreasing: }(-\infty,-\sqrt2)\cup(0,\sqrt2)}
$

### Q09 — Decreasing nature of a reciprocal function

<badge>Probable</badge>

Show that $f(x)=1/x$ is strictly decreasing on $(0,\infty)$.

**Answer**

$
f'(x)=-\frac{1}{x^2}.
$

For every $x>0$, $f'(x)<0$. Hence,

$
\boxed{f\text{ is strictly decreasing on }(0,\infty).}
$

### Q10 — Monotonicity and maximum of a logarithmic function

<badge>Probable</badge>

Find the intervals of increase and decrease of $f(x)=\ln x-2x$, $x>0$. Also find its maximum value.

**Answer**

$
f'(x)=\frac1x-2=\frac{1-2x}{x}.
$

Because $x>0$, the derivative is positive for $0<x<1/2$ and negative for $x>1/2$. Thus the function increases up to $x=1/2$ and decreases afterwards.

$
f\left(\frac12\right)=\ln\frac12-1=-\ln2-1.
$

$
\boxed{f_{\max}=-1-\ln2\text{ at }x=\frac12}
$

## Rates of change

### Q11 — Rate of change of the area of a circle

<badge>Probable</badge>

The radius of a circle is increasing at $0.2\ \mathrm{cm\,s^{-1}}$. Find the rate of increase of its area when the radius is $5\ \mathrm{cm}$.

**Answer**

The area is $A=\pi r^2$. Differentiate with respect to time:

$
\frac{dA}{dt}=2\pi r\frac{dr}{dt}.
$

Substitute $r=5$ and $dr/dt=0.2$:

$
\frac{dA}{dt}=2\pi(5)(0.2)=2\pi.
$

$
\boxed{2\pi\ \mathrm{cm^2\,s^{-1}}}
$

### Q12 — Rate of change of the volume of a sphere

<badge>Probable</badge>

The radius of a sphere is decreasing at $0.5\ \mathrm{cm\,s^{-1}}$. Find the rate of change of its volume when $r=4\ \mathrm{cm}$.

**Answer**

$
V=\frac43\pi r^3.
$

Differentiating with respect to time,

$
\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}.
$

Substitute $r=4$ and $dr/dt=-0.5$:

$
\frac{dV}{dt}=4\pi(4)^2(-0.5)=-32\pi.
$

The negative sign indicates that the volume is decreasing.

$
\boxed{\frac{dV}{dt}=-32\pi\ \mathrm{cm^3\,s^{-1}}}
$

### Q13 — Rate of change of the volume of a cube

<badge>Probable</badge>

The side of a cube is increasing at $0.1\ \mathrm{cm\,s^{-1}}$. Find the rate of increase of its volume when its side is $3\ \mathrm{cm}$.

**Answer**

Let the side be $a$. Then $V=a^3$.

$
\frac{dV}{dt}=3a^2\frac{da}{dt}.
$

At $a=3$ and $da/dt=0.1$,

$
\frac{dV}{dt}=3(3)^2(0.1)=2.7.
$

$
\boxed{2.7\ \mathrm{cm^3\,s^{-1}}}
$

### Q14 — Rate of change of the area of a square

<badge>Probable</badge>

The perimeter of a square is increasing at $2\ \mathrm{cm\,min^{-1}}$. Find the rate of increase of its area when its perimeter is $40\ \mathrm{cm}$.

**Answer**

Let its side be $s$. Since $P=4s$,

$
\frac{ds}{dt}=\frac14\frac{dP}{dt}=\frac12.
$

At $P=40$, $s=10$. Since $A=s^2$,

$
\frac{dA}{dt}=2s\frac{ds}{dt}=2(10)\left(\frac12\right)=10.
$

$
\boxed{10\ \mathrm{cm^2\,min^{-1}}}
$

### Q15 — Rate of change of circle area using circumference

<badge>Probable</badge>

The circumference of a circle is decreasing at $4\ \mathrm{cm\,min^{-1}}$. Find the rate of change of its area at the instant when its circumference is $20\ \mathrm{cm}$.

**Answer**

$
C=2\pi r,\qquad A=\pi r^2.
$

Eliminating $r$ gives $A=C^2/(4\pi)$. Differentiate:

$
\frac{dA}{dt}=\frac{C}{2\pi}\frac{dC}{dt}.
$

At $C=20$ and $dC/dt=-4$,

$
\frac{dA}{dt}=\frac{20}{2\pi}(-4)=-\frac{40}{\pi}.
$

$
\boxed{-\frac{40}{\pi}\ \mathrm{cm^2\,min^{-1}}}
$

### Q16 — Velocity and acceleration from displacement

<badge>Probable</badge>

A particle moves on a straight line with displacement $s=t^3-6t^2+9t$ metres after $t$ seconds. Find its velocity and acceleration at $t=2\ \mathrm{s}$.

**Answer**

Velocity is the first derivative of displacement:

$
v=\frac{ds}{dt}=3t^2-12t+9.
$

At $t=2$,

$
v=12-24+9=-3\ \mathrm{m\,s^{-1}}.
$

Acceleration is the derivative of velocity:

$
a=\frac{dv}{dt}=6t-12.
$

At $t=2$,

$
a=12-12=0.
$

$
\boxed{v=-3\ \mathrm{m\,s^{-1}},\quad a=0\ \mathrm{m\,s^{-2}}}
$

### Q17 — Marginal cost

<badge>Probable</badge>

The total cost of producing $x$ units is $C(x)=x^3-6x^2+20x+50$ rupees. Find the marginal cost when $x=4$.

**Answer**

Marginal cost is $C'(x)$.

$
C'(x)=3x^2-12x+20.
$

At $x=4$,

$
C'(4)=3(16)-48+20=20.
$

$
\boxed{\text{Marginal cost}=\text{Rs. }20\text{ per additional unit}}
$

### Q18 — Related rates for a cone

<badge>Probable</badge>

A cone has radius $r=3\ \mathrm{cm}$ and height $h=4\ \mathrm{cm}$ at an instant. The radius is increasing at $0.2\ \mathrm{cm\,s^{-1}}$ while the height is decreasing at $0.1\ \mathrm{cm\,s^{-1}}$. Find the rate of change of its volume at that instant.

**Answer**

$
V=\frac13\pi r^2h.
$

Differentiate with respect to time:

$
\frac{dV}{dt}=\frac13\pi\left(2rh\frac{dr}{dt}+r^2\frac{dh}{dt}\right).
$

Substitute the values:

$
\begin{aligned}
\frac{dV}{dt}
&=\frac13\pi\left(2(3)(4)(0.2)+9(-0.1)\right)\\
&=\frac13\pi(4.8-0.9)\\
&=1.3\pi.
\end{aligned}
$

$
\boxed{\frac{dV}{dt}=1.3\pi\ \mathrm{cm^3\,s^{-1}}}
$

### Q19 — Surface-area rate and volume rate of a sphere

<badge>Probable</badge>

The surface area of a sphere is increasing at $8\pi\ \mathrm{cm^2\,s^{-1}}$. Find the rate of increase of its volume when its radius is $2\ \mathrm{cm}$.

**Answer**

$
\begin{aligned}
&S=4\pi r^2 \\
&\quad\Longrightarrow\quad \\
&\frac{dS}{dt}=8\pi r\frac{dr}{dt}.
\end{aligned}
$

Substitute $r=2$ and $dS/dt=8\pi$:

$
\begin{aligned}
&8\pi=16\pi\frac{dr}{dt} \\
&\quad\Longrightarrow\quad \\
&\frac{dr}{dt}=\frac12.
\end{aligned}
$

Now,

$
\begin{aligned}
&\frac{dV}{dt}=4\pi r^2\frac{dr}{dt} \\
&=4\pi(2)^2\left(\frac12\right)=8\pi.
\end{aligned}
$

$
\boxed{\frac{dV}{dt}=8\pi\ \mathrm{cm^3\,s^{-1}}}
$

### Q20 — Increasing and decreasing displacement

<badge>Probable</badge>

A particle has position $s(t)=t^3-8t^2+16t$ for $t\ge0$. Find the intervals in which its position is increasing and decreasing.

**Answer**

$
v(t)=\frac{ds}{dt}=3t^2-16t+16.
$

Factorise:

$
3t^2-16t+16=(3t-4)(t-4).
$

The critical times are $t=4/3$ and $t=4$.

| Time interval | Sign of $v(t)$ | Position |
|---|---:|---|
| $(0,4/3)$ | $+$ | Increasing |
| $(4/3,4)$ | $-$ | Decreasing |
| $(4,\infty)$ | $+$ | Increasing |

Therefore the position increases on $(0,4/3)\cup(4,\infty)$ and decreases on $(4/3,4)$.

## Maxima, minima and optimisation

### Q21 — Maximum product for a fixed sum

<badge>Probable</badge>

Two positive numbers have sum $30$. Find the greatest possible value of their product.

**Answer**

Let the numbers be $x$ and $30-x$.

$
P(x)=x(30-x)=30x-x^2.
$

$
\begin{aligned}
&P'(x)=30-2x=0 \\
&\quad\Longrightarrow\quad x=15.
\end{aligned}
$

The second derivative is $P''(x)=-2<0$, so the product is maximum at $x=15$. The other number is also $15$.

$
\boxed{P_{\max}=15\times15=225}
$

### Q22 — Maximum area of a rectangle with fixed perimeter

<badge>Probable</badge>

A rectangle has perimeter $32\ \mathrm{cm}$. Find its maximum possible area and dimensions.

**Answer**

Let the sides be $x$ and $y$.

$
\begin{aligned}
&2(x+y)=32 \\
&\quad\Longrightarrow\quad y=16-x.
\end{aligned}
$

Area:

$
A=x(16-x)=16x-x^2.
$

$
\begin{aligned}
&A'(x)=16-2x=0 \\
&\quad\Longrightarrow\quad x=8.
\end{aligned}
$

Then $y=8$. Since $A''(x)=-2<0$, this gives the maximum.

$
\boxed{A_{\max}=64\ \mathrm{cm^2},\quad x=y=8\ \mathrm{cm}}
$

### Q23 — Minimum sum for a fixed product

<badge>Probable</badge>

Two positive numbers have product $64$. Find their minimum possible sum.

**Answer**

Let the numbers be $x$ and $64/x$, where $x>0$.

$
S(x)=x+\frac{64}{x}.
$

$
S'(x)=1-\frac{64}{x^2}.
$

Setting $S'(x)=0$ gives $x^2=64$, so $x=8$ because $x>0$. Then the other number is $8$.

$
S''(x)=\frac{128}{x^3}>0
$

for $x>0$, so the sum is minimum.

$
\boxed{S_{\min}=8+8=16}
$

### Q24 — Absolute maximum and minimum on a closed interval

<badge>Probable</badge>

Find the absolute maximum and minimum values of $f(x)=x^3-3x$ on $[-2,2]$.

**Answer**

$
f'(x)=3x^2-3=3(x-1)(x+1).
$

The critical points in the interval are $x=-1$ and $x=1$. Evaluate the function at the critical points and endpoints:

| $x$ | $f(x)$ |
|---:|---:|
| $-2$ | $-2$ |
| $-1$ | $2$ |
| $1$ | $-2$ |
| $2$ | $2$ |

Therefore,

$
\boxed{f_{\max}=2\text{ at }x=-1,2}
$

$
\boxed{f_{\min}=-2\text{ at }x=-2,1}
$

### Q25 — Local maxima and minima by the first derivative test

<badge>Probable</badge>

Find and classify the stationary points of $f(x)=x^3-6x^2+9x+1$.

**Answer**

$
f'(x)=3x^2-12x+9=3(x-1)(x-3).
$

The stationary points are $x=1$ and $x=3$.

- For $x<1$, $f'(x)>0$.
- For $1<x<3$, $f'(x)<0$.
- For $x>3$, $f'(x)>0$.

So the function changes from increasing to decreasing at $x=1$ (local maximum), and from decreasing to increasing at $x=3$ (local minimum).

$
f(1)=5,\qquad f(3)=1.
$

$
\boxed{\text{Local maximum }5\text{ at }x=1}
$

$
\boxed{\text{Local minimum }1\text{ at }x=3}
$

### Q26 — Second derivative test

<badge>Probable</badge>

Use the second derivative test to find the local maximum or minimum of $f(x)=x^4-4x^2$.

**Answer**

$
f'(x)=4x^3-8x=4x(x^2-2).
$

Stationary points are $x=0,\pm\sqrt2$. The second derivative is

$
f''(x)=12x^2-8.
$

At $x=0$,

$
f''(0)=-8<0,
$

so there is a local maximum at $x=0$, with value $f(0)=0$.

At $x=\pm\sqrt2$,

$
f''(\pm\sqrt2)=16>0,
$

so there are local minima, each with value

$
f(\pm\sqrt2)=4-8=-4.
$

### Q27 — When the second derivative test is inconclusive

<badge>Probable</badge>

For $f(x)=x^4$, test the stationary point at $x=0$. Explain why the second derivative test alone is inconclusive.

**Answer**

$
f'(x)=4x^3,
$

so $f'(0)=0$. Also,

$
\begin{aligned}
&f''(x)=12x^2 \\
&\quad\Longrightarrow\quad \\
&f''(0)=0.
\end{aligned}
$

The second derivative test gives no conclusion when $f''(0)=0$. However,

$
f(x)=x^4\ge0=f(0)
$

for all real $x$. Thus $x=0$ is a strict local (and absolute) minimum.

### Q28 — Maximum volume of an open box

<badge>Probable</badge>

Squares of side $x$ are cut from each corner of a square sheet of side $20\ \mathrm{cm}$, and the edges are folded to form an open box. Find the value of $x$ that gives maximum volume.

**Answer**

The box has height $x$ and square base side $20-2x$. Hence,

$
V(x)=x(20-2x)^2,\qquad 0<x<10.
$

Differentiate:

$
\begin{aligned}
V'(x)
&=(20-2x)^2-4x(20-2x)\\
&=(20-2x)(20-6x).
\end{aligned}
$

The interior stationary point is $x=10/3$. The other root $x=10$ is a boundary where the volume is zero. Since $V$ increases before $10/3$ and decreases after it, the maximum occurs at

$
\boxed{x=\frac{10}{3}\ \mathrm{cm}}.
$

The maximum volume is

$
\begin{aligned}
&V_{\max}=\frac{10}{3}\left(\frac{40}{3}\right)^2 \\
&=\boxed{\frac{16000}{27}\ \mathrm{cm^3}}.
\end{aligned}
$

### Q29 — Maximum area of a right triangle

<badge>Probable</badge>

A right triangle has its two perpendicular sides on the coordinate axes, and its opposite vertex lies on the line $x+2y=12$ in the first quadrant. Find the maximum area.

**Answer**

Let the intercepts of the line be $(a,0)$ and $(0,b)$. The point $(a,b)$ satisfies

$
\begin{aligned}
&a+2b=12 \\
&\quad\Longrightarrow\quad \\
&b=\frac{12-a}{2}.
\end{aligned}
$

The area is

$
\begin{aligned}
&A=\frac12ab \\
&=\frac{a(12-a)}{4}.
\end{aligned}
$

$
\begin{aligned}
&A'(a)=\frac{12-2a}{4}=0 \\
&\quad\Longrightarrow\quad a=6.
\end{aligned}
$

Then $b=3$. Also $A''(a)=-1/2<0$, so the area is maximum.

$
\boxed{A_{\max}=\frac12(6)(3)=9\text{ square units}}
$

### Q30 — Maximum profit

<badge>Probable</badge>

The profit from selling $x$ units is $P(x)=-2x^2+80x-300$. Find the production level that gives maximum profit and the maximum profit.

**Answer**

$
P'(x)=-4x+80.
$

For a stationary value,

$
\begin{aligned}
&-4x+80=0 \\
&\quad\Longrightarrow\quad x=20.
\end{aligned}
$

Since

$
P''(x)=-4<0,
$

the profit is maximum at $x=20$.

$
\begin{aligned}
&P(20)=-2(400)+80(20)-300 \\
&=-800+1600-300=500.
\end{aligned}
$

$
\boxed{\text{Maximum profit}=\text{Rs. }500\text{ at }20\text{ units}}
$
