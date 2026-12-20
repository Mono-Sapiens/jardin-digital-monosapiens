import { FullSlug, joinSegments, pathToRoot } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
import { i18n } from "../i18n"

const PageTitle: QuartzComponent = ({ fileData, cfg, displayClass }: QuartzComponentProps) => {
  const title = cfg?.pageTitle ?? i18n(cfg.locale).propertyDefaults.title
  const url = new URL(`https://${cfg.baseUrl ?? "example.com"}`)
  const baseDir = fileData.slug === "404" ? (url.pathname as FullSlug) : pathToRoot(fileData.slug!)
  const logoPath = joinSegments(baseDir, "static/monosapiens-logo.jpg")

  return (
    <h2 class={classNames(displayClass, "page-title")}>
      <a href={baseDir} class="page-title-link">
        <img src={logoPath} alt={`${title} logo`} class="page-title-logo" width="36" height="36" />
        <span class="page-title-text">{title}</span>
      </a>
    </h2>
  )
}

PageTitle.css = `
.page-title {
  font-size: 1.55rem;
  margin: 0;
  font-family: var(--titleFont);
  min-width: 0;
}

.page-title-link {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  max-width: 100%;
  min-width: 0;
}

.page-title-logo {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  border: 1px solid var(--border-strong, var(--lightgray));
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
  margin: 0;
}

.page-title-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
`

export default (() => PageTitle) satisfies QuartzComponentConstructor
