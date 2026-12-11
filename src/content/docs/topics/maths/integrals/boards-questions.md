---
title: "Integrals — Boards Questions"
description: "Thirty worked, syllabus-mapped Class XII Mathematics practice questions for the CHSE Odisha Integrals unit."
sidebar:
  label: "Boards Questions"
  order: 4
---

# Integrals — Boards Questions

## Quick navigation

- [Basic antiderivatives and substitution](#basic-antiderivatives-and-substitution)
- [Trigonometric and standard forms](#trigonometric-and-standard-forms)
- [General quadratic and radical forms](#general-quadratic-and-radical-forms)
- [Partial fractions and integration by parts](#partial-fractions-and-integration-by-parts)
- [Definite integrals and their properties](#definite-integrals-and-their-properties)

These are independently worded **Practice** questions mapped to the published CHSE syllabus and the Odisha Class XII Mathematics workbook. They are not presented as verbatim CHSE PYQs or as predictions of a future paper. Source limitations are recorded in [Resources](/topics/maths/integrals/resources/).

## Basic antiderivatives and substitution

### Q01 — Power rule

**Practice**

Evaluate $\int (5x^4-3x^2+2)\,dx$.

**Answer**

Integrate each term separately:

$
\begin{aligned}
\int (5x^4-3x^2+2)\,dx
&=x^5-x^3+2x+C.
\end{aligned}
$

$
\boxed{x^5-x^3+2x+C}
$

### Q02 — The logarithmic standard integral

**Practice**

Evaluate $\int \left(3x^2+\frac{4}{x}\right)\,dx$, for $x\ne0$.

**Answer**

Use the power rule for the polynomial term and the logarithmic form for $1/x$:

$
\begin{aligned}
\int \left(3x^2+\frac4x\right)\,dx
&=x^3+4\ln|x|+C.
\end{aligned}
$

$
\boxed{x^3+4\ln|x|+C}
$

### Q03 — Reverse chain rule

**Practice**

Evaluate $\int 6x(3x^2+2)^4\,dx$.

**Answer**

Put $u=3x^2+2$. Then $du=6x\,dx$.

$
\begin{aligned}
\int 6x(3x^2+2)^4\,dx
&=\int u^4\,du\\
&=\frac{u^5}{5}+C.
\end{aligned}
$

Substitute back:

$
\boxed{\frac{(3x^2+2)^5}{5}+C}
$

### Q04 — Exponential substitution

**Practice**

Evaluate $\int e^{2x+1}\,dx$.

**Answer**

Let $u=2x+1$, so $du=2\,dx$.

$
\begin{aligned}
\int e^{2x+1}\,dx \\
&=\frac12\int e^u\,du \\
&=\boxed{\frac12e^{2x+1}+C}.
\end{aligned}
$

### Q05 — Substitution with a rational expression

**Practice**

Evaluate $\int \frac{2x+3}{x^2+3x+7}\,dx$.

**Answer**

The numerator is the derivative of the denominator. Put $u=x^2+3x+7$, so $du=(2x+3)\,dx$.

$
\begin{aligned}
\int\frac{2x+3}{x^2+3x+7}\,dx \\
&=\int\frac{du}{u} \\
&=\boxed{\ln(x^2+3x+7)+C}.
\end{aligned}
$

The quadratic is positive for every real $x$, since its discriminant is negative.

## Trigonometric and standard forms

### Q06 — Product-to-sum identity

**Practice**

Evaluate $\int \sin 3x\cos 2x\,dx$.

**Answer**

Use $2\sin A\cos B=\sin(A+B)+\sin(A-B)$:

$
\begin{aligned}
\int\sin3x\cos2x\,dx
&=\frac12\int(\sin5x+\sin x)\,dx\\
&=-\frac{\cos5x}{10}-\frac{\cos x}{2}+C.
\end{aligned}
$

$
\boxed{-\frac{\cos5x}{10}-\frac{\cos x}{2}+C}
$

### Q07 — Even power of sine

**Practice**

Evaluate $\int\sin^2x\,dx$.

**Answer**

Use $\sin^2x=(1-\cos2x)/2$:

$
\begin{aligned}
\int\sin^2x\,dx
&=\frac12\int(1-\cos2x)\,dx\\
&=\boxed{\frac{x}{2}-\frac{\sin2x}{4}+C}.
\end{aligned}
$

### Q08 — Inverse-tangent form

**Practice**

Evaluate $\int\frac{dx}{x^2+16}$.

**Answer**

Use the standard form

$
\begin{aligned}
\int\frac{dx}{x^2+a^2} \\
&=\frac1a\tan^{-1}\left(\frac xa\right)+C.
\end{aligned}
$

For $a=4$,

$
\boxed{\frac14\tan^{-1}\left(\frac{x}{4}\right)+C}.
$

### Q09 — Difference of two squares

**Practice**

Evaluate $\int\frac{dx}{25-x^2}$, for $-5<x<5$.

**Answer**

Using partial fractions,

$
\begin{aligned}
\frac1{25-x^2} \\
&=\frac1{10}\left(\frac1{5+x}+\frac1{5-x}\right).
\end{aligned}
$

Therefore,

$
\begin{aligned}
\int\frac{dx}{25-x^2}
&=\frac1{10}\ln|5+x|-\frac1{10}\ln|5-x|+C\\
&=\boxed{\frac1{10}\ln\left|\frac{5+x}{5-x}\right|+C}.
\end{aligned}
$

### Q10 — Reciprocal square-root form

**Practice**

Evaluate $\int\frac{dx}{\sqrt{x^2+9}}$.

**Answer**

Use the standard result

$
\begin{aligned}
\int\frac{dx}{\sqrt{x^2+a^2}} \\
&=\ln\left|x+\sqrt{x^2+a^2}\right|+C.
\end{aligned}
$

For $a=3$,

$
\boxed{\ln\left|x+\sqrt{x^2+9}\right|+C}.
$

### Q11 — Inverse-sine form

**Practice**

Evaluate $\int\frac{dx}{\sqrt{16-x^2}}$, for $-4<x<4$.

**Answer**

The standard inverse-sine derivative gives

$
\boxed{\sin^{-1}\left(\frac{x}{4}\right)+C}.
$

### Q12 — Square root of $x^2-a^2$ in the denominator

**Practice**

Evaluate $\int\frac{dx}{\sqrt{x^2-4}}$, on an interval where $|x|>2$.

**Answer**

For the standard real form,

$
\begin{aligned}
\int\frac{dx}{\sqrt{x^2-a^2}} \\
&=\ln\left|x+\sqrt{x^2-a^2}\right|+C.
\end{aligned}
$

Put $a=2$:

$
\boxed{\ln\left|x+\sqrt{x^2-4}\right|+C}.
$

## General quadratic and radical forms

### Q13 — Reciprocal of a general quadratic

**Practice**

Evaluate $\int\frac{dx}{x^2+2x+5}$.

**Answer**

Complete the square:

$
x^2+2x+5=(x+1)^2+4.
$

Put $u=x+1$. Then

$
\begin{aligned}
\int\frac{dx}{x^2+2x+5}
&=\int\frac{du}{u^2+2^2}\\
&=\boxed{\frac12\tan^{-1}\left(\frac{x+1}{2}\right)+C}.
\end{aligned}
$

### Q14 — Reciprocal of a quadratic with positive discriminant

**Practice**

Evaluate $\int\frac{dx}{x^2-5x+6}$.

**Answer**

Factorise and use partial fractions:

$
\begin{aligned}
\frac1{x^2-5x+6}
&=\frac1{(x-2)(x-3)}\\
&=-\frac1{x-2}+\frac1{x-3}.
\end{aligned}
$

Thus

$
\boxed{\ln\left|\frac{x-3}{x-2}\right|+C}.
$

### Q15 — Linear numerator over a quadratic

**Practice**

Evaluate $\int\frac{4x+3}{2x^2+3x+5}\,dx$.

**Answer**

The derivative of the denominator is $4x+3$. Hence, with $u=2x^2+3x+5$,

$
\boxed{\ln(2x^2+3x+5)+C}.
$

The denominator is positive for all real $x$.

### Q16 — Linear numerator over a square root

**Practice**

Evaluate $\int\frac{x+2}{\sqrt{x^2+4x+8}}\,dx$.

**Answer**

Put $Q=x^2+4x+8$. Then $Q'=2x+4$, so $x+2=Q'/2$.

$
\begin{aligned}
\int\frac{x+2}{\sqrt Q}\,dx
&=\frac12\int Q^{-1/2}\,dQ\\
&=\sqrt Q+C.
\end{aligned}
$

$
\boxed{\sqrt{x^2+4x+8}+C}
$

### Q17 — Square root of $a^2-x^2$

**Practice**

Evaluate $\int\sqrt{9-x^2}\,dx$.

**Answer**

Use the standard result

$
\begin{aligned}
\int\sqrt{a^2-x^2}\,dx \\
&=\frac{x}{2}\sqrt{a^2-x^2} \\
&+\frac{a^2}{2}\sin^{-1}\left(\frac xa\right)+C.
\end{aligned}
$

For $a=3$,

$
\begin{aligned}
\boxed{\frac{x}{2}\sqrt{9-x^2} \\
&+\frac92\sin^{-1}\left(\frac x3\right)+C}.
\end{aligned}
$

### Q18 — Square root of $x^2-a^2$

**Practice**

Evaluate $\int\sqrt{x^2-4}\,dx$, for $x>2$.

**Answer**

Use

$
\begin{aligned}
\int\sqrt{x^2-a^2}\,dx \\
&=\frac{x}{2}\sqrt{x^2-a^2} \\
&-\frac{a^2}{2}\ln\left|x+\sqrt{x^2-a^2}\right|+C.
\end{aligned}
$

For $a=2$,

$
\begin{aligned}
\boxed{\frac{x}{2}\sqrt{x^2-4} \\
&-2\ln\left|x+\sqrt{x^2-4}\right|+C}.
\end{aligned}
$

### Q19 — Square root of a positive-leading quadratic

**Practice**

Evaluate $\int\sqrt{x^2+2x+5}\,dx$.

**Answer**

Complete the square using $u=x+1$:

$
x^2+2x+5=u^2+4.
$

The standard result is

$
\begin{aligned}
\int\sqrt{u^2+a^2}\,du \\
&=\frac12\left(u\sqrt{u^2+a^2} \\
&+a^2\ln\left|u+\sqrt{u^2+a^2}\right|\right)+C.
\end{aligned}
$

Therefore,

$
\begin{aligned}
\boxed{\frac12\left((x+1)\sqrt{x^2+2x+5} \\
&+4\ln\left|x+1+\sqrt{x^2+2x+5}\right|\right)+C}.
\end{aligned}
$

### Q20 — Square root of a negative-leading quadratic

**Practice**

Evaluate $\int\sqrt{4-x^2}\,dx$, for $-2<x<2$.

**Answer**

This is the $a^2-x^2$ form with $a=2$:

$
\begin{aligned}
\boxed{\frac{x}{2}\sqrt{4-x^2} \\
&+2\sin^{-1}\left(\frac x2\right)+C}.
\end{aligned}
$

## Partial fractions and integration by parts

### Q21 — Distinct linear factors

**Practice**

Evaluate $\int\frac{dx}{(x-1)(x+2)}$.

**Answer**

Write

$
\begin{aligned}
\frac1{(x-1)(x+2)} \\
&=\frac{A}{x-1}+\frac{B}{x+2}.
\end{aligned}
$

Solving $1=A(x+2)+B(x-1)$ gives $A=1/3$ and $B=-1/3$. Hence

$
\boxed{\frac13\ln\left|\frac{x-1}{x+2}\right|+C}.
$

### Q22 — Repeated linear factor

**Practice**

Evaluate $\int\frac{dx}{x(x+1)^2}$.

**Answer**

Decompose:

$
\begin{aligned}
\frac1{x(x+1)^2} \\
&=\frac1x-\frac1{x+1}-\frac1{(x+1)^2}.
\end{aligned}
$

Integrating term-by-term,

$
\boxed{\ln|x|-\ln|x+1|+\frac1{x+1}+C}.
$

### Q23 — Irreducible quadratic factor

**Practice**

Evaluate $\int\frac{2x+3}{x^2+4x+8}\,dx$.

**Answer**

Write $2x+3=(2x+4)-1$:

$
\begin{aligned}
\int\frac{2x+3}{x^2+4x+8}\,dx
&=\int\frac{2x+4}{x^2+4x+8}\,dx
-\int\frac{dx}{(x+2)^2+4}\\
&=\ln(x^2+4x+8)
-\frac12\tan^{-1}\left(\frac{x+2}{2}\right)+C.
\end{aligned}
$

$
\begin{aligned}
\boxed{\ln(x^2+4x+8) \\
&-\frac12\tan^{-1}\left(\frac{x+2}{2}\right)+C}
\end{aligned}
$

### Q24 — Improper rational function

**Practice**

Evaluate $\int\frac{x^2+1}{x+1}\,dx$.

**Answer**

Divide first:

$
\frac{x^2+1}{x+1}=x-1+\frac2{x+1}.
$

Therefore,

$
\boxed{\frac{x^2}{2}-x+2\ln|x+1|+C}.
$

### Q25 — Integration by parts with an exponential

**Practice**

Evaluate $\int xe^{2x}\,dx$.

**Answer**

Choose $u=x$, $dv=e^{2x}\,dx$. Then $du=dx$ and $v=e^{2x}/2$.

$
\begin{aligned}
\int xe^{2x}\,dx
&=\frac{xe^{2x}}2-\frac12\int e^{2x}\,dx\\
&=\frac{xe^{2x}}2-\frac{e^{2x}}4+C.
\end{aligned}
$

$
\boxed{\frac{e^{2x}}4(2x-1)+C}
$

### Q26 — Integration by parts with a logarithm

**Practice**

Evaluate $\int\ln x\,dx$, for $x>0$.

**Answer**

Take $u=\ln x$ and $dv=dx$. Then $du=dx/x$ and $v=x$.

$
\begin{aligned}
\int\ln x\,dx
&=x\ln x-\int 1\,dx\\
&=\boxed{x\ln x-x+C}.
\end{aligned}
$

### Q27 — Integration by parts with a trigonometric function

**Practice**

Evaluate $\int x\cos 2x\,dx$.

**Answer**

Choose $u=x$, $dv=\cos2x\,dx$. Then $du=dx$, $v=\sin2x/2$.

$
\begin{aligned}
\int x\cos2x\,dx
&=\frac{x\sin2x}{2}
-\frac12\int\sin2x\,dx\\
&=\boxed{\frac{x\sin2x}{2}+\frac{\cos2x}{4}+C}.
\end{aligned}
$

## Definite integrals and their properties

### Q28 — Fundamental Theorem of Calculus

**Practice**

Evaluate $\int_0^2(3x^2+2x)\,dx$.

**Answer**

An antiderivative is $F(x)=x^3+x^2$.

$
\begin{aligned}
\int_0^2(3x^2+2x)\,dx
&=F(2)-F(0)\\
&=(8+4)-0\\
&=\boxed{12}.
\end{aligned}
$

### Q29 — Reflection property

**Practice**

Evaluate $\int_0^{\pi/2}\frac{\sin x}{\sin x+\cos x}\,dx$.

**Answer**

Let

$
I=\int_0^{\pi/2}\frac{\sin x}{\sin x+\cos x}\,dx.
$

Using $x\mapsto\pi/2-x$,

$
I=\int_0^{\pi/2}\frac{\cos x}{\sin x+\cos x}\,dx.
$

Add the two expressions:

$
2I=\int_0^{\pi/2}1\,dx=\frac\pi2.
$

$
\boxed{I=\frac\pi4}
$

### Q30 — Odd-function property

**Practice**

Evaluate $\int_{-2}^{2}(x^5+3x^3-4x)\,dx$.

**Answer**

Every term is an odd function, so their sum is odd. The integral of an odd function over a symmetric interval is zero:

$
\boxed{\int_{-2}^{2}(x^5+3x^3-4x)\,dx=0}.
$
