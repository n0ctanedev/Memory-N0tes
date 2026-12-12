---
title: "Vector Algebra — Derivations"
description: "Derivations of vector magnitude, direction, section formula, dot and cross products, projections, areas and triple-product results."
sidebar:
  label: "Derivations"
  order: 3
---

# Vector Algebra — Derivations and standard results

## 1. Magnitude from components

Let
$\vec a=a_1\hat i+a_2\hat j+a_3\hat k$.
Since the Cartesian unit vectors are mutually perpendicular and have unit magnitude,

$
\begin{gathered}
\hat i\cdot\hat i=\hat j\cdot\hat j=\hat k\cdot\hat k=1,\qquad\\
\hat i\cdot\hat j=\hat j\cdot\hat k=\hat k\cdot\hat i=0.
\end{gathered}
$

Therefore,

$
\begin{aligned}
|\vec a|^2
&=\vec a\cdot\vec a\\
&=(a_1\hat i+a_2\hat j+a_3\hat k)\cdot
(a_1\hat i+a_2\hat j+a_3\hat k)\\
&=a_1^2+a_2^2+a_3^2.
\end{aligned}
$

Hence,

$
\boxed{|\vec a|=\sqrt{a_1^2+a_2^2+a_3^2}}
$

## 2. Direction-cosine identity

For a non-zero vector of magnitude $a$, let its direction cosines be

$
l=\frac{a_1}{a},\qquad m=\frac{a_2}{a},\qquad n=\frac{a_3}{a}.
$

Using the magnitude result,

$
\begin{aligned}
l^2+m^2+n^2
&=\frac{a_1^2+a_2^2+a_3^2}{a^2}\\
&=\frac{a^2}{a^2}=1.
\end{aligned}
$

Thus,

$
\boxed{l^2+m^2+n^2=1}
$

The non-zero condition matters: direction cosines are not defined for the zero vector.

## 3. Internal section formula

Let $\vec a,\vec b$ be the position vectors of $A,B$. If $P$ divides $AB$ internally in the ratio $AP:PB=m:n$, then

$
\overrightarrow{AP}=\frac{m}{m+n}\overrightarrow{AB}.
$

Since $\overrightarrow{AP}=\vec p-\vec a$ and $\overrightarrow{AB}=\vec b-\vec a$,

$
\begin{aligned}
\vec p-\vec a
&=\frac{m}{m+n}(\vec b-\vec a),\\
\vec p
&=\vec a+\frac{m}{m+n}(\vec b-\vec a)\\
&=\frac{(m+n)\vec a-m\vec a+m\vec b}{m+n}.
\end{aligned}
$

Therefore,

$
\boxed{\vec p=\frac{n\vec a+m\vec b}{m+n}}
$

The coefficients are opposite-segment lengths: $n$ multiplies $\vec a$ and $m$ multiplies $\vec b$.

## 4. External section formula

For external division in directed ratio $AP:PB=m:n$,

$
\overrightarrow{AP}=\frac{m}{m-n}\overrightarrow{AB},\qquad m\ne n.
$

Substituting position vectors,

$
\begin{aligned}
\vec p-\vec a
&=\frac{m}{m-n}(\vec b-\vec a),\\
\vec p
&=\vec a+\frac{m}{m-n}(\vec b-\vec a)\\
&=\frac{(m-n)\vec a-m\vec a+m\vec b}{m-n}.
\end{aligned}
$

Thus,

$
\boxed{\vec p=\frac{m\vec b-n\vec a}{m-n}}
$

Do not replace $m-n$ by $m+n$ in the external formula.

## 5. Component form of the scalar product

Let

$
\begin{gathered}
\vec a=a_1\hat i+a_2\hat j+a_3\hat k,\qquad\\
\vec b=b_1\hat i+b_2\hat j+b_3\hat k.
\end{gathered}
$

Expand by distributivity:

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
+a_3b_3(\hat k\cdot\hat k).
\end{aligned}
$

All mixed products are zero and each unit-vector square is one. Therefore,

$
\boxed{\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3}
$

## 6. Angle between vectors from components

From the geometrical definition,

$
\vec a\cdot\vec b=|\vec a|\,|\vec b|\cos\theta.
$

Insert the component expression for the dot product and the component formula for each magnitude:

$
\begin{gathered}
\boxed{\\
\cos\theta=\\
\frac{a_1b_1+a_2b_2+a_3b_3}\\
{\sqrt{a_1^2+a_2^2+a_3^2}\sqrt{b_1^2+b_2^2+b_3^2}}\\
}
\end{gathered}
$

Both vectors must be non-zero. The angle is chosen in $[0,\pi]$.

## 7. Scalar and vector projections

Let $\theta$ be the angle from non-zero $\vec b$ to $\vec a$. The scalar component of $\vec a$ along $\vec b$ is the signed length $|\vec a|\cos\theta$.

Using the dot product,

$
|\vec a|\cos\theta=\frac{\vec a\cdot\vec b}{|\vec b|}.
$

Hence,

$
\boxed{\operatorname{comp}_{\vec b}\vec a=\frac{\vec a\cdot\vec b}{|\vec b|}}
$

The unit vector in the direction of $\vec b$ is $\vec b/|\vec b|$. Multiplying that unit vector by the signed scalar component gives the vector projection:

$
\begin{aligned}
\boxed{\operatorname{proj}_{\vec b}\vec a\\
&=\frac{\vec a\cdot\vec b}{|\vec b|^2}\vec b}
\end{aligned}
$

