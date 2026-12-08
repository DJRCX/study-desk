import { useMemo, useState } from "react"
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Home,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Sun,
  X,
} from "lucide-react"
import {
  catalog,
  locateChapter,
  type Semester,
  type Subject,
} from "@/content/catalog"
import { chapters, type Chapter } from "@/content/chapters"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"

export type HubView =
  | { kind: "home" }
  | { kind: "semester"; semesterId: string }
  | { kind: "subject"; semesterId: string; subjectId: string }

type Props = {
  activeChapterId: string | null
  hubView: HubView
  onOpenHome: () => void
  onOpenSemester: (semesterId: string) => void
  onOpenSubject: (semesterId: string, subjectId: string) => void
  onSelectChapter: (chapter: Chapter) => void
  mobileOpen: boolean
  onMobileOpenChange: (open: boolean) => void
  collapsed: boolean
  onCollapsedChange: (collapsed: boolean) => void
  theme: "light" | "dark"
  onToggleTheme: () => void
  searchQuery: string
  onSearchQueryChange: (value: string) => void
}

function chapterSubtitle(chapter: Chapter) {
  if (chapter.label === chapter.title) return null
  return chapter.title
    .replace(/^(Chapter|Part) \d+ — /, "")
    .replace(/^\d+\.\s*/, "")
}

