---
title: "Probability — Derivations"
description: "Worked proofs and standard results for Odisha Elements of Mathematics, Part II, Chapter 6"
sidebar:
  label: "Derivations"
  order: 3
---

# Probability — Derivations and standard results

## How is the multiplication theorem obtained?

For $P(E)>0$:

$
P(F\mid E)=\frac{P(E\cap F)}{P(E)}
$

Rearranging:

$
P(E\cap F)=P(E)P(F\mid E)
$

Similarly, for $P(F)>0$:

$
P(E\mid F)=\frac{P(E\cap F)}{P(F)}
$

Hence:

$
\boxed{P(E\cap F)=P(E)P(F\mid E)=P(F)P(E\mid F)}
$

## How is the theorem of total probability obtained?

Let $E_1,\ldots,E_n$ form a partition of $S$. For any event $A$:

$
\begin{aligned}
A&=A\cap S\\
&=\bigcup_{i=1}^{n}(A\cap E_i)
\end{aligned}
$

The intersections are pairwise disjoint. Therefore:

$
P(A)=\sum_{i=1}^{n}P(A\cap E_i)
$

By the multiplication theorem:

$
P(A\cap E_i)=P(E_i)P(A\mid E_i)
$

Thus:

$
\boxed{P(A)=\sum_{i=1}^{n}P(E_i)P(A\mid E_i)}
$

## How does Bayes' theorem follow?

For $P(A)>0$:

$
P(E_k\mid A)=\frac{P(E_k\cap A)}{P(A)}
$

By the multiplication theorem:

$
P(E_k\cap A)=P(E_k)P(A\mid E_k)
$

By total probability:

$
P(A)=\sum_{i=1}^{n}P(E_i)P(A\mid E_i)
$

Substituting:

$
\boxed{ P(E_k\mid A)= \frac{P(E_k)P(A\mid E_k)} {\displaystyle\sum_{i=1}^{n}P(E_i)P(A\mid E_i)} }
$

The denominator includes every alternative in the partition.

## How is the conditional complement rule obtained?

For $P(F)>0$, $E\cap F$ and $E'\cap F$ are disjoint and their union is $F$:

$
P(F)=P(E\cap F)+P(E'\cap F)
$

Divide by $P(F)$ and rearrange:

$
\boxed{P(E'\mid F)=1-P(E\mid F)}
$

## How is the mean of a discrete random variable calculated?

If $X$ takes values $x_1,\ldots,x_n$ with probabilities $p_1,\ldots,p_n$, then:

$
\boxed{E(X)=\mu=\sum_{i=1}^{n}x_i p_i}
$

For any function $g$:

$
E[g(X)]=\sum_{i=1}^{n}g(x_i)p_i
$

In particular:

$
E(X^2)=\sum_{i=1}^{n}x_i^2p_i
$

## How is the variance shortcut obtained?

Start from:

$
\operatorname{Var}(X)=E[(X-\mu)^2]
$

Expand:

$
\begin{aligned}
\operatorname{Var}(X)
&=E[X^2-2\mu X+\mu^2]\\
&=E(X^2)-2\mu E(X)+\mu^2\\
&=E(X^2)-2\mu^2+\mu^2
\end{aligned}
$

Since $E(X)=\mu$:

$
\boxed{\operatorname{Var}(X)=E(X^2)-\mu^2}
$

## How is the binomial probability formula formed?

In $n$ independent trials, each success has probability $p$ and each failure has probability $q=1-p$.

Any specified sequence containing $r$ successes and $n-r$ failures has probability:

$
p^r q^{n-r}
$

The $r$ success positions can be selected in ${}^{n}C_r$ ways. These disjoint sequences have equal probability. Therefore:

$
\boxed{P(X=r)={}^{n}C_rp^rq^{n-r}}
$

## Why are the mean and variance of a binomial variable $np$ and $npq$?

Write $X=X_1+\cdots+X_n$, where $X_j=1$ for success on trial $j$ and $0$ otherwise.

For each Bernoulli trial:

$
E(X_j)=p,\qquad \operatorname{Var}(X_j)=p(1-p)=pq
$

By linearity of expectation:

$
E(X)=\sum_{j=1}^{n}E(X_j)=np
$

The trials are independent, so variances add:

$
\operatorname{Var}(X)=\sum_{j=1}^{n}\operatorname{Var}(X_j)=npq
$

Hence:

$
\boxed{E(X)=np,\qquad \operatorname{Var}(X)=npq}
$
