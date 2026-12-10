---
title: "Vector Algebra — Important Questions"
description: "Quick-indexed written questions and worked answers for Class XII Vector Algebra"
sidebar:
  label: "Important Questions"
  order: 4
---

# Vector Algebra — Important Questions

## Quick index

1. [Find magnitude and direction cosines](#find-magnitude-and-direction-cosines)
2. [Find a displacement vector](#find-a-displacement-vector)
3. [Find an internal division point](#find-an-internal-division-point)
4. [Find the angle between two vectors](#find-the-angle-between-two-vectors)
5. [Test perpendicularity](#test-perpendicularity)
6. [Find the scalar projection](#find-the-scalar-projection)
7. [Calculate a cross product](#calculate-a-cross-product)
8. [Find the area of a triangle](#find-the-area-of-a-triangle)
9. [Find a unit vector perpendicular to two vectors](#find-a-unit-vector-perpendicular-to-two-vectors)
10. [Compare scalar and vector products](#compare-scalar-and-vector-products)
11. [Prove the direction-cosine relation](/topics/maths/vector-algebra/derivations/#how-is-the-relation-between-direction-cosines-obtained)
12. [Prove the internal section formula](/topics/maths/vector-algebra/derivations/#how-is-the-internal-section-formula-obtained)
13. [Prove the component forms of dot and cross products](/topics/maths/vector-algebra/derivations/#how-is-the-component-form-of-the-scalar-product-obtained)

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
l^2+m^2+n^2=\frac4{49}+\frac9{49}+\frac{36}{49}=1
$

## Find a displacement vector

**Question.** Find $\overrightarrow{AB}$ and its magnitude for $A(1,-2,0)$ and $B(3,1,2)$.

**Answer.**

$
\overrightarrow{AB}=(3-1)\hat i+(1+2)\hat j+(2-0)\hat k
$

$
\boxed{\overrightarrow{AB}=2\hat i+3\hat j+2\hat k}
$

$
|\overrightarrow{AB}|=\sqrt{2^2+3^2+2^2}=\boxed{\sqrt{17}}
$

## Find an internal division point

**Question.** $P$ divides the line segment joining $A(2,0,-1)$ and $B(0,4,3)$ internally in the ratio $AP:PB=2:1$. Find $P$.

**Answer.**

Here $m=2,n=1$.

$
\vec p=\frac{n\vec a+m\vec b}{m+n}
$

$
\begin{aligned}
\vec p
&=\frac{(2,0,-1)+2(0,4,3)}{3}\\
&=\left(\frac23,\frac83,\frac53\right)
\end{aligned}
$

Therefore:

$
\boxed{P\left(\frac23,\frac83,\frac53\right)}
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
\cos\theta=\frac{8}{3\times3}=\frac89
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

Both are non-zero vectors, so:

$
\boxed{\vec a\perp\vec b}
$

## Find the scalar projection

**Question.** Find the scalar projection of $\vec a=2\hat i+\hat j+2\hat k$ on $\vec b=\hat i+2\hat j+2\hat k$.

**Answer.**

Scalar projection of $\vec a$ on $\vec b$:

$
\frac{\vec a\cdot\vec b}{|\vec b|}
$

$
\vec a\cdot\vec b=2+2+4=8,\qquad |\vec b|=3
$

$
\boxed{\text{Scalar projection}=\frac83}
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

Its magnitude is:

$
|\vec a\times\vec b|=\sqrt{25+25+25}=\boxed{5\sqrt3}
$

## Find the area of a triangle

**Question.** Find the area of triangle $ABC$ with $A(0,0,0)$, $B(2,0,0)$ and $C(1,3,0)$.

**Answer.**

$
\overrightarrow{AB}=2\hat i,\qquad
\overrightarrow{AC}=\hat i+3\hat j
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
\text{Area}=\frac12|6\hat k|=\boxed{3\text{ square units}}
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

Magnitude:

$
|\vec a\times\vec b|=\sqrt{1+1+1}=\sqrt3
$

Either of the two unit normals is:

$
\boxed{\pm\frac{\hat i-\hat j-\hat k}{\sqrt3}}
$

## Compare scalar and vector products

| Scalar product | Vector product |
|---|---|
| $\vec a\cdot\vec b=ab\cos\theta$ | $\vec a\times\vec b=ab\sin\theta\,\hat n$ |
| Result is scalar | Result is vector |
| Commutative | Anti-commutative |
| Zero for perpendicular vectors | Zero for parallel vectors or a zero vector |
| Used for angle/projection | Used for perpendicular direction/area |

The angle $\theta$ is between $0$ and $\pi$. The cross-product direction is set by the right-hand rule.

## Prove the direction-cosine relation

See the complete proof on the [Derivations page](/topics/maths/vector-algebra/derivations/#how-is-the-relation-between-direction-cosines-obtained).

$
\boxed{l^2+m^2+n^2=1}
$

## Prove the internal section formula

See the complete proof on the [Derivations page](/topics/maths/vector-algebra/derivations/#how-is-the-internal-section-formula-obtained).

For $AP:PB=m:n$:

$
\boxed{\vec p=\frac{n\vec a+m\vec b}{m+n}}
$

## Prove the component forms of dot and cross products

See the dot-product derivation on the [Derivations page](/topics/maths/vector-algebra/derivations/#how-is-the-component-form-of-the-scalar-product-obtained) and the cross-product derivation on the [Derivations page](/topics/maths/vector-algebra/derivations/#how-is-the-component-form-of-the-vector-product-obtained).
