---
title: "Integrals — Derivations"
description: "Question-led derivations of integration methods and standard results from Elements Chapter 9."
sidebar:
  label: "Derivations"
  order: 3
---

# Integrals — Derivations

These results follow **Elements of Mathematics, Class XII, Chapter 9**. The listed substitution, partial-fraction, parts, standard-form and definite-integral families are part of the CHSE integral-calculus scope. Reduction formulae are retained as wider Elements practice.

## How is integration by substitution obtained from the chain rule?

Let $t=g(x)$, and let $F'(t)=f(t)$. By the chain rule,

$
\begin{gathered}
\frac{d}{dx}F(g(x)) \\
=F'(g(x))g'(x) \\
=f(g(x))g'(x).
\end{gathered}
$

Therefore an antiderivative is

$
\begin{gathered}
\boxed{\int f(g(x))g'(x)\,dx \\
=\int f(t)\,dt,\qquad t=g(x)}.
\end{gathered}
$

For a definite integral, transform both limits with the same substitution:

$
\begin{gathered}
\boxed{\int_a^b f(g(x))g'(x)\,dx \\
=\int_{g(a)}^{g(b)}f(t)\,dt}.
\end{gathered}
$

## How is the integration-by-parts formula obtained?

Start with the product rule:

$
d(uv)=u\,dv+v\,du.
$

Rearrange and integrate:

$
\boxed{\int u\,dv=uv-\int v\,du}.
$

Choose $u$ so that $du$ is simpler than the original factor. The result should reduce the difficulty of the integral.

## How are the inverse-tangent and inverse-sine standard integrals verified?

For $a>0$:

$
\begin{gathered}
\frac{d}{dx}\left[\frac1a\tan^{-1}\left(\frac xa\right)\right] \\
=\frac1{x^2+a^2}.
\end{gathered}
$

Hence

$
\begin{gathered}
\boxed{\int\frac{dx}{x^2+a^2} \\
=\frac1a\tan^{-1}\left(\frac xa\right)+C}.
\end{gathered}
$

Also,

$
\begin{gathered}
\frac{d}{dx}\left[\sin^{-1}\left(\frac xa\right)\right] \\
=\frac1{\sqrt{a^2-x^2}}
\end{gathered}
$

on $|x|<a$. Thus

$
\begin{gathered}
\boxed{\int\frac{dx}{\sqrt{a^2-x^2}} \\
=\sin^{-1}\left(\frac xa\right)+C}.
\end{gathered}
$

## How is a linear numerator split over a quadratic denominator?

Let $Q=ax^2+bx+c$, $a\ne0$. Since $Q'=2ax+b$, write

$
\begin{gathered}
px+q=\frac{p}{2a}(2ax+b) \\
+\left(q-\frac{pb}{2a}\right).
\end{gathered}
$

Then

$
\begin{gathered}
\boxed{ \\
\int\frac{px+q}{Q}\,dx \\
=\frac{p}{2a}\ln|Q| \\
+\left(q-\frac{pb}{2a}\right)\int\frac{dx}{Q} \\
}.
\end{gathered}
$

The first part is logarithmic; complete the square or factorise $Q$ to evaluate the remaining standard integral.

## How is the reduction formula for powers of sine obtained? — Elements extension

Let $I_n=\int\sin^n x\,dx$, $n>1$. Use integration by parts with $u=\sin^{n-1}x$ and $dv=\sin x\,dx$:

$
\begin{aligned}
I_n
&=-\sin^{n-1}x\cos x
+(n-1)\int\sin^{n-2}x\cos^2x\,dx\\
&=-\sin^{n-1}x\cos x
+(n-1)(I_{n-2}-I_n).
\end{aligned}
$

Collect $I_n$ terms:

$
\begin{gathered}
\boxed{ \\
I_n=-\frac{\sin^{n-1}x\cos x}{n} \\
+\frac{n-1}{n}I_{n-2} \\
}.
\end{gathered}
$

For $J_n=\int_0^{\pi/2}\sin^n x\,dx$, the boundary term is zero, so

$
\boxed{J_n=\frac{n-1}{n}J_{n-2}}.
$

