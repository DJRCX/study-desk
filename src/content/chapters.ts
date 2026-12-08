// Auto-generated from content-raw.md
import overview from './overview.md?raw'
import chapter_1 from './chapter-1.md?raw'
import chapter_2 from './chapter-2.md?raw'
import chapter_3 from './chapter-3.md?raw'
import chapter_4 from './chapter-4.md?raw'
import chapter_5 from './chapter-5.md?raw'
import chapter_6 from './chapter-6.md?raw'
import chapter_7 from './chapter-7.md?raw'
import section_8 from './section-8.md?raw'
import section_9 from './section-9.md?raw'
import section_10 from './section-10.md?raw'
import solved_fall_2025 from './solved-fall-2025.md?raw'
import solved_summer_2025 from './solved-summer-2025.md?raw'
import solved_fall_2024 from './solved-fall-2024.md?raw'
import solved_practice from './solved-practice.md?raw'
import dp_overview from './dp-overview.md?raw'
import dp_part_1 from './dp-part-1.md?raw'
import dp_part_2 from './dp-part-2.md?raw'
import dp_part_3 from './dp-part-3.md?raw'
import dp_part_4 from './dp-part-4.md?raw'
import dp_part_5 from './dp-part-5.md?raw'
import dp_part_6 from './dp-part-6.md?raw'
import dp_part_7 from './dp-part-7.md?raw'
import dp_part_8 from './dp-part-8.md?raw'
import spm_overview from './spm-overview.md?raw'
import spm_chapter_9 from './spm-chapter-9.md?raw'
import spm_chapter_10 from './spm-chapter-10.md?raw'
import spm_practice from './spm-practice.md?raw'
import sta_final_overview from './sta-final-overview.md?raw'
import sta_final_probability from './sta-final-probability.md?raw'
import sta_final_distributions from './sta-final-distributions.md?raw'
import sta_final_correlation_regression from './sta-final-correlation-regression.md?raw'
import sta_final_hypothesis from './sta-final-hypothesis.md?raw'
import sta_final_cheatsheet from './sta-final-cheatsheet.md?raw'
import ada_final_overview from './ada-final-overview.md?raw'
import ada_final_mst from './ada-final-mst.md?raw'
import ada_final_shortest from './ada-final-shortest.md?raw'
import ada_final_lcs from './ada-final-lcs.md?raw'
import ada_final_graphs from './ada-final-graphs.md?raw'
import ada_final_cheatsheet from './ada-final-cheatsheet.md?raw'

export type ChapterSection = { id: string; title: string }
export type Chapter = {
  id: string
  slug: string
  title: string
  label: string
  sections: ChapterSection[]
  markdown: string
}

