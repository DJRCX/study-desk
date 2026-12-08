import { chapters, type Chapter } from "./chapters"

export type ExamKind = "midterm" | "final" | "practice" | "study"

export type Collection = {
  id: string
  label: string
  description: string
  examKind: ExamKind
  examLabel: string
  chapterIds: string[]
}

export type Subject = {
  id: string
  code: string
  title: string
  description: string
  collections: Collection[]
}

export type Semester = {
  id: string
  label: string
  shortLabel: string
  description: string
  subjects: Subject[]
}

export const catalog: Semester[] = [
  {
    id: "sem-5",
    label: "5th Semester",
    shortLabel: "Sem 5",
    description: "Midterm + final study packs for current coursework.",
    subjects: [
      {
        id: "sta-101",
        code: "STA 101",
        title: "Statistics I",
        description:
          "Descriptive stats through correlation, plus probability, distributions, and hypothesis testing for finals.",
        collections: [
          {
            id: "study",
            label: "Study lessons",
            description: "Chapters 1–7 covering the midterm syllabus.",
            examKind: "study",
            examLabel: "Midterm prep",
            chapterIds: [
              "overview",
              "chapter-1",
              "chapter-2",
              "chapter-3",
              "chapter-4",
              "chapter-5",
              "chapter-6",
              "chapter-7",
            ],
          },
          {
            id: "aids",
            label: "Exam aids",
            description: "Formula sheet, common mistakes, and a study plan.",
            examKind: "midterm",
            examLabel: "Midterm",
            chapterIds: ["section-8", "section-9", "section-10"],
          },
          {
            id: "solved",
            label: "Solved midterms",
            description: "Worked papers and practice sets by term.",
            examKind: "midterm",
            examLabel: "Midterm",
            chapterIds: [
              "solved-fall-2024",
              "solved-summer-2025",
              "solved-fall-2025",
              "solved-practice",
            ],
          },
          {
            id: "final",
            label: "Final exam",
            description:
              "Probability, distributions, correlation/regression, hypothesis testing, and significance of r.",
            examKind: "final",
            examLabel: "Final",
            chapterIds: [
              "sta-final-overview",
              "sta-final-probability",
              "sta-final-distributions",
              "sta-final-correlation-regression",
              "sta-final-hypothesis",
              "sta-final-cheatsheet",
            ],
          },
        ],
      },
      {
        id: "se-214",
        code: "SE214",
        title: "Algorithm Design & Analysis",
        description:
          "Final focus on MST (Prim/Kruskal), shortest paths, LCS, plus graphs/BFS/DFS.",
        collections: [
          {
            id: "final",
            label: "Final exam",
            description:
              "Emphasizes Prim vs Kruskal, MST properties, Dijkstra vs Bellman-Ford, and LCS pseudocode.",
            examKind: "final",
            examLabel: "Final",
            chapterIds: [
              "ada-final-overview",
              "ada-final-mst",
              "ada-final-shortest",
              "ada-final-lcs",
              "ada-final-graphs",
              "ada-final-cheatsheet",
            ],
          },
        ],
      },
      {
        id: "dp",
        code: "DP",
        title: "Dynamic Programming",
        description:
          "Knapsack, LCS, coin change, recurrence thinking, and revision notes.",
        collections: [
          {
            id: "study",
            label: "Study lessons",
            description: "Lecture-style parts from fundamentals to revision.",
            examKind: "study",
            examLabel: "Midterm prep",
            chapterIds: [
              "dp-overview",
              "dp-part-1",
              "dp-part-2",
              "dp-part-3",
              "dp-part-4",
              "dp-part-5",
              "dp-part-6",
              "dp-part-7",
              "dp-part-8",
            ],
          },
        ],
      },
      {
        id: "spm",
        code: "SPM",
        title: "Software Project Management",
        description:
          "Resource management, communications, and exam-style practice.",
        collections: [
          {
            id: "study",
            label: "Study lessons",
            description: "Chapters 9–10 with formulas and process lists.",
            examKind: "study",
            examLabel: "Midterm prep",
            chapterIds: ["spm-overview", "spm-chapter-9", "spm-chapter-10"],
          },
          {
            id: "practice",
            label: "Practice",
            description: "Worked problems, knowledge check, and checklist.",
            examKind: "practice",
            examLabel: "Midterm practice",
            chapterIds: ["spm-practice"],
          },
        ],
      },
    ],
  },
]

const chapterById = new Map(chapters.map((c) => [c.id, c]))

export function getSemester(semesterId: string): Semester | undefined {
  return catalog.find((s) => s.id === semesterId)
}

export function getSubject(
  semesterId: string,
  subjectId: string,
): Subject | undefined {
  return getSemester(semesterId)?.subjects.find((s) => s.id === subjectId)
}

export function getCollection(
  semesterId: string,
  subjectId: string,
  collectionId: string,
): Collection | undefined {
  return getSubject(semesterId, subjectId)?.collections.find(
    (c) => c.id === collectionId,
  )
}

export type ChapterLocation = {
  semester: Semester
  subject: Subject
  collection: Collection
  chapter: Chapter
  siblings: Chapter[]
  index: number
}

export function locateChapter(chapterId: string): ChapterLocation | null {
  for (const semester of catalog) {
    for (const subject of semester.subjects) {
      for (const collection of subject.collections) {
        const index = collection.chapterIds.indexOf(chapterId)
        if (index === -1) continue
        const chapter = chapterById.get(chapterId)
        if (!chapter) return null
        const siblings = collection.chapterIds
          .map((id) => chapterById.get(id))
          .filter((c): c is Chapter => Boolean(c))
        return { semester, subject, collection, chapter, siblings, index }
      }
    }
  }
  return null
}

export function chaptersForCollection(
  semesterId: string,
  subjectId: string,
  collectionId: string,
): Chapter[] {
  const collection = getCollection(semesterId, subjectId, collectionId)
  if (!collection) return []
  return collection.chapterIds
    .map((id) => chapterById.get(id))
    .filter((c): c is Chapter => Boolean(c))
}

export function countSubjectPages(subject: Subject): number {
  return subject.collections.reduce((n, c) => n + c.chapterIds.length, 0)
}
