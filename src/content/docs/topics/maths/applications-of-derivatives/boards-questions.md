---
title: "Applications of Derivatives — Boards Questions"
description: "CHSE Odisha board-style worked questions adapted from high-priority Elements exercise patterns."
sidebar:
  label: "Boards Questions"
  order: 4
---

# Applications of Derivatives — CHSE Odisha Boards Questions

These are fully worked practice variants based on the **Elements of Mathematics, Chapter 8** exercise patterns. The CHSE 2024 selection sheet highlights Examples 3–4 and selected problems from Exercises 8(b)–8(e); the linked exercise references below are a navigation/prioritisation aid, not a claim that the adapted stems are verbatim textbook questions or dated Board PYQs.

**CHSE core:** rate of change, increasing/decreasing functions, maxima and minima. Tangent/normal, differential-error and indeterminate-form items are labelled **Elements extension** where they go beyond the published CHSE core list.

## Quick index

| No. | Question type | Method in notes | Priority exercise pattern |
|---:|---|---|---|
| 1 | Position → velocity / acceleration | [Motion](/topics/maths/applications-of-derivatives/#velocity-and-acceleration) | [8(b)](#motion-and-rate-of-change) |
| 2 | Velocity with initial condition | [Motion](/topics/maths/applications-of-derivatives/#velocity-and-acceleration) | [8(b)](#motion-and-rate-of-change) |
| 3 | Rate of change of circle area | [Related rates](/topics/maths/applications-of-derivatives/#rate-of-change-of-related-quantities) | [8(b)](#motion-and-rate-of-change) |
| 4 | Rate of change of sphere volume | [Related rates](/topics/maths/applications-of-derivatives/#rate-of-change-of-related-quantities) | [8(b)](#motion-and-rate-of-change) |
| 5 | Tangent and normal | [Tangents/normals](/topics/maths/applications-of-derivatives/#tangents-and-normals) | [8(c)](#tangents-and-normals-elements-extension) |
| 6 | Increasing/decreasing intervals | [Monotonicity](/topics/maths/applications-of-derivatives/#increasing-and-decreasing-functions) | [8(c)](#increasing-and-decreasing-functions) |
| 7 | Parameter for monotonicity | [Monotonicity](/topics/maths/applications-of-derivatives/#increasing-and-decreasing-functions) | [8(c)](#increasing-and-decreasing-functions) |
| 8 | Stationary points and nature | [Extrema](/topics/maths/applications-of-derivatives/#maxima-and-minima) | [8(d)](#maxima-and-minima) |
| 9 | Absolute extrema on a closed interval | [Extrema](/topics/maths/applications-of-derivatives/#maxima-and-minima) | [8(d)](#maxima-and-minima) |
| 10 | Greatest area with fixed perimeter | [Optimisation](/topics/maths/applications-of-derivatives/#maxima-and-minima) | [8(d)](#maxima-and-minima) |
| 11 | Minimum sum / constrained optimisation | [Optimisation](/topics/maths/applications-of-derivatives/#maxima-and-minima) | [8(d)](#maxima-and-minima) |
| 12 | Open-box volume optimisation | [Optimisation](/topics/maths/applications-of-derivatives/#maxima-and-minima) | [8(d)](#maxima-and-minima) |
| 13 | Approximate area error | [Differentials](/topics/maths/applications-of-derivatives/#differentials-and-approximate-error) | [8(e)](#differentials-and-error-elements-extension) |
| 14 | Approximate cube-volume error | [Differentials](/topics/maths/applications-of-derivatives/#differentials-and-approximate-error) | [8(e)](#differentials-and-error-elements-extension) |
| 15 | $0/0$ limit | [Indeterminate forms](/topics/maths/applications-of-derivatives/#indeterminate-forms) | Elements extension |
| 16 | $1^\infty$ limit | [Indeterminate forms](/topics/maths/applications-of-derivatives/#indeterminate-forms) | Elements extension |

## Motion and rate of change

### Q1. Find velocity and acceleration from a position function

A particle moves along a straight line with displacement $s=t^3-6t^2+9t+4$ metres, where $t$ is in seconds. Find its velocity and acceleration at $t=3$ s.

**Solution**

$
\begin{aligned}
v&=\frac{ds}{dt}=3t^2-12t+9,\\
a&=\frac{dv}{dt}=6t-12.
\end{aligned}
$

At $t=3$:

$
v(3)=27-36+9=0,\qquad
a(3)=18-12=6.
$

**Answer:** $v=0\ \mathrm{m\,s^{-1}}$, $a=6\ \mathrm{m\,s^{-2}}$. Zero instantaneous velocity alone does not prove that the particle remains at rest.

Related method: [Velocity and acceleration](/topics/maths/applications-of-derivatives/#velocity-and-acceleration).

### Q2. Recover displacement from velocity and an initial position

A particle has velocity $v(t)=6t-4$ m s$^{-1}$. Its displacement is $5$ m at $t=1$ s. Find $s(t)$ and the displacement at $t=3$ s.

**Solution**

$
\begin{aligned}
\frac{ds}{dt}&=6t-4,\\
s(t)&=3t^2-4t+C.
\end{aligned}
$

Use $s(1)=5$: $3-4+C=5$, hence $C=6$.

$
s(3)=3(9)-12+6=\boxed{21\ \mathrm m}.
$

Related method: [Velocity and acceleration](/topics/maths/applications-of-derivatives/#velocity-and-acceleration).

### Q3. Rate of increase of the area of a circle

The radius of a circular oil stain increases at $0.5$ cm s$^{-1}$. Find the rate of increase of its area when the radius is $8$ cm.

**Solution**

$
A=\pi r^2
\quad\Longrightarrow\quad
\frac{dA}{dt}=2\pi r\frac{dr}{dt}.
$

$
\frac{dA}{dt}=2\pi(8)(0.5)=\boxed{8\pi\ \mathrm{cm^2\,s^{-1}}}.
$

Related method: [Rate of change of related quantities](/topics/maths/applications-of-derivatives/#rate-of-change-of-related-quantities).

### Q4. Rate of increase of the volume of a sphere

The radius of a spherical balloon increases at $0.2$ cm s$^{-1}$. Find the rate of increase of its volume when $r=5$ cm.

**Solution**

$
V=\frac43\pi r^3
\quad\Longrightarrow\quad
\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}.
$

$
\frac{dV}{dt}=4\pi(25)(0.2)=\boxed{20\pi\ \mathrm{cm^3\,s^{-1}}}.
$

Related method: [Rate of change of related quantities](/topics/maths/applications-of-derivatives/#rate-of-change-of-related-quantities).

## Tangents and normals (Elements extension)

### Q5. Find tangent and normal to a parabola

Find the equations of the tangent and normal to $y=x^2+2x$ at the point where $x=1$.

**Solution**

At $x=1$, $y=3$. The derivative is $dy/dx=2x+2$, so the tangent slope is $4$ and the normal slope is $-1/4$.

$
\begin{aligned}
\text{Tangent: }&y-3=4(x-1),\\
\text{Normal: }&y-3=-\frac14(x-1).
\end{aligned}
$

**Answer:** $4x-y-1=0$ and $x+4y-13=0$.

Related method: [Tangents and normals](/topics/maths/applications-of-derivatives/#tangents-and-normals).

## Increasing and decreasing functions

### Q6. Find the intervals of monotonicity

Find the intervals in which $f(x)=x^3-6x^2+9x+1$ is increasing or decreasing.

**Solution**

$
f'(x)=3x^2-12x+9=3(x-1)(x-3).
$

The derivative is positive for $x<1$ and $x>3$, and negative for $1<x<3$.

**Answer:** increasing on $(-\infty,1)$ and $(3,\infty)$; decreasing on $(1,3)$.

Related method: [Increasing and decreasing functions](/topics/maths/applications-of-derivatives/#increasing-and-decreasing-functions).

### Q7. Determine a parameter for an increasing function

Find the values of $a$ for which $f(x)=x^3+ax^2+3x$ is increasing for every real $x$.

**Solution**

$
f'(x)=3x^2+2ax+3.
$

For this quadratic to be non-negative for every real $x$, its leading coefficient must be positive and its discriminant must be non-positive:

$
(2a)^2-4(3)(3)\le0
\quad\Longrightarrow\quad
4a^2\le36.
$

**Answer:** $\boxed{-3\le a\le3}$. At the boundary values the derivative has a repeated zero but never becomes negative.

Related method: [Increasing and decreasing functions](/topics/maths/applications-of-derivatives/#increasing-and-decreasing-functions).

## Maxima and minima

### Q8. Find and classify stationary points

Find the stationary points of $f(x)=x^3-3x^2-9x+5$ and classify them.

**Solution**

$
f'(x)=3x^2-6x-9=3(x-3)(x+1).
$

Stationary points occur at $x=-1,3$.

$
f''(x)=6x-6.
$

At $x=-1$, $f''(-1)=-12<0$, so there is a local maximum; $f(-1)=10$.

At $x=3$, $f''(3)=12>0$, so there is a local minimum; $f(3)=-22$.

**Answer:** local maximum $10$ at $x=-1$; local minimum $-22$ at $x=3$.

Related method: [Maxima and minima](/topics/maths/applications-of-derivatives/#maxima-and-minima).

### Q9. Find absolute extrema on a closed interval

Find the greatest and least values of $f(x)=x^3-3x$ on $[-2,2]$.

**Solution**

$
f'(x)=3(x^2-1)=0
\quad\Longrightarrow\quad x=\pm1.
$

Compare endpoints and stationary points:

$
\begin{aligned}
f(-2)&=-2,& f(-1)&=2,\\
f(1)&=-2,& f(2)&=2.
\end{aligned}
$

**Answer:** greatest value $2$ at $x=-1,2$; least value $-2$ at $x=-2,1$.

Related method: [Absolute extrema](/topics/maths/applications-of-derivatives/#maxima-and-minima).

### Q10. Maximum area of a rectangle with fixed perimeter

A rectangle has perimeter $40$ cm. Find the dimensions for which its area is maximum.

**Solution**

Let one side be $x$ cm. The other is $20-x$.

$
A=x(20-x),\qquad A'=20-2x.
$

Set $A'=0$: $x=10$. Since $A''=-2<0$, this gives a maximum.

**Answer:** the rectangle is a square of side $10$ cm; maximum area $=100\ \mathrm{cm^2}$.

Related method: [Optimisation](/topics/maths/applications-of-derivatives/#maxima-and-minima).

### Q11. Find the least value of a sum with fixed product

Two positive numbers have product $16$. Find the least possible value of their sum.

**Solution**

Let the numbers be $x$ and $16/x$, with $x>0$.

$
S=x+\frac{16}{x},\qquad
S'=1-\frac{16}{x^2}.
$

$S'=0$ gives $x=4$ (the positive root). Also $S''=32/x^3>0$, so this is a minimum.

**Answer:** both numbers are $4$; the least sum is $\boxed{8}$.

Related method: [Optimisation](/topics/maths/applications-of-derivatives/#maxima-and-minima).

### Q12. Maximum volume of an open box

Squares of side $x$ cm are cut from each corner of a $20$ cm by $12$ cm rectangular sheet and the sides are folded to form an open box. Find the value of $x$ giving maximum volume, for $0<x<6$.

**Solution**

$
V=x(20-2x)(12-2x)
=240x-64x^2+4x^3.
$

$
V'=240-128x+12x^2
=4(3x^2-32x+60).
$

$
3x^2-32x+60=0
\Longrightarrow
x=\frac{16\pm2\sqrt{19}}{3}.
$

Only $x=(16-2\sqrt{19})/3$ lies in $(0,6)$. The derivative changes from positive to negative there, so the volume is maximum.

**Answer:** $\boxed{x=(16-2\sqrt{19})/3\ \mathrm{cm}}$.

Related method: [Optimisation](/topics/maths/applications-of-derivatives/#maxima-and-minima).

## Differentials and error (Elements extension)

### Q13. Approximate error in the area of a circle

The radius of a circle is measured as $7$ cm with a possible error of $0.02$ cm. Estimate the maximum error in its calculated area.

**Solution**

$
A=\pi r^2,\qquad dA=2\pi r\,dr.
$

$
|dA|\approx2\pi(7)(0.02)=\boxed{0.28\pi\ \mathrm{cm^2}}.
$

Related method: [Differentials and approximate error](/topics/maths/applications-of-derivatives/#differentials-and-approximate-error).

### Q14. Percentage error in the volume of a cube

The edge of a cube is measured with a maximum error of $0.5\%$. Estimate the maximum percentage error in its volume.

**Solution**

$
V=a^3
\quad\Longrightarrow\quad
\frac{dV}{V}=3\frac{da}{a}.
$

Thus the maximum percentage error in volume is approximately $3(0.5\%)=\boxed{1.5\%}$.

Related method: [Differentials and approximate error](/topics/maths/applications-of-derivatives/#differentials-and-approximate-error).

## Indeterminate forms (Elements extension)

### Q15. Evaluate a $0/0$ limit

Evaluate $\lim_{x\to0}\dfrac{e^{2x}-1}{\sin 3x}$.

**Solution**

Both numerator and denominator tend to zero. Applying L'Hôpital's rule:

$
\lim_{x\to0}\frac{2e^{2x}}{3\cos3x}
=\boxed{\frac23}.
$

Related method: [Indeterminate forms](/topics/maths/applications-of-derivatives/#indeterminate-forms).

### Q16. Evaluate a $1^\infty$ limit

Evaluate $\lim_{x\to\infty}(1+\frac{2}{x})^x$.

**Solution**

Let $L$ denote the limit. Take logarithms:

$
\begin{aligned}
\ln L
&=\lim_{x\to\infty}x\ln\left(1+\frac2x\right)\\
&=\lim_{x\to\infty}
\frac{\ln(1+2/x)}{1/x}\\
&=\lim_{x\to\infty}
\frac{-2/[x(x+2)]}{-1/x^2}=2.
\end{aligned}
$

Hence $L=e^2$.

**Answer:** $\boxed{e^2}$.

Related method: [Indeterminate forms](/topics/maths/applications-of-derivatives/#indeterminate-forms).
