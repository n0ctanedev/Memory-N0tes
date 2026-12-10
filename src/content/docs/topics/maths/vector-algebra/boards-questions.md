---
title: "Vector Algebra — Boards Questions"
description: "CHSE Odisha board-style written questions and worked answers for Vector Algebra"
sidebar:
  label: "Boards Questions"
  order: 4
---

# Vector Algebra — Boards Questions

<small>Existing questions are original board-style practice unless labelled with a verified CHSE year and official paper source.</small>

## Quick index

1. [Find magnitude and direction cosines](#find-magnitude-and-direction-cosines)
2. [Find a displacement vector](#find-a-displacement-vector)
3. [Find an internal division point](#find-an-internal-division-point)
4. [Find the angle between two vectors](#find-the-angle-between-two-vectors)
5. [Test perpendicularity](#test-perpendicularity)
6. [Find scalar and vector projections](#find-scalar-and-vector-projections)
7. [Calculate a cross product](#calculate-a-cross-product)
8. [Find the area of a triangle](#find-the-area-of-a-triangle)
9. [Find a unit vector perpendicular to two vectors](#find-a-unit-vector-perpendicular-to-two-vectors)
10. [Prove the direction-cosine relation](/topics/maths/vector-algebra/derivations/#how-is-the-relation-between-direction-cosines-obtained)
11. [Prove the section formula](/topics/maths/vector-algebra/derivations/#how-is-the-internal-section-formula-obtained)
12. [Prove the scalar triple product and coplanarity test](/topics/maths/vector-algebra/derivations/#how-is-the-scalar-triple-product-expressed-as-a-determinant)
13. [Prove the vector triple product identity](/topics/maths/vector-algebra/derivations/#how-is-the-vector-triple-product-identity-verified)
14. [Scalar triple product with an unknown parameter](#scalar-triple-product-with-an-unknown-parameter)
15. [Evaluate a vector triple product](#evaluate-a-vector-triple-product)
16. [Prove the diagonal midpoint criterion](#prove-the-diagonal-midpoint-criterion)
17. [Prove a triangle midpoint-vector identity](#prove-a-triangle-midpoint-vector-identity)
18. [Prove a scalar triple-product identity](#prove-a-scalar-triple-product-identity)

## Find magnitude and direction cosines

**Question.** Find the magnitude and direction cosines of $\vec a=2\hat i-3\hat j+6\hat k$.

**Answer.**

$
|\vec a|=\sqrt{2^2+(-3)^2+6^2}=\sqrt{49}=7
$

Therefore:

$
l=\frac27,\qquad m=-\frac37,\qquad n=\frac67
$

Check:

$
\begin{aligned}
l^2+m^2+n^2\\
&=\frac4{49}+\frac9{49}+\frac{36}{49}=1
\end{aligned}
$

## Find a displacement vector

**Question.** Find $\overrightarrow{AB}$ and its magnitude for $A(1,-2,0)$ and $B(3,1,2)$.

**Answer.**

$
\begin{aligned}
\overrightarrow{AB}
&=(3-1)\hat i+(1+2)\hat j+(2-0)\hat k\\
&=\boxed{2\hat i+3\hat j+2\hat k}
\end{aligned}
$

$
\boxed{|AB|=\sqrt{2^2+3^2+2^2}=\sqrt{17}}
$

## Find an internal division point

**Question.** $P$ divides the segment joining $A(2,0,-1)$ and $B(0,4,3)$ internally in the ratio $AP:PB=2:1$. Find $P$.

**Answer.**

Here $m=2,n=1$:

$
\begin{aligned}
\vec p
&=\frac{n\vec a+m\vec b}{m+n}\\
&=\frac{(2,0,-1)+2(0,4,3)}{3}\\
&=\boxed{\left(\frac23,\frac83,\frac53\right)}
\end{aligned}
$

## Find the angle between two vectors

**Question.** Find the angle between $\vec a=\hat i+2\hat j+2\hat k$ and $\vec b=2\hat i+\hat j+2\hat k$.

**Answer.**

$
\vec a\cdot\vec b=1(2)+2(1)+2(2)=8
$

$
|\vec a|=|\vec b|=\sqrt{1+4+4}=3
$

$
\cos\theta=\frac{8}{3\cdot3}=\frac89
$

$
\boxed{\theta=\cos^{-1}\left(\frac89\right)}
$

## Test perpendicularity

**Question.** Show that $\vec a=\hat i+2\hat j$ and $\vec b=2\hat i-\hat j+3\hat k$ are perpendicular.

**Answer.**

$
\vec a\cdot\vec b=1(2)+2(-1)+0(3)=0
$

Both vectors are non-zero. Hence:

$
\boxed{\vec a\perp\vec b}
$

## Find scalar and vector projections

**Question.** Find the scalar and vector projections of $\vec a=2\hat i+\hat j+2\hat k$ on $\vec b=\hat i+2\hat j+2\hat k$.

**Answer.**

$
\vec a\cdot\vec b=2+2+4=8,\qquad |\vec b|=3
$

Scalar projection:

$
\boxed{\frac{\vec a\cdot\vec b}{|\vec b|}=\frac83}
$

Vector projection:

$
\boxed{ \frac{\vec a\cdot\vec b}{|\vec b|^2}\vec b =\frac89(\hat i+2\hat j+2\hat k) }
$

## Calculate a cross product

**Question.** Find $(\hat i+2\hat j+3\hat k)\times(2\hat i-\hat j+\hat k)$.

**Answer.**

$
\begin{aligned}
\vec a\times\vec b
&=
\begin{vmatrix}
\hat i&\hat j&\hat k\\
1&2&3\\
2&-1&1
\end{vmatrix}\\
&=(2+3)\hat i-(1-6)\hat j+(-1-4)\hat k\\
&=\boxed{5\hat i+5\hat j-5\hat k}
\end{aligned}
$

Magnitude:

$
\boxed{|\vec a\times\vec b|=\sqrt{25+25+25}=5\sqrt3}
$

## Find the area of a triangle

**Question.** Find the area of triangle $ABC$ with $A(0,0,0)$, $B(2,0,0)$ and $C(1,3,0)$.

**Answer.**

$
\begin{aligned}
\overrightarrow{AB}&=2\hat i,\qquad\\
\overrightarrow{AC}&=\hat i+3\hat j
\end{aligned}
$

$
\overrightarrow{AB}\times\overrightarrow{AC}
=
\begin{vmatrix}
\hat i&\hat j&\hat k\\
2&0&0\\
1&3&0
\end{vmatrix}
=6\hat k
$

$
\boxed{\text{Area}=\frac12|6\hat k|=3\text{ square units}}
$

## Find a unit vector perpendicular to two vectors

**Question.** Find a unit vector perpendicular to both $\vec a=\hat i+\hat j$ and $\vec b=\hat i+\hat k$.

**Answer.**

$
\vec a\times\vec b
=
\begin{vmatrix}
\hat i&\hat j&\hat k\\
1&1&0\\
1&0&1
\end{vmatrix}
=\hat i-\hat j-\hat k
$

$
|\vec a\times\vec b|=\sqrt3
$

Either unit normal is:

$
\boxed{\pm\frac{\hat i-\hat j-\hat k}{\sqrt3}}
$

## Prove the direction-cosine relation

See the full proof on the [Derivations page](/topics/maths/vector-algebra/derivations/#how-is-the-relation-between-direction-cosines-obtained).

$
\boxed{l^2+m^2+n^2=1}
$

## Prove the section formula

See the full internal and external division proofs on the [Derivations page](/topics/maths/vector-algebra/derivations/#how-is-the-internal-section-formula-obtained).

For internal division $AP:PB=m:n$:

$
\boxed{\vec p=\frac{n\vec a+m\vec b}{m+n}}
$

## Prove the scalar triple product and coplanarity test

See the determinant proof and coplanarity argument on the [Derivations page](/topics/maths/vector-algebra/derivations/#how-is-the-scalar-triple-product-expressed-as-a-determinant).

$
\boxed{[\vec a,\vec b,\vec c]=0\iff \vec a,\vec b,\vec c\text{ are coplanar}}
$

## Prove the vector triple product identity

See the component verification on the [Derivations page](/topics/maths/vector-algebra/derivations/#how-is-the-vector-triple-product-identity-verified).

$
\boxed{ \vec a\times(\vec b\times\vec c) =\vec b(\vec a\cdot\vec c)-\vec c(\vec a\cdot\vec b) }
$

---

## Tricky Questions — Elements

<small>Original, fully solved challenge variants inspired by Elements Chapter 12 exercise patterns. Triple products, coplanarity and volume are presented as Elements extensions where they fall outside the rationalised CHSE outline.</small>

### Scalar triple product with an unknown parameter

**Question.** Find $\lambda$ if $\vec a=\hat i+2\hat j-\hat k$, $\vec b=2\hat i-\hat j+3\hat k$ and $\vec c=\lambda\hat i+\hat j+2\hat k$ are coplanar.

**Answer.**

The coplanarity condition is:

$
[\vec a,\vec b,\vec c]=0
$

$
\begin{aligned}
0&=
\begin{vmatrix}
1&2&-1\\
2&-1&3\\
\lambda&1&2
\end{vmatrix}\\
&=1(-2-3)-2(4-3\lambda)-1(2+\lambda)\\
&=-5-8+6\lambda-2-\lambda\\
&=5\lambda-15
\end{aligned}
$

Thus $5\lambda=15$ and:

$
\boxed{\lambda=3}
$

### Evaluate a vector triple product

**Question.** Evaluate $(\hat i+\hat j)\times[(-\hat i+2\hat k)\times(\hat j+\hat k)]$.

**Answer.**

Let:

$
\begin{aligned}
\vec a&=\hat i+\hat j,\quad\\
\vec b&=-\hat i+2\hat k,\quad\\
\vec c&=\hat j+\hat k
\end{aligned}
$

Use BAC–CAB:

$
\begin{aligned}
\vec a\times(\vec b\times\vec c)\\
&=\vec b(\vec a\cdot\vec c)-\vec c(\vec a\cdot\vec b)
\end{aligned}
$

Now:

$
\begin{aligned}
\vec a\cdot\vec c&=1,\qquad\\
\vec a\cdot\vec b&=-1
\end{aligned}
$

Therefore:

$
\begin{aligned}
\vec a\times(\vec b\times\vec c)
&=\vec b+\vec c\\
&=(-\hat i+2\hat k)+(\hat j+\hat k)\\
&=\boxed{-\hat i+\hat j+3\hat k}
\end{aligned}
$

### Prove the diagonal midpoint criterion

**Question.** Prove that the diagonals of a quadrilateral bisect each other if and only if it is a parallelogram.

**Answer.**

Let the position vectors of $A,B,C,D$ be $\vec a,\vec b,\vec c,\vec d$.

If diagonals $AC$ and $BD$ bisect each other, their midpoints are equal:

$
\begin{aligned}
\frac{\vec a+\vec c}{2}\\
&=\frac{\vec b+\vec d}{2}
\end{aligned}
$

Rearrange:

$
\vec b-\vec a=\vec c-\vec d
$

Thus $\overrightarrow{AB}=\overrightarrow{DC}$: one pair of opposite sides is equal and parallel. Hence the quadrilateral is a parallelogram.

Conversely, in a parallelogram, diagonals have the same midpoint. Therefore:

$
\boxed{ AC\text{ and }BD\text{ bisect each other} \iff ABCD\text{ is a parallelogram} }
$

### Prove a triangle midpoint-vector identity

**Question.** In triangle $ABC$, let $D,E,F$ be the midpoints of $BC,CA,AB$ respectively. Prove that $\overrightarrow{AD}+\overrightarrow{BE}+\overrightarrow{CF}=\vec0$.

**Answer.**

Let the position vectors of $A,B,C$ be $\vec a,\vec b,\vec c$.

Midpoint position vectors:

$
\begin{aligned}
\vec d&=\frac{\vec b+\vec c}{2},\quad\\
\vec e&=\frac{\vec c+\vec a}{2},\quad\\
\vec f&=\frac{\vec a+\vec b}{2}
\end{aligned}
$

Then:

$
\begin{aligned}
\overrightarrow{AD}+\overrightarrow{BE}+\overrightarrow{CF}
&=(\vec d-\vec a)+(\vec e-\vec b)+(\vec f-\vec c)\\
&=\frac{\vec b+\vec c-2\vec a+\vec c+\vec a-2\vec b+\vec a+\vec b-2\vec c}{2}\\
&=\boxed{\vec0}
\end{aligned}
$

### Prove a scalar triple-product identity

**Question.** Prove that:

$
\begin{aligned}
[\vec a+\vec b,\vec b+\vec c,\vec c+\vec a]\\
&=2[\vec a,\vec b,\vec c]
\end{aligned}
$

**Answer.**

Expand by linearity in each argument:

$
\begin{aligned}
[\vec a+\vec b,\vec b+\vec c,\vec c+\vec a]
={}&[\vec a,\vec b,\vec c]+[\vec a,\vec b,\vec a]\\
&+[\vec a,\vec c,\vec c]+[\vec a,\vec c,\vec a]\\
&+[\vec b,\vec b,\vec c]+[\vec b,\vec b,\vec a]\\
&+[\vec b,\vec c,\vec c]+[\vec b,\vec c,\vec a]
\end{aligned}
$

Every term with two equal vectors is zero. Cyclic invariance gives:

$
[\vec b,\vec c,\vec a]=[\vec a,\vec b,\vec c]
$

Therefore:

$
\boxed{ [\vec a+\vec b,\vec b+\vec c,\vec c+\vec a] =2[\vec a,\vec b,\vec c] }
$

