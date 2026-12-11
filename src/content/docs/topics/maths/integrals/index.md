---
title: "Integrals"
description: "Odisha CHSE Class XII notes on integration methods, standard forms and definite integrals from Elements."
sidebar:
  label: "Overview"
  order: 1
---

# Integrals

<small>Elements of Mathematics · Class XII · Chapter 9</small>

[Chapter formula sheet](/topics/maths/integrals/formula-sheet/) · [CHSE written practice](/topics/maths/integrals/boards-questions/) · [General MCQ](/topics/maths/integrals/general-mcq/)

## Chapter map

- [Integration as inverse differentiation](#integration-as-inverse-differentiation)
- [Recognising the method](#recognising-the-method)
- [Direct integration](#direct-integration)
- [Substitution](#substitution)
- [Trigonometric integrals](#trigonometric-integrals)
- [Standard quadratic forms](#standard-quadratic-forms)
- [Partial fractions](#partial-fractions)
- [Integration by parts](#integration-by-parts)
- [Definite integrals and the Fundamental Theorem](#definite-integrals-and-the-fundamental-theorem)
- [Properties of definite integrals](#properties-of-definite-integrals)
- [Reduction formulae](#reduction-formulae-elements-extension)
- [Connected practice](#connected-practice)
- [Final revision map](#final-revision-map)

## Integration as inverse differentiation

An antiderivative of $f(x)$ is a function $F(x)$ satisfying $F'(x)=f(x)$.

$
\boxed{\int f(x)\,dx=F(x)+C}
$

- $C$ is the arbitrary constant; include it in every indefinite integral.
- Differentiation of the answer must reproduce the integrand.
- Integration is linear:

$
\begin{gathered}
\int(af(x)+bg(x))\,dx \\
=a\int f(x)\,dx+b\int g(x)\,dx
\end{gathered}
$

There is no general product rule or quotient rule for integration. Use a suitable method instead.

## Recognising the method

| Shape in the integrand | First method to try |
|---|---|
| A standard derivative in reverse | Direct / inspection |
| Composite function with its derivative factor | Substitution |
| Even powers of sine/cosine or products of trig functions | Trigonometric identities |
| Rational function $P(x)/Q(x)$ | Divide if improper; then partial fractions |
| Product such as $x e^x$, $x\sin x$, $\log x$ | Integration by parts |
| Quadratic $ax^2+bx+c$ | Complete the square / split numerator |
| Definite integral on a symmetric interval | Test odd/even symmetry and properties first |

[Formula reference → Chapter formula sheet](/topics/maths/integrals/formula-sheet/)

## Direct integration

Use the reverse of a known derivative.

$
\begin{aligned}
\int x^n\,dx&=\frac{x^{n+1}}{n+1}+C,\quad n\ne-1,\\
\int\frac{dx}{x}&=\ln|x|+C,\\
\int e^x\,dx&=e^x+C,\\
\int a^x\,dx&=\frac{a^x}{\ln a}+C\quad(a>0,\ a\ne1).
\end{aligned}
$

**Worked type — polynomial by inspection**

$
\begin{aligned}
\int(6x^2-4x+3)\,dx
&=6\frac{x^3}{3}-4\frac{x^2}{2}+3x+C\\
&=\boxed{2x^3-2x^2+3x+C}.
\end{aligned}
$

Differentiate the result as a quick check.

[Direct integration practice → Boards Questions Q1](/topics/maths/integrals/boards-questions/#direct-integration)

## Substitution

Use when the integrand contains a composite function together with (a constant multiple of) its derivative.

If $t=g(x)$, then $dt=g'(x)\,dx$:

$
\int f(g(x))g'(x)\,dx=\int f(t)\,dt
$

**Steps:** choose $t$ → compute $dt$ → replace every $x$-term → integrate → substitute back to $x$.

**Worked type — reverse chain rule**

$
\begin{aligned}
\int 2x\cos(x^2)\,dx
&\quad t=x^2,\quad dt=2x\,dx\\
&=\int\cos t\,dt\\
&=\boxed{\sin(x^2)+C}.
\end{aligned}
$

For a definite integral, either substitute back before applying the original limits, or transform both limits to the new variable. Do not mix the two approaches.

[Substitution practice → Boards Questions Q2–Q3](/topics/maths/integrals/boards-questions/#substitution)

## Trigonometric integrals

Choose an identity that reduces the powers or products before integrating.

$
\begin{aligned}
\sin^2x&=\frac{1-\cos2x}{2},&
\cos^2x&=\frac{1+\cos2x}{2},\\
2\sin A\cos B&=\sin(A+B)+\sin(A-B),\\
2\cos A\cos B&=\cos(A+B)+\cos(A-B),\\
2\sin A\sin B&=\cos(A-B)-\cos(A+B).
\end{aligned}
$

- Even power of sine/cosine: use half-angle identities.
- Odd power: reserve one factor and convert the remaining even power using $\sin^2x+\cos^2x=1$.
- Product with different angles: use product-to-sum.

**Worked type — even power**

$
\begin{aligned}
\int\sin^2x\,dx
&=\frac12\int(1-\cos2x)\,dx\\
&=\boxed{\frac{x}{2}-\frac{\sin2x}{4}+C}.
\end{aligned}
$

[Trigonometric practice → Boards Questions Q4–Q5](/topics/maths/integrals/boards-questions/#trigonometric-integrals)

## Standard quadratic forms

Complete the square before choosing a formula. The CHSE syllabus currently listed by the Council names ten families of simple integrals; the formulas here cover the listed forms and show how to reduce the general quadratic cases. The linked syllabus PDF is labelled 2023–24, so check the [official CHSE syllabus directory](https://chseodisha.nic.in/syllabus/) for any later amendment.

### Familiar standard forms

Assume $a>0$. Work on intervals where each denominator is non-zero and each square root is real.

$
\begin{aligned}
\int\frac{dx}{x^2+a^2}
&=\frac1a\tan^{-1}\frac xa+C,\\
\int\frac{dx}{x^2-a^2}
&=\frac1{2a}\ln\left|\frac{x-a}{x+a}\right|+C,\\
\int\frac{dx}{a^2-x^2}
&=\frac1{2a}\ln\left|\frac{a+x}{a-x}\right|+C,\\
\int\frac{dx}{\sqrt{x^2+a^2}}
&=\ln\left|x+\sqrt{x^2+a^2}\right|+C,\\
\int\frac{dx}{\sqrt{x^2-a^2}}
&=\ln\left|x+\sqrt{x^2-a^2}\right|+C,\\
\int\frac{dx}{\sqrt{a^2-x^2}}
&=\sin^{-1}\frac xa+C.
\end{aligned}
$

### General rational quadratic forms

Let $Q=ax^2+bx+c$, $a\ne0$, and $D=b^2-4ac$. Complete the square:

$
Q=\frac{(2ax+b)^2-D}{4a}.
$

$
\int\frac{dx}{Q}=
\begin{cases}
\frac{2}{\sqrt{-D}}\tan^{-1}\left(\frac{2ax+b}{\sqrt{-D}}\right)+C,&D<0,\\[4pt]
\frac1{\sqrt D}\ln\left|\frac{2ax+b-\sqrt D}{2ax+b+\sqrt D}\right|+C,&D>0,\\[4pt]
-\frac2{2ax+b}+C,&D=0.
\end{cases}
$

For a linear numerator, split it into a multiple of $Q'$ and a constant. This identity holds for any $a\ne0$:

$
\begin{gathered}
\boxed{ \\
\int\frac{px+q}{Q}\,dx \\
=\frac{p}{2a}\ln|Q| \\
+\left(q-\frac{pb}{2a}\right)\int\frac{dx}{Q} \\
}.
\end{gathered}
$

### General radical quadratic forms

Let $Q=ax^2+bx+c$. For $a>0$, $Q>0$ and $D\ne0$, the standard results are

$
\begin{aligned}
\int\frac{dx}{\sqrt Q}
&=\frac1{\sqrt a}\ln\left|2ax+b+2\sqrt a\sqrt Q\right|+C,\\
\int\sqrt Q\,dx
&=\frac{(2ax+b)\sqrt Q}{4a}
+\frac{4ac-b^2}{8a^{3/2}}
\ln\left|2ax+b+2\sqrt a\sqrt Q\right|+C.
\end{aligned}
$

For $a>0$ with $D=0$, put $h=-b/(2a)$, so $Q=a(x-h)^2$. On either side of $h$:

$
\begin{aligned}
\int\frac{dx}{\sqrt Q}
&=
\begin{cases}
\frac1{\sqrt a}\ln|x-h|+C,&x>h,\\
-\frac1{\sqrt a}\ln|x-h|+C,&x<h,
\end{cases}\\
\int\sqrt Q\,dx
&=\frac{\sqrt a}{2}(x-h)|x-h|+C.
\end{aligned}
$

For $a<0$, write $A=-a>0$, $h=-b/(2a)$ and $B=c+b^2/(4A)$. When $B>0$,

$
\begin{gathered}
Q=B-A(x-h)^2, \\
\qquad |x-h|<\sqrt{\frac BA}.
\end{gathered}
$

The corresponding real radical integrals are

$
\begin{aligned}
\int\frac{dx}{\sqrt Q}
&=\frac1{\sqrt A}
\sin^{-1}\left(\sqrt{\frac AB}(x-h)\right)+C,\\
\int\sqrt Q\,dx
&=\frac{x-h}{2}\sqrt Q
+\frac{B}{2\sqrt A}
\sin^{-1}\left(\sqrt{\frac AB}(x-h)\right)+C.
\end{aligned}
$

For any $a\ne0$, the linear-numerator form follows from $Q'=2ax+b$:

$
\begin{gathered}
\boxed{ \\
\int\frac{px+q}{\sqrt Q}\,dx \\
=\frac pa\sqrt Q+ \\
\left(q-\frac{pb}{2a}\right)\int\frac{dx}{\sqrt Q} \\
}.
\end{gathered}
$

These formulas cover the syllabus forms involving $1/Q$, $1/\sqrt Q$, $(px+q)/Q$, $(px+q)/\sqrt Q$ and $\sqrt Q$, including both signs of the leading coefficient wherever the radical is real.

## Partial fractions

For a rational function $P(x)/Q(x)$:

1. If $\deg P\ge\deg Q$, perform polynomial division first.
2. Factorise $Q(x)$ over the reals.
3. Write a partial-fraction term for every distinct and repeated factor.
4. Find the constants, then integrate term-by-term.

Common decompositions:

$
\begin{aligned}
\frac{P(x)}{(x-a)(x-b)}
&=\frac{A}{x-a}+\frac{B}{x-b},\\
\frac{P(x)}{(x-a)^2}
&=\frac{A}{x-a}+\frac{B}{(x-a)^2},\\
\frac{P(x)}{x^2+px+q}
&=\frac{Ax+B}{x^2+px+q}
\quad\text{(irreducible quadratic)}.
\end{aligned}
$

**Worked type — distinct linear factors**

$
\begin{aligned}
\int\frac{dx}{(x+1)(x+2)}
&=\int\left(\frac1{x+1}-\frac1{x+2}\right)dx\\
&=\boxed{\ln\left|\frac{x+1}{x+2}\right|+C}.
\end{aligned}
$

[Partial-fraction practice → Boards Questions Q9–Q10](/topics/maths/integrals/boards-questions/#partial-fractions)

## Integration by parts

Reverse the product rule:

$
\boxed{\int u\,dv=uv-\int v\,du}
$

Choose $u$ so that its derivative becomes simpler. The ILATE order (inverse trigonometric, logarithmic, algebraic, trigonometric, exponential) is a useful guide, not a substitute for checking the resulting integral.

**Worked type — algebraic × exponential**

$
\begin{aligned}
\int xe^x\,dx
&\quad u=x,\quad dv=e^x\,dx\\
&=xe^x-\int e^x\,dx\\
&=\boxed{e^x(x-1)+C}.
\end{aligned}
$

Useful recognised form:

$
\int e^x\{f(x)+f'(x)\}\,dx=e^xf(x)+C
$

[Parts practice → Boards Questions Q11–Q12](/topics/maths/integrals/boards-questions/#integration-by-parts)

## Definite integrals and the Fundamental Theorem

For an antiderivative $F'(x)=f(x)$:

$
\boxed{\int_a^b f(x)\,dx=F(b)-F(a)}
$

- A definite integral is a number; no arbitrary constant is added.
- The order is upper-limit value minus lower-limit value.
- If an integrand is continuous, the accumulation function $A(x)=\int_a^x f(t)\,dt$ satisfies $A'(x)=f(x)$.
- When changing variable in a definite integral, transform both limits.

**Worked type — evaluation by the theorem**

$
\begin{aligned}
\int_0^2(3x^2+2x)\,dx
&=[x^3+x^2]_0^2\\
&=(8+4)-0\\
&=\boxed{12}.
\end{aligned}
$

[Definite-integral practice → Boards Questions Q13–Q15](/topics/maths/integrals/boards-questions/#definite-integrals)

## Properties of definite integrals

$
\begin{aligned}
\int_a^b f(x)\,dx&=-\int_b^a f(x)\,dx,\\
\int_a^b f(x)\,dx&=\int_a^c f(x)\,dx+\int_c^b f(x)\,dx,\\
\int_a^b f(x)\,dx&=\int_a^b f(a+b-x)\,dx.
\end{aligned}
$

On a symmetric interval:

- If $f$ is odd, $\int_{-a}^{a}f(x)\,dx=0$.
- If $f$ is even, $\int_{-a}^{a}f(x)\,dx=2\int_0^a f(x)\,dx$.

**Worked type — odd function**

$
\int_{-\pi}^{\pi}x^3\cos x\,dx=0
$

because $x^3$ is odd, $\cos x$ is even and their product is odd.

**Worked type — reflection property**

For $I=\int_0^a f(x)\,dx$, substituting $x\mapsto a-x$ gives $I=\int_0^a f(a-x)\,dx$. Add the two expressions if their integrands simplify.

[Definite-integral properties → Boards Questions Q16–Q18](/topics/maths/integrals/boards-questions/#properties-of-definite-integrals)

## Reduction formulae (Elements extension)

A reduction formula expresses an integral with index $n$ in terms of one with a smaller index. Use integration by parts and the trigonometric identity needed to simplify the residual integral. These are included for the broader Elements chapter; do not treat them as a separate item in the published CHSE core list unless a current syllabus update explicitly adds them.

[Reduction-formula practice → Boards Questions Q19–Q20](/topics/maths/integrals/boards-questions/#reduction-formulae-elements-extension)

## Connected practice

- [Board-style worked questions](/topics/maths/integrals/boards-questions/) — selected exercise patterns, original variants and full solutions.
- [Formula sheet](/topics/maths/integrals/formula-sheet/) — standard forms, techniques and definite-integral properties.
- [General MCQ](/topics/maths/integrals/general-mcq/) — 24 progressive questions.
- [Applications of Integrals](/topics/maths/applications-of-integrals/) — area applications after integration methods.

## Final revision map

| Shape | Method | Final check |
|---|---|---|
| $x^n$ | Power rule | $n\ne-1$ |
| $f(g(x))g'(x)$ | Substitution | Return to $x$ |
| Trigonometric powers/products | Identities | Simplify before integrating |
| Quadratic denominator | Complete square / split numerator | Factor/domain conditions |
| Rational function | Partial fractions | Divide first if improper |
| Product | Parts | Check $uv-\int v\,du$ |
| Definite integral | $F(b)-F(a)$ | No $C$ |
| Symmetric interval | Odd/even test | Test parity first |
