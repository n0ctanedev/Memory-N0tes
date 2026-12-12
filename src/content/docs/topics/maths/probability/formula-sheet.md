---
title: "Probability — Formula Sheet"
description: "Boxed Probability formulas for CHSE core and clearly separated entrance/textbook extensions."
sidebar:
  label: "Formula Sheet"
  order: 4
tags:
  - "Probability formula sheet"
  - "Conditional probability"
  - "Conditional complement"
  - "Multiplication theorem"
  - "Independent events"
  - "Total probability"
  - "Bayes' theorem"
  - "Probability distribution"
  - "Expected value"
  - "Addition theorem"
  - "Variance"
  - "Standard deviation"
  - "Bernoulli trials"
  - "Binomial distribution"
---

# Probability — Formula Sheet

Use the conditions first. Each boxed result is a separate formula to recall. CHSE-core results appear before JEE Main and Elements/JEE Advanced extensions.

## CHSE core

### Conditional probability

Condition: $P(B)>0$.

<!-- formula-result -->
$
\boxed{P(A\mid B)=\frac{P(A\cap B)}{P(B)}}
$

### Conditional complement

Condition: $P(B)>0$.

<!-- formula-result -->
$
\boxed{P(A'\mid B)=1-P(A\mid B)}
$

### Multiplication theorem

<!-- formula-result -->
$
\boxed{P(A\cap B)=P(A)P(B\mid A)}
$

For three successive events:

<!-- formula-result -->
$
\boxed{P(A\cap B\cap C)=P(A)P(B\mid A)P(C\mid A\cap B)}
$

### Independent events

<!-- formula-result -->
$
\boxed{P(A\cap B)=P(A)P(B)}
$

### Total probability

Condition: $E_1,\ldots,E_n$ form a pairwise-disjoint, exhaustive partition of $S$.

<!-- formula-result -->
$
\boxed{P(A)=\sum_{i=1}^{n}P(E_i)P(A\mid E_i)}
$

### Bayes' theorem

Conditions: $E_1,\ldots,E_n$ form a partition and $P(A)>0$.

<!-- formula-result -->
$
\boxed{P(E_k\mid A)=
\frac{P(E_k)P(A\mid E_k)}
{\displaystyle\sum_{i=1}^{n}P(E_i)P(A\mid E_i)}}
$

### Discrete probability distribution

<!-- formula-result -->
$
\boxed{p_i\geq0,\qquad \sum_{i=1}^{n}p_i=1}
$

### Mean / mathematical expectation

<!-- formula-result -->
$
\boxed{E(X)=\mu=\sum_{i=1}^{n}x_i p_i}
$

## JEE Main / JEE Advanced extension

### Addition theorem

<!-- formula-result -->
$
\boxed{P(A\cup B)=P(A)+P(B)-P(A\cap B)}
$

For mutually exclusive events, $P(A\cap B)=0$.

## Elements / JEE Advanced extensions

### Variance and standard deviation

<!-- formula-result -->
$
\boxed{\operatorname{Var}(X)=E[(X-\mu)^2]=E(X^2)-\mu^2}
$

<!-- formula-result -->
$
\boxed{E(X^2)=\sum_{i=1}^{n}x_i^2p_i}
$

<!-- formula-result -->
$
\boxed{\sigma=\sqrt{\operatorname{Var}(X)}}
$

### Elements textbook extension: binomial distribution

Conditions: fixed $n$, independent trials and constant success probability $p$; $q=1-p$.

<!-- formula-result -->
$
\boxed{P(X=r)=\binom{n}{r}p^rq^{n-r},\qquad r=0,\ldots,n}
$

<!-- formula-result -->
$
\boxed{E(X)=np}
$

<!-- formula-result -->
$
\boxed{\operatorname{Var}(X)=npq}
$

---

**Notation:** $p_i$ is the probability of value $x_i$; $p$ is the success probability in the binomial model; $q=1-p$. Do not confuse these uses.
