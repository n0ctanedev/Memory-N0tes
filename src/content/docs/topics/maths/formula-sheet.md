---
title: "Mathematics Formula Sheet"
description: "CHSE Odisha Class XII Mathematics formulae from Elements of Mathematics"
sidebar:
  label: "Formula Sheet"
tags:
  - "Relations"
  - "Functions"
  - "Inverse trigonometric functions"
  - "Matrices"
  - "Determinants"
  - "Differentiation"
  - "Derivatives"
  - "Applications of derivatives"
  - "Indefinite integrals"
  - "Definite integrals"
  - "Applications of integrals"
  - "Differential equations"
  - "Vector algebra"
  - "3D geometry"
  - "Linear programming"
  - "Probability"
  - "Conditional probability"
  - "Bayes' theorem"

---
# Mathematics — Formula Sheet

**Source:** Odisha Bureau's *Elements of Mathematics*. Board scope follows the current CHSE Odisha Class XII Mathematics syllabus.

## Relations and functions
- Relations from an m-element set to an n-element set: $\boxed{2^{mn}}$.
- Functions from an m-element set to an n-element set: $\boxed{n^m}$.
- Bijective $\boxed{f:A\to B}$: $\boxed{f^{-1}\circ f=I_A}$ and $\boxed{f\circ f^{-1}=I_B}$.

## Inverse trigonometric functions
| Function | Principal range |
|---|---|
| $\boxed{\sin^{-1}x}$ | $\boxed{[-\pi/2,\pi/2]}$ |
| $\boxed{\cos^{-1}x}$ | $\boxed{[0,\pi]}$ |
| $\boxed{\tan^{-1}x}$ | $\boxed{(-\pi/2,\pi/2)}$ |
| $\boxed{\cot^{-1}x}$ | $\boxed{(0,\pi)}$ |
| $\boxed{\sec^{-1}x}$ | $\boxed{[0,\pi]\setminus\{\pi/2\}}$ |
| $\boxed{\cosec^{-1}x}$ | $\boxed{[-\pi/2,\pi/2]\setminus\{0\}}$ |
- $\boxed{\sin^{-1}x+\cos^{-1}x=\pi/2}$; $\boxed{\tan^{-1}x+\cot^{-1}x=\pi/2}$.

## Matrices and determinants
- $\boxed{(A+B)^T=A^T+B^T}$; $\boxed{(AB)^T=B^TA^T}$; $\boxed{(AB)^{-1}=B^{-1}A^{-1}}$ when defined.
- $\boxed{A^{-1}=\operatorname{adj}A/|A|}$ if $\boxed{|A|\ne0}$; $\boxed{|AB|=|A||B|}$.
- For $\boxed{\begin{pmatrix}a&b\\c&d\end{pmatrix}}$: determinant $\boxed{ad-bc}$; inverse $\boxed{\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}}$.
- Cramer's rule: $\boxed{x_i=\Delta_i/\Delta}$, $\boxed{\Delta\ne0}$.

## Differentiation
| Function | Derivative |
|---|---|
| $\boxed{x^n}$ | $\boxed{nx^{n-1}}$ |
| $\boxed{e^x}$ | $\boxed{e^x}$ |
| $\boxed{a^x}$ | $\boxed{a^x\ln a}$ |
| $\boxed{\ln x}$ | $\boxed{1/x}$ |
| $\boxed{\sin x}$ | $\boxed{\cos x}$ |
| $\boxed{\cos x}$ | $\boxed{-\sin x}$ |
| $\boxed{\tan x}$ | $\boxed{\sec^2x}$ |
| $\boxed{\cot x}$ | $\boxed{-\cosec^2x}$ |
| $\boxed{\sec x}$ | $\boxed{\sec x\tan x}$ |
| $\boxed{\cosec x}$ | $\boxed{-\cosec x\cot x}$ |
| $\boxed{\sin^{-1}x}$ | $\boxed{1/\sqrt{1-x^2}}$ |
| $\boxed{\cos^{-1}x}$ | $\boxed{-1/\sqrt{1-x^2}}$ |
| $\boxed{\tan^{-1}x}$ | $\boxed{1/(1+x^2)}$ |
- Product: $\boxed{(uv)'=u'v+uv'}$; quotient: $\boxed{(u/v)'=(vu'-uv')/v^2}$; chain: $\boxed{dy/dx=(dy/du)(du/dx)}$.

