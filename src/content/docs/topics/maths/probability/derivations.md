---
title: "Probability — Derivations"
description: "NCERT-supported proofs and standard results for Class XII Probability"
sidebar:
  label: "Derivations"
  order: 3
---

# Probability — Derivations and standard results

## How is the multiplication theorem obtained?

For $P(E)>0$ and $P(F)>0$, start with conditional probability:

$
P(F\mid E)=\frac{P(E\cap F)}{P(E)}
$

Rearrange:

$
P(E\cap F)=P(E)P(F\mid E) \tag{1}
$

Similarly,

$
P(E\mid F)=\frac{P(E\cap F)}{P(F)}
$

so,

$
P(E\cap F)=P(F)P(E\mid F) \tag{2}
$

Combining (1) and (2):

$
\boxed{P(E\cap F)=P(E)P(F\mid E)=P(F)P(E\mid F)}
$

Use only the conditional form whose conditioning event has non-zero probability.

## How is the theorem of total probability obtained?

Let $E_1,E_2,\ldots,E_n$ be a partition of $S$. Then:

- $E_i\cap E_j=\varnothing$ for $i\ne j$.
- $E_1\cup E_2\cup\cdots\cup E_n=S$.

For any event $A$:

$
A=A\cap S
=A\cap\left(\bigcup_{i=1}^{n}E_i\right)
=\bigcup_{i=1}^{n}(A\cap E_i)
$

The events $A\cap E_i$ are mutually exclusive. Therefore:

$
P(A)=\sum_{i=1}^{n}P(A\cap E_i)
$

Using the multiplication theorem:

$
P(A\cap E_i)=P(E_i)P(A\mid E_i)
$

Hence,

$
\boxed{P(A)=\sum_{i=1}^{n}P(E_i)P(A\mid E_i)}
$

## How does Bayes' theorem follow?

Let $E_1,\ldots,E_n$ partition $S$, and let $P(A)>0$.

By conditional probability:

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

Substitute the numerator and denominator:

$
\boxed{
P(E_k\mid A)=
\frac{P(E_k)P(A\mid E_k)}
{\displaystyle\sum_{i=1}^{n}P(E_i)P(A\mid E_i)}
}
$

**Check:** the denominator is the probability of the observed event under every possible cause, not only the selected cause.

## How is the conditional complement rule obtained?

For $P(F)>0$, the events $E\cap F$ and $E'\cap F$ are disjoint and together make $F$:

$
P(F)=P(E\cap F)+P(E'\cap F)
$

Rearrange and divide by $P(F)$:

$
\frac{P(E'\cap F)}{P(F)}
=1-\frac{P(E\cap F)}{P(F)}
$

Therefore:

$
\boxed{P(E'\mid F)=1-P(E\mid F)}
$

The same reasoning gives the conditional union rule by applying inclusion–exclusion inside the condition $F$.
