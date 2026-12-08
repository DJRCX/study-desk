# STA 101 Final — formula & decision cheatsheet

## Probability

- $0\le P(A)\le 1$, $P(S)=1$  
- $P(A\cup B)=P(A)+P(B)-P(A\cap B)$  
- $P(A^c)=1-P(A)$  
- $P(A\mid B)=P(A\cap B)/P(B)$  
- Independent: $P(A\cap B)=P(A)P(B)$  

## Distributions

**Binomial**

$$
P(X=x)=\binom{n}{x}p^x(1-p)^{n-x},\quad E=np,\ \mathrm{Var}=np(1-p)
$$

Needs: fixed $n$, constant $p$, independence, two outcomes.

**Poisson**

$$
P(X=x)=e^{-\lambda}\lambda^x/x!
$$

**Normal**

$$
Z=\frac{X-\mu}{\sigma}\quad\text{(use table images in folder)}
$$

## Correlation & regression

- $-1\le r\le 1$  
- $\hat Y=b_0+b_1X$  
- $R^2=r^2$ (simple linear): % of $Y$ variance explained  
- Corr = association strength; Reg = prediction equation  

## Hypothesis testing

1. $H_0$ / $H_1$  
2. $\alpha$  
3. Test statistic  
4. Critical region or $p$-value  
5. Reject or do not reject  

One-tailed = direction; two-tailed = $\neq$.

## Significance of $r$

$$
H_0:\rho=0,\quad H_1:\rho\neq 0
$$

$$
t=r\sqrt{\frac{n-2}{1-r^2}},\quad \mathrm{df}=n-2
$$

Reject $H_0$ if $|t|>t^*$ or $p<\alpha$.

## Night-before drill

1. One addition-rule + one conditional probability problem  
2. One binomial computation  
3. Interpret $b_0$, $b_1$, $R^2$ in a sentence each  
4. Full 5-step hypothesis test outline  
5. One significance-of-$r$ calculation with df $=n-2$  