If the angle is obtuse, the dot product is negative and the projection points opposite to $\vec b$.

## 8. Component form of the vector product

Use the cyclic products

$
\begin{aligned}
\hat i\times\hat j&=\hat k,&
\hat j\times\hat k&=\hat i,&
\hat k\times\hat i&=\hat j,\\
\hat j\times\hat i&=-\hat k,&
\hat k\times\hat j&=-\hat i,&
\hat i\times\hat k&=-\hat j,
\end{aligned}
$

and $\hat i\times\hat i=\hat j\times\hat j=\hat k\times\hat k=\vec0$.

For
$\vec a=a_1\hat i+a_2\hat j+a_3\hat k$ and
$\vec b=b_1\hat i+b_2\hat j+b_3\hat k$, expand all nine products and collect the coefficients of $\hat i,\hat j,\hat k$:

$
\boxed{
\begin{aligned}
\vec a\times\vec b={}&(a_2b_3-a_3b_2)\hat i\\
&-(a_1b_3-a_3b_1)\hat j\\
&+(a_1b_2-a_2b_1)\hat k.
\end{aligned}}
$

The middle component carries a minus sign. This is the most common determinant-expansion sign error.

## 9. Area from the vector product

Let $\vec a,\vec b$ be adjacent side vectors with included angle $\theta$.

The base is $|\vec a|$ and the perpendicular height is $|\vec b|\sin\theta$. Therefore,

$
\begin{aligned}
A_{\text{parallelogram}}
&=|\vec a|\,|\vec b|\sin\theta\\
&=|\vec a\times\vec b|.
\end{aligned}
$

So,

$
\boxed{A_{\text{parallelogram}}=|\vec a\times\vec b|}
$

A diagonal divides the parallelogram into two equal triangles:

$
\boxed{A_{\text{triangle}}=\frac12|\vec a\times\vec b|}
$

## 10. Scalar triple product as a determinant — extension

Define

$
[\vec a,\vec b,\vec c]=\vec a\cdot(\vec b\times\vec c).
$

First expand the cross product:

$
\begin{aligned}
\vec b\times\vec c\\
&=(b_2c_3-b_3c_2)\hat i\\
&+(b_3c_1-b_1c_3)\hat j\\
&+(b_1c_2-b_2c_1)\hat k.
\end{aligned}
$

Dotting with $\vec a$ gives

$
\begin{aligned}
[\vec a,\vec b,\vec c]
&={}&a_1(b_2c_3-b_3c_2)\\
&+a_2(b_3c_1-b_1c_3)\\
&+a_3(b_1c_2-b_2c_1).
\end{aligned}
$

This is the first-row expansion of the determinant:

$
\boxed{
[\vec a,\vec b,\vec c]=
\begin{vmatrix}
a_1&a_2&a_3\\
b_1&b_2&b_3\\
c_1&c_2&c_3
\end{vmatrix}}
$

A cyclic permutation is two row interchanges, so the value is unchanged. Interchanging any two vectors is one row interchange, so the sign changes.

## 11. Coplanarity and volume — extension

The vector $\vec b\times\vec c$ is normal to the plane of $\vec b,\vec c$. Its dot product with $\vec a$ is zero exactly when $\vec a$ lies in that plane (with the degenerate parallel case also giving zero).

Thus three vectors from a common origin are coplanar iff

$
\boxed{[\vec a,\vec b,\vec c]=0}
$

For four points $A,B,C,D$, form three vectors from one common point and test

$
[\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}]=0.
$

The base area of the parallelepiped is $|\vec b\times\vec c|$. Its perpendicular height is the absolute projection of $\vec a$ onto the unit normal $\frac{\vec b\times\vec c}{|\vec b\times\vec c|}$. Hence

$
\begin{aligned}
V
&=|\vec b\times\vec c|\,
\frac{|\vec a\cdot(\vec b\times\vec c)|}{|\vec b\times\vec c|}\\
&=|[\vec a,\vec b,\vec c]|.
\end{aligned}
$

Therefore,

$
\boxed{V_{\text{parallelepiped}}=|[\vec a,\vec b,\vec c]|}
$

A tetrahedron with the same three edge vectors occupies one-sixth of this volume:

$
\boxed{V_{\text{tetrahedron}}=\frac16|[\vec a,\vec b,\vec c]|}
$

## 12. BAC–CAB identity — extension

The vector triple product can be expanded component-wise. Let the three vectors be represented by their Cartesian components. The first component of the left side is

$
\begin{aligned}
\{\vec a\times(\vec b\times\vec c)\}_1
&={}&a_2(b_1c_2-b_2c_1)\\
&-a_3(b_3c_1-b_1c_3)\\
&={}&b_1(a_2c_2+a_3c_3)
-c_1(a_2b_2+a_3b_3).
\end{aligned}
$

Adding and subtracting the cancelling $a_1b_1c_1$ terms rewrites this as

$
b_1(\vec a\cdot\vec c)-c_1(\vec a\cdot\vec b).
$

The other two components follow by cyclic replacement of indices. Thus

$
\begin{aligned}
\boxed{\vec a\times(\vec b\times\vec c)\\
&=\vec b(\vec a\cdot\vec c)-\vec c(\vec a\cdot\vec b)}
\end{aligned}
$

This is the BAC–CAB identity. Do not change the order: the cross product is not associative.
