---
title: "Vector Algebra"
description: "Odisha CHSE Class XII Mathematics · Elements of Mathematics Part II, Chapter 12"
sidebar:
  label: "Overview"
  order: 1
tags:
  - "Vector algebra"
  - "Scalars"
  - "Vectors"
  - "Direction ratios"
  - "Position vectors"
  - "Vector components"
  - "Vector operations"
  - "Section formula"
  - "Scalar product"
  - "Dot product"
  - "Projections"
  - "Vector product"
  - "Cross product"
  - "Scalar triple product"
  - "Coplanarity"

---

# Chapter map

- [Scalars, vectors and direction ratios](#scalars-vectors-and-direction-ratios)
- [Position vectors and components](#position-vectors-and-components)
- [Types and operations](#types-and-operations)
- [Section formula](#section-formula)
- [Scalar product and projections](#scalar-product-and-projections)
- [Vector product and area](#vector-product-and-area)
- [Scalar triple product and coplanarity](#scalar-triple-product-and-coplanarity)
- [Vector triple product](#vector-triple-product)
- [Rapid revision](#rapid-revision)

# Vector Algebra — Elements Chapter 12

## Scalars, vectors and direction ratios

- **Scalar:** magnitude only; e.g. mass, time, distance.
- **Vector:** magnitude and direction; e.g. displacement, velocity, force.
- Notation: $\vec a$; magnitude $|\vec a|$.
- Equal vectors have equal magnitude and the same direction, regardless of initial point.
- A unit vector along non-zero $\vec a$ is $\hat a=\dfrac{\vec a}{|\vec a|}$.

For a non-zero vector $\vec a=a_1\hat i+a_2\hat j+a_3\hat k$ with magnitude $a$:

$
l=\frac{a_1}{a},\quad m=\frac{a_2}{a},\quad n=\frac{a_3}{a}
$

These are the direction cosines, and:

$
\boxed{l^2+m^2+n^2=1}
$

Any three numbers proportional to $a_1,a_2,a_3$ are direction ratios of the vector. If direction ratios are $a,b,c$, then the corresponding direction cosines are:

$
\boxed{
\begin{aligned}
l&=\frac{a}{\sqrt{a^2+b^2+c^2}},\\
m&=\frac{b}{\sqrt{a^2+b^2+c^2}},\\
n&=\frac{c}{\sqrt{a^2+b^2+c^2}}
\end{aligned}
}
$

## Position vectors and components

For $P(x,y,z)$:

$
\overrightarrow{OP}=x\hat i+y\hat j+z\hat k
$

If $\vec a=a_1\hat i+a_2\hat j+a_3\hat k$:

$
|\vec a|=\sqrt{a_1^2+a_2^2+a_3^2}
$

For $A(x_1,y_1,z_1)$ and $B(x_2,y_2,z_2)$:

$
\boxed{\overrightarrow{AB}=(x_2-x_1)\hat i+(y_2-y_1)\hat j+(z_2-z_1)\hat k}
$

$
\boxed{|AB|=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}}
$

## Types and operations

| Type | Meaning |
|---|---|
| Zero | Magnitude $0$; direction undefined |
| Unit | Magnitude $1$ |
| Equal | Same magnitude and direction |
| Negative | Same magnitude, opposite direction |
| Like / unlike | Same / opposite direction |
| Parallel / collinear | Along parallel lines |
| Coinitial | Same initial point |
| Coplanar | Representable in one plane |

For $\vec a=a_1\hat i+a_2\hat j+a_3\hat k$ and $\vec b=b_1\hat i+b_2\hat j+b_3\hat k$:

$
\boxed{\vec a+\vec b=(a_1+b_1)\hat i+(a_2+b_2)\hat j+(a_3+b_3)\hat k}
$

Vector addition is commutative and associative:

$
\begin{aligned}
\vec a+\vec b&=\vec b+\vec a,\qquad\\
(\vec a+\vec b)+\vec c&=\vec a+(\vec b+\vec c)
\end{aligned}
$

For scalar $\lambda$:

$
|\lambda\vec a|=|\lambda||\vec a|
$

$
\lambda(\vec a+\vec b)=\lambda\vec a+\lambda\vec b
$

Positive $\lambda$ preserves direction; negative $\lambda$ reverses it.

## Section formula

Let $\vec a,\vec b$ be position vectors of $A,B$. If $P$ divides $AB$ internally in ratio $AP:PB=m:n$:

$
\boxed{\vec p=\frac{n\vec a+m\vec b}{m+n}}
$

For external division:

$
\boxed{\vec p=\frac{m\vec b-n\vec a}{m-n}},\qquad m\ne n
$

## Scalar product and projections

The dot product is a scalar:

$
\boxed{\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta}
$

Component form:

$
\boxed{\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3}
$

Basis rules:

$
\hat i\cdot\hat i=\hat j\cdot\hat j=\hat k\cdot\hat k=1
$

$
\hat i\cdot\hat j=\hat j\cdot\hat k=\hat k\cdot\hat i=0
$

Key results:

- $\vec a\cdot\vec a=|\vec a|^2$.
- Non-zero vectors are perpendicular iff $\vec a\cdot\vec b=0$.
- $\displaystyle\cos\theta=\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}$.
- Scalar projection of $\vec a$ on $\vec b$:
  $\displaystyle\frac{\vec a\cdot\vec b}{|\vec b|}$.
- Vector projection of $\vec a$ on $\vec b$:
  $\displaystyle\frac{\vec a\cdot\vec b}{|\vec b|^2}\vec b$.

Both projection formulas require $\vec b\ne\vec0$.

## Vector product and area

The cross product is a vector perpendicular to both factors:

$
\boxed{\vec a\times\vec b=|\vec a||\vec b|\sin\theta\,\hat n}
$

Direction is given by the right-hand rule.

$
\vec a\times\vec b=
\begin{vmatrix}
\hat i&\hat j&\hat k\\
a_1&a_2&a_3\\
b_1&b_2&b_3
\end{vmatrix}
$

$
\begin{aligned}
\vec a\times\vec b
&={}&(a_2b_3-a_3b_2)\hat i\\
&-(a_1b_3-a_3b_1)\hat j\\
&+(a_1b_2-a_2b_1)\hat k
\end{aligned}
$

Cyclic basis products:

$
\begin{aligned}
\hat i\times\hat j&=\hat k,\quad\\
\hat j\times\hat k&=\hat i,\quad\\
\hat k\times\hat i&=\hat j
\end{aligned}
$

Reverse order changes sign: $\vec a\times\vec b=-(\vec b\times\vec a)$.

- $\vec a\times\vec a=\vec0$.
- Non-zero vectors are parallel iff $\vec a\times\vec b=\vec0$.
- Parallelogram area: $|\vec a\times\vec b|$.
- Triangle area: $\dfrac12|\vec a\times\vec b|$.

## Scalar triple product and coplanarity

Define:

$
\boxed{[\vec a,\vec b,\vec c]=\vec a\cdot(\vec b\times\vec c)}
$

Component form:

$
[\vec a,\vec b,\vec c]=
\begin{vmatrix}
a_1&a_2&a_3\\
b_1&b_2&b_3\\
c_1&c_2&c_3
\end{vmatrix}
$

Properties:

- Cyclic order is unchanged:
  $[\vec a,\vec b,\vec c]=[\vec b,\vec c,\vec a]=[\vec c,\vec a,\vec b]$.
- Interchanging any two vectors changes the sign.
- The result is zero if the vectors are coplanar.

### Coplanarity test

$
\boxed{\vec a,\vec b,\vec c\text{ coplanar}\iff[\vec a,\vec b,\vec c]=0}
$

For three position vectors $\vec a,\vec b,\vec c$ from a common origin, the determinant test is directly applicable. For four points $A,B,C,D$, test:

$
\boxed{[\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}]=0}
$

### Volume

- Parallelepiped: $V=|[\vec a,\vec b,\vec c]|$.
- Tetrahedron: $V=\dfrac16|[\vec a,\vec b,\vec c]|$.

## Vector triple product

The vector triple product is not associative. Use the BAC–CAB identity:

$
\boxed{ \vec a\times(\vec b\times\vec c) =\vec b(\vec a\cdot\vec c)-\vec c(\vec a\cdot\vec b) }
$

The result lies in the plane of $\vec b$ and $\vec c$.

### Core scope note

The current CHSE rationalised outline centres on direction cosines/ratios, vector components and operations, dot product and cross product. Scalar triple product, vector triple product, coplanarity and volume are retained here as **Elements textbook challenges / extensions**. Use the current CHSE notice to decide what is compulsory in an examination.

## Rapid revision

| Need | Result |
|---|---|
| Magnitude | $\sqrt{a_1^2+a_2^2+a_3^2}$ |
| Direction cosines | $l=a_1/a,\ m=a_2/a,\ n=a_3/a$ |
| Direction cosine identity | $l^2+m^2+n^2=1$ |
| Internal section | $(n\vec a+m\vec b)/(m+n)$ |
| Dot product | $a_1b_1+a_2b_2+a_3b_3$ |
| Scalar projection on $\vec b$ | $(\vec a\cdot\vec b)/|\vec b|$ |
| Vector projection on $\vec b$ | $((\vec a\cdot\vec b)/|\vec b|^2)\vec b$ |
| Cross magnitude | $|\vec a||\vec b|\sin\theta$ |
| Parallelogram area | $|\vec a\times\vec b|$ |
| Scalar triple product | $\vec a\cdot(\vec b\times\vec c)$ |
| Coplanarity | $[\vec a,\vec b,\vec c]=0$ |
| Parallelepiped volume | $|[\vec a,\vec b,\vec c]|$ |
| Tetrahedron volume | $|[\vec a,\vec b,\vec c]|/6$ |

<small>Primary source: Bureau's Higher Secondary (+2) Elements of Mathematics, Part II, Chapter 12 — Vector Algebra. Syllabus reference: <a href="https://chseodisha.nic.in/syllabus/">CHSE Odisha syllabus portal</a>.</small>
