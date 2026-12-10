---
title: "Integrals — Boards Questions"
description: "CHSE Odisha board-style worked questions adapted from high-priority Elements integration exercise patterns."
sidebar:
  label: "Boards Questions"
  order: 4
---

# Integrals — CHSE Odisha Boards Questions

These are worked practice variants based on **Elements of Mathematics, Chapter 9**. The CHSE 2024 selection sheet highlights questions across Exercises 9(a)–9(k) and Examples 15, 16, 21 and 22. The exercise references are included to help you revisit the relevant textbook section; the question stems below are original adaptations, not verbatim reproductions or dated Board PYQs.

**CHSE core:** substitution, partial fractions, integration by parts, the listed standard forms, the Fundamental Theorem of Calculus and basic definite-integral properties. More involved trigonometric/reduction-formula practice is labelled as Elements extension where appropriate.

## Quick index

| No. | Question type | Method in notes | Exercise pattern to revisit |
|---:|---|---|---|
| 1 | Direct antiderivative | [Direct integration](/topics/maths/integrals/#direct-integration) | [9(a)](#direct-integration) |
| 2 | Find curve from derivative | [Direct integration](/topics/maths/integrals/#direct-integration) | [9(a)](#direct-integration) |
| 3 | Substitution | [Substitution](/topics/maths/integrals/#substitution) | [9(b)](#substitution) |
| 4 | Trigonometric substitution | [Substitution](/topics/maths/integrals/#substitution) | [9(b)](#substitution) |
| 5 | Trigonometric identity | [Trigonometric integrals](/topics/maths/integrals/#trigonometric-integrals) | [9(c)](#trigonometric-integrals) |
| 6 | Product-to-sum | [Trigonometric integrals](/topics/maths/integrals/#trigonometric-integrals) | [9(c)](#trigonometric-integrals) |
| 7 | Quadratic standard form | [Standard forms](/topics/maths/integrals/#standard-quadratic-forms) | [9(d)](#standard-quadratic-forms) |
| 8 | Square-root standard form | [Standard forms](/topics/maths/integrals/#standard-quadratic-forms) | [9(d)](#standard-quadratic-forms) |
| 9 | Partial fractions | [Partial fractions](/topics/maths/integrals/#partial-fractions) | [9(e)](#partial-fractions) |
| 10 | Repeated linear factor | [Partial fractions](/topics/maths/integrals/#partial-fractions) | [9(e)](#partial-fractions) |
| 11 | Integration by parts | [Parts](/topics/maths/integrals/#integration-by-parts) | [9(f)](#integration-by-parts) |
| 12 | Logarithmic integral by parts | [Parts](/topics/maths/integrals/#integration-by-parts) | [9(f)](#integration-by-parts) |
| 13 | Definite integral by FTC | [Definite integrals](/topics/maths/integrals/#definite-integrals-and-the-fundamental-theorem) | [9(h)](#definite-integrals) |
| 14 | Definite integral by substitution | [Definite integrals](/topics/maths/integrals/#definite-integrals-and-the-fundamental-theorem) | [9(h)](#definite-integrals) |
| 15 | Definite integral with an algebraic simplification | [Definite integrals](/topics/maths/integrals/#definite-integrals-and-the-fundamental-theorem) | [9(h)](#definite-integrals) |
| 16 | Odd/even property | [Properties](/topics/maths/integrals/#properties-of-definite-integrals) | [9(j)](#properties-of-definite-integrals) |
| 17 | Reflection property | [Properties](/topics/maths/integrals/#properties-of-definite-integrals) | [9(j)](#properties-of-definite-integrals) |
| 18 | Split interval | [Properties](/topics/maths/integrals/#properties-of-definite-integrals) | [9(j)](#properties-of-definite-integrals) |
| 19 | Reduction formula | [Reduction formulae](/topics/maths/integrals/#reduction-formulae-elements-extension) | Elements extension |
| 20 | Definite integral from a reduction relation | [Reduction formulae](/topics/maths/integrals/#reduction-formulae-elements-extension) | Elements extension |
| 21 | General quadratic denominator | [Standard forms](/topics/maths/integrals/#standard-quadratic-forms) | [9(d)](#further-chse-quadratic-and-radical-forms) |
| 22 | Linear numerator over a quadratic | [Standard forms](/topics/maths/integrals/#standard-quadratic-forms) | [9(d)](#further-chse-quadratic-and-radical-forms) |
| 23 | Reciprocal square root of a quadratic | [Standard forms](/topics/maths/integrals/#standard-quadratic-forms) | [9(d)](#further-chse-quadratic-and-radical-forms) |
| 24 | Linear numerator over a square root | [Standard forms](/topics/maths/integrals/#standard-quadratic-forms) | [9(d)](#further-chse-quadratic-and-radical-forms) |
| 25 | Square root of (a^2-x^2) | [Standard forms](/topics/maths/integrals/#standard-quadratic-forms) | [9(d)](#further-chse-quadratic-and-radical-forms) |
| 26 | Square root of (x^2+a^2) | [Standard forms](/topics/maths/integrals/#standard-quadratic-forms) | [9(d)](#further-chse-quadratic-and-radical-forms) |
| 27 | Square root of (x^2-a^2) | [Standard forms](/topics/maths/integrals/#standard-quadratic-forms) | [9(d)](#further-chse-quadratic-and-radical-forms) |
| 28 | Square root of a general quadratic | [Standard forms](/topics/maths/integrals/#standard-quadratic-forms) | [9(d)](#further-chse-quadratic-and-radical-forms) |

## Direct integration

### Q1. Integrate a polynomial

Evaluate $\int(5x^4-6x^2+4x-7)\,dx$.

**Solution**

$
\begin{aligned}
\int(5x^4-6x^2+4x-7)\,dx
&=x^5-2x^3+2x^2-7x+C.
\end{aligned}
$

Related method: [Direct integration](/topics/maths/integrals/#direct-integration).

### Q2. Determine the curve from its gradient and a point

A curve has gradient $dy/dx=3x^2-4x+2$ and passes through $(1,5)$. Find its equation.

**Solution**

$
y=\int(3x^2-4x+2)\,dx=x^3-2x^2+2x+C.
$

Using $(1,5)$: $5=1-2+2+C$, so $C=4$.

**Answer:** $\boxed{y=x^3-2x^2+2x+4}$.

Related method: [Direct integration](/topics/maths/integrals/#direct-integration).

## Substitution

### Q3. Integrate using the derivative of the inner function

Evaluate $\int 6x(3x^2+1)^4\,dx$.

**Solution**

Put $t=3x^2+1$, so $dt=6x\,dx$.

$
\int t^4\,dt=\frac{t^5}{5}+C
=\boxed{\frac{(3x^2+1)^5}{5}+C}.
$

Related method: [Substitution](/topics/maths/integrals/#substitution).

### Q4. Integrate a trigonometric composite function

Evaluate $\int \dfrac{\cos x}{\sqrt{1-\sin^2x}}\,dx$ for $-\pi/2<x<\pi/2$.

**Solution**

Put $t=\sin x$, $dt=\cos x\,dx$.

$
\int\frac{dt}{\sqrt{1-t^2}}
=\sin^{-1}t+C
=\boxed{\sin^{-1}(\sin x)+C}.
$

On the stated interval, the principal value simplifies to $x+C$.

Related method: [Substitution](/topics/maths/integrals/#substitution).

## Trigonometric integrals

### Q5. Integrate an even power of cosine

Evaluate $\int\cos^2x\,dx$.

**Solution**

$
\begin{aligned}
\int\cos^2x\,dx
&=\frac12\int(1+\cos2x)\,dx\\
&=\boxed{\frac x2+\frac{\sin2x}{4}+C}.
\end{aligned}
$

Related method: [Trigonometric integrals](/topics/maths/integrals/#trigonometric-integrals).

### Q6. Convert a product into a sum

Evaluate $\int\sin3x\cos2x\,dx$.

**Solution**

Use $2\sin A\cos B=\sin(A+B)+\sin(A-B)$.

$
\begin{aligned}
\int\sin3x\cos2x\,dx
&=\frac12\int(\sin5x+\sin x)\,dx\\
&=\boxed{-\frac{\cos5x}{10}-\frac{\cos x}{2}+C}.
\end{aligned}
$

Related method: [Trigonometric integrals](/topics/maths/integrals/#trigonometric-integrals).

## Standard quadratic forms

### Q7. Complete the square and use an inverse tangent

Evaluate $\int\dfrac{dx}{x^2+4x+8}$.

**Solution**

$
x^2+4x+8=(x+2)^2+4.
$

Put $u=x+2$:

$
\int\frac{du}{u^2+2^2}
=\boxed{\frac12\tan^{-1}\left(\frac{x+2}{2}\right)+C}.
$

Related method: [Standard quadratic forms](/topics/maths/integrals/#standard-quadratic-forms).

### Q8. Integrate a square-root standard form

Evaluate $\int\dfrac{dx}{\sqrt{25-x^2}}$.

**Solution**

Use the standard result with $a=5$:

$
\boxed{\int\frac{dx}{\sqrt{25-x^2}}
=\sin^{-1}\left(\frac x5\right)+C}.
$

Related method: [Standard quadratic forms](/topics/maths/integrals/#standard-quadratic-forms).

## Partial fractions

### Q9. Integrate a rational function with distinct factors

Evaluate $\int\dfrac{5x+1}{(x+1)(x+2)}\,dx$.

**Solution**

$
\frac{5x+1}{(x+1)(x+2)}
=\frac{-4}{x+1}+\frac{9}{x+2}.
$

Therefore,

$
\boxed{-4\ln|x+1|+9\ln|x+2|+C}.
$

Related method: [Partial fractions](/topics/maths/integrals/#partial-fractions).

### Q10. Integrate with a repeated linear factor

Evaluate $\int\dfrac{dx}{x(x+1)^2}$.

**Solution**

$
\frac{1}{x(x+1)^2}
=\frac1x-\frac1{x+1}-\frac1{(x+1)^2}.
$

Hence,

$
\boxed{\ln|x|-\ln|x+1|+\frac1{x+1}+C}.
$

Related method: [Partial fractions](/topics/maths/integrals/#partial-fractions).

## Integration by parts

### Q11. Integrate a product of a polynomial and exponential

Evaluate $\int x^2e^x\,dx$.

**Solution**

Take $u=x^2$, $dv=e^x\,dx$. Then $du=2x\,dx$, $v=e^x$.

$
\begin{aligned}
\int x^2e^x\,dx
&=x^2e^x-2\int xe^x\,dx\\
&=x^2e^x-2e^x(x-1)+C\\
&=\boxed{e^x(x^2-2x+2)+C}.
\end{aligned}
$

Related method: [Integration by parts](/topics/maths/integrals/#integration-by-parts).

### Q12. Integrate a logarithm

Evaluate $\int\ln x\,dx$ for $x>0$.

**Solution**

Take $u=\ln x$, $dv=dx$. Then $du=dx/x$, $v=x$.

$
\begin{aligned}
\int\ln x\,dx
&=x\ln x-\int1\,dx\\
&=\boxed{x\ln x-x+C}.
\end{aligned}
$

Related method: [Integration by parts](/topics/maths/integrals/#integration-by-parts).

## Definite integrals

### Q13. Evaluate by the Fundamental Theorem

Evaluate $\int_1^3(2x+1)\,dx$.

**Solution**

$
\begin{aligned}
\int_1^3(2x+1)\,dx
&=[x^2+x]_1^3\\
&=(9+3)-(1+1)\\
&=\boxed{10}.
\end{aligned}
$

Related method: [Definite integrals](/topics/maths/integrals/#definite-integrals-and-the-fundamental-theorem).

### Q14. Change variable and both limits

Evaluate $\int_0^1 2x\sqrt{1+x^2}\,dx$.

**Solution**

Put $t=1+x^2$, so $dt=2x\,dx$. When $x=0$, $t=1$; when $x=1$, $t=2$.

$
\int_1^2\sqrt t\,dt
=\left[\frac23t^{3/2}\right]_1^2
=\boxed{\frac23(2\sqrt2-1)}.
$

Related method: [Definite integrals](/topics/maths/integrals/#definite-integrals-and-the-fundamental-theorem).

### Q15. Simplify before evaluating

Evaluate $\int_0^1\dfrac{2x+1}{x^2+x+1}\,dx$.

**Solution**

The numerator is the derivative of the denominator.

$
\begin{aligned}
I&=\left[\ln(x^2+x+1)\right]_0^1\\
&=\ln3-\ln1\\
&=\boxed{\ln3}.
\end{aligned}
$

Related method: [Definite integrals](/topics/maths/integrals/#definite-integrals-and-the-fundamental-theorem).

## Properties of definite integrals

### Q16. Use odd symmetry

Evaluate $\int_{-\pi}^{\pi}x^5\cos x\,dx$.

**Solution**

$x^5$ is odd and $\cos x$ is even, so their product is odd. Therefore,

$
\boxed{\int_{-\pi}^{\pi}x^5\cos x\,dx=0}.
$

Related method: [Properties of definite integrals](/topics/maths/integrals/#properties-of-definite-integrals).

### Q17. Use the reflection property

Evaluate $I=\int_0^{\pi/2}\dfrac{dx}{1+\tan x}$.

**Solution**

Using $x\mapsto\pi/2-x$:

$
I=\int_0^{\pi/2}\frac{dx}{1+\cot x}
=\int_0^{\pi/2}\frac{\tan x}{1+\tan x}\,dx.
$

Adding the two expressions:

$
2I=\int_0^{\pi/2}1\,dx=\frac{\pi}{2}.
$

**Answer:** $\boxed{I=\pi/4}$.

Related method: [Properties of definite integrals](/topics/maths/integrals/#properties-of-definite-integrals).

### Q18. Split a definite integral at a sign change

Evaluate $\int_{-1}^{2}|x|\,dx$.

**Solution**

Split at $x=0$, where the sign of $x$ changes:

$
\begin{aligned}
I&=\int_{-1}^{0}(-x)\,dx+\int_0^2x\,dx\\
&=\left[-\frac{x^2}{2}\right]_{-1}^{0}
+\left[\frac{x^2}{2}\right]_0^2\\
&=\frac12+2=\boxed{\frac52}.
\end{aligned}
$

Related method: [Properties of definite integrals](/topics/maths/integrals/#properties-of-definite-integrals).

## Reduction formulae — Elements extension

### Q19. Establish a reduction relation for powers of sine

For $I_n=\int\sin^n x\,dx$, show the reduction relation for $n>1$.

**Solution**

Write $I_n=\int\sin^{n-1}x\sin x\,dx$. Integrate by parts with $u=\sin^{n-1}x$ and $dv=\sin x\,dx$.

$
\begin{aligned}
I_n
&=-\sin^{n-1}x\cos x
+(n-1)\int\sin^{n-2}x\cos^2x\,dx\\
&=-\sin^{n-1}x\cos x
+(n-1)(I_{n-2}-I_n).
\end{aligned}
$

Rearranging:

$
\boxed{I_n=-\frac{\sin^{n-1}x\cos x}{n}
+\frac{n-1}{n}I_{n-2}}.
$

Related method: [Reduction formulae](/topics/maths/integrals/#reduction-formulae-elements-extension).

### Q20. Evaluate a definite integral using the reduction relation

Evaluate $\int_0^{\pi/2}\sin^4x\,dx$.

**Solution**

For $I_n=\int_0^{\pi/2}\sin^n x\,dx$, the boundary term in the reduction formula vanishes:

$
I_n=\frac{n-1}{n}I_{n-2}.
$

$
I_4=\frac34I_2
=\frac34\cdot\frac12I_0
=\frac38\cdot\frac{\pi}{2}
=\boxed{\frac{3\pi}{16}}.
$

Related method: [Reduction formulae](/topics/maths/integrals/#reduction-formulae-elements-extension).

## Further CHSE quadratic and radical forms

### Q21. Integrate the reciprocal of a general quadratic

Evaluate \(\int\frac{dx}{2x^2+3x+5}\).

**Solution**

Here \(a=2,b=3,c=5\), so \(4ac-b^2=31>0\).

$
\begin{aligned}
\int\frac{dx}{2x^2+3x+5}
&=\frac{2}{\sqrt{31}}
\tan^{-1}\left(\frac{4x+3}{\sqrt{31}}\right)+C.
\end{aligned}
$

### Q22. Integrate a linear numerator over a quadratic

Evaluate \(\int\frac{3x+5}{x^2+4x+8}\,dx\).

**Solution**

The derivative of the denominator is \(2x+4\), and

$
3x+5=\frac32(2x+4)-1.
$

$
\begin{aligned}
I&=\frac32\ln(x^2+4x+8)
-\int\frac{dx}{(x+2)^2+4}\\
&=\boxed{\frac32\ln(x^2+4x+8)
-\frac12\tan^{-1}\left(\frac{x+2}{2}\right)+C}.
\end{aligned}
$

### Q23. Integrate the reciprocal square root of a quadratic

Evaluate \(\int\frac{dx}{\sqrt{x^2+2x+5}}\).

**Solution**

Complete the square:

$
x^2+2x+5=(x+1)^2+4.
$

$
\boxed{\int\frac{dx}{\sqrt{x^2+2x+5}}
=\ln\left|x+1+\sqrt{x^2+2x+5}\right|+C}.
$

### Q24. Integrate a linear numerator over a square root

Evaluate \(\int\frac{2x+5}{\sqrt{x^2+4x+8}}\,dx\).

**Solution**

Write \(2x+5=(2x+4)+1\), where \(2x+4\) is the derivative of the radicand.

$
\begin{aligned}
I&=2\sqrt{x^2+4x+8}
+\int\frac{dx}{\sqrt{(x+2)^2+4}}\\
&=\boxed{2\sqrt{x^2+4x+8}
+\ln\left|x+2+\sqrt{x^2+4x+8}\right|+C}.
\end{aligned}
$

### Q25. Integrate the square root of \(a^2-x^2\)

Evaluate \(\int\sqrt{9-x^2}\,dx\).

**Solution**

Use the standard result with \(a=3\):

$
\boxed{
\int\sqrt{9-x^2}\,dx
=\frac{x}{2}\sqrt{9-x^2}
+\frac92\sin^{-1}\left(\frac x3\right)+C
}.
$

### Q26. Integrate the square root of \(x^2+a^2\)

Evaluate \(\int\sqrt{x^2+4}\,dx\).

**Solution**

Use the standard result with \(a=2\):

$
\boxed{
\int\sqrt{x^2+4}\,dx
=\frac{x}{2}\sqrt{x^2+4}
+2\ln\left|x+\sqrt{x^2+4}\right|+C
}.
$

### Q27. Integrate the square root of \(x^2-a^2\)

Evaluate \(\int\sqrt{x^2-9}\,dx\), for \(x>3\).

**Solution**

Use the standard result with \(a=3\):

$
\boxed{
\int\sqrt{x^2-9}\,dx
=\frac{x}{2}\sqrt{x^2-9}
-\frac92\ln\left|x+\sqrt{x^2-9}\right|+C
}.
$

### Q28. Integrate the square root of a general quadratic

Evaluate \(\int\sqrt{2x^2+4x+5}\,dx\).

**Solution**

Complete the square:

$
2x^2+4x+5=2(x+1)^2+3.
$

With \(a=2,b=4,c=5\), the general quadratic formula gives

$
\boxed{
\int\sqrt{2x^2+4x+5}\,dx
=\frac{x+1}{2}\sqrt{2x^2+4x+5}
+\frac{3}{2\sqrt2}
\ln\left|4x+4+2\sqrt2\sqrt{2x^2+4x+5}\right|+C
}.
$


