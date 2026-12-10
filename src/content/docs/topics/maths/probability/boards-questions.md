---
title: "Probability — Boards Questions"
description: "CHSE Odisha board-style written questions and worked answers for Probability"
sidebar:
  label: "Boards Questions"
  order: 4
---

# Probability — Boards Questions

<small>Existing questions are original board-style practice unless labelled with a verified CHSE year and official paper source.</small>

## Quick index

1. [Conditional probability from a union](#conditional-probability-from-a-union)
2. [Successive draws without replacement](#successive-draws-without-replacement)
3. [Total probability from two machines](#total-probability-from-two-machines)
4. [Find the source using Bayes' theorem](#find-the-source-using-bayes-theorem)
5. [Determine a distribution constant, probabilities and moments](#determine-a-distribution-constant-probabilities-and-moments)
6. [Find a complete binomial distribution](#find-a-complete-binomial-distribution)
7. [Prove the multiplication theorem](/topics/maths/probability/derivations/#how-is-the-multiplication-theorem-obtained)
8. [Prove total probability](/topics/maths/probability/derivations/#how-is-the-theorem-of-total-probability-obtained)
9. [Prove Bayes' theorem](/topics/maths/probability/derivations/#how-does-bayes-theorem-follow)
10. [Three cards with different suits and denominations](#three-cards-with-different-suits-and-denominations)
11. [Weighted selection from three bags](#weighted-selection-from-three-bags)
12. [A cyclic dice game with no fixed final turn](#a-cyclic-dice-game-with-no-fixed-final-turn)
13. [Compare replacement and non-replacement](#compare-replacement-and-non-replacement)

## Conditional probability from a union

**Question.** Given $P(E)=0.5$, $P(F)=0.4$ and $P(E\cup F)=0.7$, find $P(E\mid F)$.

**Answer.**

Use inclusion–exclusion:

$
\begin{aligned}
P(E\cap F)
&=P(E)+P(F)-P(E\cup F)\\
&=0.5+0.4-0.7\\
&=0.2
\end{aligned}
$

Since $P(F)=0.4>0$:

$
\boxed{P(E\mid F)=\frac{0.2}{0.4}=0.5}
$

## Successive draws without replacement

**Question.** A bag contains 5 white and 7 black balls. Two balls are drawn successively without replacement. Find the probability that both are white.

**Answer.**

Let $W_1,W_2$ denote white on the first and second draws.

$
P(W_1)=\frac5{12},\qquad P(W_2\mid W_1)=\frac4{11}
$

The first white ball is not returned, so 4 white balls remain among 11:

$
\boxed{P(W_1\cap W_2)=\frac5{12}\times\frac4{11}=\frac5{33}}
$

## Total probability from two machines

**Question.** Machines $M_1$ and $M_2$ produce $60\%$ and $40\%$ of the items. Their defective rates are $2\%$ and $5\%$. Find the probability that a randomly selected item is defective.

**Answer.**

Let $D$ be the event that an item is defective.

$
\begin{aligned}
P(D)
&=P(M_1)P(D\mid M_1)+P(M_2)P(D\mid M_2)\\
&=0.6(0.02)+0.4(0.05)\\
&=0.012+0.020\\
&=\boxed{0.032}
\end{aligned}
$

Therefore the probability is $3.2\%$.

## Find the source using Bayes' theorem

**Question.** Using the machine data above, find the probability that a defective item came from $M_2$.

**Answer.**

From the previous result, $P(D)=0.032$.

$
\begin{aligned}
P(M_2\mid D)
&=\frac{P(M_2)P(D\mid M_2)}{P(D)}\\
&=\frac{0.4(0.05)}{0.032}\\
&=\boxed{0.625}
\end{aligned}
$

The required probability is $62.5\%$.

## Determine a distribution constant, probabilities and moments

**Question.** A discrete random variable $X$ has the distribution:

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---:|---:|---:|---:|---:|---:|
| $P(X=x)$ | $0$ | $R$ | $2R$ | $3R$ | $3R$ | $R$ |

Find $R$, $P(X<4)$, $P(X\geq2)$, mean and variance.

**Answer.**

A probability distribution must sum to $1$:

$
\begin{aligned}
R+2R+3R+3R+R&=1\\
\quad\Rightarrow\quad\\
10R&=1
\end{aligned}
$

$
\boxed{R=\frac1{10}}
$

Now:

$
P(X<4)=0+R+2R+3R=6R=\boxed{\frac35}
$

$
P(X\geq2)=2R+3R+3R+R=9R=\boxed{\frac9{10}}
$

Mean:

$
\begin{aligned}
E(X)
&=0(0)+1(R)+2(2R)+3(3R)+4(3R)+5(R)\\
&=31R\\
&=\boxed{\frac{31}{10}=3.1}
\end{aligned}
$

Second moment:

$
\begin{aligned}
E(X^2)
&=1^2(R)+2^2(2R)+3^2(3R)+4^2(3R)+5^2(R)\\
&=109R\\
&=10.9
\end{aligned}
$

Variance:

$
\boxed{\operatorname{Var}(X)=10.9-(3.1)^2=1.29}
$

## Find a complete binomial distribution

**Question.** A pair of fair dice is thrown four times. Let $X$ be the number of doublets. Find the distribution, $P(X=2)$, $P(X\geq1)$, mean and variance.

**Answer.**

A doublet occurs in 6 of the 36 equally likely outcomes:

$
p=\frac6{36}=\frac16,\qquad q=\frac56
$

The throws are independent and $p$ is constant. Hence:

$
X\sim B\left(4,\frac16\right)
$

$
P(X=r)={}^{4}C_r\left(\frac16\right)^r\left(\frac56\right)^{4-r}
$

| $r$ | $P(X=r)$ |
|---:|---:|
| $0$ | $625/1296$ |
| $1$ | $500/1296$ |
| $2$ | $150/1296$ |
| $3$ | $20/1296$ |
| $4$ | $1/1296$ |

Check: $625+500+150+20+1=1296$.

$
P(X=2)=\frac{150}{1296}=\boxed{\frac{25}{216}}
$

$
P(X\geq1)=1-P(X=0) =1-\frac{625}{1296} =\boxed{\frac{671}{1296}}
$

$
E(X)=np=4\left(\frac16\right)=\boxed{\frac23}
$

$
\operatorname{Var}(X)=npq =4\left(\frac16\right)\left(\frac56\right) =\boxed{\frac59}
$

## Prove the multiplication theorem

See the complete proof on the [Derivations page](/topics/maths/probability/derivations/#how-is-the-multiplication-theorem-obtained).

$
\boxed{P(E\cap F)=P(E)P(F\mid E)}
$

## Prove total probability

See the complete proof on the [Derivations page](/topics/maths/probability/derivations/#how-is-the-theorem-of-total-probability-obtained).

$
\boxed{P(A)=\sum_iP(E_i)P(A\mid E_i)}
$

## Prove Bayes' theorem

See the complete proof on the [Derivations page](/topics/maths/probability/derivations/#how-does-bayes-theorem-follow).

$
\boxed{ P(E_k\mid A)= \frac{P(E_k)P(A\mid E_k)} {\sum_iP(E_i)P(A\mid E_i)} }
$

---

## Tricky Questions — Elements

<small>Original, fully solved challenge variants based on the reasoning patterns and exercise types in Elements Chapter 6. These are deeper textbook practice, not a claim that every extension is in the current rationalised examination scope.</small>

### Three cards with different suits and denominations

**Question.** Three cards are drawn successively without replacement from a standard 52-card pack. Find the probability that (a) all have different suits and (b) all have different denominations.

**Answer.**

**(a) Different suits**

After any first card, 39 cards belong to the other three suits:

$
P(\text{second suit differs})=\frac{39}{51}
$

Once two different suits have appeared, 26 cards belong to the two remaining suits:

$
P(\text{third suit differs from both})=\frac{26}{50}
$

Therefore:

$
P=\frac{39}{51}\times\frac{26}{50} =\boxed{\frac{169}{425}}
$

**(b) Different denominations**

After the first card, 48 cards have a different denomination:

$
P(\text{second denomination differs})=\frac{48}{51}
$

After two different denominations, 44 cards belong to the remaining 11 denominations:

$
P(\text{third denomination differs from both})=\frac{44}{50}
$

Therefore:

$
P=\frac{48}{51}\times\frac{44}{50} =\boxed{\frac{352}{425}}
$

**Key distinction:** excluding two suits leaves 26 cards; excluding two denominations leaves 44 cards.

### Weighted selection from three bags

**Question.** Three bags contain $B_1$: 5 white, 3 black; $B_2$: 4 white, 5 black; $B_3$: 3 white, 6 black. The bags are selected in the ratio $4:2:1$. One ball is drawn. Find (a) the probability of black and (b) the probability that the ball came from $B_3$, given that it is black.

**Answer.**

Normalise the bag-selection ratio:

$
P(B_1)=\frac47,\qquad P(B_2)=\frac27,\qquad P(B_3)=\frac17
$

Black probabilities:

$
\begin{aligned}
P(K\mid B_1)&=\frac38,\quad\\
P(K\mid B_2)&=\frac59,\quad\\
P(K\mid B_3)&=\frac69=\frac23
\end{aligned}
$

**(a) Total probability**

$
\begin{aligned}
P(K)
&=\frac47\cdot\frac38+\frac27\cdot\frac59+\frac17\cdot\frac23\\
&=\frac3{14}+\frac{10}{63}+\frac2{21}\\
&=\boxed{\frac{59}{126}}
\end{aligned}
$

**(b) Bayes' theorem**

$
\begin{aligned}
P(B_3\mid K)
&=\frac{P(B_3)P(K\mid B_3)}{P(K)}\\
&=\frac{\frac17\cdot\frac23}{59/126}\\
&=\boxed{\frac{12}{59}}
\end{aligned}
$

**Trap:** the bags are not equally likely. The ratio $4:2:1$ must be normalised first.

### A cyclic dice game with no fixed final turn

**Question.** A, B and C throw a pair of fair dice in that order repeatedly. The first player to obtain a sum of 8 wins. A starts. Find each player's probability of winning.

**Answer.**

For one throw:

$
p=P(\text{sum }8)=\frac5{36},\qquad q=1-p=\frac{31}{36}
$

A wins on turns 1, 4, 7, ...:

$
P(A)=p+q^3p+q^6p+\cdots=\frac{p}{1-q^3}
$

Similarly:

$
P(B)=qp+q^4p+q^7p+\cdots=\frac{qp}{1-q^3}
$

$
P(C)=q^2p+q^5p+q^8p+\cdots=\frac{q^2p}{1-q^3}
$

Substituting $p=5/36$ and $q=31/36$:

$
\boxed{ P(A)=\frac{6480}{16865},\quad P(B)=\frac{5580}{16865},\quad P(C)=\frac{4805}{16865} }
$

Check:

$
P(A)+P(B)+P(C)=\frac{16865}{16865}=1
$

**Trap:** A's probability is not just $5/36$; the game may continue through multiple complete rounds.

### Compare replacement and non-replacement

**Question.** A bag contains 5 white and 7 black balls. Two balls are drawn. Find the probability of two white balls (a) with replacement and (b) without replacement. Explain the difference.

**Answer.**

**(a) With replacement**

The first ball is returned, so the second-draw probability remains $5/12$:

$
P(WW)=\frac5{12}\times\frac5{12} =\boxed{\frac{25}{144}}
$

**(b) Without replacement**

The first white ball is not returned:

$
P(WW)=\frac5{12}\times\frac4{11} =\boxed{\frac5{33}}
$

With replacement, the composition remains unchanged and the draws are independent. Without replacement, the second probability changes and the draws are dependent.

<small>Primary source: Bureau's Higher Secondary (+2) Elements of Mathematics, Part II, Chapter 6 — Probability.</small>
