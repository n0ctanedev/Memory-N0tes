---
title: "Integrals — Formula Sheet"
description: "Compact Class XII integral calculus formula sheet from Odisha Elements."
sidebar:
  label: "Formula Sheet"
  order: 2
tags:
  - "Basic antiderivatives"
  - "Substitution rule"
  - "Trigonometric identities"
  - "Standard quadratic forms"
  - "General quadratic forms"
  - "Partial fractions"
  - "Integration by parts"
  - "ILATE"
  - "Definite integrals"
  - "Fundamental theorem of calculus"
  - "Even functions"
  - "Odd functions"
  - "Integral properties"
  - "Logarithmic integrals"
  - "Trigonometric integrals"
  - "Reduction formulae"

---

# Integrals — Formula Sheet

[Full notes and method examples](/topics/maths/integrals/)

## Basic antiderivatives

$
\begin{gathered}
\boxed{\int x^n\,dx=\frac{x^{n+1}}{n+1}+C (n\ne-1)} \\
\boxed{\int\frac{dx}{x}=\ln|x|+C} \\
\boxed{\int e^x\,dx=e^x+C} \\
\boxed{\int a^x\,dx=\frac{a^x}{\ln a}+C} \\
\boxed{\int\sin x\,dx=-\cos x+C} \\
\boxed{\int\cos x\,dx=\sin x+C} \\
\boxed{\int\sec^2x\,dx=\tan x+C} \\
\boxed{\int\csc^2x\,dx=-\cot x+C} \\
\boxed{\int\sec x\tan x\,dx=\sec x+C} \\
\boxed{\int\csc x\cot x\,dx=-\csc x+C.}
\end{gathered}
$

## Substitution

