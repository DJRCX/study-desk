# Final — Probability distributions

From `Probability Distribution.doc`, Introduction to Probability Distribution, and related `.ppt` decks.

## Two big families

| Type | Random variable | Examples |
|---|---|---|
| **Discrete** | Countable values | Bernoulli, Binomial, Poisson |
| **Continuous** | Interval of reals | Normal (and others) |

A **probability distribution** lists / describes $P(X=x)$ (discrete) or a density (continuous) so probabilities are consistent with the axioms.

## Bernoulli distribution

One trial, two outcomes: success (1) with probability $p$, failure (0) with $1-p$.

## Binomial distribution

**Definition idea:** number of successes $X$ in $n$ independent Bernoulli trials with success probability $p$.

**Conditions (memorize)**

1. Each trial has two outcomes (success/failure)  
2. Fixed number of trials $n$  
3. Trials independent  
4. $p$ constant across trials  

**PMF**

$$
P(X=x)=\binom{n}{x} p^x (1-p)^{n-x},\quad x=0,1,\ldots,n
$$

**Mean / variance**

$$
E(X)=np,\qquad \mathrm{Var}(X)=np(1-p)
$$

### Class-style drills

- Fair coin tossed 5 times → $P(\text{exactly 2 heads})$ with $n=5,p=1/2$.  
- “All four boys” / “exactly one boy” with given $p$ for a newborn boy.  
- Given mean $4$ and variance $3$: solve $np=4$, $np(1-p)=3$ ⇒ find $n,p$, then state the binomial.

## Poisson distribution

Models rare events in a fixed interval (calls, defects, arrivals) with rate $\lambda$.

$$
P(X=x)=\frac{e^{-\lambda}\lambda^x}{x!},\quad x=0,1,2,\ldots
$$

Often $E(X)=\mathrm{Var}(X)=\lambda$. Lecture uses $e\approx 2.71828$.

## Normal distribution

Continuous, bell-shaped. Lecture highlights:

- Symmetrical about the mean  
- Fully determined by mean $\mu$ and variance $\sigma^2$ (or SD $\sigma$)  
- Standard normal $Z\sim N(0,1)$ used with tables  

Standardization:

$$
Z=\frac{X-\mu}{\sigma}
$$

Your folder’s **positive / negative normal table images** are for looking up tail / cumulative probabilities after converting to $Z$.

## Discrete vs continuous checklist

- Discrete: point masses; sum of probabilities = 1  
- Continuous: $P(X=a)=0$; use areas / table values  
- Binomial → counts of successes; Normal → measurements; Poisson → counts of rare events  

## Quiz quick-review

- Binomial needs fixed $n$, constant $p$, independence, two outcomes  
- $E=np$, $\mathrm{Var}=npq$  
- Poisson: $e^{-\lambda}\lambda^x/x!$  
- Normal: use $Z=(x-\mu)/\sigma$ + table  
