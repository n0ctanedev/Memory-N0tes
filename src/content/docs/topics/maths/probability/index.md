---
title: "Probability"
description: "Odisha CHSE Class XII Mathematics · Elements of Mathematics Part II, Chapter 6"
sidebar:
  label: "Overview"
  order: 1
tags:
  - "Probability"
  - "Conditional probability"
  - "Multiplication theorem"
  - "Independent events"
  - "Total probability theorem"
  - "Bayes' theorem"
  - "Random variables"
  - "Probability distributions"
  - "Expected value"
  - "Mean"
  - "Variance"
  - "Standard deviation"
  - "Bernoulli trials"
  - "Binomial distribution"
  - "Method selection"

---

# Chapter map

- [Conditional probability](#conditional-probability)
- [Multiplication theorem and independence](#multiplication-theorem-and-independent-events)
- [Total probability and Bayes' theorem](#total-probability-and-bayes-theorem)
- [Random variables and distributions](#random-variables-and-distributions)
- [Bernoulli trials and binomial distribution](#bernoulli-trials-and-binomial-distribution)
- [Method selection and common traps](#method-selection-and-common-traps)
- [Rapid revision](#rapid-revision)

# Probability — Elements Chapter 6

**Notation:** $S$ = sample space; $E,F,A$ = events; $E'$ = complement; $E\cap F$ = both occur; $E\cup F$ = at least one occurs.

## Conditional probability

Probability of $E$ when it is known that $F$ has occurred. The effective sample space is restricted to $F$.

For $P(F)>0$:

$
\boxed{P(E\mid F)=\frac{P(E\cap F)}{P(F)}}
$

For equally likely outcomes:

$
P(E\mid F)=\frac{n(E\cap F)}{n(F)}
$

**Direction matters:** $P(E\mid F)$ and $P(F\mid E)$ generally differ. The event after the bar is the known event and supplies the denominator.

### Conditional identities

$
\begin{aligned}
P(S\mid F)&=1, & P(\varnothing\mid F)&=0,\\
P(F\mid F)&=1, & P(E'\mid F)&=1-P(E\mid F).
\end{aligned}
$

## Multiplication theorem and independent events

$
\boxed{P(E\cap F)=P(E)P(F\mid E)=P(F)P(E\mid F)}
$

For three events:

$
P(E\cap F\cap G)=P(E)P(F\mid E)P(G\mid E\cap F)
$

Use the conditional factor that matches the known information. The conditioning event must have positive probability.

**Successive draws:** multiply in draw order. After a draw without replacement, update both the favourable count and the total count.

### Independent events

$E$ and $F$ are independent when occurrence of one does not alter the probability of the other.

$
\boxed{P(E\cap F)=P(E)P(F)}
$

When the conditioning probabilities exist, equivalently:

$
P(E\mid F)=P(E),\qquad P(F\mid E)=P(F)
$

- With replacement: successive selections from an unchanged population can be independent.
- Without replacement: successive selections are generally dependent.
- Independent events are not the same as mutually exclusive events.
- If both events have positive probability and are mutually exclusive, they cannot be independent.

## Total probability and Bayes' theorem

A partition $E_1,\ldots,E_n$ is pairwise disjoint and exhaustive:

$
\begin{aligned}
E_i\cap E_j&=\varnothing\ (i\ne j),\qquad\\
\bigcup_{i=1}^{n}E_i&=S
\end{aligned}
$

Theorem of total probability:

$
\boxed{P(A)=\sum_{i=1}^{n}P(E_i)P(A\mid E_i)}
$

Bayes' theorem, for $P(A)>0$:

$
\boxed{ P(E_k\mid A)= \frac{P(E_k)P(A\mid E_k)} {\displaystyle\sum_{i=1}^{n}P(E_i)P(A\mid E_i)} }
$

- $P(E_k)$: prior probability of the alternative.
- $P(A\mid E_k)$: probability of the observation under that alternative.
- $P(E_k\mid A)$: revised probability after observing $A$.

## Random variables and distributions

A **random variable** $X$ assigns a real number to each outcome of a random experiment.

For a discrete random variable with possible values $x_1,\ldots,x_n$:

$
p_i=P(X=x_i)
$

A valid distribution must satisfy:

$
\boxed{p_i\geq0\quad\text{for every }i,\qquad \sum_{i=1}^{n}p_i=1}
$

| Probability | Values to add |
|---|---|
| $P(X<a)$ | All $x_i<a$ |
| $P(X\leq a)$ | All $x_i\leq a$, including $a$ |
| $P(X>a)$ | All $x_i>a$ |
| $P(a\leq X\leq b)$ | Both endpoints included |

### Mean / expected value

$
\boxed{\mu=E(X)=\sum_{i=1}^{n}x_i p_i}
$

### Variance and standard deviation

$
\boxed{\sigma^2=\operatorname{Var}(X)=\sum_{i=1}^{n}(x_i-\mu)^2p_i}
$

Shortcut:

$
\boxed{\sigma^2=E(X^2)-[E(X)]^2},\qquad E(X^2)=\sum_i x_i^2p_i
$

Standard deviation: $\sigma=\sqrt{\sigma^2}$.

## Bernoulli trials and binomial distribution

A binomial experiment has a fixed number $n$ of trials, two outcomes per trial, constant success probability $p$ (failure probability $q=1-p$), and independent trials.

If $X$ counts successes, $X=0,1,\ldots,n$ and:

$
\boxed{P(X=r)={}^{n}C_r\,p^r q^{n-r}}
$

$
\boxed{E(X)=np,\qquad \operatorname{Var}(X)=npq}
$

Complement shortcut:

$
P(X\geq1)=1-P(X=0)=1-q^n
$

## Method selection and common traps

| Problem pattern | Method |
|---|---|
| “Given that $F$ occurred” | Conditional probability |
| Both events / successive draws | Multiplication theorem |
| Check whether events affect each other | Independence test |
| Several exhaustive alternatives | Total probability |
| Source unknown after observing a result | Bayes' theorem |
| Table of values and probabilities | Distribution, then mean |
| Fixed $n$ independent yes/no trials | Binomial distribution |

- Do not interchange $P(E\mid F)$ and $P(F\mid E)$.
- A partition must be both mutually exclusive and exhaustive.
- “At least” includes the boundary; “more than” excludes it.
- “At most” includes zero successes unless the wording excludes it.
- Without replacement, update the denominator after every draw.
- A valid distribution has probabilities summing to $1$.
- A binomial model requires independent trials and constant $p$.

<small>Scope note: conditional probability, multiplication, independence, total probability and Bayes' theorem are in the CHSE Odisha rationalised syllabus. Random-variable distributions, moments and binomial exercises are retained from Elements as textbook enrichment; verify current examination scope before treating them as compulsory.</small>

## Rapid revision

| Result | Formula |
|---|---|
| Conditional | $P(E\mid F)=P(E\cap F)/P(F)$ |
| Product | $P(E\cap F)=P(E)P(F\mid E)$ |
| Independent | $P(E\cap F)=P(E)P(F)$ |
| Total probability | $P(A)=\sum_iP(E_i)P(A\mid E_i)$ |
| Bayes | $\dfrac{P(E_k)P(A\mid E_k)}{\sum_iP(E_i)P(A\mid E_i)}$ |
| Distribution | $p_i\geq0,\ \sum_i p_i=1$ |
| Mean | $E(X)=\sum_i x_i p_i$ |
| Variance | $E(X^2)-[E(X)]^2$ |
| Binomial | ${}^{n}C_rp^rq^{n-r}$ |
| Binomial mean / variance | $np,\ npq$ |

<small>Primary source: Bureau's Higher Secondary (+2) Elements of Mathematics, Part II, Chapter 6 — Probability. Syllabus reference: <a href="https://chseodisha.nic.in/wp-content/uploads/2024/08/BFC-PCMB-Rationalised-2024.pdf">CHSE Odisha rationalised Mathematics syllabus</a>.</small>
