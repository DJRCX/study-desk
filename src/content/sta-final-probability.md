# Final — Basic concepts of probability

Drawn from `probability-lec_updated_sum17.doc` and the Basic Concepts of Probability lectures.

## Building blocks

| Term | Meaning | Example |
|---|---|---|
| **Experiment** | Act that can be repeated under given conditions | Toss a coin; throw a die |
| **Trial** | One unit / run of an experiment | One toss |
| **Outcome** | Result of a trial | Head; face showing 4 |
| **Equally likely** | No reason to prefer one outcome over another | Fair coin: H and T |
| **Mutually exclusive** | One happening blocks the others | Die faces 1–6; H vs T |
| **Sample space $S$** | All possible outcomes | Coin: $\{H,T\}$; die: $\{1,2,3,4,5,6\}$ |
| **Event** | Subset of $S$ (denoted $A,B,C,\ldots$) | “Odd number”, “ace” |

Coin tossed twice: $S=\{HH,HT,TH,TT\}$. Every subset of $S$ is an event in the event space.

## How to find a probability (start here)

There are **three definitions**. On exams you almost always use **classical** counting, sometimes **empirical** from data.

### 1) Classical (mathematical) probability — the main exam method

If an experiment has $n$ outcomes that are **mutually exclusive, equally likely, and exhaustive**, and $m$ of them are **favorable** to event $A$:

$$
P(A)=\frac{m}{n}=\frac{\text{favorable outcomes}}{\text{total outcomes}}
$$

**Procedure on every classical problem**

1. Write what the experiment is and list / count **total** outcomes $n$.  
2. Define the event in words → count **favorable** outcomes $m$.  
3. Compute $P=m/n$. Simplify the fraction if asked.  
4. Check: answer must satisfy $0\le P\le 1$.

#### Worked: fair coin → head

$n=2$ ($H,T$), $m=1$ (head) ⇒ $P(H)=\dfrac{1}{2}$.

#### Worked: tickets numbered 1 to 100, one drawn at random

Total $n=100$.

| Event | Favorable count $m$ | Probability |
|---|---|---|
| Odd number | 50 odd tickets | $50/100=1/2$ |
| Multiple of 4 | $4,8,\ldots,100$ → 25 tickets | $25/100=1/4$ |
| Greater than 70 | $71,\ldots,100$ → 30 tickets | $30/100=3/10$ |
| Perfect square | $1,4,9,16,25,36,49,64,81,100$ → 10 | $10/100=1/10$ |

#### Worked: bag with 4 white, 6 black, 5 green (total 15)

One ball at random → $n=15$.

1. Black: $P=6/15=0.4$  
2. White: $P=4/15\approx 0.267$  
3. White **or** black (mutually exclusive colors): $P=(4+6)/15=10/15=2/3$

#### Worked: one card from a 52-card deck

$n=52$.

| Event | $m$ | $P$ |
|---|---|---|
| Red card | 26 | $26/52=1/2$ |
| Spade | 13 | $13/52=1/4$ |
| Ace | 4 | $4/52=1/13$ |
| Not a spade | 39 | $39/52=3/4$ (or $1-13/52$) |
| King or queen | $4+4=8$ | $8/52=2/13$ |

### 2) Empirical (statistical) probability

Repeat an experiment many times under the same conditions. If event $A$ happens $f$ times in $N$ trials:

$$
P(A)\approx\frac{f}{N}
$$

(as $N$ gets large, this ratio approaches a limit).

**Worked:** Professor Jones awarded 186 A’s out of 1200 students.

$$
P(\text{A})=\frac{186}{1200}=0.155
$$

Use this when the problem gives **historical counts / frequencies**, not equally likely faces of a die.

### 3) Subjective probability

Based on available information / belief when you cannot count equally likely cases cleanly. Mention it if asked for “types of probability”; rarely used for numerical finals.

## Probability axioms (must hold)

1. $0 \le P(A) \le 1$  
2. $P(S)=1$ (probabilities over the whole sample space sum to 1)

## Addition rules — finding $P(A\text{ or }B)$

