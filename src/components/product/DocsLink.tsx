import TrackedLink from '@/components/analytics/TrackedLink'
import { API_DOCS_URL } from '@/lib/config'

/** The one link to the published API docs. Fires 'Docs Link Clicked'. */
export default function DocsLink({ location, children = 'Read the API docs', path = '' }: { location: string; children?: string; path?: string }) {
  return (
    <TrackedLink href={`${API_DOCS_URL}${path}`} className="fg-arrow-link" event="Docs Link Clicked" eventProps={{ location }} rel="noopener">
      {children} <span aria-hidden="true">↗</span>
    </TrackedLink>
  )
}