export function AppSidebar({
  activeChapterId,
  hubView,
  onOpenHome,
  onOpenSemester,
  onOpenSubject,
  onSelectChapter,
  mobileOpen,
  onMobileOpenChange,
  collapsed,
  onCollapsedChange,
  theme,
  onToggleTheme,
  searchQuery,
  onSearchQueryChange,
}: Props) {
  const location = activeChapterId ? locateChapter(activeChapterId) : null

  const [openSemesters, setOpenSemesters] = useState<Record<string, boolean>>(
    () => Object.fromEntries(catalog.map((s) => [s.id, true])),
  )
  const [openSubjects, setOpenSubjects] = useState<Record<string, boolean>>(
    () => {
      const initial: Record<string, boolean> = {}
      for (const semester of catalog) {
        for (const subject of semester.subjects) {
          initial[`${semester.id}/${subject.id}`] = subject.id === "sta-101"
        }
      }
      return initial
    },
  )

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return null
    return chapters.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q),
    )
  }, [searchQuery])

  function toggleSemester(id: string) {
    setOpenSemesters((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  function toggleSubject(semesterId: string, subjectId: string) {
    const key = `${semesterId}/${subjectId}`
    setOpenSubjects((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const nav = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-3 pb-2 pt-3">
        <button
          type="button"
          onClick={() => {
            onOpenHome()
            onMobileOpenChange(false)
          }}
          className="flex items-center gap-2 rounded-[var(--radius-md)] px-1 py-0.5 text-left hover:bg-control"
          aria-label="Go home"
        >
          <div className="flex size-[18px] items-center justify-center">
            <BookOpen className="size-4" />
          </div>
        </button>
        <Button
          variant="ghost"
          size="icon"
          className="hidden size-8 shrink-0 md:inline-flex"
          aria-label="Collapse sidebar"
          onClick={() => onCollapsedChange(true)}
        >
          <PanelLeftClose className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="size-8 shrink-0 md:hidden"
          aria-label="Close menu"
          onClick={() => onMobileOpenChange(false)}
        >
          <X className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="ml-auto size-8"
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          onClick={onToggleTheme}
        >
          {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </Button>
      </div>

      <div className="px-3 pb-3">
        <button
          type="button"
          onClick={() => {
            onOpenHome()
            onMobileOpenChange(false)
          }}
          className={cn(
            "bevel-control flex h-[38px] w-full items-center justify-center gap-2 rounded-[var(--radius-lg)] border border-[#dedede] bg-control text-[13px] font-medium dark:border-border",
            hubView.kind === "home" && !activeChapterId && "ring-1 ring-ring/30",
          )}
        >
          <Home className="size-4" />
          Study desk
        </button>
      </div>

      <div className="px-3 pb-2">
        <label className="relative block">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            placeholder="Search pages…"
            className="h-9 w-full rounded-[var(--radius-md)] border border-border bg-input pr-3 pl-9 text-[13px] outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </label>
      </div>

      <ScrollArea className="flex-1 px-2 pb-3">
        {filtered ? (
          <nav className="flex flex-col gap-0.5" aria-label="Search results">
            <p className="px-3 py-2 text-[12px] font-medium tracking-[0.1px] text-muted-foreground">
              RESULTS · {filtered.length}
            </p>
            {filtered.map((chapter) => (
              <ChapterButton
                key={chapter.id}
                chapter={chapter}
                active={chapter.id === activeChapterId}
                onSelect={() => {
                  onSelectChapter(chapter)
                  onMobileOpenChange(false)
                }}
              />
            ))}
          </nav>
        ) : (
          <nav className="flex flex-col gap-1" aria-label="Semesters">
            {catalog.map((semester) => (
              <SemesterBranch
                key={semester.id}
                semester={semester}
                open={openSemesters[semester.id] !== false}
                onToggle={() => toggleSemester(semester.id)}
                onOpenSemester={() => {
                  onOpenSemester(semester.id)
                  onMobileOpenChange(false)
                }}
                openSubjects={openSubjects}
                onToggleSubject={toggleSubject}
                onOpenSubject={(subjectId) => {
                  onOpenSubject(semester.id, subjectId)
                  onMobileOpenChange(false)
                }}
                activeChapterId={activeChapterId}
                hubView={hubView}
                locationSemesterId={location?.semester.id}
                locationSubjectId={location?.subject.id}
                onSelectChapter={(chapter) => {
                  onSelectChapter(chapter)
                  onMobileOpenChange(false)
                }}
              />
            ))}
          </nav>
        )}
      </ScrollArea>
    </div>
  )

  return (
    <>
      <aside
        className={cn(
          "hidden h-full shrink-0 overflow-hidden bg-shell text-sidebar-foreground transition-[width] duration-200 ease-out md:flex md:flex-col",
          collapsed ? "w-0" : "w-[252px]",
        )}
        aria-hidden={collapsed}
      >
        <div className="h-full w-[252px]">{nav}</div>
      </aside>

      {collapsed && (
        <div className="hidden shrink-0 items-start bg-shell p-2 md:flex">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Expand sidebar"
            onClick={() => onCollapsedChange(false)}
          >
            <PanelLeftOpen />
          </Button>
        </div>
      )}

      <div className="flex items-center gap-2 border-b border-border px-3 py-2 md:hidden">
        <Button
          variant="ghost"
          size="icon"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => onMobileOpenChange(!mobileOpen)}
        >
          {mobileOpen ? <X /> : <Menu />}
        </Button>
        <span className="text-sm font-medium">Study Notes</span>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/40"
            aria-label="Close menu overlay"
            onClick={() => onMobileOpenChange(false)}
          />
          <aside className="absolute inset-y-0 left-0 z-50 w-[252px] border-r border-sidebar-border bg-shell text-sidebar-foreground shadow-lg">
            {nav}
          </aside>
        </div>
      )}
    </>
  )
}

function SemesterBranch({
  semester,
  open,
  onToggle,
  onOpenSemester,
  openSubjects,
  onToggleSubject,
  onOpenSubject,
  activeChapterId,
  hubView,
  locationSemesterId,
  locationSubjectId,
  onSelectChapter,
}: {
  semester: Semester
  open: boolean
  onToggle: () => void
  onOpenSemester: () => void
  openSubjects: Record<string, boolean>
  onToggleSubject: (semesterId: string, subjectId: string) => void
  onOpenSubject: (subjectId: string) => void
  activeChapterId: string | null
  hubView: HubView
  locationSemesterId?: string
  locationSubjectId?: string
  onSelectChapter: (chapter: Chapter) => void
}) {
  const semesterActive =
    hubView.kind === "semester" && hubView.semesterId === semester.id

  return (
    <div className="flex flex-col gap-0.5">
      <div className="flex items-center gap-0.5">
        <button
          type="button"
          className="rounded-[var(--radius-md)] p-1.5 text-muted-foreground hover:bg-control hover:text-foreground"
          aria-label={open ? "Collapse semester" : "Expand semester"}
          onClick={onToggle}
        >
          {open ? (
            <ChevronDown className="size-3.5" />
          ) : (
            <ChevronRight className="size-3.5" />
          )}
        </button>
        <button
          type="button"
          onClick={onOpenSemester}
          className={cn(
            "flex min-w-0 flex-1 items-center gap-2 rounded-[var(--radius-md)] px-2 py-2 text-left text-[13px]",
            semesterActive
              ? "bg-control font-medium bevel-soft"
              : "text-muted-foreground hover:bg-control/70 hover:text-foreground",
          )}
        >
          <GraduationCap className="size-3.5 shrink-0" />
          <span className="truncate">{semester.label}</span>
        </button>
      </div>

      {open &&
        semester.subjects.map((subject) => (
          <SubjectBranch
            key={subject.id}
            semesterId={semester.id}
            subject={subject}
            open={
              openSubjects[`${semester.id}/${subject.id}`] ||
              locationSubjectId === subject.id
            }
            onToggle={() => onToggleSubject(semester.id, subject.id)}
            onOpenSubject={() => onOpenSubject(subject.id)}
            activeChapterId={activeChapterId}
            hubActive={
              hubView.kind === "subject" &&
              hubView.semesterId === semester.id &&
              hubView.subjectId === subject.id
            }
            forceOpen={
              locationSemesterId === semester.id &&
              locationSubjectId === subject.id
            }
            onSelectChapter={onSelectChapter}
          />
        ))}
    </div>
  )
}

function SubjectBranch({
  subject,
  open,
  onToggle,
  onOpenSubject,
  activeChapterId,
  hubActive,
  forceOpen,
  onSelectChapter,
}: {
  semesterId: string
  subject: Subject
  open: boolean
  onToggle: () => void
  onOpenSubject: () => void
  activeChapterId: string | null
  hubActive: boolean
  forceOpen: boolean
  onSelectChapter: (chapter: Chapter) => void
}) {
  const expanded = open || forceOpen

  return (
    <div className="ml-3 flex flex-col gap-0.5 border-l border-border pl-2">
      <div className="flex items-center gap-0.5">
        <button
          type="button"
          className="rounded-[var(--radius-md)] p-1.5 text-muted-foreground hover:bg-control hover:text-foreground"
          aria-label={expanded ? "Collapse subject" : "Expand subject"}
          onClick={onToggle}
        >
          {expanded ? (
            <ChevronDown className="size-3.5" />
          ) : (
            <ChevronRight className="size-3.5" />
          )}
        </button>
        <button
          type="button"
          onClick={onOpenSubject}
          className={cn(
            "flex min-w-0 flex-1 flex-col rounded-[var(--radius-md)] px-2 py-1.5 text-left",
            hubActive
              ? "bg-control font-medium bevel-soft"
              : "hover:bg-control/70",
          )}
        >
          <span className="truncate text-[13px]">{subject.title}</span>
          <span className="truncate font-mono text-[11px] text-link">
            {subject.code}
          </span>
        </button>
      </div>

      {expanded &&
        subject.collections.map((collection) => (
          <div key={collection.id} className="mt-1 flex flex-col gap-0.5">
            <p className="px-2 pb-1 text-[11px] font-medium tracking-[0.1px] text-muted-foreground uppercase">
              {collection.label}
              <span className="ml-1 normal-case tracking-normal text-muted-foreground/80">
                · {collection.examLabel}
              </span>
            </p>
            {collection.chapterIds.map((id) => {
              const chapter = chapters.find((c) => c.id === id)
              if (!chapter) return null
              return (
                <ChapterButton
                  key={id}
                  chapter={chapter}
                  active={chapter.id === activeChapterId}
                  onSelect={() => onSelectChapter(chapter)}
                  dense
                />
              )
            })}
          </div>
        ))}
    </div>
  )
}

function ChapterButton({
  chapter,
  active,
  onSelect,
  dense,
}: {
  chapter: Chapter
  active: boolean
  onSelect: () => void
  dense?: boolean
}) {
  const subtitle = chapterSubtitle(chapter)
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "w-full rounded-[var(--radius-md)] text-left transition-colors",
        dense ? "px-2.5 py-1.5" : "px-3 py-2",
        active
          ? "border border-[#dedede] bg-control font-medium bevel-soft dark:border-border"
          : "text-muted-foreground hover:bg-control/70 hover:text-foreground",
      )}
    >
      <span className="block truncate text-[13px] leading-[18px]">
        {chapter.label}
      </span>
      {!dense && subtitle && (
        <span className="mt-0.5 block truncate text-[12px] text-muted-foreground">
          {subtitle}
        </span>
      )}
    </button>
  )
}