### Mutually exclusive (disjoint) → specific addition rule

If $A$ and $B$ cannot both happen:

$$
P(A\cup B)=P(A)+P(B)
$$

**Coin:** $P(H\text{ or }T)=1/2+1/2=1$.  
**Cards:** ace or king → $4/52+4/52=8/52=2/13$ (no overlap).

### Not mutually exclusive → general addition rule

Overlap is counted twice if you only add, so subtract the intersection:

$$
P(A\cup B)=P(A)+P(B)-P(A\cap B)
$$

**Students / stereo & TV:** among 500 students, 320 stereo, 175 TV, 100 both.

$$
P(S\cup T)=\frac{320}{500}+\frac{175}{500}-\frac{100}{500}=0.79
$$

$$
P(S\cap T)=\frac{100}{500}=0.20
$$

**Mr. X — pass Math / Stats:** if $P(M)$, $P(St)$, $P(M\cap St)$ are given,

$$
P(\text{at least one})=P(M\cup St)=P(M)+P(St)-P(M\cap St)
$$

**Exercise pattern from notes:** pass history $0.60$, math $0.70$, both $0.50$ ⇒

$$
P(\text{at least one})=0.60+0.70-0.50=0.80
$$

**Cards — king or heart:** overlap = king of hearts.

$$
P(K\cup H)=\frac{4}{52}+\frac{13}{52}-\frac{1}{52}=\frac{16}{52}=\frac{4}{13}
$$

## Complement — finding “not A”

$$
P(A^c)=1-P(A)
$$

Often easier than counting the large side (e.g. not a spade $=1-13/52$).

## Joint, marginal, and conditional — reading tables

Suppose 100 people answer “Do you like watching TV?” (lecture table idea).

### Joint — both features together

$$
P(A\cap B)=\frac{\text{count in the intersecting cell}}{\text{grand total}}
$$

Example pattern: male **and** likes TV → $19/100=0.19$.

### Marginal — one feature, ignore the other

Sum (or use the margin total) over the other variable.

Example: likes TV (any gender) → $31/100=0.31$.

### Conditional — “given that…”

$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)},\quad P(B)>0
$$

$$
P(B\mid A)=\frac{P(A\cap B)}{P(A)},\quad P(A)>0
$$

**Mustard / ketchup style (lecture):** 75% salad, 80% ketchup, 65% both.

$$
P(\text{salad}\mid\text{ketchup})=\frac{0.65}{0.80}=0.8125
$$

$$
P(\text{ketchup}\mid\text{salad})=\frac{0.65}{0.75}\approx 0.8667
$$

**How to decide which formula**

| Question wording | Use |
|---|---|
| “Both / and / intersection” | Joint $P(A\cap B)$ |
| “Regardless of … / overall” | Marginal |
| “Given that / among those who / if …” | Conditional $P(\cdot\mid\cdot)$ |
| “At least one / or” | Addition rule (check overlap!) |
| “Not / none of” | Complement |

## Independence

$A$ and $B$ are **independent** if

$$
P(A\cap B)=P(A)P(B)
$$

(equivalently $P(A\mid B)=P(A)$).

- Independent → **multiply** for “both”.  
- Dependent (e.g. related people / shared info) → **do not** blindly multiply; use joint / conditional data instead.

## Random variable preview

A **random variable** assigns a number to each outcome (e.g. number of heads in two tosses). That leads into probability **distributions** (next page).

## Exam checklist — finding $P$

1. Classical? Count $m$ and $n$ carefully (cards, dice, bags, tickets).  
2. Data frequencies given? Use empirical $f/N$.  
3. “Or” → addition; subtract intersection unless disjoint.  
4. “Not” → $1-P(A)$.  
5. “Given” → divide joint by the condition’s probability.  
6. Sanity-check: $0\le P\le 1$.

## Quiz quick-review

- Classical core: $P=m/n$ with equally likely outcomes  
- Empirical: $f/N$ from long-run counts  
- Overlap on “or” → subtract $P(A\cap B)$  
- Conditional = joint / condition  
- Independent → multiply; dependent → don’t  
