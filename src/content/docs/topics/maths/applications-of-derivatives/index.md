---
title: "Applications of Derivatives"
description: "Odisha CHSE Class XII notes on rates of change, monotonicity, extrema and the wider Elements treatment."
sidebar:
  label: "Overview"
  order: 1
---

# Applications of Derivatives

<small>Elements of Mathematics · Class XII · Chapter 8</small>

[Chapter formula sheet](/topics/maths/applications-of-derivatives/formula-sheet/) · [CHSE written practice](/topics/maths/applications-of-derivatives/boards-questions/) · [General MCQ](/topics/maths/applications-of-derivatives/general-mcq/)

## Chapter map

- [Choosing a derivative method](#choosing-a-derivative-method)
- [Velocity and acceleration](#velocity-and-acceleration)
- [Rate of change of related quantities](#rate-of-change-of-related-quantities)
- [Tangents and normals](#tangents-and-normals)
- [Increasing and decreasing functions](#increasing-and-decreasing-functions)
- [Maxima and minima](#maxima-and-minima)
- [Differentials and approximate error](#differentials-and-approximate-error)
- [Indeterminate forms](#indeterminate-forms)
- [Connected practice](#connected-practice)
- [Final revision map](#final-revision-map)

## Choosing a derivative method

A derivative-based question usually asks for one of four things: a rate, a direction/slope, an interval of behaviour, or an extreme value.

| What the question gives / asks | Method | See worked pattern |
|---|---|---|
| Position as a function of time | Differentiate with respect to time: $v=s'(t)$, $a=s''(t)$ | [Motion](#velocity-and-acceleration) |
| Two quantities linked by a geometric relation | Differentiate the relation with respect to time | [Related rates](#rate-of-change-of-related-quantities) |
| Curve and a specified point | Find $dy/dx$ at the point; form tangent/normal | [Tangent and normal](#tangents-and-normals) |
| Increasing/decreasing interval | Solve $f'(x)>0$ or $f'(x)<0$ | [Monotonicity](#increasing-and-decreasing-functions) |
| Greatest/smallest value | Critical points + endpoints; apply first/second derivative test | [Extrema](#maxima-and-minima) |
| Small measurement change / error | Use $dy\approx f'(x)\,dx$ | [Differentials](#differentials-and-approximate-error) |
| Quotient limit with both numerator and denominator tending to zero / infinity | Check L'Hôpital conditions before differentiating | [Indeterminate forms](#indeterminate-forms) |

**Exam boundary:** the current CHSE Mathematics syllabus explicitly names rate of change, increasing/decreasing functions and maxima/minima. The Elements chapter is broader; tangents/normals, differentials/error and indeterminate forms are retained as textbook practice, but are not silently presented as additional compulsory CHSE theory scope. Refer to the [official CHSE Mathematics syllabus](https://chseodisha.nic.in/wp-content/uploads/2024/11/Mathematics-CHSE-2023-F.pdf).

## Velocity and acceleration

For rectilinear motion with displacement $s=f(t)$:

$
\begin{gathered}
v=\frac{ds}{dt}=f'(t),\qquad \\
a=\frac{dv}{dt}=\frac{d^2s}{dt^2}=f''(t)
\end{gathered}
$

- $v>0$: motion in the chosen positive direction; $v<0$: motion in the negative direction.
- Speed is $|v|$, not $v$.
- At a turning instant, $v=0$; check the sign of $v$ on either side before concluding that the particle reverses direction.
- If velocity is given, integrate it to obtain displacement; use an initial position to determine the constant.

**Worked type — position to velocity and acceleration**

A particle moves with $s(t)=t^3-6t^2+9t$ metres. Find $v$ and $a$ at $t=2$ s.

$
\begin{aligned}
v(t)&=\frac{ds}{dt}=3t^2-12t+9,\\
a(t)&=\frac{dv}{dt}=6t-12.
\end{aligned}
$

At $t=2$: $v(2)=12-24+9=-3\ \mathrm{m\,s^{-1}}$ and $a(2)=0\ \mathrm{m\,s^{-2}}$. The negative velocity means the particle is moving in the negative direction at that instant.

[More motion questions → Boards Questions: Q1–Q2](/topics/maths/applications-of-derivatives/boards-questions/#motion-and-rate-of-change)

## Rate of change of related quantities

When $x$ and $y$ vary with time and satisfy a relation $F(x,y)=0$, differentiate the **whole relation with respect to $t$**. Use the chain rule for every changing variable.

$
\frac{d}{dt}F(x(t),y(t))=0
$

**Reliable sequence**

1. Draw or identify the geometry and write the relation between variables.
2. Differentiate with respect to time before substituting the instant's numerical values.
3. Substitute the known dimensions and rates.
4. Keep the sign: increasing is positive; decreasing is negative.
5. State the requested rate with units.

**Worked type — rate of change of area**

The radius of a circle increases at $2\ \mathrm{cm\,s^{-1}}$. Find the rate at which its area increases when $r=3$ cm.

$
\begin{gathered}
A=\pi r^2 \\
\quad\Longrightarrow\quad \\
\frac{dA}{dt}=2\pi r\frac{dr}{dt}
\end{gathered}
$

At $r=3$ and $dr/dt=2$:

$
\boxed{\frac{dA}{dt}=12\pi\ \mathrm{cm^2\,s^{-1}}}
$

The rate depends on the current radius; it is not constant while the circle grows.

[Related solved patterns → Boards Questions: Q2–Q4](/topics/maths/applications-of-derivatives/boards-questions/#motion-and-rate-of-change)

## Tangents and normals

For a curve $y=f(x)$ at $P(x_1,y_1)$, the tangent slope is

$
m_t=\left.\frac{dy}{dx}\right|_{(x_1,y_1)}
$

If $m_t\ne0$, the normal slope is $m_n=-1/m_t$.

$
\begin{aligned}
\text{Tangent: }&y-y_1=m_t(x-x_1),\\
\text{Normal: }&y-y_1=-\frac{1}{m_t}(x-x_1).
\end{aligned}
$

**Special cases:** a horizontal tangent has a vertical normal; a vertical tangent has a horizontal normal. Do not substitute $m_t=0$ into $-1/m_t$.

**Worked type — tangent and normal**

Find the tangent and normal to $y=x^2+1$ at $x=2$.

At $x=2$, $y=5$ and $dy/dx=2x=4$.

$
\begin{aligned}
\text{Tangent: }&y-5=4(x-2),\\
\text{Normal: }&y-5=-\frac14(x-2).
\end{aligned}
$

[Further tangent/normal practice → Boards Questions Q5](/topics/maths/applications-of-derivatives/boards-questions/#tangents-and-normals-elements-extension)

## Increasing and decreasing functions

On an interval where $f$ is differentiable:

- $f'(x)>0$ throughout the interval ⇒ $f$ is strictly increasing.
- $f'(x)<0$ throughout the interval ⇒ $f$ is strictly decreasing.
- $f'(x)=0$ at isolated points does not by itself make the function constant or prove an extremum.

**Sign-chart method**

1. Factorise $f'(x)$ where possible.
2. Find critical numbers where $f'(x)=0$ or is undefined, while $f$ itself is defined.
3. Split the domain at those numbers.
4. Test the sign of $f'$ in each open interval.
5. State monotonicity interval-by-interval; do not include a domain break.

**Worked type — find increasing/decreasing intervals**

For $f(x)=x^3-3x$, determine the intervals of increase and decrease.

$
f'(x)=3x^2-3=3(x-1)(x+1)
$

Critical numbers are $-1$ and $1$.

| Interval | Sign of $f'(x)$ | Behaviour |
|---|---:|---|
| $(-\infty,-1)$ | $+$ | Increasing |
| $(-1,1)$ | $-$ | Decreasing |
| $(1,\infty)$ | $+$ | Increasing |

[Monotonicity practice → Boards Questions Q6–Q8](/topics/maths/applications-of-derivatives/boards-questions/#increasing-and-decreasing-functions)

## Maxima and minima

A local maximum/minimum is compared with nearby values; an absolute maximum/minimum is compared with every value in the stated domain.

**Critical point:** an interior point where $f'(c)=0$ or $f'(c)$ does not exist, provided $f(c)$ exists.

### First derivative test

- $f'$ changes $+\to-$ at $c$: local maximum.
- $f'$ changes $-\to+$ at $c$: local minimum.
- No sign change: no local extremum from this test.

### Second derivative test

For $f'(c)=0$:

- $f''(c)<0$: local maximum.
- $f''(c)>0$: local minimum.
- $f''(c)=0$: inconclusive; use the first derivative test or another method.

### Absolute extrema on a closed interval

For a continuous function on $[a,b]$, evaluate $f$ at every interior critical point and at both endpoints. Compare the values. Ignoring endpoints is a common exam error.

**Worked type — greatest and least values on an interval**

Find the absolute extrema of $f(x)=x^3-3x$ on $[-2,2]$.

$
f'(x)=3(x^2-1)=0\quad\Longrightarrow\quad x=-1,1
$

Check endpoints and critical points:

| $x$ | $-2$ | $-1$ | $1$ | $2$ |
|---:|---:|---:|---:|---:|
| $f(x)$ | $-2$ | $2$ | $-2$ | $2$ |

Thus the absolute maximum is $2$ at $x=-1,2$ and the absolute minimum is $-2$ at $x=-2,1$.

[Extrema practice → Boards Questions Q9–Q12](/topics/maths/applications-of-derivatives/boards-questions/#maxima-and-minima)

## Differentials and approximate error

For $y=f(x)$, a small change $dx$ in $x$ produces the differential

$
dy=f'(x)\,dx
$

For a sufficiently small increment $\Delta x$:

$
\Delta y=f(x+\Delta x)-f(x)\approx f'(x)\Delta x=dy
$

- Approximate absolute error in $y$: $|dy|$.
- Relative error: $|dy/y|$ (when $y\ne0$).
- Percentage error: $|dy/y|\times100\%$.
- For $y=x^n$, relative differential: $dy/y=n\,dx/x$.

**Worked type — error in a measured radius**

A radius is measured as $10.0\pm0.1$ cm. Estimate the maximum percentage error in the calculated area $A=\pi r^2$.

$
\begin{gathered}
\frac{dA}{A}=2\frac{dr}{r} \\
\quad\Longrightarrow\quad \\
\frac{|dA|}{A}\times100\% \\
\approx2\frac{0.1}{10}\times100\%=2\%
\end{gathered}
$

This is a first-order estimate; the exact change can differ slightly because the approximation omits higher-order terms.

[Error-estimation practice → Boards Questions Q13–Q14](/topics/maths/applications-of-derivatives/boards-questions/#differentials-and-error-elements-extension)

## Indeterminate forms

A limit is not automatically evaluated by substituting when it produces an indeterminate form. Common forms are

$
\begin{gathered}
\frac00,\quad \frac{\infty}{\infty},\quad \\
0\cdot\infty,\quad \infty-\infty,\quad \\
0^0,\quad 1^\infty,\quad \infty^0
\end{gathered}
$

**L'Hôpital's rule** applies directly to a quotient of differentiable functions when the limit is of the form $0/0$ or $\infty/\infty$ and the derivative quotient limit exists (or diverges in the permitted extended sense):

$
\begin{gathered}
\lim_{x\to a}\frac{f(x)}{g(x)} \\
= \\
\lim_{x\to a}\frac{f'(x)}{g'(x)}
\end{gathered}
$

provided the theorem's hypotheses hold. It is not a licence to differentiate numerator and denominator in every limit.

**Worked type — a $0/0$ limit**

$
\begin{aligned}
\lim_{x\to0}\frac{e^x-1}{x}
&=\lim_{x\to0}\frac{e^x}{1}\\
&=\boxed{1}.
\end{aligned}
$

For $0\cdot\infty$ or $\infty-\infty$, first rewrite the expression as a quotient if possible. For indeterminate powers, take logarithms and evaluate the resulting limit.

[Indeterminate-form practice → Boards Questions Q15](/topics/maths/applications-of-derivatives/boards-questions/#indeterminate-forms-elements-extension)

## Connected practice

- [Board-style worked questions](/topics/maths/applications-of-derivatives/boards-questions/) — each solution links back to the method used here.
- [Formula sheet](/topics/maths/applications-of-derivatives/formula-sheet/) — derivative tests, related-rate relations and error estimates.
- [General MCQ](/topics/maths/applications-of-derivatives/general-mcq/) — 20 progressive questions.
- [Continuity and Differentiability](/topics/maths/continuity-and-differentiability/) — revise differentiation rules before applying them.

## Final revision map

| Trigger | Immediate move | Caution |
|---|---|---|
| $s(t)$ given | $v=s'$, $a=s''$ | Speed $=|v|$ |
| Related rates | Differentiate w.r.t. $t$ first | Keep signs and units |
| Tangent | Slope $=dy/dx$ | Evaluate at the point |
| Normal | Slope $=-1/m_t$ | Handle $m_t=0$ separately |
| Increasing | $f'>0$ | Split at critical points |
| Decreasing | $f'<0$ | Exclude domain breaks |
| Local maximum | $f':+\to-$ | Second derivative $<0$ is sufficient |
| Local minimum | $f':-\to+$ | Check endpoints for absolute extrema |
| Approximate error | $dy=f'(x)dx$ | First-order estimate only |
| L'Hôpital | Quotient $0/0$ or $\infty/\infty$ | Verify hypotheses first |
