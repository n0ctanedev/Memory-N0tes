---
title: "Vector Algebra — Formula Sheet"
description: "Class XII vector magnitudes, direction, section formula, dot and cross products, projections and geometric results."
sidebar:
  label: "Formula Sheet"
  order: 2
tags:
  - "Vector magnitude"
  - "Unit vector"
  - "Direction cosines"
  - "Direction ratios"
  - "Position vector"
  - "Vector components"
  - "Vector addition"
  - "Scalar multiplication"
  - "Internal section formula"
  - "External section formula"
  - "Dot product"
  - "Angle between vectors"
  - "Scalar projection"
  - "Vector projection"
  - "Cross product"
  - "Area of parallelogram"
  - "Area of triangle"
  - "Scalar triple product"
  - "Coplanarity"
  - "Vector triple product"
  - "Volume of tetrahedron"
---

# Vector Algebra — Formula Sheet

[Full notes and method explanations](/topics/maths/vector-algebra/)

Assume vectors and scalars are real. State non-zero conditions before using direction, angle or projection formulae. The triple-product section is an Elements / JEE Advanced extension, not CHSE or JEE Main core.

## Magnitude, unit vector and direction

For $\vec a=a_1\hat i+a_2\hat j+a_3\hat k$:

<!-- formula-result -->
$
\boxed{|\vec a|=\sqrt{a_1^2+a_2^2+a_3^2}}
$

For $\vec a\ne\vec0$:

<!-- formula-result -->
$
\boxed{\hat a=\frac{\vec a}{|\vec a|}}
$

For direction cosines $l,m,n$ of a non-zero vector:

<!-- formula-result -->
$
\boxed{l^2+m^2+n^2=1}
$

If $p,q,r$ are direction ratios:

<!-- formula-result -->
$
\boxed{(l,m,n)=\frac{(p,q,r)}{\sqrt{p^2+q^2+r^2}}}
$

## Position vector and vector operations

For $P(x,y,z)$:

<!-- formula-result -->
$
\boxed{\overrightarrow{OP}=x\hat i+y\hat j+z\hat k}
$

For $A(x_1,y_1,z_1)$ and $B(x_2,y_2,z_2)$:

<!-- formula-result -->
$
\boxed{\overrightarrow{AB}=(x_2-x_1)\hat i+(y_2-y_1)\hat j+(z_2-z_1)\hat k}
$

<!-- formula-result -->
$
\boxed{AB=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}}
$

For $\vec a=(a_1,a_2,a_3)$ and $\vec b=(b_1,b_2,b_3)$:

<!-- formula-result -->
$
\boxed{\vec a\pm\vec b=(a_1\pm b_1)\hat i+(a_2\pm b_2)\hat j+(a_3\pm b_3)\hat k}
$

<!-- formula-result -->
$
\boxed{|\lambda\vec a|=|\lambda|\,|\vec a|}
$

## Section formula

If $P$ divides $AB$ internally with $AP:PB=m:n$ and $A,B$ have position vectors $\vec a,\vec b$:

<!-- formula-result -->
$
\boxed{\vec p=\frac{n\vec a+m\vec b}{m+n}}
$

For external division in directed ratio $AP:PB=m:n$, $m\ne n$:

<!-- formula-result -->
$
\boxed{\vec p=\frac{m\vec b-n\vec a}{m-n}}
$

## Scalar product and projections

For angle $\theta$ between non-zero vectors:

<!-- formula-result -->
$
\boxed{\vec a\cdot\vec b=|\vec a|\,|\vec b|\cos\theta}
$

In components:

<!-- formula-result -->
$
\boxed{\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3}
$

Angle:

<!-- formula-result -->
$
\boxed{\cos\theta=\frac{\vec a\cdot\vec b}{|\vec a|\,|\vec b|}}
$

Perpendicularity condition for non-zero vectors:

<!-- formula-result -->
$
\boxed{\vec a\cdot\vec b=0}
$

For $\vec b\ne\vec0$, scalar projection of $\vec a$ on $\vec b$:

<!-- formula-result -->
$
\boxed{\operatorname{comp}_{\vec b}\vec a=\frac{\vec a\cdot\vec b}{|\vec b|}}
$

Vector projection of $\vec a$ on $\vec b$:

<!-- formula-result -->
$
\boxed{\operatorname{proj}_{\vec b}\vec a=\frac{\vec a\cdot\vec b}{|\vec b|^2}\vec b}
$

## Vector product and area

For angle $\theta$ between $\vec a,\vec b$:

<!-- formula-result -->
$
\boxed{|\vec a\times\vec b|=|\vec a|\,|\vec b|\sin\theta}
$

Component form:

<!-- formula-result -->
$
\boxed{\begin{aligned}
\vec a\times\vec b={}&(a_2b_3-a_3b_2)\hat i\\
&-(a_1b_3-a_3b_1)\hat j\\
&+(a_1b_2-a_2b_1)\hat k
\end{aligned}}
$

Parallelogram and triangle areas:

<!-- formula-result -->
$
\boxed{A_{\text{parallelogram}}=|\vec a\times\vec b|}
$

<!-- formula-result -->
$
\boxed{A_{\text{triangle}}=\frac12|\vec a\times\vec b|}
$

Parallel-vector condition:

<!-- formula-result -->
$
\boxed{\vec a\times\vec b=\vec0}
$

For non-zero vectors, this is equivalent to parallelism.

## Elements / JEE Advanced extension

Scalar triple product:

<!-- formula-result -->
$
\boxed{[\vec a,\vec b,\vec c]=\vec a\cdot(\vec b\times\vec c)}
$

Coplanarity condition:

<!-- formula-result -->
$
\boxed{[\vec a,\vec b,\vec c]=0}
$

Volumes:

<!-- formula-result -->
$
\boxed{V_{\text{parallelepiped}}=|[\vec a,\vec b,\vec c]|}
$

<!-- formula-result -->
$
\boxed{V_{\text{tetrahedron}}=\frac16|[\vec a,\vec b,\vec c]|}
$

BAC–CAB identity:

<!-- formula-result -->
$
\boxed{\vec a\times(\vec b\times\vec c)=\vec b(\vec a\cdot\vec c)-\vec c(\vec a\cdot\vec b)}
$
