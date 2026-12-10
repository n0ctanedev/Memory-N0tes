---
title: "Probability"
description: "Class XII Mathematics · Probability compact revision notes from NCERT Mathematics Part II"
sidebar:
  label: "Overview"
  order: 1
---

# Chapter map

- [Conditional probability](#conditional-probability)
- [Properties of conditional probability](#properties-of-conditional-probability)
- [Multiplication theorem](#multiplication-theorem)
- [Independent events](#independent-events)
- [Total probability and Bayes' theorem](#total-probability-and-bayes-theorem)
- [Choosing the right rule](#choosing-the-right-rule)
- [Rapid revision](#rapid-revision)

# Probability — Chapter 13

Probability assigns a number from $0$ to $1$ to the likelihood of an event.

**Notation:** $S$ = sample space; $E,F,A,B$ = events; $E'$ = complement of $E$; $E\cap F$ = both occur; $E\cup F$ = at least one occurs.

### Essential recall

For equally likely outcomes, $P(E)=\dfrac{n(E)}{n(S)}$. Always:

- $0\leq P(E)\leq1$, $P(S)=1$, $P(\varnothing)=0$.
- $P(E')=1-P(E)$.
- $P(E\cup F)=P(E)+P(F)-P(E\cap F)$.
- If $E$ and $F$ are mutually exclusive, $P(E\cap F)=0$.

## Conditional probability

**Meaning:** probability of $E$ when it is already known that $F$ has occurred. The effective sample space becomes $F$.

For $P(F)>0$,

$
P(E\mid F)=\frac{P(E\cap F)}{P(F)}
$

For equally likely outcomes, this reduces to:

$
P(E\mid F)=\frac{n(E\cap F)}{n(F)}
$

**Read the condition carefully:** $P(E\mid F)$ means “$E$ given $F$”; the event after the vertical bar is the known event and is the denominator.

## Properties of conditional probability

For $P(F)>0$:

| Property | Result |
|---|---|
| Range | $0\leq P(E\mid F)\leq1$ |
| Sure event | $P(S\mid F)=1$ |
| Impossible event | $P(\varnothing\mid F)=0$ |
| Certain condition | $P(F\mid F)=1$ |
| Complement | $P(E'\mid F)=1-P(E\mid F)$ |
| Union | $P((E\cup G)\mid F)=P(E\mid F)+P(G\mid F)-P((E\cap G)\mid F)$ |

Conditional probability is generally **not symmetric**:

$
P(E\mid F)\ne P(F\mid E)
$

The denominators differ. Equality is not a general rule.

## Multiplication theorem

For events $E,F$:

$
\boxed{P(E\cap F)=P(E)\,P(F\mid E)}
$

Equivalently,

$
P(E\cap F)=P(F)\,P(E\mid F)
$

Use the form whose conditional probability is known. The condition must have non-zero probability for the corresponding conditional term.

For three events, the sequential form is:

$
P(E\cap F\cap G)=P(E)\,P(F\mid E)\,P(G\mid E\cap F)
$

**Without replacement:** probabilities change after the first draw because the composition of the sample space changes. Multiply the first-draw probability by the second-draw probability conditioned on the first result.

## Independent events

Two events $E$ and $F$ are independent when occurrence of one does not change the probability of the other.

Equivalent test:

$
\boxed{P(E\cap F)=P(E)P(F)}
$

When $P(E)>0$ and $P(F)>0$, this is equivalent to:

$
P(F\mid E)=P(F),\qquad P(E\mid F)=P(E)
$

Useful consequences: if $E$ and $F$ are independent, then $E'$ and $F$, $E$ and $F'$, and $E'$ and $F'$ are also independent.

**Independent ≠ mutually exclusive.**

- Mutually exclusive: $P(E\cap F)=0$.
- Independent: $P(E\cap F)=P(E)P(F)$.
- If both events have positive probability and are mutually exclusive, they cannot be independent.

## Total probability and Bayes' theorem

### Partition of the sample space

Events $E_1,E_2,\ldots,E_n$ form a partition when they are pairwise disjoint and:

$
E_1\cup E_2\cup\cdots\cup E_n=S
$

Assume $P(E_i)>0$ for each event.

### Theorem of total probability

For any event $A$:

$
\boxed{P(A)=\sum_{i=1}^{n}P(E_i)P(A\mid E_i)}
$

Split $A$ across all mutually exclusive alternatives. Add the probability contributed by each alternative.

### Bayes' theorem

For a partition $E_1,\ldots,E_n$ and an event $A$ with $P(A)>0$:

$
\boxed{
P(E_k\mid A)=
\frac{P(E_k)P(A\mid E_k)}
{\displaystyle\sum_{i=1}^{n}P(E_i)P(A\mid E_i)}
}
$

- $P(E_k)$: prior probability of the cause/alternative.
- $P(A\mid E_k)$: likelihood of the observed event under that alternative.
- $P(E_k\mid A)$: updated (posterior) probability after observing $A$.

**Bayes workflow:** define a complete partition → calculate each conditional likelihood → find $P(A)$ using total probability → divide the selected numerator by $P(A)$.

## Choosing the right rule

| What is given / required? | Use |
|---|---|
| “Given that $F$ occurred” | Conditional probability |
| Probability that both events occur | Multiplication theorem |
| Check whether one event changes the other's probability | Independence test |
| Alternatives partition the sample space | Total probability |
| Observed result is known; find which alternative caused it | Bayes' theorem |

### Common traps

- Do not swap $P(E\mid F)$ and $P(F\mid E)$.
- “At least one” means a union; “both” means an intersection.
- In draws without replacement, do not reuse the original probability on the second draw.
- Bayes' denominator includes **every** alternative in the partition.
- A partition must be exhaustive as well as mutually exclusive.
- Mutual exclusivity does not mean independence.

## Rapid revision

| Concept | Formula / condition |
|---|---|
| Conditional | $P(E\mid F)=P(E\cap F)/P(F)$ |
| Product | $P(E\cap F)=P(E)P(F\mid E)$ |
| Independent | $P(E\cap F)=P(E)P(F)$ |
| Total probability | $P(A)=\sum_iP(E_i)P(A\mid E_i)$ |
| Bayes | $P(E_k\mid A)=\dfrac{P(E_k)P(A\mid E_k)}{\sum_iP(E_i)P(A\mid E_i)}$ |
| Complement under a condition | $P(E'\mid F)=1-P(E\mid F)$ |

<small>Source: NCERT, Mathematics Part II, Class XII, Chapter 13 — Probability (2026–27 reprint). See the [official NCERT textbook portal](https://ncert.nic.in/textbook.php?lemh2=an-12).</small>
