---
title: "Probability — Derivations"
description: "Reproducible proofs of conditional probability, multiplication, independence, total probability, Bayes and expectation."
sidebar:
  label: "Derivations"
  order: 3
---

# Probability — Derivations and standard results

## Conditional complement rule

Assume $P(B)>0$. The events $A\cap B$ and $A'\cap B$ are disjoint and together make up $B$:

$
P(B)=P(A\cap B)+P(A'\cap B).
$

Divide by $P(B)$:

$
1=\frac{P(A\cap B)}{P(B)}+\frac{P(A'\cap B)}{P(B)}.
$

Recognising the conditional probabilities gives

$
\boxed{P(A'\mid B)=1-P(A\mid B)}.
$

## Multiplication theorem

For $P(A)>0$, the definition of conditional probability gives

$
P(B\mid A)=\frac{P(A\cap B)}{P(A)}.
$

Multiply both sides by $P(A)$:

$
\boxed{P(A\cap B)=P(A)P(B\mid A)}.
$

Similarly, if $P(B)>0$,

$
\boxed{P(A\cap B)=P(B)P(A\mid B)}.
$

Both expressions describe the same joint event.

## Independence criterion

If $A$ and $B$ are independent, knowing that $A$ occurred does not change the probability of $B$:

$
P(B\mid A)=P(B)
$

when $P(A)>0$. Substituting into the multiplication theorem gives

$
P(A\cap B)=P(A)P(B).
$

Conversely, if the product equality holds and $P(A)>0$, divide by $P(A)$:

$
P(B\mid A)=\frac{P(A\cap B)}{P(A)}=P(B).
$

Thus, the product equality is the standard test for independence.

## Multiplication rule for three events

Apply the two-event theorem to $A\cap B$ and $C$:

$
P(A\cap B\cap C)=P(A\cap B)P(C\mid A\cap B).
$

Now apply the theorem to $A$ and $B$:

$
P(A\cap B)=P(A)P(B\mid A).
$

Substitution gives

$
\boxed{P(A\cap B\cap C)=P(A)P(B\mid A)P(C\mid A\cap B)}.
$

Each factor conditions on all earlier events in the sequence.

## Theorem of total probability

Let $E_1,\ldots,E_n$ be a partition of $S$. Since their union is $S$,

$
\begin{aligned}
A&=A\cap S=A\cap\left(\bigcup_{i=1}^{n}E_i\right)\\
&=\bigcup_{i=1}^{n}(A\cap E_i).
\end{aligned}
$

Because the $E_i$ are pairwise disjoint, the intersections are pairwise disjoint too. Add their probabilities:

$
P(A)=\sum_{i=1}^{n}P(A\cap E_i).
$

By the multiplication theorem,

$
P(A\cap E_i)=P(E_i)P(A\mid E_i).
$

Therefore,

$
\boxed{P(A)=\sum_{i=1}^{n}P(E_i)P(A\mid E_i)}.
$

The partition condition is essential: it accounts for every possible source exactly once.

## Bayes' theorem

For $P(A)>0$,

$
P(E_k\mid A)=\frac{P(E_k\cap A)}{P(A)}.
$

Apply the multiplication theorem to the numerator:

$
P(E_k\cap A)=P(E_k)P(A\mid E_k).
$

Apply total probability to the denominator:

$
P(A)=\sum_{i=1}^{n}P(E_i)P(A\mid E_i).
$

Substitute both expressions:

$
\boxed{P(E_k\mid A)=\frac{P(E_k)P(A\mid E_k)}{\displaystyle\sum_{i=1}^{n}P(E_i)P(A\mid E_i)}}
$

The numerator is the joint probability of the selected alternative and the observed event. The denominator includes every alternative that could have produced the observation.

## Mean of a discrete random variable

Suppose $X$ takes values $x_1,\ldots,x_n$ with probabilities $p_i=P(X=x_i)$. The expectation is the probability-weighted average:

$
\boxed{E(X)=\sum_{i=1}^{n}x_i p_i}.
$

The probabilities satisfy $p_i\geq0$ and $\sum_i p_i=1$. This is a weighted mean, not an unweighted average of the listed values.

## Elements / JEE Advanced extension: variance identity

Let $\mu=E(X)$. By definition,

$
\operatorname{Var}(X)=E[(X-\mu)^2].
$

Expand the square and use linearity of expectation:

$
\begin{aligned}
\operatorname{Var}(X)
&=E(X^2-2\mu X+\mu^2)\\
&=E(X^2)-2\mu E(X)+\mu^2\\
&=E(X^2)-2\mu^2+\mu^2.
\end{aligned}
$

Since $E(X)=\mu$,

$
\boxed{\operatorname{Var}(X)=E(X^2)-\mu^2}.
$

This is an extension, not part of the CHSE Probability unit's listed mean requirement.

## Elements textbook extension: binomial distribution

Consider $n$ independent Bernoulli trials. Each has success probability $p$ and failure probability $q=1-p$.

A specified sequence with exactly $r$ successes and $n-r$ failures has probability $p^r q^{n-r}$. There are $\binom{n}{r}$ choices for the positions occupied by the successes. These sequences are mutually exclusive and have equal probability. Therefore,

$
\boxed{P(X=r)=\binom{n}{r}p^rq^{n-r}}.
$

For the mean and variance, write $X=X_1+\cdots+X_n$, where $X_i$ equals 1 for a success and 0 for a failure. Then $E(X_i)=p$ and $\operatorname{Var}(X_i)=pq$. Linearity of expectation and independence give

$
\boxed{E(X)=np,\qquad \operatorname{Var}(X)=npq}.
$
