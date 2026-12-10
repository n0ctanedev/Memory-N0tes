---
title: "Mathematics Formula Sheet"
description: "CHSE Odisha Class XII Mathematics formulae from Elements of Mathematics"
sidebar:
  label: "Formula Sheet"
---
# Mathematics — Formula Sheet

**Source:** Odisha Bureau's *Elements of Mathematics*. Board scope follows the current CHSE Odisha Class XII Mathematics syllabus.

## Relations and functions
- Relations from an m-element set to an n-element set: $2^{mn}$.
- Functions from an m-element set to an n-element set: $n^m$.
- Bijective $f:A\to B$: $f^{-1}\circ f=I_A$ and $f\circ f^{-1}=I_B$.

## Inverse trigonometric functions
| Function | Principal range |
|---|---|
| $\sin^{-1}x$ | $[-\pi/2,\pi/2]$ |
| $\cos^{-1}x$ | $[0,\pi]$ |
| $\tan^{-1}x$ | $(-\pi/2,\pi/2)$ |
| $\cot^{-1}x$ | $(0,\pi)$ |
| $\sec^{-1}x$ | $[0,\pi]\setminus\{\pi/2\}$ |
| $\cosec^{-1}x$ | $[-\pi/2,\pi/2]\setminus\{0\}$ |
- $\sin^{-1}x+\cos^{-1}x=\pi/2$; $\tan^{-1}x+\cot^{-1}x=\pi/2$.

## Matrices and determinants
- $(A+B)^T=A^T+B^T$; $(AB)^T=B^TA^T$; $(AB)^{-1}=B^{-1}A^{-1}$ when defined.
- $A^{-1}=\operatorname{adj}A/|A|$ if $|A|\ne0$; $|AB|=|A||B|$.
- For $\begin{pmatrix}a&b\\c&d\end{pmatrix}$: determinant $ad-bc$; inverse $\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.
- Cramer's rule: $x_i=\Delta_i/\Delta$, $\Delta\ne0$.

## Differentiation
| Function | Derivative |
|---|---|
| $x^n$ | $nx^{n-1}$ |
| $e^x$ | $e^x$ |
| $a^x$ | $a^x\ln a$ |
| $\ln x$ | $1/x$ |
| $\sin x$ | $\cos x$ |
| $\cos x$ | $-\sin x$ |
| $\tan x$ | $\sec^2x$ |
| $\cot x$ | $-\cosec^2x$ |
| $\sec x$ | $\sec x\tan x$ |
| $\cosec x$ | $-\cosec x\cot x$ |
| $\sin^{-1}x$ | $1/\sqrt{1-x^2}$ |
| $\cos^{-1}x$ | $-1/\sqrt{1-x^2}$ |
| $\tan^{-1}x$ | $1/(1+x^2)$ |
- Product: $(uv)'=u'v+uv'$; quotient: $(u/v)'=(vu'-uv')/v^2$; chain: $dy/dx=(dy/du)(du/dx)$.

## Applications of derivatives
- Tangent slope: $m=f'(a)$; normal slope: $-1/f'(a)$ if $f'(a)\ne0$.
- $f'>0$: increasing; $f'<0$: decreasing.
- At $f'(a)=0$: $f''(a)<0$ local maximum; $f''(a)>0$ local minimum; if $f''(a)=0$, inconclusive.

## Integration
- $\int x^n dx=x^{n+1}/(n+1)+C$ ($n\ne-1$); $\int dx/x=\ln|x|+C$.
- $\int e^x dx=e^x+C$; $\int a^x dx=a^x/\ln a+C$.
- $\int\sin x\,dx=-\cos x+C$; $\int\cos x\,dx=\sin x+C$.
- $\int\sec^2x\,dx=\tan x+C$; $\int\cosec^2x\,dx=-\cot x+C$.
- $\int dx/(1+x^2)=\tan^{-1}x+C$; $\int dx/\sqrt{1-x^2}=\sin^{-1}x+C$.
- By parts: $\int u\,dv=uv-\int v\,du$; definite: $\int_a^b f(x)dx=F(b)-F(a)$.
- Even $f$: $\int_{-a}^{a}f(x)dx=2\int_0^a f(x)dx$; odd $f$: integral is zero.

## Applications of integrals
- Area under non-negative $f$: $A=\int_a^b f(x)dx$.
- Area between upper $f$ and lower $g$: $A=\int_a^b[f(x)-g(x)]dx$.

## Differential equations
- Separable: $dy/dx=f(x)g(y)\Rightarrow dy/g(y)=f(x)dx$.
- Linear: $dy/dx+P(x)y=Q(x)$; $\mathrm{IF}=e^{\int P(x)dx}$; $y\,\mathrm{IF}=\int Q(x)\mathrm{IF}\,dx+C$.
- Homogeneous: $dy/dx=F(y/x)$; put $y=vx$, then $dy/dx=v+x\,dv/dx$.

## Vector algebra and 3D geometry
- $|\vec a|=\sqrt{a_1^2+a_2^2+a_3^2}$; direction cosines obey $l^2+m^2+n^2=1$.
- $\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta$; $|\vec a\times\vec b|=|\vec a||\vec b|\sin\theta$.
- Internal section m:n: $\vec p=(n\vec a+m\vec b)/(m+n)$; line $\vec r=\vec a+\lambda\vec b$.
- **Elements extension:** scalar triple product and volume formulae, when included by the textbook but outside the rationalised CHSE core.

## Linear programming
- Objective: $Z=ax+by$; for bounded feasible polygon evaluate every feasible vertex.

## Probability
- Conditional: $P(A\mid B)=P(A\cap B)/P(B)$.
- Multiplication: $P(A\cap B)=P(A)P(B\mid A)$; independent: $P(A\cap B)=P(A)P(B)$.
- Total probability: $P(A)=\sum_iP(E_i)P(A\mid E_i)$.
- Bayes: $P(E_k\mid A)=\dfrac{P(E_k)P(A\mid E_k)}{\sum_iP(E_i)P(A\mid E_i)}$.
- Discrete mean: $E(X)=\sum_i x_ip_i$.
- **Elements extension:** variance $\operatorname{Var}(X)=E(X^2)-[E(X)]^2$; binomial $P(X=r)=\binom nrp^r(1-p)^{n-r}$, mean $np$, variance $np(1-p)$.
