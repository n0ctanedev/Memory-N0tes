---
title: "Vector Algebra — Derivations"
description: "NCERT-supported proofs and standard results for Class XII Vector Algebra"
sidebar:
  label: "Derivations"
  order: 3
---

# Vector Algebra — Derivations and standard results

## How is the magnitude of a vector obtained from its components?

Let $\vec a=a_1\hat i+a_2\hat j+a_3\hat k$. Since $\hat i,\hat j,\hat k$ are mutually perpendicular unit vectors:

$
\begin{aligned}
|\vec a|^2
&=\vec a\cdot\vec a\\
&=(a_1\hat i+a_2\hat j+a_3\hat k)
\cdot(a_1\hat i+a_2\hat j+a_3\hat k)\\
&=a_1^2+a_2^2+a_3^2
\end{aligned}
$

Therefore,

$
\boxed{|\vec a|=\sqrt{a_1^2+a_2^2+a_3^2}}
$

## How is the relation between direction cosines obtained?

For a non-zero vector $\vec a=a_1\hat i+a_2\hat j+a_3\hat k$ with magnitude $a$, define:

$
l=\frac{a_1}{a},\quad m=\frac{a_2}{a},\quad n=\frac{a_3}{a}
$

Then:

$
\begin{aligned}
l^2+m^2+n^2\\
&=\frac{a_1^2+a_2^2+a_3^2}{a^2}\\
&=\frac{a^2}{a^2}=1
\end{aligned}
$

Hence,

$
\boxed{l^2+m^2+n^2=1}
$

The result applies to a non-zero vector.

## How is the internal section formula obtained?

Let $\vec a,\vec b$ be the position vectors of $A,B$. Suppose $P$ divides $AB$ internally in the ratio $AP:PB=m:n$.

By the section ratio:

$
\overrightarrow{AP}=\frac{m}{m+n}\overrightarrow{AB}
$

Using position vectors, $\vec p-\vec a=\dfrac{m}{m+n}(\vec b-\vec a)$.

$
\begin{aligned}
\vec p
&=\vec a+\frac{m}{m+n}(\vec b-\vec a)\\
&=\frac{(m+n)\vec a-m\vec a+m\vec b}{m+n}\\
&=\boxed{\frac{n\vec a+m\vec b}{m+n}}
\end{aligned}
$

## How is the external section formula obtained?

For external division in directed ratio $AP:PB=m:n$:

$
\overrightarrow{AP}=\frac{m}{m-n}\overrightarrow{AB},\qquad m\ne n
$

With $\vec p-\vec a=\dfrac{m}{m-n}(\vec b-\vec a)$:

$
\begin{aligned}
\vec p
&=\vec a+\frac{m}{m-n}(\vec b-\vec a)\\
&=\frac{(m-n)\vec a-m\vec a+m\vec b}{m-n}\\
&=\boxed{\frac{m\vec b-n\vec a}{m-n}}
\end{aligned}
$

The denominator is $m-n$, not $m+n$.

## How is the component form of the scalar product obtained?

Let $\vec a=a_1\hat i+a_2\hat j+a_3\hat k$ and $\vec b=b_1\hat i+b_2\hat j+b_3\hat k$.

Expand using distributivity:

$
\begin{aligned}
\vec a\cdot\vec b
&={}&a_1b_1(\hat i\cdot\hat i)
+a_1b_2(\hat i\cdot\hat j)
+a_1b_3(\hat i\cdot\hat k)\\
&+a_2b_1(\hat j\cdot\hat i)
+a_2b_2(\hat j\cdot\hat j)
+a_2b_3(\hat j\cdot\hat k)\\
&+a_3b_1(\hat k\cdot\hat i)
+a_3b_2(\hat k\cdot\hat j)
+a_3b_3(\hat k\cdot\hat k)
\end{aligned}
$

Use $\hat i\cdot\hat i=\hat j\cdot\hat j=\hat k\cdot\hat k=1$ and all mixed dot products $=0$:

$
\boxed{\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3}
$

## How is the angle formula from components obtained?

From the definition of the dot product:

$
\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta
$

Substitute the component form:

$
\boxed{ \cos\theta= \frac{a_1b_1+a_2b_2+a_3b_3} {\sqrt{a_1^2+a_2^2+a_3^2}\sqrt{b_1^2+b_2^2+b_3^2}} }
$

This requires both vectors to be non-zero.

## How is the component form of the vector product obtained?

Expand:

$
\begin{aligned}
\vec a\times\vec b
&={}&a_1b_1(\hat i\times\hat i)
+a_1b_2(\hat i\times\hat j)
+a_1b_3(\hat i\times\hat k)\\
&+a_2b_1(\hat j\times\hat i)
+a_2b_2(\hat j\times\hat j)
+a_2b_3(\hat j\times\hat k)\\
&+a_3b_1(\hat k\times\hat i)
+a_3b_2(\hat k\times\hat j)
+a_3b_3(\hat k\times\hat k)
\end{aligned}
$

Use:

$
\begin{gathered}
\hat i\times\hat j=\hat k,\quad
\hat j\times\hat k=\hat i,\quad
\hat k\times\hat i=\hat j,\\
\hat j\times\hat i=-\hat k,\quad
\hat k\times\hat j=-\hat i,\quad
\hat i\times\hat k=-\hat j,\\
\hat i\times\hat i=\hat j\times\hat j=\hat k\times\hat k=\vec0.
\end{gathered}
$

Collect components:

$
\boxed{ \vec a\times\vec b= (a_2b_3-a_3b_2)\hat i -(a_1b_3-a_3b_1)\hat j +(a_1b_2-a_2b_1)\hat k }
$

## How is the area of a parallelogram obtained from the cross product?

Let $\vec a,\vec b$ be adjacent side vectors with angle $\theta$ between them.

Area of parallelogram = base $\times$ height:

$
\begin{aligned}
\text{Area}
&=|\vec a|\,(|\vec b|\sin\theta)\\
&=|\vec a||\vec b|\sin\theta\\
&=\boxed{|\vec a\times\vec b|}
\end{aligned}
$

The area of the triangle formed by the same two adjacent vectors is half:

$
\boxed{\text{Area of triangle}=\frac12|\vec a\times\vec b|}
$

The cross-product magnitude is non-negative and equals zero for parallel side vectors.


## How is the scalar triple product expressed as a determinant?

Let $\vec a=(a_1,a_2,a_3)$, $\vec b=(b_1,b_2,b_3)$ and $\vec c=(c_1,c_2,c_3)$.

First:

$
\begin{aligned}
\vec b\times\vec c&=\\
(b_2c_3-b_3c_2)\hat i\\
+(b_3c_1-b_1c_3)\hat j\\
+(b_1c_2-b_2c_1)\hat k
\end{aligned}
$

Dot with $\vec a$:

$
\begin{aligned}
[\vec a,\vec b,\vec c]
&=\vec a\cdot(\vec b\times\vec c)\\
&=a_1(b_2c_3-b_3c_2)
+a_2(b_3c_1-b_1c_3)\\
&\quad+a_3(b_1c_2-b_2c_1)
\end{aligned}
$

This is the expansion of the determinant along its first row:

$
\boxed{
[\vec a,\vec b,\vec c]=
\begin{vmatrix}
a_1&a_2&a_3\\
b_1&b_2&b_3\\
c_1&c_2&c_3
\end{vmatrix}
}
$

## Why is the scalar triple product cyclically invariant?

Using the determinant form:

$
[\vec a,\vec b,\vec c]=
\begin{vmatrix}
a_1&a_2&a_3\\
b_1&b_2&b_3\\
c_1&c_2&c_3
\end{vmatrix}
$

A cyclic permutation of three rows is two row interchanges, so its sign is unchanged:

$
\boxed{ [\vec a,\vec b,\vec c] =[\vec b,\vec c,\vec a] =[\vec c,\vec a,\vec b] }
$

Interchanging only two vectors is one row interchange, so the sign reverses:

$
[\vec a,\vec b,\vec c]=-[\vec b,\vec a,\vec c]
$

## Why is a zero scalar triple product the coplanarity condition?

The magnitude of $\vec b\times\vec c$ is the area of the parallelogram formed by $\vec b,\vec c$, and its direction is perpendicular to their plane.

The scalar triple product is:

$
\begin{aligned}
[\vec a,\vec b,\vec c]\\
&=\vec a\cdot(\vec b\times\vec c)
\end{aligned}
$

This dot product is zero exactly when $\vec a$ is perpendicular to the normal $\vec b\times\vec c$, i.e. when $\vec a$ lies parallel to the plane of $\vec b,\vec c$.

Therefore:

$
\boxed{ \vec a,\vec b,\vec c\text{ are coplanar} \iff [\vec a,\vec b,\vec c]=0 }
$

If $\vec b,\vec c$ are parallel, their cross product is zero and the triple product is zero as well.

## How are the volumes obtained from the scalar triple product?

Take $\vec b,\vec c$ as the base vectors of a parallelogram. Its area is:

$
|\vec b\times\vec c|
$

The height in the direction normal to the base is the absolute value of the projection of $\vec a$ on the unit normal:

$
h=\frac{|\vec a\cdot(\vec b\times\vec c)|}{|\vec b\times\vec c|}
$

Thus parallelepiped volume:

$
\begin{aligned}
V
&=|\vec b\times\vec c|\,h\\
&=|\vec a\cdot(\vec b\times\vec c)|\\
&=\boxed{|[\vec a,\vec b,\vec c]|}
\end{aligned}
$

A tetrahedron occupies one-sixth of the corresponding parallelepiped:

$
\boxed{V_{\text{tetrahedron}}=\frac16|[\vec a,\vec b,\vec c]|}
$

## How is the vector triple product identity verified?

Let $\vec a=(a_1,a_2,a_3)$, $\vec b=(b_1,b_2,b_3)$ and $\vec c=(c_1,c_2,c_3)$.

The first component of $\vec a\times(\vec b\times\vec c)$ is:

$
\begin{aligned}
& a_2(b_1c_2-b_2c_1)-a_3(b_3c_1-b_1c_3)\\
&=b_1(a_2c_2+a_3c_3)-c_1(a_2b_2+a_3b_3)
\end{aligned}
$

This is the first component of $\vec b(\vec a\cdot\vec c)-\vec c(\vec a\cdot\vec b)$ after the $a_1b_1c_1$ terms cancel. The other two components follow cyclically.

Hence:

$
\boxed{ \vec a\times(\vec b\times\vec c) =\vec b(\vec a\cdot\vec c)-\vec c(\vec a\cdot\vec b) }
$

Remember the order: this is not the same as $(\vec a\times\vec b)\times\vec c$.

## How can the midpoint condition prove a quadrilateral is a parallelogram?

Let position vectors of $A,B,C,D$ be $\vec a,\vec b,\vec c,\vec d$.

If diagonals $AC$ and $BD$ bisect each other, their midpoints are equal:

$
\begin{aligned}
\frac{\vec a+\vec c}{2}\\
&=\\
\frac{\vec b+\vec d}{2}
\end{aligned}
$

Therefore:

$
\vec b-\vec a=\vec c-\vec d
$

That is $\overrightarrow{AB}=\overrightarrow{DC}$: one pair of opposite sides is equal and parallel. Hence $ABCD$ is a parallelogram.

Conversely, in a parallelogram, opposite sides are equal and parallel; the diagonals have the same midpoint. Thus:

$
\boxed{ AC\text{ and }BD\text{ bisect each other} \iff ABCD\text{ is a parallelogram} }
$