$
\boxed{\int f(g(x))g'(x)\,dx=\int f(t)\,dt,\quad t=g(x)}
$

Change limits to $\boxed{g(a),g(b)}$ for definite integrals.

## Trigonometric identities

$
\begin{gathered}
\boxed{\sin^2x=\frac{1-\cos2x}{2}} \\
\boxed{\cos^2x=\frac{1+\cos2x}{2}}
\end{gathered}
$

$
\begin{gathered}
\boxed{2\sin A\cos B=\sin(A+B)+\sin(A-B)} \\
\boxed{2\cos A\cos B=\cos(A+B)+\cos(A-B)} \\
\boxed{2\sin A\sin B=\cos(A-B)-\cos(A+B).}
\end{gathered}
$

## Standard quadratic forms ($\boxed{a>0}$)

$
\begin{gathered}
\boxed{\int\frac{dx}{x^2+a^2} =\frac1a\tan^{-1}\frac xa+C} \\
\boxed{\int\frac{dx}{a^2-x^2} =\frac1{2a}\ln\left|\frac{a+x}{a-x}\right|+C} \\
\boxed{\int\frac{dx}{x^2-a^2} =\frac1{2a}\ln\left|\frac{x-a}{x+a}\right|+C} \\
\boxed{\int\frac{dx}{\sqrt{a^2-x^2}} =\sin^{-1}\frac xa+C} \\
\boxed{\int\frac{dx}{\sqrt{x^2+a^2}} =\ln|x+\sqrt{x^2+a^2}|+C} \\
\boxed{\int\frac{dx}{\sqrt{x^2-a^2}} =\ln|x+\sqrt{x^2-a^2}|+C.}
\end{gathered}
$

Complete the square in $\boxed{ax^2+bx+c}$ before applying a standard form.

## General quadratic forms

Let $\boxed{Q=ax^2+bx+c}$, $\boxed{a\ne0}$, and $\boxed{D=b^2-4ac}$.

$
\begin{gathered}
\boxed{\int\frac{dx}{Q} = \begin{cases} \frac{2}{\sqrt{-D}}\tan^{-1}\frac{2ax+b}{\sqrt{-D}}+C,D<0, \frac1{\sqrt D}\ln\left|\frac{2ax+b-\sqrt D}{2ax+b+\sqrt D}\right|+C,D>0, -\frac2{2ax+b}+C,D=0, \end{cases}} \\
\boxed{\int\frac{px+q}{Q}\,dx =\frac{p}{2a}\ln|Q| +\left(q-\frac{pb}{2a}\right)\int\frac{dx}{Q}.}
\end{gathered}
$

For $\boxed{a>0}$, $\boxed{Q>0}$ and $\boxed{D\ne0}$:

$
\begin{gathered}
\boxed{\int\frac{dx}{\sqrt Q} =\frac1{\sqrt a}\ln|2ax+b+2\sqrt a\sqrt Q|+C} \\
\boxed{\int\sqrt Q\,dx =\frac{(2ax+b)\sqrt Q}{4a} +\frac{4ac-b^2}{8a^{3/2}}\ln|2ax+b+2\sqrt a\sqrt Q|+C.}
\end{gathered}
$

For $\boxed{a>0}$, $\boxed{D=0}$, and $\boxed{h=-b/(2a)}$, so $\boxed{Q=a(x-h)^2}$:

$
\begin{gathered}
\boxed{\int\frac{dx}{\sqrt Q} = \begin{cases} \frac1{\sqrt a}\ln|x-h|+C,x>h, -\frac1{\sqrt a}\ln|x-h|+C,x<h, \end{cases}} \\
\boxed{\int\sqrt Q\,dx =\frac{\sqrt a}{2}(x-h)|x-h|+C.}
\end{gathered}
$

For $\boxed{a<0}$, put $\boxed{A=-a>0}$, $\boxed{h=-b/(2a)}$, $\boxed{B=c+b^2/(4A)>0}$, and $\boxed{Q=B-A(x-h)^2}$. On $\boxed{|x-h|<\sqrt{B/A}}$:

$
\begin{gathered}
\boxed{\int\frac{dx}{\sqrt Q} =\frac1{\sqrt A}\sin^{-1}\left(\sqrt{\frac AB}(x-h)\right)+C} \\
\boxed{\int\sqrt Q\,dx =\frac{x-h}{2}\sqrt Q +\frac{B}{2\sqrt A}\sin^{-1}\left(\sqrt{\frac AB}(x-h)\right)+C.}
\end{gathered}
$

For any $\boxed{a\ne0}$:

$
\begin{gathered}
\boxed{\int\frac{px+q}{\sqrt Q}\,dx = \frac pa\sqrt Q+ \left(q-\frac{pb}{2a}\right)\int\frac{dx}{\sqrt Q}}
\end{gathered}
$

## Partial fractions

- Distinct linear: $\boxed{\frac{A}{x-a}+\frac{B}{x-b}}$.
- Repeated linear: $\boxed{\frac{A_1}{x-a}+\frac{A_2}{(x-a)^2}+\cdots}$.
- Irreducible quadratic: $\boxed{\frac{Ax+B}{x^2+px+q}}$.
- Improper rational function: polynomial division first.

## Integration by parts

$
\boxed{\int u\,dv=uv-\int v\,du}
$

A useful selection cue is ILATE: inverse trig → logarithmic → algebraic → trigonometric → exponential.

$
\boxed{\int e^x\{f(x)+f'(x)\}\,dx=e^xf(x)+C}
$

## Definite-integral properties

$
\begin{gathered}
\boxed{\int_a^b f(x)\,dx=F(b)-F(a)} \\
\boxed{\int_a^b f(x)\,dx=-\int_b^a f(x)\,dx} \\
\boxed{\int_a^b f(x)\,dx=\int_a^c f(x)\,dx+\int_c^b f(x)\,dx} \\
\boxed{\int_a^b f(x)\,dx=\int_a^b f(a+b-x)\,dx.}
\end{gathered}
$

$
\boxed{\int_{-a}^{a}f(x)\,dx= \begin{cases} 0,f\text{ odd},\\ 2\int_0^a f(x)\,dx,f\text{ even}. \end{cases}}
$

## Common traps

- Add $\boxed{+C}$ to an indefinite integral.
- The logarithmic form for $\boxed{1/x}$ is $\boxed{\ln|x|+C}$.
- In integration by parts the sign is minus.
- In partial fractions, repeated factors need a term for every power.
- For definite integration, subtract lower-limit value from upper-limit value.
- When changing variable in a definite integral, change both limits.
- Test odd/even symmetry before calculating.
