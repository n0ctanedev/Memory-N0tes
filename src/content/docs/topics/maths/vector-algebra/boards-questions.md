---
title: "Vector Algebra — Boards Questions"
description: "Thirty worked problems mapped directly to Elements of Mathematics Part II, Chapter 12, Exercises 12(a)–12(c)."
sidebar:
  label: "Boards Questions"
  order: 4
---

# Vector Algebra — Boards Questions

<small>30 textbook-exercise questions · Elements of Mathematics, Part II, Chapter 12 · Exercises 12(a)–12(c)</small>

## Sections

- [Direction, position and components](#direction-position-and-components)
- [Operations and section formula](#operations-and-section-formula)
- [Scalar product and projections](#scalar-product-and-projections)
- [Vector product and area](#vector-product-and-area)

**Source rule:** every question below maps to a numbered exercise item in *Elements of Mathematics*, Part II, Chapter 12. The wording is condensed for the web page, but the exercise reference and mathematical data are retained. The solutions are worked afresh. No independently invented “probable” questions are included.

The textbook's Exercise 12(d) covers scalar/vector triple products. That material is kept in the Elements/JEE Advanced extension notes because it is not in the current CHSE Vector syllabus.

## Direction, position and components

### Q01 — Direction comparison

<small>Elements · Exercise 12(a), Q1(i)</small>

For $\vec a=\hat i+2\hat j+\hat k$, $\vec b=2\hat i-2\hat j+2\hat k$ and $\vec c=-\hat i+2\hat j+\hat k$, check whether any pair points in the same or opposite direction.

**Solution**

Vectors point in the same or opposite direction only when one is a scalar multiple of the other.

$
\begin{aligned}
\vec b&\ne\lambda\vec a
&&\text{(component ratios are not equal)},\\
\vec c&\ne\lambda\vec a
&&\text{(the first component would require }\lambda=-1,\text{ but }2\ne-2),\\
\vec c&\ne\lambda\vec b
&&\text{(the component ratios are not equal).}
\end{aligned}
$

No pair is parallel or anti-parallel.

### Q02 — Vector joining two position vectors

<small>Elements · Exercise 12(a), Q1(iii)</small>

The position vectors of $A$ and $B$ are $3\hat i+\hat k$ and $2\hat i+\hat j-\hat k$. Find $\overrightarrow{BA}$.

**Solution**

$
\begin{aligned}
\overrightarrow{BA}&=\overrightarrow{OA}-\overrightarrow{OB}\\
&=(3\hat i+\hat k)-(2\hat i+\hat j-\hat k)\\
&=\boxed{\hat i-\hat j+2\hat k}.
\end{aligned}
$

### Q03 — Direction cosines of a joining vector

<small>Elements · Exercise 12(a), Q1(v)</small>

Let $\overrightarrow{OP}=(1,0,-2)$ and $\overrightarrow{OQ}=(3,-2,0)$. Find the direction cosines of $\overrightarrow{PQ}$.

**Solution**

$
\overrightarrow{PQ}=(3-1,-2-0,0+2)=(2,-2,2).
$

$
|\overrightarrow{PQ}|=\sqrt{4+4+4}=2\sqrt3.
$

Therefore,

$
\boxed{(l,m,n)=\left(\frac1{\sqrt3},-\frac1{\sqrt3},\frac1{\sqrt3}\right)}.
$

### Q04 — Zero vector

<small>Elements · Exercise 12(a), Q2(ii)</small>

Correct the claim that the zero vector has a unique direction.

**Solution**

The zero vector has magnitude zero. Since it has no non-zero direction, no direction can be uniquely assigned to it.

$
\boxed{|\vec0|=0,\qquad \text{direction of }\vec0\text{ is undefined}.}
$

### Q05 — Unit vectors

<small>Elements · Exercise 12(a), Q2(iii)</small>

Correct the claim that all unit vectors are equal.

**Solution**

A unit vector is any vector whose magnitude is $1$. Unit vectors may point in different directions, so they need not be equal.

$
\boxed{|\hat a|=1\text{ for every unit vector }\hat a.}
$

### Q06 — Equality and magnitude

<small>Elements · Exercise 12(a), Q2(iv)</small>

Is the implication $|\vec a|=|\vec b|\Rightarrow\vec a=\vec b$ valid? State the valid implication.

**Solution**

Equal magnitudes do not ensure equal directions. For example, $\hat i$ and $-\hat i$ have the same magnitude but are unequal.

The valid implication is

$
\boxed{\vec a=\vec b\ \Longrightarrow\ |\vec a|=|\vec b|.}
$

### Q07 — Subtraction of vectors

<small>Elements · Exercise 12(a), Q2(v)</small>

Is vector subtraction commutative?

**Solution**

In general,

$
\vec a-\vec b\ne\vec b-\vec a,
$

because $\vec b-\vec a=-(\vec a-\vec b)$. Equality is possible only when both differences are the zero vector, i.e. $\vec a=\vec b$.

## Operations and section formula

### Q08 — Linear combination in two dimensions

<small>Elements · Exercise 12(a), Q3(i)</small>

For $\vec a=(2,1)$ and $\vec b=(-1,0)$, evaluate $3\vec a+2\vec b$.

**Solution**

$
\begin{aligned}
3\vec a+2\vec b&=3(2,1)+2(-1,0)\\
&=(6,3)+(-2,0)\\
&=\boxed{(4,3)}.
\end{aligned}
$

### Q09 — Linear combination in three dimensions

<small>Elements · Exercise 12(a), Q3(ii)</small>

For $\vec a=(1,1,1)$, $\vec b=(-1,3,0)$ and $\vec c=(2,0,2)$, find $\vec a+2\vec b-\frac12\vec c$.

**Solution**

$
\begin{aligned}
\vec a+2\vec b-\frac12\vec c&=(1,1,1)+(-2,6,0)-(1,0,1)\\
&=\boxed{(-2,7,0)}.
\end{aligned}
$

### Q10 — Vector sum around a square

<small>Elements · Exercise 12(a), Q4</small>

For the consecutive vertices $A,B,C,D$ of a square, evaluate $\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CD}+\overrightarrow{DA}$.

**Solution**

Use head-to-tail addition:

$
\begin{aligned}
\overrightarrow{AB}+\overrightarrow{BC}&=\overrightarrow{AC},\\
\overrightarrow{AC}+\overrightarrow{CD}&=\overrightarrow{AD},\\
\overrightarrow{AD}+\overrightarrow{DA}&=\vec0.
\end{aligned}
$

Thus,

$
\boxed{\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CD}+\overrightarrow{DA}=\vec0}.
$

### Q11 — Sides of a triangle

<small>Elements · Exercise 12(a), Q5(i)</small>

For $A(4,5,5)$, $B(3,3,3)$ and $C(1,2,5)$, find $\overrightarrow{AB},\overrightarrow{BC},\overrightarrow{CA}$ and their lengths.

**Solution**

$
\begin{aligned}
\overrightarrow{AB}&=B-A=(-1,-2,-2),&
|\overrightarrow{AB}|&=\sqrt{1+4+4}=3,\\
\overrightarrow{BC}&=C-B=(-2,-1,2),&
|\overrightarrow{BC}|&=\sqrt{4+1+4}=3,\\
\overrightarrow{CA}&=A-C=(3,3,0),&
|\overrightarrow{CA}|&=\sqrt{9+9}=3\sqrt2.
\end{aligned}
$

Hence,

$
\boxed{\overrightarrow{AB}=(-1,-2,-2),\quad \overrightarrow{BC}=(-2,-1,2),\quad \overrightarrow{CA}=(3,3,0)}
$

with lengths $3,3,3\sqrt2$, respectively.

### Q12 — Midpoint position vector

<small>Elements · Exercise 12(a), Q6</small>

Find the position vector of the midpoint of the segment joining $P_1(4,3)$ and $P_2(8,-5)$.

**Solution**

$
M=\left(\frac{4+8}{2},\frac{3-5}{2}\right)=(6,-1).
$

Therefore,

$
\boxed{\overrightarrow{OM}=6\hat i-\hat j}.
$

### Q13 — Points of trisection

<small>Elements · Exercise 12(a), Q7</small>

Find the position vectors of the two trisection points of the segment joining $P_1(-4,3)$ and $P_2(5,-12)$.

**Solution**

$
\overrightarrow{P_1P_2}=(9,-15).
$

The first trisection point is

$
\begin{aligned}
P_1+\frac13\overrightarrow{P_1P_2}&=(-4,3)+(3,-5)\\
&=(-1,-2).
\end{aligned}
$

The second is

$
\begin{aligned}
P_1+\frac23\overrightarrow{P_1P_2}&=(-4,3)+(6,-10)\\
&=(2,-7).
\end{aligned}
$

Hence the position vectors are

$
\boxed{-\hat i-2\hat j\quad\text{and}\quad2\hat i-7\hat j}.
$

### Q14 — Intersection of medians

<small>Elements · Exercise 12(a), Q8</small>

Find the position vector of the intersection of the medians of the triangle with vertices $A(5,2,1)$, $B(-4,7,0)$ and $C(5,-3,5)$.

**Solution**

The median intersection is the centroid:

$
\begin{aligned}
G&=\left(\frac{5-4+5}{3},\frac{2+7-3}{3},\frac{1+0+5}{3}\right)\\
&=(2,2,2).
\end{aligned}
$

Therefore,

$
\boxed{\overrightarrow{OG}=2\hat i+2\hat j+2\hat k}.
$

### Q15 — Sum of vectors to the vertices of a regular octagon

<small>Elements · Exercise 12(a), Q9</small>

Show that the sum of the eight position vectors drawn from the centre of a regular octagon to its vertices is zero.

**Solution**

Opposite vertices occur in four pairs. The position vectors in each opposite pair have equal magnitude and opposite directions:

$
\begin{aligned}
\vec r_1+\vec r_5&=\vec0,&\vec r_2+\vec r_6&=\vec0,\\
\vec r_3+\vec r_7&=\vec0,&\vec r_4+\vec r_8&=\vec0.
\end{aligned}
$

Adding the four equations,

$
\boxed{\vec r_1+\vec r_2+\cdots+\vec r_8=\vec0}.
$

### Q16 — Closed polygon

<small>Elements · Exercise 12(a), Q10</small>

Prove that the sum of the directed side vectors of any closed polygon, taken consecutively, is zero.

**Solution**

For a closed polygon $A_1A_2\ldots A_nA_1$,

$
\begin{aligned}
&\overrightarrow{A_1A_2}+\overrightarrow{A_2A_3}
+\cdots+\overrightarrow{A_nA_1}&=(\vec a_2-\vec a_1)+(\vec a_3-\vec a_2)+\cdots
+(\vec a_1-\vec a_n).
\end{aligned}
$

All intermediate position vectors cancel:

$
\boxed{\overrightarrow{A_1A_2}+\cdots+\overrightarrow{A_nA_1}=\vec0}.
$

### Q17 — Triangle inequality

<small>Elements · Exercise 12(a), Q11(a)(i)</small>

Prove $|\vec a+\vec b|\le|\vec a|+|\vec b|$ and state the equality condition.

**Solution**

$
\begin{aligned}
|\vec a+\vec b|^2&=|\vec a|^2+|\vec b|^2+2\vec a\cdot\vec b\\
&\le|\vec a|^2+|\vec b|^2+2|\vec a||\vec b|\\
&=(|\vec a|+|\vec b|)^2.
\end{aligned}
$

Both sides are non-negative, so taking square roots gives

$
\boxed{|\vec a+\vec b|\le|\vec a|+|\vec b|}.
$

Equality holds when the vectors point in the same direction, including the case that either vector is zero.

### Q18 — Geometric meaning of equal sum/difference magnitudes

<small>Elements · Exercise 12(a), Q11(b)</small>

Interpret geometrically the condition $|\vec a+\vec b|=|\vec a-\vec b|$.

**Solution**

Square both sides:

$
\begin{aligned}
|\vec a|^2+|\vec b|^2+2\vec a\cdot\vec b&=|\vec a|^2+|\vec b|^2-2\vec a\cdot\vec b,\\
4\vec a\cdot\vec b&=0.
\end{aligned}
$

Thus $\vec a\cdot\vec b=0$, so the vectors are perpendicular (or one is zero).

$
\boxed{\vec a\perp\vec b\quad\text{for non-zero }\vec a,\vec b}.
$

### Q19 — Vector between two points and its magnitude

<small>Elements · Exercise 12(a), Q12(iii)</small>

For $P(1,4,-3)$ and $Q(2,-2,-1)$, find $\overrightarrow{PQ}$, its scalar components and its magnitude.

**Solution**

$
\overrightarrow{PQ}=Q-P=(1,-6,2).
$

The scalar components are $1,-6,2$, and the component vectors are $\hat i,-6\hat j,2\hat k$.

$
\boxed{|\overrightarrow{PQ}|=\sqrt{1+36+4}=\sqrt{41}}.
$

### Q20 — Direction cosines of a joining vector

<small>Elements · Exercise 12(a), Q13(i)</small>

For $P(2,-1,-1)$ and $Q(-1,-3,2)$, find $\overrightarrow{PQ}$, its magnitude and direction cosines.

**Solution**

$
\begin{aligned}
\overrightarrow{PQ}&=(-3,-2,3),\\
|\overrightarrow{PQ}|&=\sqrt{9+4+9}=\sqrt{22}.
\end{aligned}
$

Therefore,

$
\boxed{(l,m,n)=\left(-\frac3{\sqrt{22}},-\frac2{\sqrt{22}},\frac3{\sqrt{22}}\right)}.
$

### Q21 — Magnitude and direction of a linear combination

<small>Elements · Exercise 12(a), Q14</small>

For $\vec a=(2,-2,1)$, $\vec b=(2,3,6)$ and $\vec c=(-1,0,2)$, find the magnitude and direction cosines of $\vec a-\vec b+2\vec c$.

**Solution**

$
\begin{aligned}
\vec a-\vec b+2\vec c&=(2,-2,1)-(2,3,6)+2(-1,0,2)\\
&=(-2,-5,-1).
\end{aligned}
$

$
|\vec a-\vec b+2\vec c|=\sqrt{4+25+1}=\sqrt{30}.
$

Thus,

$
\boxed{(l,m,n)=\left(-\frac2{\sqrt{30}},-\frac5{\sqrt{30}},-\frac1{\sqrt{30}}\right)}.
$

### Q22 — Unit vector in a specified direction

<small>Elements · Exercise 12(a), Q15(iii)</small>

Find the unit vector in the direction of $3\hat i+6\hat j-\hat k$.

**Solution**

$
|3\hat i+6\hat j-\hat k|=\sqrt{9+36+1}=\sqrt{46}.
$

Hence,

$
\boxed{\hat u=\frac{3\hat i+6\hat j-\hat k}{\sqrt{46}}}.
$

### Q23 — Unit vector along a sum

<small>Elements · Exercise 12(a), Q17</small>

For $\vec a=2\hat i+4\hat j-5\hat k$ and $\vec b=\hat i+2\hat j+3\hat k$, find the unit vector along their sum and its direction cosines.

**Solution**

$
\begin{aligned}
\vec a+\vec b&=3\hat i+6\hat j-2\hat k,\\
|\vec a+\vec b|&=\sqrt{9+36+4}=7.
\end{aligned}
$

Therefore,

$
\boxed{\begin{gathered}
\hat u=\frac{3\hat i+6\hat j-2\hat k}{7},\\
(l,m,n)=\left(\frac37,\frac67,-\frac27\right)
\end{gathered}}
$

### Q24 — Parallel line segments

<small>Elements · Exercise 12(a), Q19</small>

The position vectors of $A,B,C,D$ are $(4,3,-1)$, $(5,2,2)$, $(2,-2,-3)$ and $(4,-4,3)$. Show that $AB$ and $CD$ are parallel.

**Solution**

$
\begin{aligned}
\overrightarrow{AB}&=(5-4,2-3,2+1)=(1,-1,3),\\
\overrightarrow{CD}&=(4-2,-4+2,3+3)=(2,-2,6).
\end{aligned}
$

Since $\overrightarrow{CD}=2\overrightarrow{AB}$,

$
\boxed{AB\parallel CD}.
$

## Scalar product and projections

### Q25 — Scalar product and angle

<small>Elements · Exercise 12(b), Q2(i)</small>

For $\vec a=3\hat i-4\hat j$ and $\vec b=-2\hat i+\hat j$, find the dot product and the angle between the vectors.

**Solution**

$
\vec a\cdot\vec b=3(-2)+(-4)(1)=-10.
$

$
|\vec a|=5,\qquad |\vec b|=\sqrt5.
$

$
\cos\theta=\frac{-10}{5\sqrt5}=-\frac2{\sqrt5}.
$

Therefore,

$
\begin{gathered}
\boxed{\vec a\cdot\vec b=-10,\qquad\\
\theta=\cos^{-1}\left(-\frac2{\sqrt5}\right)}.
\end{gathered}
$

### Q26 — Angle in a triangle from position vectors

<small>Elements · Exercise 12(b), Q3</small>

For $A(1,0,2)$, $B(0,3,1)$ and $C(5,2,0)$, find $\angle ABC$.

**Solution**

$
\begin{gathered}
\overrightarrow{BA}=A-B=(1,-3,1),\qquad\\
\overrightarrow{BC}=C-B=(5,-1,-1).
\end{gathered}
$

$
\overrightarrow{BA}\cdot\overrightarrow{BC}=5+3-1=7.
$

$
\begin{gathered}
|\overrightarrow{BA}|=\sqrt{11},\qquad\\
|\overrightarrow{BC}|=\sqrt{27}=3\sqrt3.
\end{gathered}
$

Hence,

$
\boxed{\angle ABC=\cos^{-1}\left(\frac7{3\sqrt{33}}\right)}.
$

### Q27 — Perpendicularity parameter

<small>Elements · Exercise 12(b), Q4(i)</small>

Find $\lambda$ so that $\vec a=3\hat i+4\hat j$ and $\vec b=-5\hat i+\lambda\hat j$ are perpendicular.

**Solution**

$
\begin{aligned}
\vec a\cdot\vec b&=0,\\
3(-5)+4\lambda&=0,\\
4\lambda&=15.
\end{aligned}
$

Thus,

$
\boxed{\lambda=\frac{15}{4}}.
$

### Q28 — Scalar and vector projections

<small>Elements · Exercise 12(b), Q5(ii)</small>

Find both projections of $\vec a=\hat i+\hat j$ on $\vec b=\hat j+\hat k$.

**Solution**

$
\vec a\cdot\vec b=1,\qquad |\vec b|=\sqrt2,\qquad |\vec b|^2=2.
$

Scalar projection:

$
\boxed{\operatorname{comp}_{\vec b}\vec a=\frac1{\sqrt2}}.
$

Vector projection:

$
\boxed{\operatorname{proj}_{\vec b}\vec a=\frac12(\hat j+\hat k)}.
$

### Q29 — Work done by a constant force

<small>Elements · Exercise 12(b), Q6(i)</small>

A force $\vec F=4\hat i+2\hat j+3\hat k$ moves a particle from $A(1,2,0)$ to $B(2,-1,3)$. Find the work done.

**Solution**

$
\overrightarrow{AB}=(1,-3,3).
$

Work is the scalar product of force and displacement:

$
\begin{aligned}
W&=\vec F\cdot\overrightarrow{AB}\\
&=4(1)+2(-3)+3(3)\\
&=4-6+9.
\end{aligned}
$

Therefore,

$
\boxed{W=7\text{ units of work}}.
$

## Vector product and area

### Q30 — Area of a parallelogram

<small>Elements · Exercise 12(c), Q4(ii)</small>

Find the area of the parallelogram with adjacent side vectors $\vec a=\hat i+\hat j$ and $\vec b=-\hat i+2\hat j$.

**Solution**

$
\begin{aligned}
\vec a\times\vec b&=\begin{vmatrix}
\hat i&\hat j&\hat k\\
1&1&0\\
-1&2&0
\end{vmatrix}&=(1\cdot2-1\cdot(-1))\hat k\\
&=3\hat k.
\end{aligned}
$

The parallelogram area is the magnitude of the cross product:

$
\boxed{A=|\vec a\times\vec b|=3}.
$

---

**Textbook exercise coverage:** Exercises 12(a), 12(b) and 12(c). Exercise 12(d) is linked in [Resources](/topics/maths/vector-algebra/resources/) as an Elements extension, not included in this CHSE-core board bank.
