---
title: "Integrals — Formula Sheet"
description: "Compact Class XII integral calculus final results with unboxed assumptions, identities and case conditions."
sidebar:
  label: "Formula Sheet"
  order: 2
tags:
  - "Power-rule integral"
  - "Logarithmic integral"
  - "Exponential integral"
  - "Basic trigonometric antiderivatives"
  - "Substitution rule"
  - "Half-angle identities"
  - "Product-to-sum identities"
  - "Quadratic denominator forms"
  - "Radical quadratic forms"
  - "Partial fractions"
  - "Integration by parts"
  - "ILATE"
  - "Definite integrals"
  - "Fundamental theorem of calculus"
  - "Definite-integral properties"
  - "Even integrands"
  - "Odd integrands"
  - "Reduction formulae"
  - "Reduction formulae"
---

# Integrals — Formula Sheet

[Full notes and method examples](/topics/maths/integrals/)

Only the final integral results are boxed. Variable choices, assumptions, domains and supporting identities remain unboxed. Separate formula variants are spaced apart.

## Basic antiderivatives

For $n\ne -1$:

<!-- formula-result -->
$
\boxed{\int x^n\,dx=\frac{x^{n+1}}{n+1}+C}
$

<!-- formula-result -->
$
\boxed{\int\frac{dx}{x}=\ln|x|+C}
$

<!-- formula-result -->
$
\boxed{\int e^x\,dx=e^x+C}
$

For $a>0$ and $a\ne1$:

<!-- formula-result -->
$
\boxed{\int a^x\,dx=\frac{a^x}{\ln a}+C}
$

<!-- formula-result -->
$
\boxed{\int\sin x\,dx=-\cos x+C}
$

<!-- formula-result -->
$
\boxed{\int\cos x\,dx=\sin x+C}
$

<!-- formula-result -->
$
\boxed{\int\sec^2x\,dx=\tan x+C}
$

<!-- formula-result -->
$
\boxed{\int\csc^2x\,dx=-\cot x+C}
$

<!-- formula-result -->
$
\boxed{\int\sec x\tan x\,dx=\sec x+C}
$

<!-- formula-result -->
$
\boxed{\int\csc x\cot x\,dx=-\csc x+C}
$

## Substitution

Choose $t=g(x)$, so $dt=g'(x)\,dx$.

