# Final — Hypothesis testing & significance of $r$

Sources: `Testing of Hypothesis.pdf`, `Testing the Significance of the Correlation Coefficient.docx`.

## What a hypothesis is

A **hypothesis** is a statement about a population we check using sample evidence.

**Hypothesis testing:** procedure using sample data + probability to decide whether the statement is reasonable (do not reject) or unreasonable (reject).

### Five steps (from the PDF)

1. State null and alternative hypotheses  
2. Select significance level $\alpha$  
3. Identify the test statistic  
4. Formulate the decision rule (critical value or $p$-value)  
5. Arrive at a decision  

## Null vs alternative

| | Symbol | Role |
|---|---|---|
| **Null** | $H_0$ | Statement we test; often “no difference / no effect” |
| **Alternative** | $H_1$ or $H_a$ | What we accept if evidence against $H_0$ is strong |

Bulb-process example from notes:

- $H_0:\mu=\mu_0$ (no difference between processes)  
- $H_1:\mu>\mu_0$ or $\mu<\mu_0$ or $\mu\neq\mu_0$

## One-tailed vs two-tailed

- **One-tailed:** $H_1$ states a direction ($>$ or $<$). Example: critical $Z\approx 1.65$ at $\alpha=0.05$ one-sided (as in the lecture figure).  
- **Two-tailed:** $H_1$ is $\neq$; rejection regions in **both** tails.

## Decision language

- If test statistic falls in rejection region / $p<\alpha$: **reject $H_0$**  
- Otherwise: **do not reject $H_0$** (notes stress this wording over “accept $H_0$”)

## Testing significance of the correlation coefficient

$r$ = sample correlation; $\rho$ = population correlation (unknown).

### Hypotheses (two-sided standard)

$$
H_0:\rho=0 \qquad H_1:\rho\neq 0
$$

Meaning: is there a significant linear relationship in the **population**?

### Test statistic

Uses a $t$ distribution with **$\mathrm{df}=n-2$**:

$$
t = r\sqrt{\frac{n-2}{1-r^2}}
$$

($t$ has the same sign as $r$.)

### Two equivalent decision methods

1. **$p$-value:** if $p<\alpha$ (often $0.05$), reject $H_0$  
2. **Critical value:** compare $|t|$ to $t^*$ from the $t$-table  

### Worked pattern from notes (newborn weight vs length)

- $n=10$, $r=0.47$  
- $t\approx 1.506$, $\mathrm{df}=8$  
- Two-tailed $\alpha=0.05$ critical $t^*\approx 1.86$  
- Since $1.506<1.86$: **do not reject** $H_0$ → no significant linear relationship at 5%  

Second exercise in the doc: ten students’ Math1 vs Math2 grades — same workflow (compute $r$, then $t$, then decide).

### Conclusion templates

- Reject: “sufficient evidence of a significant linear relationship… $\rho$ differs from 0.”  
- Don’t reject: “insufficient evidence… correlation not significantly different from zero.”

## Quiz quick-review

- Always state $H_0$, $H_1$, $\alpha$  
- Direction in $H_1$ ⇒ one-tailed; $\neq$ ⇒ two-tailed  
- For $r$: $t=r\sqrt{(n-2)/(1-r^2)}$, df $=n-2$  
- Small $|r|$ or small $n$ often fails significance even if $r\neq 0$ in the sample  
