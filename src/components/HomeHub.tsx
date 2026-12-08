import { BookOpen, ClipboardList, GraduationCap, Layers } from "lucide-react"
import {
  catalog,
  countSubjectPages,
  type Collection,
  type Semester,
  type Subject,
} from "@/content/catalog"
import { cn } from "@/lib/utils"

type View =
  | { kind: "home" }
  | { kind: "semester"; semesterId: string }
  | { kind: "subject"; semesterId: string; subjectId: string }

type Props = {
  view: View
  onOpenSemester: (semesterId: string) => void
  onOpenSubject: (semesterId: string, subjectId: string) => void
  onOpenCollection: (
    semesterId: string,
    subjectId: string,
    collectionId: string,
  ) => void
}

const examTone: Record<string, string> = {
  study: "bg-selection text-foreground border-selection-border",
  midterm: "bg-muted text-foreground border-border",
  final: "bg-muted text-foreground border-border",
  practice: "bg-muted text-foreground border-border",
}

function subjectIcon(subjectId: string) {
  if (subjectId === "sta-101") return GraduationCap
  if (subjectId === "se-214") return Layers
  if (subjectId === "dp") return Layers
  return ClipboardList
}

export function HomeHub({
  view,
  onOpenSemester,
  onOpenSubject,
  onOpenCollection,
}: Props) {
  if (view.kind === "subject") {
    const semester = catalog.find((s) => s.id === view.semesterId)
    const subject = semester?.subjects.find((s) => s.id === view.subjectId)
    if (!semester || !subject) return null
    return (
      <SubjectDetail
        semester={semester}
        subject={subject}
        onOpenCollection={(collectionId) =>
          onOpenCollection(semester.id, subject.id, collectionId)
        }
      />
    )
  }

  if (view.kind === "semester") {
    const semester = catalog.find((s) => s.id === view.semesterId)
    if (!semester) return null
    return (
      <SemesterDetail
        semester={semester}
        onOpenSubject={(subjectId) => onOpenSubject(semester.id, subjectId)}
      />
    )
  }

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <header className="flex flex-col gap-2">
        <p className="text-xs font-medium uppercase tracking-[0.1px] text-muted-foreground">
          Portable study desk
        </p>
        <h1 className="text-[28px] font-semibold leading-[34px] tracking-[-0.5px] text-foreground">
          Study Notes
        </h1>
        <p className="max-w-2xl text-[14px] leading-5 text-muted-foreground">
          Browse by semester, open a subject, then jump into lessons, exam aids,
          or solved papers.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2">
        {catalog.map((semester) => (
          <button
            key={semester.id}
            type="button"
            onClick={() => onOpenSemester(semester.id)}
            className="bevel-soft rounded-[var(--radius-xl)] border border-border bg-card px-[18px] py-4 text-left transition-colors hover:bg-selection hover:border-selection-border"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[14px] font-medium tracking-[-0.1px]">
                  {semester.label}
                </p>
                <p className="mt-1 text-[12px] leading-4 text-muted-foreground">
                  {semester.description}
                </p>
              </div>
              <span className="rounded-[var(--radius-xs)] border border-border bg-muted px-2 py-[3px] font-mono text-[12px] text-link">
                {semester.subjects.length} subj
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

function SemesterDetail({
  semester,
  onOpenSubject,
}: {
  semester: Semester
  onOpenSubject: (subjectId: string) => void
}) {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <header className="flex flex-col gap-2">
        <p className="text-xs font-medium uppercase tracking-[0.1px] text-muted-foreground">
          {semester.shortLabel}
        </p>
        <h1 className="text-[22px] font-semibold leading-7 tracking-[-0.3px]">
          {semester.label}
        </h1>
        <p className="text-[14px] leading-5 text-muted-foreground">
          {semester.description}
        </p>
      </header>

      <div className="grid gap-3 md:grid-cols-3">
        {semester.subjects.map((subject, index) => {
          const Icon = subjectIcon(subject.id)
          return (
            <button
              key={subject.id}
              type="button"
              onClick={() => onOpenSubject(subject.id)}
              className={cn(
                "flex h-[110px] flex-col gap-1.5 rounded-[var(--radius-xl)] border px-[18px] py-4 text-left transition-colors",
                index === 0
                  ? "border-selection-border bg-selection"
                  : "bevel-soft border-border bg-card hover:bg-selection hover:border-selection-border",
              )}
            >
              <div className="flex items-center gap-2">
                <Icon className="size-4 text-foreground" />
                <span className="rounded-[var(--radius-xs)] border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] text-link">
                  {subject.code}
                </span>
              </div>
              <p className="text-[14px] font-medium tracking-[-0.1px]">
                {subject.title}
              </p>
              <p className="line-clamp-2 text-[12px] leading-4 text-muted-foreground">
                {subject.description}
              </p>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function SubjectDetail({
  semester,
  subject,
  onOpenCollection,
}: {
  semester: Semester
  subject: Subject
  onOpenCollection: (collectionId: string) => void
}) {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <header className="flex flex-col gap-2">
        <p className="text-xs font-medium uppercase tracking-[0.1px] text-muted-foreground">
          {semester.shortLabel} · {subject.code}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-[22px] font-semibold leading-7 tracking-[-0.3px]">
            {subject.title}
          </h1>
          <span className="rounded-[var(--radius-xs)] border border-border bg-muted px-2 py-[3px] font-mono text-[12px] text-link">
            {countSubjectPages(subject)} pages
          </span>
        </div>
        <p className="max-w-2xl text-[14px] leading-5 text-muted-foreground">
          {subject.description}
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2">
        {subject.collections.map((collection) => (
          <CollectionCard
            key={collection.id}
            collection={collection}
            onOpen={() => onOpenCollection(collection.id)}
          />
        ))}
      </div>
    </div>
  )
}

function CollectionCard({
  collection,
  onOpen,
}: {
  collection: Collection
  onOpen: () => void
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="bevel-soft flex flex-col gap-3 rounded-[var(--radius-xl)] border border-border bg-card px-5 py-[18px] text-left transition-colors hover:border-selection-border hover:bg-selection"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BookOpen className="size-4" />
          <p className="text-[15px] font-semibold tracking-[-0.1px]">
            {collection.label}
          </p>
        </div>
        <span
          className={cn(
            "rounded-[var(--radius-xs)] border px-2 py-[3px] text-[12px] font-medium",
            examTone[collection.examKind] ?? examTone.midterm,
          )}
        >
          {collection.examLabel}
        </span>
      </div>
      <p className="text-[12px] leading-4 text-muted-foreground">
        {collection.description}
      </p>
      <p className="font-mono text-[12px] text-link">
        {collection.chapterIds.length} pages
      </p>
    </button>
  )
}
