# Final — Basic concepts of probability

Drawn from `probability-lec_updated_sum17.doc` and the Basic Concepts of Probability lectures.

## Sample space & events

- **Experiment:** process with uncertain outcome (die, card, exam result).
- **Sample space $S$:** set of all outcomes. Example: fair six-sided die → $S=\{1,2,3,4,5,6\}$.
- **Event:** subset of $S$ (e.g. “odd number”, “multiple of 4”, “greater than …” depending on the problem).

## Probability axioms (laws from lecture)

1. For any event $A$: $0 \le P(A) \le 1$
2. $P(S)=1$ (probabilities over the whole sample space sum to 1)

**Subjective probability:** based on available information / belief when classical counting is not natural.

## Addition rules

**General addition rule**

$$
P(A \cup B) = P(A)+P(B)-P(A \cap B)
$$

**Specific (mutually exclusive) addition rule** — if $A$ and $B$ cannot both occur:

$$
P(A \cup B) = P(A)+P(B)
$$

Class-style example pattern: student has stereo and/or TV — use the general rule when overlap exists.

## Complement

$$
P(A^c)=1-P(A)
$$

Example pattern: “probability card is not a spade.”

## Joint, marginal, conditional

- **Joint:** $P(A \cap B)$ — both occur  
- **Marginal:** probability of one event ignoring the other  
- **Conditional:**

$$
P(A\mid B)=\frac{P(A \cap B)}{P(B)},\quad P(B)>0
$$

Lecture mustard/ketchup style: “probability a mustard user also uses ketchup” = conditional.

## Independence

Events $A,B$ are **independent** if

$$
P(A \cap B)=P(A)P(B)
$$

(equivalently $P(A\mid B)=P(A)$).

Lecture pattern: two people alive in $n$ years — if independent, multiply. If marriage/relationship creates dependence, you **cannot** just multiply.

## Random variable preview

A **random variable** assigns a number to each outcome (e.g. number of heads in two coin tosses). That bridges into probability distributions.

## Quiz quick-review

- Axioms: between 0 and 1; total probability 1  
- Overlap → subtract intersection  
- Conditional = joint / condition  
- Independent → multiply; dependent → don’t  
