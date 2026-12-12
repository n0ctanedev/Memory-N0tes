---
title: "Probability — Boards Questions"
description: "Thirty original, fully worked CHSE-core practice questions on conditional probability, multiplication, independence, total probability, Bayes and expectation."
sidebar:
  label: "Boards Questions"
  order: 6
---

# Probability — Boards Questions

These are independently written CHSE-syllabus practice questions informed by the question styles and concepts in the official CHSE Mathematics Question Bank and Elements of Mathematics, Part II, Chapter 6. They are **not claimed as past-year questions**. Each item includes a worked answer.

## Quick navigation

- [Conditional probability](#conditional-probability)
- [Multiplication and independence](#multiplication-and-independence)
- [Total probability and Bayes' theorem](#total-probability-and-bayes-theorem)
- [Random variables and mean](#random-variables-and-mean)

## Conditional probability

### Q01 — Conditional die event

A fair die is rolled once. Given that the number is greater than 2, find the probability that it is even.

**Solution.** The restricted sample space is $\{3,4,5,6\}$. Its even outcomes are $\{4,6\}$.

$
P(\text{even}\mid >2)=\frac24=\boxed{\frac12}.
$

### Q02 — Face card condition

One card is drawn from a standard 52-card deck. Given that it is a face card, find the probability that it is red.

**Solution.** There are 12 face cards: jack, queen and king in each suit. Six are red.

$
P(\text{red}\mid\text{face})=\frac6{12}=\boxed{\frac12}.
$

### Q03 — Conditional two-dice probability

Two fair dice are thrown. Given that their sum is odd, find the probability that the sum is 7.

**Solution.** There are 18 outcomes with an odd sum. Six ordered outcomes have sum 7.

$
P(\text{sum }7\mid\text{odd sum})=\frac6{18}=\boxed{\frac13}.
$

### Q04 — Find a conditional probability

If $P(A\cap B)=\frac{3}{20}$ and $P(B)=\frac14$, calculate $P(A\mid B)$.

**Solution.**

$
\begin{aligned}
P(A\mid B)&=\frac{P(A\cap B)}{P(B)}\\
&=\frac{3/20}{1/4}\\
&=\boxed{\frac35}.
\end{aligned}
$

### Q05 — Conditional complement

Given $P(A\mid B)=0.62$, find $P(A'\mid B)$.

**Solution.** Apply the conditional complement rule:

$
P(A'\mid B)=1-P(A\mid B)=1-0.62=\boxed{0.38}.
$

### Q06 — Interpret the denominator

A card is selected from a deck. Given that it is a king, what is the probability that it is a picture card?

**Solution.** Every king is a picture card. All four outcomes in the restricted sample space satisfy the requested event:

$
P(\text{picture}\mid\text{king})=\frac44=\boxed{1}.
$

## Multiplication and independence

### Q07 — Direct multiplication theorem

Suppose $P(A)=\frac23$ and $P(B\mid A)=\frac35$. Find $P(A\cap B)$.

**Solution.**

$
\begin{aligned}
P(A\cap B)&=P(A)P(B\mid A)\\
&=\frac23\times\frac35\\
&=\boxed{\frac25}.
\end{aligned}
$

### Q08 — Two red balls without replacement

An urn contains 4 red and 5 blue balls. Two balls are drawn successively without replacement. Find the probability that both are red.

**Solution.** After a red ball is drawn, 3 red balls remain among 8 balls.

$
\begin{aligned}
P(R_1\cap R_2)&=\frac49\times\frac38\\
&=\boxed{\frac16}.
\end{aligned}
$

### Q09 — One ball of each colour

An urn has 4 red and 5 blue balls. Two balls are drawn without replacement. Find the probability that one is red and the other is blue.

**Solution.** The two possible orders are red-blue and blue-red:

$
\begin{aligned}
P(RB\text{ or }BR)&=\frac49\frac58+\frac59\frac48\\
&=\frac{20}{72}+\frac{20}{72}\\
&=\boxed{\frac59}.
\end{aligned}
$

### Q10 — Test independence

Events $A$ and $B$ satisfy $P(A)=0.3$, $P(B)=0.4$ and $P(A\cap B)=0.12$. Determine whether they are independent.

**Solution.**

$
P(A)P(B)=0.3(0.4)=0.12=P(A\cap B).
$

The product condition holds, so **$A$ and $B$ are independent**.

### Q11 — Mutually exclusive events

Can two mutually exclusive events, each with positive probability, be independent? Justify.

**Solution.** Mutual exclusivity gives $P(A\cap B)=0$. Independence would require $P(A\cap B)=P(A)P(B)$, but the product is positive when both probabilities are positive. These conditions contradict each other, so the events **cannot be independent**.

### Q12 — Joint probability of independent events

Events $A$ and $B$ are independent, with $P(A)=0.45$ and $P(B)=0.2$. Find $P(A\cap B)$.

**Solution.**

$
P(A\cap B)=P(A)P(B)=0.45(0.2)=\boxed{0.09}.
$

### Q13 — Conditional second draw

A bag contains 3 red and 4 blue balls. Two balls are drawn without replacement. Given that the first ball is red, find the probability that the second is also red.

**Solution.** After the first red ball, 2 red balls remain among 6 balls.

$
P(R_2\mid R_1)=\boxed{\frac26=\frac13}.
$

## Total probability and Bayes' theorem

### Q14 — Check a partition

Three events $E_1,E_2,E_3$ are pairwise disjoint and their union is the sample space. What probability relationship must hold?

**Solution.** The events form a partition, so exactly one occurs:

$
\boxed{P(E_1)+P(E_2)+P(E_3)=1}.
$

### Q15 — Total probability from three sections

Three sections supply $\frac12$, $\frac3{10}$ and $\frac15$ of a school's students. The respective probabilities of passing are $0.8$, $0.6$ and $0.4$. Find the probability that a randomly selected student passes.

**Solution.** The sections form a partition. By total probability,

$
\begin{aligned}
P(P)&=\frac12(0.8)+\frac3{10}(0.6)+\frac15(0.4)\\
&=0.4+0.18+0.08\\
&=\boxed{0.66}.
\end{aligned}
$

### Q16 — Bayes' theorem with two machines

Machine $M_1$ makes 70% of a factory's items and has a 1% defect rate. Machine $M_2$ makes 30% and has a 4% defect rate. Given that an item is defective, find the probability that it came from $M_2$.

**Solution.** First find the overall defect probability:

$
P(D)=0.7(0.01)+0.3(0.04)=0.019.
$

Then apply Bayes' theorem:

$
\begin{aligned}
P(M_2\mid D)&=\frac{0.3(0.04)}{0.019}\\
&=\boxed{\frac{12}{19}}.
\end{aligned}
$

### Q17 — Bayes' theorem with two bags

A bag is selected at random: bag $A$ is chosen with probability $0.4$ and bag $B$ with probability $0.6$. Bag $A$ contains 3 red and 2 blue balls; bag $B$ contains 3 red and 7 blue balls. A red ball is drawn. Find the probability that bag $A$ was selected.

**Solution.**

$
P(R)=0.4\left(\frac35\right)+0.6\left(\frac3{10}\right)=0.42.
$

Hence,

$
\begin{aligned}
P(A\mid R)&=\frac{0.4(3/5)}{0.42}\\
&=\frac{0.24}{0.42}\\
&=\boxed{\frac47}.
\end{aligned}
$

### Q18 — Total probability from a partition

Events $E_1,E_2$ form a partition, with $P(E_1)=0.4$, $P(E_2)=0.6$, $P(A\mid E_1)=0.7$ and $P(A\mid E_2)=0.2$. Calculate $P(A)$.

**Solution.**

$
\begin{aligned}
P(A)&=0.4(0.7)+0.6(0.2)\\
&=0.28+0.12\\
&=\boxed{0.4}.
\end{aligned}
$

## Random variables and mean

### Q19 — Validate a distribution

A random variable $X$ takes values $0,1,2$ with probabilities $0.15,0.35,0.50$. Verify that the distribution is valid.

**Solution.** Every probability is non-negative and $0.15+0.35+0.50=1$. Both conditions hold, so this is a valid probability distribution.

### Q20 — Find a missing probability

A random variable takes values $0,1,2,3$ with probabilities $0.2,0.3,k,0.25$. Find $k$.

**Solution.** The probabilities must sum to 1:

$
\begin{aligned}
0.2+0.3+k+0.25&=1\\
k&=\boxed{0.25}.
\end{aligned}
$

### Q21 — Probability of a range

A random variable $X$ has distribution:

| $x$ | 0 | 1 | 2 | 3 |
|---|---:|---:|---:|---:|
| $P(X=x)$ | $1/8$ | $3/8$ | $3/8$ | $1/8$ |

Find $P(X\geq2)$.

**Solution.** Include both 2 and 3:

$
P(X\geq2)=\frac38+\frac18=\boxed{\frac12}.
$

### Q22 — Calculate the mean

A random variable $X$ takes values $0,1,2$ with probabilities $0.2,0.3,0.5$. Find its mean.

**Solution.**

$
\begin{aligned}
E(X)&=0(0.2)+1(0.3)+2(0.5)\\
&=0+0.3+1\\
&=\boxed{1.3}.
\end{aligned}
$

### Q23 — Find the normalising constant and mean

A discrete random variable takes values $0,1,2$ with probabilities $k,2k,3k$. Find $k$ and $E(X)$.

**Solution.** Normalisation gives $k+2k+3k=1$, so $k=1/6$. Then

$
E(X)=0(k)+1(2k)+2(3k)=8k=\boxed{\frac43}.
$

### Q24 — Mean from a probability table

The distribution of $X$ is:

| $x$ | 1 | 3 | 5 |
|---|---:|---:|---:|
| $P(X=x)$ | 0.2 | 0.5 | 0.3 |

Find $E(X)$.

**Solution.**

$
\begin{aligned}
E(X)&=1(0.2)+3(0.5)+5(0.3)\\
&=0.2+1.5+1.5\\
&=\boxed{3.2}.
\end{aligned}
$

### Q25 — Number of heads in two tosses

Two fair coins are tossed. Let $X$ be the number of heads. Write the probability distribution of $X$ and find its mean.

**Solution.** The equally likely outcomes are $HH,HT,TH,TT$:

| $x$ | 0 | 1 | 2 |
|---|---:|---:|---:|
| $P(X=x)$ | $1/4$ | $1/2$ | $1/4$ |

$
\begin{aligned}
E(X)&=0\left(\frac14\right)+1\left(\frac12\right)+2\left(\frac14\right)\\
&=\boxed{1}.
\end{aligned}
$

### Q26 — Expected indicator value

A fair die is rolled. Define $X=1$ if the outcome is even and $X=0$ otherwise. Find the distribution and mean of $X$.

**Solution.** There are three even and three odd faces, so $P(X=1)=1/2$ and $P(X=0)=1/2$.

$
E(X)=1\left(\frac12\right)+0\left(\frac12\right)=\boxed{\frac12}.
$

### Q27 — Expected net gain

A game uses one fair die. A player gains 6 points on rolling a 6 and loses 1 point on any other result. Find the expected net gain per play.

**Solution.**

$
\begin{aligned}
E(X)&=6\left(\frac16\right)+(-1)\left(\frac56\right)\\
&=1-\frac56\\
&=\boxed{\frac16}\text{ point}.
\end{aligned}
$

### Q28 — Conditional probability after a first card

Two cards are drawn successively without replacement from a standard deck. Given that the first card is an ace, find the probability that the second card is also an ace.

**Solution.** After the first ace, 3 aces remain among 51 cards:

$
\begin{aligned}
P(\text{second ace}\mid\text{first ace})&=\boxed{\frac3{51}=\frac1{17}}.
\end{aligned}
$

### Q29 — Conditional draw from an urn

An urn contains 5 green and 3 yellow balls. Two balls are drawn without replacement. Given that the first ball is yellow, find the probability that the second is green.

**Solution.** The first yellow ball leaves all 5 green balls among 7 remaining balls:

$
P(G_2\mid Y_1)=\boxed{\frac57}.
$

### Q30 — Bayes' theorem with two sources

Two suppliers $A$ and $B$ provide 65% and 35% of a shop's bulbs. Their defective rates are 20% and 50%, respectively. Given that a bulb is defective, find the probability that it came from supplier $A$.

**Solution.**

$
P(D)=0.65(0.20)+0.35(0.50)=0.13+0.175=0.305.
$

Bayes' theorem gives

$
\begin{aligned}
P(A\mid D)&=\frac{0.65(0.20)}{0.305}\\
&=\frac{0.13}{0.305}\\
&=\boxed{\frac{26}{61}}.
\end{aligned}
$
