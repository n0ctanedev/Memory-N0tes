---
title: "Vector Algebra"
description: "Class XII Mathematics · Vector Algebra compact revision notes from NCERT Mathematics Part II"
sidebar:
  label: "Overview"
  order: 1
---

# Chapter map

- [Scalars and vectors](#scalars-and-vectors)
- [Position vectors and components](#position-vectors-and-components)
- [Types of vectors](#types-of-vectors)
- [Addition of vectors](#addition-of-vectors)
- [Multiplication by a scalar and section formula](#multiplication-by-a-scalar-and-section-formula)
- [Scalar product](#scalar-product)
- [Vector product](#vector-product)
- [Rapid revision](#rapid-revision)

# Vector Algebra — Chapter 10

## Scalars and vectors

- **Scalar:** completely described by magnitude; e.g. mass, time, distance.
- **Vector:** has both magnitude and direction; e.g. displacement, velocity, force.
- A vector is represented by a directed line segment. Its length is the magnitude; its arrow gives direction.
- Notation: $\vec a$; magnitude $|\vec a|$ or simply $a$.

Two vectors are equal iff they have the same magnitude and direction, irrespective of their initial points.

## Position vectors and components

For a point $P(x,y,z)$, its position vector from the origin $O$ is:

$
\overrightarrow{OP}=x\hat i+y\hat j+z\hat k
$

where $\hat i,\hat j,\hat k$ are unit vectors along the positive coordinate axes.

For $\vec a=a_1\hat i+a_2\hat j+a_3\hat k$:

$
|\vec a|=\sqrt{a_1^2+a_2^2+a_3^2}
$

If $A(x_1,y_1,z_1)$ and $B(x_2,y_2,z_2)$:

$
\overrightarrow{AB}=(x_2-x_1)\hat i+(y_2-y_1)\hat j+(z_2-z_1)\hat k
$

$
|\overrightarrow{AB}|=
\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}
$

### Direction cosines

For a non-zero vector $\vec a=a_1\hat i+a_2\hat j+a_3\hat k$, if it makes angles $\alpha,\beta,\gamma$ with the positive coordinate axes:

$
l=\cos\alpha=\frac{a_1}{|\vec a|},\quad
m=\cos\beta=\frac{a_2}{|\vec a|},\quad
n=\cos\gamma=\frac{a_3}{|\vec a|}
$

Hence:

$
\boxed{l^2+m^2+n^2=1}
$

The direction cosines determine the direction of a non-zero vector.

## Types of vectors

| Type | Meaning |
|---|---|
| Zero / null | Magnitude $0$; direction is not defined |
| Unit | Magnitude $1$ |
| Equal | Same magnitude and direction |
| Negative | Same magnitude, opposite directions |
| Like | Same direction |
| Unlike | Opposite directions |
| Parallel / collinear | Along parallel lines; may be like or unlike |
| Coinitial | Same initial point |
| Coplanar | Their lines of action lie in one plane (or are parallel to a common plane) |

For a non-zero vector:

$
\hat a=\frac{\vec a}{|\vec a|}
$

A vector and its negative satisfy $\vec a+(-\vec a)=\vec 0$.

## Addition of vectors

For $\vec a=a_1\hat i+a_2\hat j+a_3\hat k$ and $\vec b=b_1\hat i+b_2\hat j+b_3\hat k$:

$
\boxed{\vec a+\vec b=(a_1+b_1)\hat i+(a_2+b_2)\hat j+(a_3+b_3)\hat k}
$

Geometric rules:

- **Triangle law:** place the initial point of $\vec b$ at the terminal point of $\vec a$; the resultant joins the first initial point to the final terminal point.
- **Parallelogram law:** for two vectors from the same initial point, the diagonal through that point is their sum.

Properties:

- Commutative: $\vec a+\vec b=\vec b+\vec a$.
- Associative: $(\vec a+\vec b)+\vec c=\vec a+(\vec b+\vec c)$.
- Additive identity: $\vec a+\vec0=\vec a$.
- Additive inverse: $\vec a+(-\vec a)=\vec0$.

## Multiplication by a scalar and section formula

For a scalar $\lambda$:

$
|\lambda\vec a|=|\lambda|\,|\vec a|
$

- $\lambda>0$: same direction as $\vec a$.
- $\lambda<0$: opposite direction.
- $\lambda=0$: zero vector.

Component form:

$
\lambda\vec a=(\lambda a_1)\hat i+(\lambda a_2)\hat j+(\lambda a_3)\hat k
$

Distributive and associative properties:

$
\lambda(\vec a+\vec b)=\lambda\vec a+\lambda\vec b
$

$
(\lambda+\mu)\vec a=\lambda\vec a+\mu\vec a,\quad
\lambda(\mu\vec a)=(\lambda\mu)\vec a
$

### Section formula

Let position vectors of $A,B$ be $\vec a,\vec b$. If $P$ divides $AB$ internally in the ratio $AP:PB=m:n$:

$
\boxed{\vec p=\frac{n\vec a+m\vec b}{m+n}}
$

For external division in the same directed ratio:

$
\boxed{\vec p=\frac{m\vec b-n\vec a}{m-n}},\qquad m\ne n
$

The internal formula is a weighted average: the coefficient of one endpoint is the opposite segment length ratio.

## Scalar product

The **dot product** of $\vec a$ and $\vec b$ is:

$
\boxed{\vec a\cdot\vec b=|\vec a|\,|\vec b|\cos\theta}
$

where $\theta$ is the angle between them, $0\leq\theta\leq\pi$. The result is a **scalar**.

Component form:

$
\boxed{\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3}
$

Basis-vector relations:

$
\hat i\cdot\hat i=\hat j\cdot\hat j=\hat k\cdot\hat k=1
$

$
\hat i\cdot\hat j=\hat j\cdot\hat k=\hat k\cdot\hat i=0
$

Important results:

- $\vec a\cdot\vec a=|\vec a|^2$.
- Perpendicular non-zero vectors: $\vec a\cdot\vec b=0$.
- Angle:
  $
  \cos\theta=\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}
  $
- Projection of $\vec a$ on $\vec b$ (scalar component):
  $
  \frac{\vec a\cdot\vec b}{|\vec b|},\quad \vec b\ne\vec0
  $

Properties:

- Commutative: $\vec a\cdot\vec b=\vec b\cdot\vec a$.
- Distributive: $\vec a\cdot(\vec b+\vec c)=\vec a\cdot\vec b+\vec a\cdot\vec c$.
- $(\lambda\vec a)\cdot\vec b=\lambda(\vec a\cdot\vec b)$.

## Vector product

The **cross product** of $\vec a$ and $\vec b$ is:

$
\boxed{\vec a\times\vec b=|\vec a|\,|\vec b|\sin\theta\,\hat n}
$

where $\hat n$ is a unit vector perpendicular to both, with direction given by the right-hand rule. The result is a **vector**.

Component/determinant form:

$
\vec a\times\vec b=
\begin{vmatrix}
\hat i&\hat j&\hat k\\
a_1&a_2&a_3\\
b_1&b_2&b_3
\end{vmatrix}
$

$
=(a_2b_3-a_3b_2)\hat i
-(a_1b_3-a_3b_1)\hat j
+(a_1b_2-a_2b_1)\hat k
$

Basis-vector relations:

$
\hat i\times\hat j=\hat k,\quad
\hat j\times\hat k=\hat i,\quad
\hat k\times\hat i=\hat j
$

Reversing the order changes the sign:

$
\vec a\times\vec b=-(\vec b\times\vec a)
$

Other results:

- $\vec a\times\vec a=\vec0$.
- Parallel vectors have zero cross product.
- $\vec a\times\vec b$ is perpendicular to both $\vec a$ and $\vec b$.
- $|\vec a\times\vec b|$ is the area of the parallelogram formed by them.
- Triangle area: $\dfrac12|\vec a\times\vec b|$ for adjacent side vectors $\vec a,\vec b$.

### Dot product or cross product?

| Dot product | Cross product |
|---|---|
| $\vec a\cdot\vec b=ab\cos\theta$ | $\vec a\times\vec b=ab\sin\theta\,\hat n$ |
| Scalar result | Vector result |
| Commutative | Anti-commutative |
| Zero for perpendicular vectors | Zero for parallel vectors (or a zero vector) |

## Rapid revision

| Need | Result |
|---|---|
| Magnitude | $\sqrt{a_1^2+a_2^2+a_3^2}$ |
| Unit vector | $\vec a/|\vec a|$ |
| Direction cosines | $l=a_1/a,\;m=a_2/a,\;n=a_3/a$ |
| Direction relation | $l^2+m^2+n^2=1$ |
| Addition | Add corresponding components |
| Internal section | $(n\vec a+m\vec b)/(m+n)$ |
| External section | $(m\vec b-n\vec a)/(m-n)$ |
| Dot | $a_1b_1+a_2b_2+a_3b_3$ |
| Angle | $\cos\theta=(\vec a\cdot\vec b)/(|\vec a||\vec b|)$ |
| Cross magnitude | $ab\sin\theta$ |
| Parallelogram area | $|\vec a\times\vec b|$ |
| Triangle area | $\frac12|\vec a\times\vec b|$ |

<small>Source: NCERT, Mathematics Part II, Class XII, Chapter 10 — Vector Algebra (2026–27 reprint). See the [official NCERT textbook portal](https://ncert.nic.in/textbook.php?lemh2=an-12).</small>