## Applications of derivatives
- Tangent slope: $\boxed{m=f'(a)}$; normal slope: $\boxed{-1/f'(a)}$ if $\boxed{f'(a)\ne0}$.
- $\boxed{f'>0}$: increasing; $\boxed{f'<0}$: decreasing.
- At $\boxed{f'(a)=0}$: $\boxed{f''(a)<0}$ local maximum; $\boxed{f''(a)>0}$ local minimum; if $\boxed{f''(a)=0}$, inconclusive.

## Integration
- $\boxed{\int x^n dx=x^{n+1}/(n+1)+C}$ ($\boxed{n\ne-1}$); $\boxed{\int dx/x=\ln|x|+C}$.
- $\boxed{\int e^x dx=e^x+C}$; $\boxed{\int a^x dx=a^x/\ln a+C}$.
- $\boxed{\int\sin x\,dx=-\cos x+C}$; $\boxed{\int\cos x\,dx=\sin x+C}$.
- $\boxed{\int\sec^2x\,dx=\tan x+C}$; $\boxed{\int\cosec^2x\,dx=-\cot x+C}$.
- $\boxed{\int dx/(1+x^2)=\tan^{-1}x+C}$; $\boxed{\int dx/\sqrt{1-x^2}=\sin^{-1}x+C}$.
- By parts: $\boxed{\int u\,dv=uv-\int v\,du}$; definite: $\boxed{\int_a^b f(x)dx=F(b)-F(a)}$.
- Even $\boxed{f}$: $\boxed{\int_{-a}^{a}f(x)dx=2\int_0^a f(x)dx}$; odd $\boxed{f}$: integral is zero.

## Applications of integrals
- Area under non-negative $\boxed{f}$: $\boxed{A=\int_a^b f(x)dx}$.
- Area between upper $\boxed{f}$ and lower $\boxed{g}$: $\boxed{A=\int_a^b[f(x)-g(x)]dx}$.

## Differential equations
- Separable: $\boxed{dy/dx=f(x)g(y)\Rightarrow dy/g(y)=f(x)dx}$.
- Linear: $\boxed{dy/dx+P(x)y=Q(x)}$; $\boxed{\mathrm{IF}=e^{\int P(x)dx}}$; $\boxed{y\,\mathrm{IF}=\int Q(x)\mathrm{IF}\,dx+C}$.
- Homogeneous: $\boxed{dy/dx=F(y/x)}$; put $\boxed{y=vx}$, then $\boxed{dy/dx=v+x\,dv/dx}$.

## Vector algebra and 3D geometry
- $\boxed{|\vec a|=\sqrt{a_1^2+a_2^2+a_3^2}}$; direction cosines obey $\boxed{l^2+m^2+n^2=1}$.
- $\boxed{\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta}$; $\boxed{|\vec a\times\vec b|=|\vec a||\vec b|\sin\theta}$.
- Internal section m:n: $\boxed{\vec p=(n\vec a+m\vec b)/(m+n)}$; line $\boxed{\vec r=\vec a+\lambda\vec b}$.
- **Elements extension:** scalar triple product and volume formulae, when included by the textbook but outside the rationalised CHSE core.

## Linear programming
- Objective: $\boxed{Z=ax+by}$; for bounded feasible polygon evaluate every feasible vertex.

## Probability
- Conditional: $\boxed{P(A\mid B)=P(A\cap B)/P(B)}$.
- Multiplication: $\boxed{P(A\cap B)=P(A)P(B\mid A)}$; independent: $\boxed{P(A\cap B)=P(A)P(B)}$.
- Total probability: $\boxed{P(A)=\sum_iP(E_i)P(A\mid E_i)}$.
- Bayes: $\boxed{P(E_k\mid A)=\dfrac{P(E_k)P(A\mid E_k)}{\sum_iP(E_i)P(A\mid E_i)}}$.
- Discrete mean: $\boxed{E(X)=\sum_i x_ip_i}$.
- **Elements extension:** variance $\boxed{\operatorname{Var}(X)=E(X^2)-[E(X)]^2}$; binomial $\boxed{P(X=r)=\binom nrp^r(1-p)^{n-r}}$, mean $\boxed{np}$, variance $\boxed{np(1-p)}$.
