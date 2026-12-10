---
title: "Probability — Important Questions"
description: "Quick-indexed written questions and worked answers for Class XII Probability"
sidebar:
  label: "Important Questions"
  order: 4
---

# Probability — Important Questions

## Quick index

1. [Calculate a conditional probability](#calculate-a-conditional-probability)
2. [Prove the multiplication theorem](/topics/maths/probability/derivations/#how-is-the-multiplication-theorem-obtained)
3. [Solve a without-replacement problem](#solve-a-without-replacement-problem)
4. [Distinguish independent and mutually exclusive events](#distinguish-independent-and-mutually-exclusive-events)
5. [Apply the theorem of total probability](/topics/maths/probability/derivations/#how-is-the-theorem-of-total-probability-obtained)
6. [Calculate a probability from alternatives](#calculate-a-probability-from-alternatives)
7. [State and prove Bayes' theorem](/topics/maths/probability/derivations/#how-does-bayes-theorem-follow)
8. [Find the likely source of a defective item](#find-the-likely-source-of-a-defective-item)
9. [Explain why conditional probabilities are not symmetric](#explain-why-conditional-probabilities-are-not-symmetric)

## Calculate a conditional probability

**Question.** Given $P(E)=0.5$, $P(F)=0.4$ and $P(E\cup F)=0.7$, find $P(E\mid F)$.

**Answer.**

Given:

$
P(E\cap F)=P(E)+P(F)-P(E\cup F)
=0.5+0.4-0.7=0.2
$

Since $P(F)=0.4>0$,

$
P(E\mid F)=\frac{P(E\cap F)}{P(F)}
=\frac{0.2}{0.4}=\boxed{0.5}
$

## Prove the multiplication theorem

Use the complete proof on the [Derivations page](/topics/maths/probability/derivations/#how-is-the-multiplication-theorem-obtained).

**Result to retain:**

$
P(E\cap F)=P(E)P(F\mid E)=P(F)P(E\mid F)
$

State the required non-zero condition for whichever event appears after the conditioning bar.

## Solve a without-replacement problem

**Question.** A bag contains 5 red and 3 blue balls. Two balls are drawn successively without replacement. Find the probability that both are red.

**Answer.**

Let $R_1$ and $R_2$ denote red on the first and second draw.

$
P(R_1)=\frac58,\qquad
P(R_2\mid R_1)=\frac47
$

After a red ball is drawn, 4 red balls remain among 7 balls.

$
P(R_1\cap R_2)
=P(R_1)P(R_2\mid R_1)
=\frac58\times\frac47
=\boxed{\frac5{14}}
$

## Distinguish independent and mutually exclusive events

| Independent | Mutually exclusive |
|---|---|
| $P(E\cap F)=P(E)P(F)$ | $P(E\cap F)=0$ |
| One event does not alter the other's probability. | They cannot occur together. |
| May have a non-zero intersection. | Have an empty intersection. |

If both events have positive probability, mutual exclusivity makes them **dependent**, because $0\ne P(E)P(F)$.

For independent events, the complements also remain independent.

## Apply the theorem of total probability

Use the proof on the [Derivations page](/topics/maths/probability/derivations/#how-is-the-theorem-of-total-probability-obtained).

For a partition $E_1,\ldots,E_n$:

$
P(A)=\sum_{i=1}^{n}P(E_i)P(A\mid E_i)
$

The alternatives must be pairwise disjoint, exhaustive, and have non-zero probabilities for the displayed conditional terms.

## Calculate a probability from alternatives

**Question.** A factory uses machine $M_1$ for $60\%$ of its production and $M_2$ for the remaining $40\%$. Their defective-item rates are $2\%$ and $5\%$, respectively. Find the probability that an item selected at random is defective.

**Answer.**

Let $D$ be the event that an item is defective.

$
P(M_1)=0.6,\quad P(M_2)=0.4
$

$
P(D\mid M_1)=0.02,\quad P(D\mid M_2)=0.05
$

By total probability:

$
\begin{aligned}
P(D)&=P(M_1)P(D\mid M_1)+P(M_2)P(D\mid M_2)\\
&=0.6(0.02)+0.4(0.05)\\
&=0.012+0.020\\
&=\boxed{0.032}
\end{aligned}
$

Thus the probability is $3.2\%$.

## State and prove Bayes' theorem

Use the [Bayes' theorem proof](/topics/maths/probability/derivations/#how-does-bayes-theorem-follow).

$
P(E_k\mid A)=
\frac{P(E_k)P(A\mid E_k)}
{\sum_{i=1}^{n}P(E_i)P(A\mid E_i)}
$

The denominator is found by the theorem of total probability. Bayes' theorem reverses the conditioning: from the likelihood of an observation under a cause to the probability of that cause after the observation.

## Find the likely source of a defective item

**Question.** Use the factory data above. Given that the selected item is defective, find the probability that it came from $M_2$.

**Answer.**

From the previous result, $P(D)=0.032$.

$
\begin{aligned}
P(M_2\mid D)
&=\frac{P(M_2)P(D\mid M_2)}{P(D)}\\
&=\frac{0.4(0.05)}{0.032}\\
&=\frac{0.020}{0.032}\\
&=\boxed{0.625}
\end{aligned}
$

The required probability is $62.5\%$.

## Explain why conditional probabilities are not symmetric

**Question.** Given $P(E\cap F)=0.2$, $P(E)=0.4$ and $P(F)=0.5$, calculate both conditional probabilities.

**Answer.**

$
P(E\mid F)=\frac{0.2}{0.5}=0.4
$

$
P(F\mid E)=\frac{0.2}{0.4}=0.5
$

Hence $P(E\mid F)\ne P(F\mid E)$. The event after the conditioning bar determines the denominator and the restricted sample space.
