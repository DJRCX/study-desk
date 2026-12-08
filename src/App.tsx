import { useEffect, useMemo, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, PanelLeft } from "lucide-react"
import { AppSidebar, type HubView } from "@/components/AppSidebar"
import { HomeHub } from "@/components/HomeHub"
import { MarkdownView } from "@/components/MarkdownView"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  chaptersForCollection,
  getSemester,
  getSubject,
  locateChapter,
} from "@/content/catalog"
import { chapters, type Chapter } from "@/content/chapters"
import {
  applyTheme,
  persistTheme,
  resolveTheme,
  type Theme,
} from "@/lib/theme"
import { cn } from "@/lib/utils"

const SIDEBAR_KEY = "stats-notes-sidebar-collapsed"

type Route =
  | { kind: "home" }
  | { kind: "semester"; semesterId: string }
  | { kind: "subject"; semesterId: string; subjectId: string }
  | { kind: "chapter"; chapterId: string }

function parseHash(): Route {
  const raw = window.location.hash.replace(/^#/, "").trim()
  if (!raw || raw === "home") return { kind: "home" }

  const chapter = chapters.find((c) => c.id === raw)
  if (chapter) return { kind: "chapter", chapterId: chapter.id }

  const parts = raw.split("/").filter(Boolean)
  if (parts.length === 1 && getSemester(parts[0])) {
    return { kind: "semester", semesterId: parts[0] }
  }
  if (parts.length === 2 && getSubject(parts[0], parts[1])) {
    return { kind: "subject", semesterId: parts[0], subjectId: parts[1] }
  }
  if (parts.length === 3) {
    const [semesterId, subjectId, chapterId] = parts
    if (
      getSubject(semesterId, subjectId) &&
      chapters.some((c) => c.id === chapterId)
    ) {
      return { kind: "chapter", chapterId }
    }
  }
  return { kind: "home" }
}

function hashForRoute(route: Route): string {
  if (route.kind === "home") return "#home"
  if (route.kind === "semester") return `#${route.semesterId}`
  if (route.kind === "subject") return `#${route.semesterId}/${route.subjectId}`
  const loc = locateChapter(route.chapterId)
  if (loc) {
    return `#${loc.semester.id}/${loc.subject.id}/${route.chapterId}`
  }
  return `#${route.chapterId}`
}

function readSidebarCollapsed(): boolean {
  try {
    return window.localStorage.getItem(SIDEBAR_KEY) === "1"
  } catch {
    return false
  }
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => parseHash())
  const [mobileOpen, setMobileOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(readSidebarCollapsed)
  const [theme, setTheme] = useState<Theme>(() => resolveTheme())
  const [searchQuery, setSearchQuery] = useState("")
  const contentRef = useRef<HTMLElement>(null)

  const activeChapter =
    route.kind === "chapter"
      ? (chapters.find((c) => c.id === route.chapterId) ?? null)
      : null

  const location = activeChapter ? locateChapter(activeChapter.id) : null

  const siblings = useMemo(() => {
    if (!location) return []
    return location.siblings
  }, [location])

  const index = location?.index ?? -1
  const prev = index > 0 ? siblings[index - 1] : null
  const next = index >= 0 && index < siblings.length - 1 ? siblings[index + 1] : null

  const hubView: HubView =
    route.kind === "semester" || route.kind === "subject"
      ? route
      : location
        ? {
            kind: "subject",
            semesterId: location.semester.id,
            subjectId: location.subject.id,
          }
        : { kind: "home" }

  function navigate(nextRoute: Route) {
    setRoute(nextRoute)
    window.history.replaceState(null, "", hashForRoute(nextRoute))
    contentRef.current?.scrollTo({ top: 0 })
  }

  function selectChapter(chapter: Chapter) {
    navigate({ kind: "chapter", chapterId: chapter.id })
  }

  function openHome() {
    navigate({ kind: "home" })
  }

  function openSemester(semesterId: string) {
    navigate({ kind: "semester", semesterId })
  }

  function openSubject(semesterId: string, subjectId: string) {
    navigate({ kind: "subject", semesterId, subjectId })
  }

  function openCollection(
    semesterId: string,
    subjectId: string,
    collectionId: string,
  ) {
    const pages = chaptersForCollection(semesterId, subjectId, collectionId)
    if (pages[0]) selectChapter(pages[0])
  }

  function updateCollapsed(nextCollapsed: boolean) {
    setCollapsed(nextCollapsed)
    try {
      window.localStorage.setItem(SIDEBAR_KEY, nextCollapsed ? "1" : "0")
    } catch {
      // ignore
    }
  }

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark"
    setTheme(next)
    applyTheme(next)
    persistTheme(next)
  }

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  useEffect(() => {
    const onHash = () => setRoute(parseHash())
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)")
    const onChange = () => {
      try {
        if (window.localStorage.getItem("stats-notes-theme") == null) {
          const next = resolveTheme(null)
          setTheme(next)
          applyTheme(next)
        }
      } catch {
        // ignore
      }
    }
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [])

  const headerMeta = (() => {
    if (route.kind === "home") {
      return { eyebrow: "Study desk", title: "All semesters" }
    }
    if (route.kind === "semester") {
      const semester = getSemester(route.semesterId)
      return {
        eyebrow: "Semester",
        title: semester?.label ?? "Semester",
      }
    }
    if (route.kind === "subject") {
      const subject = getSubject(route.semesterId, route.subjectId)
      return {
        eyebrow: subject?.code ?? "Subject",
        title: subject?.title ?? "Subject",
      }
    }
    if (location) {
      return {
        eyebrow: `${location.semester.shortLabel} · ${location.subject.code} · ${location.collection.examLabel}`,
        title: activeChapter?.title ?? "",
      }
    }
    return {
      eyebrow: activeChapter?.label ?? "",
      title: activeChapter?.title ?? "",
    }
  })()

  return (
    <div className="flex h-full flex-col bg-shell p-0 md:flex-row md:p-2.5">
      <AppSidebar
        activeChapterId={activeChapter?.id ?? null}
        hubView={hubView}
        onOpenHome={openHome}
        onOpenSemester={openSemester}
        onOpenSubject={openSubject}
        onSelectChapter={selectChapter}
        mobileOpen={mobileOpen}
        onMobileOpenChange={setMobileOpen}
        collapsed={collapsed}
        onCollapsedChange={updateCollapsed}
        theme={theme}
        onToggleTheme={toggleTheme}
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
      />

      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-none border-0 border-border bg-canvas md:rounded-[var(--radius-2xl)] md:border">
        <header className="sticky top-0 z-10 border-b border-border bg-canvas/90 backdrop-blur">
          <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-7">
            <div className="flex min-w-0 items-center gap-2">
              {collapsed && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="hidden shrink-0 md:inline-flex"
                  aria-label="Expand sidebar"
                  onClick={() => updateCollapsed(false)}
                >
                  <PanelLeft />
                </Button>
              )}
              <div className="min-w-0">
                <p className="truncate text-[12px] font-medium tracking-[0.1px] text-muted-foreground uppercase">
                  {headerMeta.eyebrow}
                </p>
                <h1 className="truncate text-[15px] font-semibold tracking-[-0.1px] sm:text-[20px] sm:leading-[26px] sm:tracking-[-0.3px]">
                  {headerMeta.title}
                </h1>
              </div>
            </div>
            {activeChapter && (
              <div className="flex shrink-0 items-center gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  className="hidden sm:inline-flex"
                  disabled={!prev}
                  onClick={() => prev && selectChapter(prev)}
                >
                  <ChevronLeft />
                  Prev
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="hidden sm:inline-flex"
                  disabled={!next}
                  onClick={() => next && selectChapter(next)}
                >
                  Next
                  <ChevronRight />
                </Button>
              </div>
            )}
          </div>
        </header>

        <main
          ref={contentRef}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
        >
          {activeChapter ? (
            <article className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-7 sm:py-10">
              {location && (
                <div className="mb-6 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => openSemester(location.semester.id)}
                    className="rounded-[var(--radius-xs)] border border-border bg-muted px-2 py-1 text-[12px] text-muted-foreground hover:text-foreground"
                  >
                    {location.semester.label}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openSubject(location.semester.id, location.subject.id)
                    }
                    className="rounded-[var(--radius-xs)] border border-border bg-muted px-2 py-1 text-[12px] text-muted-foreground hover:text-foreground"
                  >
                    {location.subject.code}
                  </button>
                  <span className="rounded-[var(--radius-xs)] border border-selection-border bg-selection px-2 py-1 text-[12px]">
                    {location.collection.label}
                  </span>
                </div>
              )}

              <MarkdownView key={theme} markdown={activeChapter.markdown} />

              <Separator className="my-10" />

              <div className="flex items-center justify-between gap-3 pb-8">
                <Button
                  variant="outline"
                  className={cn(!prev && "invisible")}
                  disabled={!prev}
                  onClick={() => prev && selectChapter(prev)}
                >
                  <ChevronLeft />
                  {prev?.label}
                </Button>
                <Button
                  variant="outline"
                  className={cn(!next && "invisible")}
                  disabled={!next}
                  onClick={() => next && selectChapter(next)}
                >
                  {next?.label}
                  <ChevronRight />
                </Button>
              </div>
            </article>
          ) : (
            <div className="px-4 py-8 sm:px-7 sm:py-10">
              <HomeHub
                view={
                  route.kind === "semester" || route.kind === "subject"
                    ? route
                    : { kind: "home" }
                }
                onOpenSemester={openSemester}
                onOpenSubject={openSubject}
                onOpenCollection={openCollection}
              />
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