<!-- formula-result -->
$
\boxed{\int f(g(x))g'(x)\,dx=\int f(t)\,dt}
$

For a definite integral, transform both limits: $x=a\mapsto t=g(a)$ and $x=b\mapsto t=g(b)$.

## Trigonometric identities

These identities are supporting tools; they are not boxed as final integral answers.

$
\sin^2x=\frac{1-\cos2x}{2}
$

$
\cos^2x=\frac{1+\cos2x}{2}
$

$
2\sin A\cos B=\sin(A+B)+\sin(A-B)
$

$
2\cos A\cos B=\cos(A+B)+\cos(A-B)
$

$
2\sin A\sin B=\cos(A-B)-\cos(A+B)
$

## Standard quadratic forms

Assume $a>0$. Each denominator must be non-zero and each square root must be real.

<!-- formula-result -->
$
\boxed{\int\frac{dx}{x^2+a^2}=\frac1a\tan^{-1}\frac xa+C}
$

<!-- formula-result -->
$
\boxed{\int\frac{dx}{a^2-x^2}=\frac1{2a}\ln\left|\frac{a+x}{a-x}\right|+C}
$

<!-- formula-result -->
$
\boxed{\int\frac{dx}{x^2-a^2}=\frac1{2a}\ln\left|\frac{x-a}{x+a}\right|+C}
$

<!-- formula-result -->
$
\boxed{\int\frac{dx}{\sqrt{a^2-x^2}}=\sin^{-1}\frac xa+C}
$

<!-- formula-result -->
$
\boxed{\int\frac{dx}{\sqrt{x^2+a^2}}=\ln\left|x+\sqrt{x^2+a^2}\right|+C}
$

<!-- formula-result -->
$
\boxed{\int\frac{dx}{\sqrt{x^2-a^2}}=\ln\left|x+\sqrt{x^2-a^2}\right|+C}
$

For a general quadratic, let $Q=ax^2+bx+c$, $a\ne0$, and $D=b^2-4ac$. Complete the square:

$
Q=\frac{(2ax+b)^2-D}{4a}
$

## General rational quadratic forms

For $D<0$:

<!-- formula-result -->
$
\boxed{\int\frac{dx}{Q}=\frac{2}{\sqrt{-D}}\tan^{-1}\left(\frac{2ax+b}{\sqrt{-D}}\right)+C}
$

For $D>0$:

<!-- formula-result -->
$
\boxed{\int\frac{dx}{Q}=\frac1{\sqrt D}\ln\left|\frac{2ax+b-\sqrt D}{2ax+b+\sqrt D}\right|+C}
$

For $D=0$:

<!-- formula-result -->
$
\boxed{\int\frac{dx}{Q}=-\frac2{2ax+b}+C}
$

For a linear numerator, split it into a multiple of $Q'=2ax+b$ and a constant:

<!-- formula-result -->
$
\boxed{\int\frac{px+q}{Q}\,dx=\frac{p}{2a}\ln|Q|+\left(q-\frac{pb}{2a}\right)\int\frac{dx}{Q}}
$

## General radical quadratic forms

Let $Q=ax^2+bx+c$. For $a>0$, $Q>0$ and $D\ne0$:

<!-- formula-result -->
$
\boxed{\int\frac{dx}{\sqrt Q}=\frac1{\sqrt a}\ln\left|2ax+b+2\sqrt a\sqrt Q\right|+C}
$

<!-- formula-result -->
$
\boxed{\int\sqrt Q\,dx=\frac{(2ax+b)\sqrt Q}{4a}+\frac{4ac-b^2}{8a^{3/2}}\ln\left|2ax+b+2\sqrt a\sqrt Q\right|+C}
$

For $a>0$ and $D=0$, put $h=-\frac{b}{2a}$, so $Q=a(x-h)^2$.

On $x>h$:

<!-- formula-result -->
$
\boxed{\int\frac{dx}{\sqrt Q}=\frac1{\sqrt a}\ln|x-h|+C}
$

On $x<h$:

<!-- formula-result -->
$
\boxed{\int\frac{dx}{\sqrt Q}=-\frac1{\sqrt a}\ln|x-h|+C}
$

For either side of $h$:

<!-- formula-result -->
$
\boxed{\int\sqrt Q\,dx=\frac{\sqrt a}{2}(x-h)|x-h|+C}
$

For $a<0$, put $A=-a>0$, $h=-\frac{b}{2a}$ and $B=c+\frac{b^2}{4A}$. Require $B>0$ and $|x-h|<\sqrt{B/A}$, so $Q=B-A(x-h)^2$.

<!-- formula-result -->
$
\boxed{\int\frac{dx}{\sqrt Q}=\frac1{\sqrt A}\sin^{-1}\left(\sqrt{\frac AB}(x-h)\right)+C}
$

<!-- formula-result -->
$
\boxed{\int\sqrt Q\,dx=\frac{x-h}{2}\sqrt Q+\frac{B}{2\sqrt A}\sin^{-1}\left(\sqrt{\frac AB}(x-h)\right)+C}
$

For any $a\ne0$, the linear-numerator radical form is:

<!-- formula-result -->
$
\boxed{\int\frac{px+q}{\sqrt Q}\,dx=\frac pa\sqrt Q+\left(q-\frac{pb}{2a}\right)\int\frac{dx}{\sqrt Q}}
$

## Partial fractions

These are decomposition setups, not final antiderivatives.

Distinct linear factors:

$
\frac{P(x)}{(x-a)(x-b)}=\frac{A}{x-a}+\frac{B}{x-b}
$

Repeated linear factor:

$
\frac{P(x)}{(x-a)^2}=\frac{A}{x-a}+\frac{B}{(x-a)^2}
$

Irreducible quadratic factor:

$
\frac{P(x)}{x^2+px+q}=\frac{Ax+B}{x^2+px+q}
$

If $\deg P\ge\deg Q$, perform polynomial division before decomposing.

## Integration by parts

<!-- formula-result -->
$
\boxed{\int u\,dv=uv-\int v\,du}
$

ILATE is a selection cue, not a formula: inverse trigonometric → logarithmic → algebraic → trigonometric → exponential.

A useful recognised result is:

<!-- formula-result -->
$
\boxed{\int e^x\{f(x)+f'(x)\}\,dx=e^xf(x)+C}
$

## Definite-integral properties

For an antiderivative $F'(x)=f(x)$:

<!-- formula-result -->
$
\boxed{\int_a^b f(x)\,dx=F(b)-F(a)}
$

Reversing the limits:

<!-- formula-result -->
$
\boxed{\int_a^b f(x)\,dx=-\int_b^a f(x)\,dx}
$

Splitting the interval:

<!-- formula-result -->
$
\boxed{\int_a^b f(x)\,dx=\int_a^c f(x)\,dx+\int_c^b f(x)\,dx}
$

Reflection property:

<!-- formula-result -->
$
\boxed{\int_a^b f(x)\,dx=\int_a^b f(a+b-x)\,dx}
$

For $f$ odd on $[-a,a]$:

<!-- formula-result -->
$
\boxed{\int_{-a}^{a}f(x)\,dx=0}
$

For $f$ even on $[-a,a]$:

<!-- formula-result -->
$
\boxed{\int_{-a}^{a}f(x)\,dx=2\int_0^a f(x)\,dx}
$

## Common traps

- Add $+C$ to every indefinite integral; do not add it to a definite integral.
- Use $\ln|x|$ for the antiderivative of $1/x$.
- The sign in integration by parts is minus.
- Repeated factors need a partial-fraction term for every power.
- For a definite integral, subtract the lower-limit value from the upper-limit value.
- When changing variable in a definite integral, change both limits.
- Test odd/even symmetry before calculating.
