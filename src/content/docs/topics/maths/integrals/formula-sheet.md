---
title: "Integrals — Formula Sheet"
description: "Compact Class XII integral calculus formula sheet from Odisha Elements."
sidebar:
  label: "Formula Sheet"
  order: 2
---

# Integrals — Formula Sheet

[Full notes and method examples](/topics/maths/integrals/) · [Solved board questions](/topics/maths/integrals/boards-questions/)

## Basic antiderivatives

$
\begin{aligned}
\int x^n\,dx&=\frac{x^{n+1}}{n+1}+C &&(n\ne-1),\\
\int\frac{dx}{x}&=\ln|x|+C,\\
\int e^x\,dx&=e^x+C,\\
\int a^x\,dx&=\frac{a^x}{\ln a}+C,\\
\int\sin x\,dx&=-\cos x+C,\\
\int\cos x\,dx&=\sin x+C,\\
\int\sec^2x\,dx&=\tan x+C,\\
\int\csc^2x\,dx&=-\cot x+C,\\
\int\sec x\tan x\,dx&=\sec x+C,\\
\int\csc x\cot x\,dx&=-\csc x+C.
\end{aligned}
$

## Substitution

$
\int f(g(x))g'(x)\,dx=\int f(t)\,dt,\quad t=g(x)
$

Change limits to $g(a),g(b)$ for definite integrals.

## Trigonometric identities

$
\sin^2x=\frac{1-\cos2x}{2},\qquad
\cos^2x=\frac{1+\cos2x}{2}
$

$
\begin{aligned}
2\sin A\cos B&=\sin(A+B)+\sin(A-B),\\
2\cos A\cos B&=\cos(A+B)+\cos(A-B),\\
2\sin A\sin B&=\cos(A-B)-\cos(A+B).
\end{aligned}
$

## Standard quadratic forms ($a>0$)

$
\begin{aligned}
\int\frac{dx}{x^2+a^2}
&=\frac1a\tan^{-1}\frac xa+C,\\
\int\frac{dx}{a^2-x^2}
&=\frac1{2a}\ln\left|\frac{a+x}{a-x}\right|+C,\\
\int\frac{dx}{x^2-a^2}
&=\frac1{2a}\ln\left|\frac{x-a}{x+a}\right|+C,\\
\int\frac{dx}{\sqrt{a^2-x^2}}
&=\sin^{-1}\frac xa+C,\\
\int\frac{dx}{\sqrt{x^2+a^2}}
&=\ln|x+\sqrt{x^2+a^2}|+C,\\
\int\frac{dx}{\sqrt{x^2-a^2}}
&=\ln|x+\sqrt{x^2-a^2}|+C.
\end{aligned}
$

Complete the square in $ax^2+bx+c$ before applying a standard form.

## Partial fractions

- Distinct linear: $\frac{A}{x-a}+\frac{B}{x-b}$.
- Repeated linear: $\frac{A_1}{x-a}+\frac{A_2}{(x-a)^2}+\cdots$.
- Irreducible quadratic: $\frac{Ax+B}{x^2+px+q}$.
- Improper rational function: polynomial division first.

## Integration by parts

$
\int u\,dv=uv-\int v\,du
$

A useful selection cue is ILATE: inverse trig → logarithmic → algebraic → trigonometric → exponential.

$
\int e^x\{f(x)+f'(x)\}\,dx=e^xf(x)+C
$

## Definite-integral properties

$
\begin{aligned}
\int_a^b f(x)\,dx&=F(b)-F(a),\\
\int_a^b f(x)\,dx&=-\int_b^a f(x)\,dx,\\
\int_a^b f(x)\,dx&=\int_a^c f(x)\,dx+\int_c^b f(x)\,dx,\\
\int_a^b f(x)\,dx&=\int_a^b f(a+b-x)\,dx.
\end{aligned}
$

$
\int_{-a}^{a}f(x)\,dx=
\begin{cases}
0,&f\text{ odd},\\
2\int_0^a f(x)\,dx,&f\text{ even}.
\end{cases}
$

## Common traps

- Add $+C$ to an indefinite integral.
- The logarithmic form for $1/x$ is $\ln|x|+C$.
- In integration by parts the sign is minus.
- In partial fractions, repeated factors need a term for every power.
- For definite integration, subtract lower-limit value from upper-limit value.
- When changing variable in a definite integral, change both limits.
- Test odd/even symmetry before calculating.
