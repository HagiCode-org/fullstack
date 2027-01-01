import { SwitcherMenu } from "./SwitcherMenu"

// The shape of a link from hagilight-core's resolveHeader().actions and .github. Declared here, not imported, because
// this tier-2 component may not import the package.
export interface BuiltInLink {
  id: string
  label: string
  href: string
  target?: string
  rel?: string
  primary?: boolean
  analytics?: Record<string, string | undefined>
}
import { ThemeToggle } from "./ThemeToggle"
import type { SwitcherItem } from "./types"

interface SiteHeaderProps {
  siteName: string
  homeHref: string
  courseLabel: string
  courses: SwitcherItem[]
  languageLabel: string
  languages: SwitcherItem[]
  themeLabel: string
  // The glossary link beside the site name. `glossaryCurrent` marks it on the glossary page itself.
  glossaryLabel: string
  glossaryHref: string
  glossaryCurrent?: boolean
  // The built-in HagiCode links (download, product docs, GitHub), resolved by hagilight-core.
  builtIns?: readonly BuiltInLink[]
}

// The workbench's top bar: the site link on the left, the two switchers and the theme toggle on the right. On a phone the toggle
// joins the site link on the first row, because the switchers already fill the second; from sm it sits at the end of the switchers' row. From lg it is a 48px bar that
// stays at the top while the panes below scroll. It is a header with a link, not a heading, so each page keeps one h1.
export function SiteHeader({ siteName, homeHref, courseLabel, courses, languageLabel, languages, themeLabel, glossaryLabel, glossaryHref, glossaryCurrent = false, builtIns = [] }: SiteHeaderProps) {
  return (
    <header className="relative z-20 border-b border-border bg-background [view-transition-name:site-header] lg:sticky lg:top-0">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 lg:h-12 lg:py-0">
        <div className="flex min-w-0 items-center gap-4">
          <a href={homeHref} className="text-base font-semibold text-foreground no-underline">
            {siteName}
          </a>
          <a
            href={glossaryHref}
            aria-current={glossaryCurrent ? "page" : undefined}
            className="text-sm text-muted-foreground no-underline hover:text-foreground aria-[current=page]:font-semibold aria-[current=page]:text-foreground"
          >
            {glossaryLabel}
          </a>
        </div>
          {builtIns.length > 0 && (
            <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 max-sm:order-last max-sm:w-full">
              {builtIns.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target={link.target}
                  rel={link.rel}
                  {...link.analytics}
                  className={link.primary
                    ? "whitespace-nowrap rounded-md bg-primary px-2.5 py-1 text-sm font-medium text-primary-foreground no-underline hover:opacity-90"
                    : "whitespace-nowrap text-sm text-muted-foreground no-underline hover:text-foreground"}
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        <ThemeToggle label={themeLabel} className="sm:order-last" />
        <div className="flex shrink-0 items-center gap-1 max-sm:w-full max-sm:justify-between sm:ml-auto sm:gap-3">
          <SwitcherMenu label={courseLabel} items={courses} />
          <SwitcherMenu label={languageLabel} items={languages} />
        </div>
      </div>
    </header>
  )
}
