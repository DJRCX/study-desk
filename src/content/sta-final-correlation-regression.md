# Final — Correlation & regression

Sources: Correlation analysis 1–2, Regression analysis 1–2, `Correlation and Regression.docx`, regression `.doc`.

## Correlation

**Correlation** measures whether / how strongly variables move together. The **correlation coefficient** measures the extent of the linear relationship.

### Types

| Type | Meaning | Example |
|---|---|---|
| Simple | Two variables | Height & weight |
| Multiple | More than two | Price, demand, supply |
| Positive | Both increase/decrease together | Study time & score |
| Negative | One up, other down | Price & demand (typical) |

### Scatter diagram

Bivariate points plotted; visual clue for direction/strength before computing $r$.

### Karl Pearson’s $r$

Always $-1 \le r \le 1$.

| $r$ | Interpretation |
|---|---|
| $+1$ | Perfect positive linear |
| $-1$ | Perfect negative linear |
| $0$ | No linear relation |
| Near $\pm 1$ | Strong linear |
| Near $0$ | Weak linear |

**Properties**

- Independent of change of origin and scale  
- Unit-free  
- Easy to compute / interpret for quantitative association  

## Regression

**Goal:** Build a mathematical equation relating a **dependent** $Y$ to independent predictor(s) $X$ for estimation / prediction.

| | Simple | Multiple |
|---|---|---|
| Predictors | One $X$ | Several $X$’s |
| Model idea | $Y=\beta_0+\beta_1X+\varepsilon$ | $Y=\beta_0+\beta_1X+\beta_2Z+\cdots+\varepsilon$ |

Estimated simple line:

$$
\hat Y = b_0 + b_1 X
$$

**Interpretation**

- $b_0$: expected $Y$ when $X=0$ (intercept)  
- $b_1$: change in expected $Y$ for a 1-unit increase in $X$ (slope)  

Lecture examples: advertising → demand; calls → credit cards sold; income/family size → expenditure.

### Coefficient of determination $R^2$

$R^2 = r^2$ in simple linear regression.

- Fraction of variation in $Y$ explained by $X$  
- Example language from notes: $R^2=92.7\%$ ≈ “about 93% of variability in $Y$ explained by $X$”  
- Higher generally means better fit (with caveats)

### Standard error (from regression `.doc`)

Notes discuss the error term $\varepsilon$ with mean 0, variance $\sigma^2$, and computing a **standard error** of the estimate (class numerical example arrived at SE ≈ 0.95). Use it as a measure of typical prediction error size.

## Correlation vs regression

| Correlation | Regression |
|---|---|
| Strength/direction of association | Functional / predictive relationship |
| $r$ free of origin & scale | Coefficients free of origin but **not** scale |
| $-1\le r\le 1$ | Slopes can be any real number |
| Symmetric interest in $X,Y$ | Direction: $X$ explains $Y$ |

## Tie-in to hypothesis testing

Sample $r$ estimates population $\rho$. Final exams often ask: “Is the correlation significant?” → next page.

## Quiz quick-review

- $-1\le r\le 1$; sign = direction; magnitude = strength  
- $\hat y=b_0+b_1x$; interpret slope as “per unit $x$”  
- $R^2$ = % of $Y$ variance explained  
- Corr ≠ causation; regression gives a prediction equation  
