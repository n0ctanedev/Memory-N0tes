---
title: "Vector Algebra — Boards Questions"
description: "Thirty CHSE-syllabus vector questions with complete worked answers; practice items are clearly distinguished from verified PYQs."
sidebar:
  label: "Boards Questions"
  order: 4
---

# Vector Algebra — Boards Questions

<small>30 worked questions · CHSE core scope · source-grounded probable practice · no unverified PYQs</small>

## Sections

- [Magnitude, direction and components](#magnitude-direction-and-components)
- [Operations and section formula](#operations-and-section-formula)
- [Scalar product and projections](#scalar-product-and-projections)
- [Vector product and geometry](#vector-product-and-geometry)
- [Mixed applications and reasoning](#mixed-applications-and-reasoning)

The questions below are independently worded practice based on the published CHSE vector syllabus, the Odisha CHSE Mathematics Question Bank and the Odisha Government Class XII Mathematics workbook. They are labelled **Probable** rather than PYQ; no past-paper year or shift is invented. Source notes and links are in [Resources](/topics/maths/vector-algebra/resources/).

## Magnitude, direction and components

### Q01 — Magnitude of a vector

**Probable · 1 mark**

Find the magnitude of $\vec a=2\hat i-3\hat j+6\hat k$.

**Solution**

$
\begin{aligned}
|\vec a|
&=\sqrt{2^2+(-3)^2+6^2}\\
&=\sqrt{4+9+36}\\
&=\boxed{7}.
\end{aligned}
$

### Q02 — Unit vector

**Probable · 2 marks**

Find the unit vector in the direction of $-2\hat i+2\hat j+\hat k$.

**Solution**

First find the magnitude:

$
|\vec a|=\sqrt{(-2)^2+2^2+1^2}=3.
$

Therefore,

$
\boxed{\hat a=\frac{-2\hat i+2\hat j+\hat k}{3}}.
$

### Q03 — Direction cosines

**Probable · 2 marks**

Find the direction cosines of the vector $3\hat i-4\hat j+12\hat k$.

**Solution**

$
|\vec a|=\sqrt{9+16+144}=13.
$

Hence,

$
\boxed{(l,m,n)=\left(\frac3{13},-\frac4{13},\frac{12}{13}\right)}.
$

Check:

$
l^2+m^2+n^2=\frac{9+16+144}{169}=1.
$

### Q04 — Direction ratios

**Probable · 1 mark**

Write one set of direction ratios of the vector $-5\hat i+2\hat j+7\hat k$.

**Solution**

Direction ratios are any three numbers proportional to the components. One valid set is

$
\boxed{(-5,2,7)}.
$

Any non-zero common multiple is also valid.

### Q05 — Position vector of a point

**Probable · 1 mark**

Write the position vector of $P(-2,3,1)$.

**Solution**

$
\boxed{\overrightarrow{OP}=-2\hat i+3\hat j+\hat k}.
$

### Q06 — Vector joining two points

**Probable · 2 marks**

Find $\overrightarrow{AB}$ and its magnitude for $A(1,-1,2)$ and $B(4,2,-2)$.

**Solution**

$
\begin{aligned}
\overrightarrow{AB}
&=(4-1)\hat i+(2+1)\hat j+(-2-2)\hat k\\
&=3\hat i+3\hat j-4\hat k.
\end{aligned}
$

Its magnitude is

$
\boxed{AB=\sqrt{3^2+3^2+(-4)^2}=\sqrt{34}}.
$

### Q07 — Negative of a vector

**Probable · 1 mark**

If $\vec a=4\hat i-\hat j+2\hat k$, write $-\vec a$ and state its magnitude.

**Solution**

$
-\vec a=-4\hat i+\hat j-2\hat k.
$

Changing the sign reverses direction but does not change magnitude:

$
\boxed{|-\vec a|=|\vec a|=\sqrt{16+1+4}=\sqrt{21}}.
$

## Operations and section formula

### Q08 — Addition by components

**Probable · 2 marks**

Given $\vec a=2\hat i-\hat j+3\hat k$ and $\vec b=-\hat i+4\hat j+2\hat k$, find $\vec a+\vec b$.

**Solution**

Add corresponding components:

$
\begin{aligned}
\vec a+\vec b
&=(2-1)\hat i+(-1+4)\hat j+(3+2)\hat k\\
&=\boxed{\hat i+3\hat j+5\hat k}.
\end{aligned}
$

### Q09 — Difference of two vectors

**Probable · 2 marks**

For $\vec a=3\hat i+2\hat j-\hat k$ and $\vec b=\hat i-4\hat j+2\hat k$, find $\vec a-\vec b$.

**Solution**

$
\begin{aligned}
\vec a-\vec b
&=(3-1)\hat i+(2+4)\hat j+(-1-2)\hat k\\
&=\boxed{2\hat i+6\hat j-3\hat k}.
\end{aligned}
$

### Q10 — Parallel vectors

**Probable · 2 marks**

Show that $\vec a=2\hat i+4\hat j-6\hat k$ and $\vec b=-\hat i-2\hat j+3\hat k$ are parallel.

**Solution**

$
\vec a=-2(-\hat i-2\hat j+3\hat k)=-2\vec b.
$

One vector is a scalar multiple of the other. Therefore,

$
\boxed{\vec a\parallel\vec b}.
$

### Q11 — Internal section formula

**Probable · 3 marks**

$P$ divides the line segment joining $A(1,2,0)$ and $B(4,-1,3)$ internally in the ratio $AP:PB=2:1$. Find the coordinates of $P$.

**Solution**

Let the position vectors be $\vec a=\hat i+2\hat j$ and $\vec b=4\hat i-\hat j+3\hat k$.

For $m:n=2:1$,

$
\begin{aligned}
\vec p
&=\frac{n\vec a+m\vec b}{m+n}\\
&=\frac{\vec a+2\vec b}{3}\\
&=\frac{(1+8)\hat i+(2-2)\hat j+6\hat k}{3}\\
&=3\hat i+2\hat k.
\end{aligned}
$

Therefore,

$
\boxed{P=(3,0,2)}.
$

### Q12 — External section formula

**Probable · 3 marks**

Find the position vector of the point dividing the join of $A(1,2,0)$ and $B(5,0,4)$ externally in the ratio $AP:PB=3:1$.

**Solution**

For external division,

$
\begin{aligned}
\vec p
&=\frac{m\vec b-n\vec a}{m-n}\\
&=\frac{3(5\hat i+4\hat k)-(\hat i+2\hat j)}{2}\\
&=\frac{14\hat i-2\hat j+12\hat k}{2}.
\end{aligned}
$

Hence,

$
\boxed{\vec p=7\hat i-\hat j+6\hat k}.
$

### Q13 — Magnitude of a resultant

**Probable · 2 marks**

Two vectors have magnitudes $2$ and $3$, with an angle of $60^\circ$ between them. Find the magnitude of their sum.

**Solution**

$
\begin{aligned}
|\vec a+\vec b|^2
&=|\vec a|^2+|\vec b|^2+2\vec a\cdot\vec b\\
&=2^2+3^2+2(2)(3)\cos60^\circ\\
&=4+9+6=19.
\end{aligned}
$

Therefore,

$
\boxed{|\vec a+\vec b|=\sqrt{19}}.
$

### Q14 — Geometrical rule of addition

**Probable · 2 marks**

State the parallelogram law of vector addition and identify the resultant.

**Solution**

If two vectors are represented by the two adjacent sides of a parallelogram drawn from the same initial point, their sum is represented by the diagonal through that common initial point.

For adjacent vectors $\vec a,\vec b$, the diagonal is the resultant

$
\boxed{\vec R=\vec a+\vec b}.
$

## Scalar product and projections

### Q15 — Dot product in components

**Probable · 2 marks**

Find the scalar product of $\vec a=2\hat i-\hat j+3\hat k$ and $\vec b=\hat i+4\hat j-2\hat k$.

**Solution**

$
\begin{aligned}
\vec a\cdot\vec b
&=2(1)+(-1)(4)+3(-2)\\
&=2-4-6.
\end{aligned}
$

Thus,

$
\boxed{\vec a\cdot\vec b=-8}.
$

### Q16 — Angle between two vectors

**Probable · 3 marks**

Find the angle between $\vec a=\hat i+\hat j$ and $\vec b=\hat i+\hat k$.

**Solution**

$
\vec a\cdot\vec b=1,\qquad
|\vec a|=\sqrt2,\qquad
|\vec b|=\sqrt2.
$

$
\cos\theta=\frac{1}{\sqrt2\sqrt2}=\frac12.
$

Therefore,

$
\boxed{\theta=60^\circ}.
$

### Q17 — Perpendicularity with an unknown

**Probable · 2 marks**

Find $t$ if $\vec a=2\hat i+t\hat j-\hat k$ is perpendicular to $\vec b=\hat i+2\hat j+3\hat k$.

**Solution**

Perpendicular non-zero vectors have zero dot product:

$
\begin{aligned}
\vec a\cdot\vec b&=0,\\
2+2t-3&=0,\\
2t&=1.
\end{aligned}
$

Hence,

$
\boxed{t=\frac12}.
$

### Q18 — Scalar projection

**Probable · 2 marks**

Find the scalar projection of $\vec a=\hat i+2\hat j+2\hat k$ on $\vec b=2\hat i+\hat j+2\hat k$.

**Solution**

$
\vec a\cdot\vec b=2+2+4=8,\qquad |\vec b|=3.
$

Therefore,

$
\boxed{\operatorname{comp}_{\vec b}\vec a=\frac83}.
$

### Q19 — Vector projection

**Probable · 3 marks**

Find the vector projection of $\vec a=\hat i+2\hat j+2\hat k$ on $\vec b=2\hat i+\hat j+2\hat k$.

**Solution**

Use

$
\operatorname{proj}_{\vec b}\vec a
=\frac{\vec a\cdot\vec b}{|\vec b|^2}\vec b.
$

Here $\vec a\cdot\vec b=8$ and $|\vec b|^2=9$. Hence,

$
\boxed{
\operatorname{proj}_{\vec b}\vec a
=\frac89(2\hat i+\hat j+2\hat k)
}.
$

### Q20 — Dot product and angle

**Probable · 2 marks**

If $|\vec a|=3$, $|\vec b|=4$ and $\vec a\cdot\vec b=6$, find the angle between the vectors.

**Solution**

$
\cos\theta=\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}
=\frac6{12}=\frac12.
$

Thus,

$
\boxed{\theta=60^\circ}.
$

## Vector product and geometry

### Q21 — Cross product in components

**Probable · 3 marks**

Find $(\hat i+2\hat j)\times(\hat j+3\hat k)$.

**Solution**

$
\begin{aligned}
(\hat i+2\hat j)\times(\hat j+3\hat k)
&=\hat i\times\hat j+3\hat i\times\hat k
+2\hat j\times\hat j+6\hat j\times\hat k\\
&=\hat k-3\hat j+6\hat i.
\end{aligned}
$

Therefore,

$
\boxed{6\hat i-3\hat j+\hat k}.
$

### Q22 — Area of a parallelogram

**Probable · 3 marks**

Find the area of the parallelogram formed by $\vec a=2\hat i+\hat j$ and $\vec b=\hat i+3\hat j$.

**Solution**

$
\begin{aligned}
\vec a\times\vec b
&=(2\hat i+\hat j)\times(\hat i+3\hat j)\\
&=6\hat k-\hat k=5\hat k.
\end{aligned}
$

The area is the magnitude of the cross product:

$
\boxed{A=|\vec a\times\vec b|=5}.
$

### Q23 — Area of a triangle from vertices

**Probable · 3 marks**

Find the area of the triangle with vertices $A(1,0,0)$, $B(0,2,0)$ and $C(0,0,3)$.

**Solution**

$
\overrightarrow{AB}=(-1,2,0),\qquad
\overrightarrow{AC}=(-1,0,3).
$

$
\begin{aligned}
\overrightarrow{AB}\times\overrightarrow{AC}
&=\begin{vmatrix}
\hat i&\hat j&\hat k\\
-1&2&0\\
-1&0&3
\end{vmatrix}\\
&=6\hat i+3\hat j+2\hat k.
\end{aligned}
$

Its magnitude is $\sqrt{36+9+4}=7$. Hence,

$
\boxed{A_{\triangle ABC}=\frac72}.
$

### Q24 — Unit-vector cross product

**Probable · 1 mark**

Evaluate $\hat k\times\hat i$.

**Solution**

The positive cyclic products are $\hat i\times\hat j=\hat k$, $\hat j\times\hat k=\hat i$ and $\hat k\times\hat i=\hat j$. Therefore,

$
\boxed{\hat k\times\hat i=\hat j}.
$

### Q25 — Area from two perpendicular vectors

**Probable · 2 marks**

Two perpendicular vectors have magnitudes $5$ and $7$. Find the area of the triangle formed by them as adjacent sides.

**Solution**

$
A=\frac12|\vec a\times\vec b|
=\frac12|\vec a||\vec b|\sin90^\circ.
$

Thus,

$
\boxed{A=\frac12(5)(7)=\frac{35}{2}}.
$

## Mixed applications and reasoning

### Q26 — Resultant of perpendicular forces

**Probable · 2 marks**

Two forces of magnitudes $5\,\mathrm N$ and $12\,\mathrm N$ act at right angles. Find the magnitude of their resultant.

**Solution**

Treat the forces as perpendicular vectors:

$
\begin{aligned}
|\vec F_1+\vec F_2|^2
&=|\vec F_1|^2+|\vec F_2|^2\\
&=25+144=169.
\end{aligned}
$

Therefore,

$
\boxed{|\vec F_1+\vec F_2|=13\,\mathrm N}.
$

### Q27 — Find an unknown from a dot product

**Probable · 2 marks**

If $(2\hat i+\lambda\hat j-\hat k)\cdot(\hat i+2\hat j+3\hat k)=5$, find $\lambda$.

**Solution**

$
2+2\lambda-3=5
\quad\Longrightarrow\quad
2\lambda=6.
$

Hence,

$
\boxed{\lambda=3}.
$

### Q28 — Cross-product magnitude

**Probable · 2 marks**

If $|\vec a|=4$, $|\vec b|=3$ and the angle between them is $30^\circ$, find $|\vec a\times\vec b|$.

**Solution**

$
|\vec a\times\vec b|
=|\vec a||\vec b|\sin30^\circ
=4\cdot3\cdot\frac12.
$

Therefore,

$
\boxed{|\vec a\times\vec b|=6}.
$

### Q29 — Determine a scalar for perpendicularity

**Probable · 3 marks**

Find $t$ such that $\vec a+t\vec b$ is perpendicular to $\vec c$, where
$\vec a=2\hat i+\hat j-\hat k$,
$\vec b=\hat i-\hat j+2\hat k$ and
$\vec c=3\hat i+\hat j+\hat k$.

**Solution**

The condition is

$
(\vec a+t\vec b)\cdot\vec c=0.
$

Calculate the two dot products:

$
\vec a\cdot\vec c=6+1-1=6,\qquad
\vec b\cdot\vec c=3-1+2=4.
$

Thus $6+4t=0$, giving

$
\boxed{t=-\frac32}.
$

### Q30 — Identity involving the sum and difference

**Probable · 3 marks**

Show that $|\vec a+\vec b|^2-|\vec a-\vec b|^2=4\vec a\cdot\vec b$.

**Solution**

Expand using the dot product:

$
\begin{aligned}
|\vec a+\vec b|^2
&=(\vec a+\vec b)\cdot(\vec a+\vec b)\\
&=|\vec a|^2+2\vec a\cdot\vec b+|\vec b|^2,\\[4pt]
|\vec a-\vec b|^2
&=(\vec a-\vec b)\cdot(\vec a-\vec b)\\
&=|\vec a|^2-2\vec a\cdot\vec b+|\vec b|^2.
\end{aligned}
$

Subtracting the second expression from the first,

$
\boxed{|\vec a+\vec b|^2-|\vec a-\vec b|^2=4\vec a\cdot\vec b}.
$