export const chapters: Chapter[] = [
  {
    id: 'overview',
    slug: "statistics-complete-exam-study-lessons",
    title: "Statistics \u2014 Complete Exam Study Lessons",
    label: "Overview",
    sections: [],
    markdown: overview,
  },
  {
    id: 'chapter-1',
    slug: "chapter-1-introduction-to-statistics",
    title: "Chapter 1 \u2014 Introduction to Statistics",
    label: "Chapter 1",
    sections: [{"id": "1-1-what-is-statistics", "title": "1.1 What is Statistics?"}, {"id": "1-2-types-of-statistics", "title": "1.2 Types of Statistics"}, {"id": "1-3-population-and-sample", "title": "1.3 Population and Sample"}, {"id": "1-4-parameter-and-statistic", "title": "1.4 Parameter and Statistic"}, {"id": "1-5-sampling-techniques", "title": "1.5 Sampling Techniques"}, {"id": "1-6-data-and-types-of-data", "title": "1.6 Data and Types of Data"}, {"id": "1-7-variables-and-their-types", "title": "1.7 Variables and Their Types"}, {"id": "1-8-levels-of-measurement", "title": "1.8 Levels of Measurement"}, {"id": "1-9-applications-of-statistics-in-software-engineering", "title": "1.9 Applications of Statistics in Software Engineering"}, {"id": "1-10-practice-questions-chapter-1", "title": "1.10 Practice Questions \u2014 Chapter 1"}],
    markdown: chapter_1,
  },
  {
    id: 'chapter-2',
    slug: "chapter-2-data-presentation",
    title: "Chapter 2 \u2014 Data Presentation",
    label: "Chapter 2",
    sections: [{"id": "2-1-what-is-data-presentation", "title": "2.1 What is Data Presentation?"}, {"id": "2-2-frequency-distribution", "title": "2.2 Frequency Distribution"}, {"id": "2-3-construction-of-frequency-distribution", "title": "2.3 Construction of Frequency Distribution"}, {"id": "2-4-relative-frequency-distribution", "title": "2.4 Relative Frequency Distribution"}, {"id": "2-5-percentage-frequency-distribution", "title": "2.5 Percentage Frequency Distribution"}, {"id": "2-6-cumulative-frequency-distribution", "title": "2.6 Cumulative Frequency Distribution"}, {"id": "2-7-graphical-presentation-of-quantitative-data", "title": "2.7 Graphical Presentation of Quantitative Data"}, {"id": "2-8-graphical-presentation-of-qualitative-data", "title": "2.8 Graphical Presentation of Qualitative Data"}, {"id": "2-9-time-series-data-and-line-graph", "title": "2.9 Time Series Data and Line Graph"}, {"id": "2-10-histogram-vs-bar-diagram", "title": "2.10 Histogram vs Bar Diagram"}, {"id": "2-11-uses-of-different-diagrams", "title": "2.11 Uses of Different Diagrams"}, {"id": "2-12-practice-questions-chapter-2", "title": "2.12 Practice Questions \u2014 Chapter 2"}],
    markdown: chapter_2,
  },
  {
    id: 'chapter-3',
    slug: "chapter-3-measures-of-central-tendency",
    title: "Chapter 3 \u2014 Measures of Central Tendency",
    label: "Chapter 3",
    sections: [{"id": "3-1-what-is-central-tendency", "title": "3.1 What is Central Tendency?"}, {"id": "3-2-arithmetic-mean-am", "title": "3.2 Arithmetic Mean (AM)"}, {"id": "3-3-weighted-mean-wm", "title": "3.3 Weighted Mean (WM)"}, {"id": "3-4-geometric-mean-gm", "title": "3.4 Geometric Mean (GM)"}, {"id": "3-5-harmonic-mean-hm", "title": "3.5 Harmonic Mean (HM)"}, {"id": "3-6-comparison-of-the-four-types-of-mean", "title": "3.6 Comparison of the Four Types of Mean"}, {"id": "3-7-median", "title": "3.7 Median"}, {"id": "3-8-mode", "title": "3.8 Mode"}, {"id": "3-9-comparison-of-mean-median-and-mode", "title": "3.9 Comparison of Mean, Median and Mode"}, {"id": "3-10-measures-of-central-tendency-at-different-measurement-levels", "title": "3.10 Measures of Central Tendency at Different Measurement Levels"}, {"id": "3-11-which-measure-is-best", "title": "3.11 Which Measure Is Best?"}, {"id": "3-12-practice-questions-chapter-3", "title": "3.12 Practice Questions \u2014 Chapter 3"}],
    markdown: chapter_3,
  },
  {
    id: 'chapter-4',
    slug: "chapter-4-measures-of-location",
    title: "Chapter 4 \u2014 Measures of Location",
    label: "Chapter 4",
    sections: [{"id": "4-1-what-are-measures-of-location", "title": "4.1 What are Measures of Location?"}, {"id": "4-2-quartiles", "title": "4.2 Quartiles"}, {"id": "4-3-deciles", "title": "4.3 Deciles"}, {"id": "4-4-percentiles", "title": "4.4 Percentiles"}, {"id": "4-5-grouped-quartiles-deciles-and-percentiles", "title": "4.5 Grouped Quartiles, Deciles and Percentiles"}, {"id": "4-6-box-and-whisker-plot", "title": "4.6 Box-and-Whisker Plot"}, {"id": "4-7-detecting-outliers-using-fences", "title": "4.7 Detecting Outliers Using Fences"}, {"id": "4-8-interpretation-of-box-plots", "title": "4.8 Interpretation of Box Plots"}, {"id": "4-9-practice-questions-chapter-4", "title": "4.9 Practice Questions \u2014 Chapter 4"}],
    markdown: chapter_4,
  },
  {
    id: 'chapter-5',
    slug: "chapter-5-measures-of-dispersion",
    title: "Chapter 5 \u2014 Measures of Dispersion",
    label: "Chapter 5",
    sections: [{"id": "5-1-what-is-dispersion", "title": "5.1 What is Dispersion?"}, {"id": "5-2-types-of-measures-of-dispersion", "title": "5.2 Types of Measures of Dispersion"}, {"id": "5-3-range", "title": "5.3 Range"}, {"id": "5-4-mean-deviation-md", "title": "5.4 Mean Deviation (MD)"}, {"id": "5-5-variance", "title": "5.5 Variance"}, {"id": "5-6-standard-deviation-sd", "title": "5.6 Standard Deviation (SD)"}, {"id": "5-7-quartile-deviation", "title": "5.7 Quartile Deviation"}, {"id": "5-8-coefficient-of-mean-deviation", "title": "5.8 Coefficient of Mean Deviation"}, {"id": "5-9-coefficient-of-variation-cv", "title": "5.9 Coefficient of Variation (CV)"}, {"id": "5-10-summary-of-measures-of-dispersion", "title": "5.10 Summary of Measures of Dispersion"}, {"id": "5-11-practice-questions-chapter-5", "title": "5.11 Practice Questions \u2014 Chapter 5"}],
    markdown: chapter_5,
  },
  {
    id: 'chapter-6',
    slug: "chapter-6-shape-of-the-distribution-skewness-and-kurtosis",
    title: "Chapter 6 \u2014 Shape of the Distribution: Skewness and Kurtosis",
    label: "Chapter 6",
    sections: [{"id": "6-1-introduction-to-shape-of-distribution", "title": "6.1 Introduction to Shape of Distribution"}, {"id": "6-2-symmetrical-distribution", "title": "6.2 Symmetrical Distribution"}, {"id": "6-3-skewness", "title": "6.3 Skewness"}, {"id": "6-4-coefficient-of-skewness", "title": "6.4 Coefficient of Skewness"}, {"id": "6-5-moments-of-a-distribution", "title": "6.5 Moments of a Distribution"}, {"id": "6-6-kurtosis", "title": "6.6 Kurtosis"}, {"id": "6-7-coefficient-of-kurtosis", "title": "6.7 Coefficient of Kurtosis"}, {"id": "6-8-practice-questions-chapter-6", "title": "6.8 Practice Questions \u2014 Chapter 6"}],
    markdown: chapter_6,
  },
  {
    id: 'chapter-7',
    slug: "chapter-7-correlation-analysis-and-regression",
    title: "Chapter 7 \u2014 Correlation Analysis and Regression",
    label: "Chapter 7",
    sections: [{"id": "7-1-what-is-correlation", "title": "7.1 What is Correlation?"}, {"id": "7-2-types-of-correlation", "title": "7.2 Types of Correlation"}, {"id": "7-3-scatter-diagram", "title": "7.3 Scatter Diagram"}, {"id": "7-4-karl-pearson-s-correlation-coefficient", "title": "7.4 Karl Pearson's Correlation Coefficient"}, {"id": "7-5-interpretation-of-correlation-coefficient", "title": "7.5 Interpretation of Correlation Coefficient"}, {"id": "7-6-numerical-example-number-of-book-pages-and-selling-price", "title": "7.6 Numerical Example: Number of Book Pages and Selling Price"}, {"id": "7-7-properties-of-correlation-coefficient", "title": "7.7 Properties of Correlation Coefficient"}, {"id": "7-8-advantages-and-disadvantages-of-correlation", "title": "7.8 Advantages and Disadvantages of Correlation"}, {"id": "7-9-other-methods-of-studying-correlation", "title": "7.9 Other Methods of Studying Correlation"}, {"id": "7-11-linear-regression-equation", "title": "7.11 Linear Regression Equation"}, {"id": "7-12-coefficient-of-determination-r-2", "title": "7.12 Coefficient of Determination ($R^2$)"}, {"id": "7-13-difference-between-correlation-and-regression", "title": "7.13 Difference Between Correlation and Regression"}, {"id": "7-15-population-and-sample-correlation", "title": "7.15 Population and Sample Correlation"}, {"id": "7-16-hypotheses", "title": "7.16 Hypotheses"}, {"id": "7-17-significance-level-alpha", "title": "7.17 Significance Level ($\\alpha$)"}, {"id": "7-18-test-statistic", "title": "7.18 Test Statistic"}, {"id": "7-19-two-methods-of-making-a-decision", "title": "7.19 Two Methods of Making a Decision"}, {"id": "7-20-complete-hypothesis-testing-example", "title": "7.20 Complete Hypothesis Testing Example"}, {"id": "7-21-p-value-interpretation", "title": "7.21 P-value Interpretation"}, {"id": "7-22-steps-to-solve-any-correlation-significance-problem", "title": "7.22 Steps to Solve Any Correlation Significance Problem"}, {"id": "7-23-practice-questions-chapter-7", "title": "7.23 Practice Questions \u2014 Chapter 7"}],
    markdown: chapter_7,
  },
  {
    id: 'section-8',
    slug: "8-complete-statistics-formula-sheet",
    title: "8. Complete Statistics Formula Sheet",
    label: "8. Complete Statistics Formula Sheet",
    sections: [{"id": "chapter-1-introduction", "title": "Chapter 1 \u2014 Introduction"}, {"id": "chapter-2-data-presentation", "title": "Chapter 2 \u2014 Data Presentation"}, {"id": "chapter-3-central-tendency", "title": "Chapter 3 \u2014 Central Tendency"}, {"id": "chapter-4-measures-of-location", "title": "Chapter 4 \u2014 Measures of Location"}, {"id": "chapter-5-dispersion", "title": "Chapter 5 \u2014 Dispersion"}, {"id": "chapter-6-skewness-and-kurtosis", "title": "Chapter 6 \u2014 Skewness and Kurtosis"}, {"id": "chapter-7-correlation-and-regression", "title": "Chapter 7 \u2014 Correlation and Regression"}],
    markdown: section_8,
  },
  {
    id: 'section-9',
    slug: "9-important-mistakes-to-avoid-in-the-examination",
    title: "9. Important mistakes to avoid in the examination",
    label: "9. Important mistakes to avoid in the examination",
    sections: [],
    markdown: section_9,
  },
  {
    id: 'section-10',
    slug: "10-how-to-organize-your-exam-preparation",
    title: "10. How to organize your exam preparation",
    label: "10. How to organize your exam preparation",
    sections: [{"id": "suggested-chapter-study-tracker", "title": "Suggested chapter study tracker"}, {"id": "11-which-original-files-should-you-study", "title": "11. Which original files should you study?"}, {"id": "final-advice", "title": "Final advice"}],
    markdown: section_10,
  },
  {
    id: 'solved-fall-2024',
    slug: "solved-fall-2024-midterm",
    title: "Solved Questions \u2014 Fall 2024 Midterm",
    label: "Solved \u2014 Fall 2024",
    sections: [{"id": "question-1-a-population-sample-parameter-statistic-variable-and-sampling-technique-3-marks", "title": "Question 1(a) — Population, Sample, Parameter, Statistic, Variable and Sampling Technique [3 marks]"}, {"id": "question-1-b-appropriate-measures-of-central-tendency-2-marks", "title": "Question 1(b) — Appropriate Measures of Central Tendency [2 marks]"}, {"id": "question-2-a-i-construct-an-appropriate-graph-3-marks", "title": "Question 2(a)(i) — Construct an Appropriate Graph [3 marks]"}, {"id": "question-2-a-ii-detect-outliers-4-marks", "title": "Question 2(a)(ii) — Detect Outliers [4 marks]"}, {"id": "question-2-b-mean-median-and-mode-3-marks", "title": "Question 2(b) — Mean, Median and Mode [3 marks]"}, {"id": "question-2-b-i-effect-of-a-new-employee-2-marks", "title": "Question 2(b)(i) — Effect of a New Employee [2 marks]"}, {"id": "question-2-b-ii-recommended-measure-of-central-tendency-1-mark", "title": "Question 2(b)(ii) — Recommended Measure of Central Tendency [1 mark]"}, {"id": "question-3-a-comparing-relative-dispersion-of-samsung-and-oneplus-5-marks", "title": "Question 3(a) — Comparing Relative Dispersion of Samsung and OnePlus [5 marks]"}, {"id": "question-3-b-finding-the-top-20-of-coding-practice-time-2-marks", "title": "Question 3(b) — Finding the Top 20% of Coding Practice Time [2 marks]"}],
    markdown: solved_fall_2024,
  },
  {
    id: 'solved-summer-2025',
    slug: "solved-summer-2025-midterm",
    title: "Solved Questions \u2014 Summer 2025 Midterm",
    label: "Solved \u2014 Summer 2025",
    sections: [{"id": "question-1-identify-data-type-and-measurement-level-5-marks", "title": "Question 1 — Identify Data Type and Measurement Level [5 marks]"}, {"id": "question-2-a-i-frequency-distribution-with-cumulative-relative-frequencies-3-marks", "title": "Question 2(a)(i) — Frequency Distribution with Cumulative Relative Frequencies [3 marks]"}, {"id": "question-2-a-ii-draw-an-appropriate-graph-2-marks", "title": "Question 2(a)(ii) — Draw an Appropriate Graph [2 marks]"}, {"id": "question-2-a-iii-calculate-mean-median-and-mode-from-the-frequency-distribution-5-marks", "title": "Question 2(a)(iii) — Calculate Mean, Median and Mode from the Frequency Distribution [5 marks]"}, {"id": "question-2-b-find-q-2-d-8-and-p-80-3-marks", "title": "Question 2(b) — Find $Q_2$, $D_8$ and $P_{80}$ [3 marks]"}, {"id": "question-3-a-i-construct-box-and-whisker-plots-2-marks", "title": "Question 3(a)(i) — Construct Box-and-Whisker Plots [2 marks]"}, {"id": "question-3-a-ii-investigate-x-and-y-according-to-variability-2-marks", "title": "Question 3(a)(ii) — Investigate X and Y According to Variability [2 marks]"}, {"id": "question-3-b-shape-characteristics-of-examination-scores-3-marks", "title": "Question 3(b) — Shape Characteristics of Examination Scores [3 marks]"}, {"id": "question-4-a-calculate-skewness-and-kurtosis-of-examination-marks-3-marks", "title": "Question 4(a) — Calculate Skewness and Kurtosis of Examination Marks [3 marks]"}, {"id": "question-4-b-scatter-diagram-and-pearson-s-correlation-coefficient-4-marks", "title": "Question 4(b) — Scatter Diagram and Pearson's Correlation Coefficient [4 marks]"}],
    markdown: solved_summer_2025,
  },
  {
    id: 'solved-fall-2025',
    slug: "solved-fall-2025-midterm",
    title: "Solved Questions \u2014 Fall 2025 Midterm",
    label: "Solved \u2014 Fall 2025",
    sections: [{"id": "question-1-a-population-sample-parameter-statistic-variable-and-data-3-marks", "title": "Question 1(a) — Population, Sample, Parameter, Statistic, Variable and Data [3 marks]"}, {"id": "question-1-b-identify-data-types-and-measurement-levels-2-marks", "title": "Question 1(b) — Identify Data Types and Measurement Levels [2 marks]"}, {"id": "question-2-a-i-construct-a-frequency-distribution-with-cumulative-relative-frequencies-4-marks", "title": "Question 2(a)(i) — Construct a Frequency Distribution with Cumulative Relative Frequencies [4 marks]"}, {"id": "question-2-a-ii-sketch-an-appropriate-graph-2-marks", "title": "Question 2(a)(ii) — Sketch an Appropriate Graph [2 marks]"}, {"id": "question-2-a-iii-mean-median-and-mode-4-marks", "title": "Question 2(a)(iii) — Mean, Median and Mode [4 marks]"}, {"id": "question-2-b-calculate-q-2-d-8-and-p-80-3-marks", "title": "Question 2(b) — Calculate $Q_2,D_8$ and $P_{80}$ [3 marks]"}, {"id": "question-3-a-i-box-and-whisker-plots-for-x-and-y-2-marks", "title": "Question 3(a)(i) — Box-and-Whisker Plots for X and Y [2 marks]"}, {"id": "question-3-a-ii-investigate-x-and-y-according-to-variability-2-marks", "title": "Question 3(a)(ii) — Investigate X and Y According to Variability [2 marks]"}, {"id": "question-3-b-shape-characteristics-of-examination-score-distribution-3-marks", "title": "Question 3(b) — Shape Characteristics of Examination Score Distribution [3 marks]"}, {"id": "question-3-a-five-number-summary-and-box-and-whisker-plot-4-marks", "title": "Question 3(a) — Five-Number Summary and Box-and-Whisker Plot [4 marks]"}, {"id": "question-3-b-variance-standard-deviation-and-coefficient-of-variation-4-marks", "title": "Question 3(b) — Variance, Standard Deviation and Coefficient of Variation [4 marks]"}, {"id": "question-4-a-skewness-and-kurtosis-3-marks", "title": "Question 4(a) — Skewness and Kurtosis [3 marks]"}, {"id": "question-4-b-scatter-diagram-and-pearson-s-correlation-coefficient-4-marks", "title": "Question 4(b) — Scatter Diagram and Pearson's Correlation Coefficient [4 marks]"}, {"id": "5-my-recommendations-for-your-upcoming-exam", "title": "5. My recommendations for your upcoming exam"}],
    markdown: solved_fall_2025,
  },
  {
    id: 'solved-practice',
    slug: "solved-midterm-practice",
    title: "Solved Questions \u2014 Midterm Practice",
    label: "Solved \u2014 Practice",
    sections: [
      {"id": "question-1-identifying-the-key-terms-in-a-statistical-study", "title": "Question 1 – Identifying the Key Terms in a Statistical Study"},
      {"id": "question-2-sampling-method-measurement-level-and-data-analysis", "title": "Question 2 – Sampling Method, Measurement Level and Data Analysis"},
      {"id": "question-3-sampling-method-and-measurement-scale-of-temperature", "title": "Question 3 – Sampling Method and Measurement Scale of Temperature"},
      {"id": "question-4-identifying-data-types", "title": "Question 4 – Identifying Data Types"},
      {"id": "question-5-frequency-distribution-percentage-mean-and-histogram", "title": "Question 5 – Frequency Distribution, Percentage, Mean and Histogram"},
      {"id": "question-6-frequency-distribution-percentage-mean-and-histogram", "title": "Question 6 – Frequency Distribution, Percentage, Mean and Histogram"},
      {"id": "question-7-measures-of-dispersion-and-coefficient-of-variation", "title": "Question 7 – Measures of Dispersion and Coefficient of Variation"},
      {"id": "question-8-comparing-electricity-bills-using-measures-of-dispersion", "title": "Question 8 – Comparing Electricity Bills Using Measures of Dispersion"},
      {"id": "question-9-frequency-distribution-cumulative-frequency-relative-frequency-and-graphical-representation", "title": "Question 9 – Frequency Distribution, Cumulative Frequency, Relative Frequency and Graphical Representation"},
      {"id": "final-revision-sheet-all-9-questions", "title": "Final Revision Sheet – All 9 Questions"},
    ],
    markdown: solved_practice,
  },
  {
    id: 'dp-overview',
    slug: "dynamic-programming-complete-lecture-study-guide",
    title: "Dynamic Programming \u2014 Complete Lecture & Study Guide",
    label: "Overview",
    sections: [],
    markdown: dp_overview,
  },
  {
    id: 'dp-part-1',
    slug: "part-1-introduction-to-dynamic-programming",
    title: "Part 1 \u2014 Introduction to Dynamic Programming",
    label: "Part 1",
    sections: [{"id": "1-what-is-dynamic-programming", "title": "1. What is Dynamic Programming?"}, {"id": "2-overlapping-subproblems-and-optimal-substructure", "title": "2. Overlapping Subproblems and Optimal Substructure"}, {"id": "3-difference-between-greedy-algorithm-and-dynamic-programming", "title": "3. Difference Between Greedy Algorithm and Dynamic Programming"}, {"id": "4-why-are-results-stored-in-dp", "title": "4. Why Are Results Stored in DP?"}],
    markdown: dp_part_1,
  },
  {
    id: 'dp-part-2',
    slug: "part-2-0-1-knapsack-problem",
    title: "Part 2 \u2014 0/1 Knapsack Problem",
    label: "Part 2",
    sections: [{"id": "5-understanding-the-0-1-knapsack-problem", "title": "5. Understanding the 0/1 Knapsack Problem"}],
    markdown: dp_part_2,
  },
  {
    id: 'dp-part-3',
    slug: "part-3-longest-common-subsequence-lcs",
    title: "Part 3 \u2014 Longest Common Subsequence (LCS)",
    label: "Part 3",
    sections: [{"id": "6-understanding-longest-common-subsequence", "title": "6. Understanding Longest Common Subsequence"}],
    markdown: dp_part_3,
  },
  {
    id: 'dp-part-4',
    slug: "part-4-coin-change-problem",
    title: "Part 4 \u2014 Coin Change Problem",
    label: "Part 4",
    sections: [{"id": "7-coin-change-minimum-number-of-coins", "title": "7. Coin Change — Minimum Number of Coins"}, {"id": "8-coin-change-number-of-ways", "title": "8. Coin Change — Number of Ways"}],
    markdown: dp_part_4,
  },
  {
    id: 'dp-part-5',
    slug: "part-5-comparing-the-three-dp-problems",
    title: "Part 5 \u2014 Comparing the Three DP Problems",
    label: "Part 5",
    sections: [{"id": "the-most-important-recurrence-relations", "title": "The most important recurrence relations"}],
    markdown: dp_part_5,
  },
  {
    id: 'dp-part-6',
    slug: "part-6-how-to-identify-and-solve-a-dp-problem",
    title: "Part 6 \u2014 How to Identify and Solve a DP Problem",
    label: "Part 6",
    sections: [{"id": "9-the-five-step-dp-problem-solving-method", "title": "9. The Five-Step DP Problem-Solving Method"}, {"id": "10-common-mistakes-students-make-in-dynamic-programming", "title": "10. Common mistakes students make in Dynamic Programming"}],
    markdown: dp_part_6,
  },
  {
    id: 'dp-part-7',
    slug: "part-7-practice-questions-and-self-assessment",
    title: "Part 7 \u2014 Practice Questions and Self-Assessment",
    label: "Part 7",
    sections: [{"id": "additional-coding-exercises", "title": "Additional coding exercises"}],
    markdown: dp_part_7,
  },
  {
    id: 'dp-part-8',
    slug: "part-8-final-revision-notes",
    title: "Part 8 \u2014 Final Revision Notes",
    label: "Part 8",
    sections: [{"id": "how-i-recommend-studying-these-topics", "title": "How I recommend studying these topics"}],
    markdown: dp_part_8,
  },
  {
    id: 'spm-overview',
    slug: "software-project-management-study-guide",
    title: "Software Project Management \u2014 Study Guide",
    label: "Overview",
    sections: [{"id": "what-each-chapter-covers", "title": "What each chapter covers"}, {"id": "key-formulas-and-rules-at-a-glance", "title": "Key formulas and rules at a glance"}],
    markdown: spm_overview,
  },
  {
    id: 'spm-chapter-9',
    slug: "chapter-9-project-resource-management",
    title: "Chapter 9 \u2014 Project Resource Management",
    label: "Chapter 9",
    sections: [{"id": "9-1-what-is-project-resource-management", "title": "9.1 What is Project Resource Management?"}, {"id": "9-2-the-six-resource-management-processes", "title": "9.2 The Six Resource Management Processes"}, {"id": "9-3-maslow-s-hierarchy-of-needs", "title": "9.3 Maslow's Hierarchy of Needs"}, {"id": "9-4-project-organizational-structure", "title": "9.4 Project Organizational Structure"}, {"id": "9-5-covey-s-7-habits-for-project-effectiveness", "title": "9.5 Covey's 7 Habits for Project Effectiveness"}, {"id": "9-6-work-definition-and-assignment-process", "title": "9.6 Work Definition and Assignment Process"}, {"id": "9-7-responsibility-assignment-matrix-raci-chart", "title": "9.7 Responsibility Assignment Matrix (RACI Chart)"}, {"id": "9-8-slack-float-and-the-critical-path", "title": "9.8 Slack (Float) and the Critical Path"}, {"id": "9-9-resource-leveling", "title": "9.9 Resource Leveling"}, {"id": "9-10-developing-the-project-team-tuckman-model", "title": "9.10 Developing the Project Team: Tuckman Model"}, {"id": "9-11-conflict-handling-modes", "title": "9.11 Conflict Handling Modes"}, {"id": "key-points-to-remember", "title": "Key points to remember"}],
    markdown: spm_chapter_9,
  },
  {
    id: 'spm-chapter-10',
    slug: "chapter-10-project-communications-management",
    title: "Chapter 10 \u2014 Project Communications Management",
    label: "Chapter 10",
    sections: [{"id": "learning-outcomes", "title": "Learning outcomes"}, {"id": "10-1-types-of-communication", "title": "10.1 Types of Communication"}, {"id": "10-2-communication-channels", "title": "10.2 Communication Channels"}, {"id": "10-3-planning-communication-management", "title": "10.3 Planning Communication Management"}, {"id": "10-4-using-effective-communication-media", "title": "10.4 Using Effective Communication Media"}, {"id": "quick-recap", "title": "Quick recap"}],
    markdown: spm_chapter_10,
  },
  {
    id: 'spm-practice',
    slug: "practice-questions-quick-revision",
    title: "Practice Questions & Quick Revision",
    label: "Practice",
    sections: [{"id": "worked-problems", "title": "Worked problems"}, {"id": "knowledge-check", "title": "Knowledge check"}, {"id": "study-checklist", "title": "Study checklist"}],
    markdown: spm_practice,
  },
  {
    id: 'sta-final-overview',
    slug: "sta-101-final-study-guide",
    title: "STA 101 — Final Study Guide",
    label: "Overview",
    sections: [
      {"id": "final-topic-map", "title": "Final topic map"},
      {"id": "how-this-relates-to-midterm-notes", "title": "How this relates to midterm notes"},
      {"id": "study-order", "title": "Study order"},
    ],
    markdown: sta_final_overview,
  },
  {
    id: 'sta-final-probability',
    slug: "final-basic-concepts-of-probability",
    title: "Final — Basic Concepts of Probability",
    label: "Probability",
    sections: [
      {"id": "building-blocks", "title": "Building blocks"},
      {"id": "how-to-find-a-probability-start-here", "title": "How to find a probability"},
      {"id": "1-classical-mathematical-probability-the-main-exam-method", "title": "Classical method"},
      {"id": "2-empirical-statistical-probability", "title": "Empirical method"},
      {"id": "addition-rules-finding-pa-or-b", "title": "Addition rules"},
      {"id": "complement-finding-not-a", "title": "Complement"},
      {"id": "joint-marginal-and-conditional-reading-tables", "title": "Joint / marginal / conditional"},
      {"id": "exam-checklist-finding-p", "title": "Exam checklist"},
    ],
    markdown: sta_final_probability,
  },
  {
    id: 'sta-final-distributions',
    slug: "final-probability-distributions",
    title: "Final — Probability Distributions",
    label: "Distributions",
    sections: [
      {"id": "two-big-families", "title": "Two big families"},
      {"id": "bernoulli-distribution", "title": "Bernoulli"},
      {"id": "binomial-distribution", "title": "Binomial"},
      {"id": "poisson-distribution", "title": "Poisson"},
      {"id": "normal-distribution", "title": "Normal"},
    ],
    markdown: sta_final_distributions,
  },
  {
    id: 'sta-final-correlation-regression',
    slug: "final-correlation-and-regression",
    title: "Final — Correlation & Regression",
    label: "Corr & Reg",
    sections: [
      {"id": "correlation", "title": "Correlation"},
      {"id": "regression", "title": "Regression"},
      {"id": "correlation-vs-regression", "title": "Correlation vs regression"},
    ],
    markdown: sta_final_correlation_regression,
  },
  {
    id: 'sta-final-hypothesis',
    slug: "final-hypothesis-testing-and-significance-of-r",
    title: "Final — Hypothesis Testing & Significance of r",
    label: "Hypothesis",
    sections: [
      {"id": "what-a-hypothesis-is", "title": "What a hypothesis is"},
      {"id": "null-vs-alternative", "title": "Null vs alternative"},
      {"id": "one-tailed-vs-two-tailed", "title": "One-tailed vs two-tailed"},
      {"id": "testing-significance-of-the-correlation-coefficient", "title": "Significance of r"},
    ],
    markdown: sta_final_hypothesis,
  },
  {
    id: 'sta-final-cheatsheet',
    slug: "sta-101-final-cheatsheet",
    title: "STA 101 Final — Cheatsheet",
    label: "Cheatsheet",
    sections: [
      {"id": "probability", "title": "Probability"},
      {"id": "distributions", "title": "Distributions"},
      {"id": "correlation-regression", "title": "Correlation & regression"},
      {"id": "hypothesis-testing", "title": "Hypothesis testing"},
      {"id": "significance-of-r", "title": "Significance of r"},
    ],
    markdown: sta_final_cheatsheet,
  },
  {
    id: 'ada-final-overview',
    slug: "se214-final-study-guide",
    title: "SE214 — Final Study Guide",
    label: "Overview",
    sections: [
      {"id": "what-the-final-is-really-testing", "title": "What the final is really testing"},
      {"id": "exam-focus-list-from-your-shortlist", "title": "Exam focus list"},
      {"id": "how-to-use-this-pack", "title": "How to use this pack"},
    ],
    markdown: ada_final_overview,
  },
  {
    id: 'ada-final-mst',
    slug: "final-mst-prim-kruskal-properties",
    title: "Final Focus — MST: Prim, Kruskal & Properties",
    label: "MST · Prim/Kruskal",
    sections: [
      {"id": "mst-is-a-subset-of-the-graph", "title": "MST is a subset of the graph"},
      {"id": "prim-s-algorithm", "title": "Prim's algorithm"},
      {"id": "kruskal-s-algorithm", "title": "Kruskal's algorithm"},
      {"id": "prim-vs-kruskal-high-yield-table", "title": "Prim vs Kruskal"},
      {"id": "3-real-life-applications-prim-kruskal", "title": "3 real-life applications"},
    ],
    markdown: ada_final_mst,
  },
  {
    id: 'ada-final-shortest',
    slug: "final-shortest-paths-dijkstra-bellman-ford",
    title: "Final Focus — Shortest Paths: Dijkstra & Bellman-Ford",
    label: "Dijkstra · Bellman",
    sections: [
      {"id": "dijkstra-s-algorithm-from-class-slides", "title": "Dijkstra"},
      {"id": "bellman-ford-algorithm", "title": "Bellman-Ford"},
      {"id": "bellman-ford-vs-dijkstra-must-know", "title": "Bellman-Ford vs Dijkstra"},
    ],
    markdown: ada_final_shortest,
  },
  {
    id: 'ada-final-lcs',
    slug: "final-lcs-pseudocode-and-table",
    title: "Final Focus — LCS Pseudocode & Table",
    label: "LCS",
    sections: [
      {"id": "the-pseudocode-you-must-write", "title": "Pseudocode"},
      {"id": "lcs-length-build-the-dp-table", "title": "LCS-Length"},
      {"id": "lcs-print-reconstruct-one-lcs-string", "title": "LCS-Print / reconstruct"},
      {"id": "recurrence-math-form", "title": "Recurrence"},
      {"id": "worked-table-president-providence", "title": "PRESIDENT × PROVIDENCE"},
      {"id": "second-class-example-abcbdab-bdcaba", "title": "ABCBDAB × BDCABA"},
      {"id": "how-to-reconstruct-the-string", "title": "Reconstruction walk"},
    ],
    markdown: ada_final_lcs,
  },
  {
    id: 'ada-final-graphs',
    slug: "final-graphs-bfs-dfs",
    title: "Final Support — Graphs, BFS & DFS",
    label: "Graphs · BFS/DFS",
    sections: [
      {"id": "graph-basics-from-graph-pptx", "title": "Graph basics"},
      {"id": "breadth-first-search-bfs", "title": "BFS"},
      {"id": "depth-first-search-dfs", "title": "DFS"},
      {"id": "bfs-vs-dfs-exam-contrast", "title": "BFS vs DFS"},
    ],
    markdown: ada_final_graphs,
  },
  {
    id: 'ada-final-cheatsheet',
    slug: "se214-final-cheatsheet",
    title: "SE214 Final — Cheatsheet",
    label: "Cheatsheet",
    sections: [
      {"id": "30-second-algorithm-picker", "title": "Algorithm picker"},
      {"id": "prim-vs-kruskal", "title": "Prim vs Kruskal"},
      {"id": "mst-properties", "title": "MST properties"},
      {"id": "3-irl-applications-prim-kruskal", "title": "3 IRL applications"},
      {"id": "dijkstra-vs-bellman-ford", "title": "Dijkstra vs Bellman-Ford"},
      {"id": "lcs-pseudocode-write-this", "title": "LCS pseudocode"},
    ],
    markdown: ada_final_cheatsheet,
  },
]
