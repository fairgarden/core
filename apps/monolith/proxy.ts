import { createLocaleProxy } from '@fairgarden/indicators/proxy'
import { indicators as delivery } from '@fairgarden/delivery/lib/indicators'
import { indicators as id } from '@fairgarden/id/lib/indicators'
import { indicators as meetings } from '@fairgarden/meetings/lib/indicators'
import { indicators as members } from '@fairgarden/members/lib/indicators'
import { indicators as procedure } from '@fairgarden/procedure/lib/indicators'

// A deployment has one proxy, so locale detection for every mounted app runs
// here, at each app's root. An app's own proxy.ts is not mounted.
export const proxy = createLocaleProxy({ '/id': id, '/members': members, '/procedure': procedure, '/delivery': delivery, '/meetings': meetings })

// Written out rather than taken from `proxy.matcher`: Next reads this from
// the source at build time. id, members, procedure, delivery and meetings serve
// many tenants, and on a preview an app's root names none — a visitor sent to
// /id/fr would land on a tenant called `fr` — so the proxy stays off preview
// hosts there: the value
// is their `indicators.config.tenant.previewPattern`. (Built for one tenant,
// FG_TENANT, every host is that tenant's; nothing is lost but negotiating on
// a preview.) An app without a tenant segment would be listed plainly.
// Written out in each, as Next reads only literal values here.
export const config = {
  matcher: [
    {
      source: '/id',
      missing: [{ type: 'host', value: '(?:(?:localhost|[a-z0-9-]+\\.localhost|127\\.0\\.0\\.1|\\[|[a-z0-9-]+\\.vercel\\.app)\\.?)' }],
    },
    {
      source: '/members',
      missing: [{ type: 'host', value: '(?:(?:localhost|[a-z0-9-]+\\.localhost|127\\.0\\.0\\.1|\\[|[a-z0-9-]+\\.vercel\\.app)\\.?)' }],
    },
    {
      source: '/procedure',
      missing: [{ type: 'host', value: '(?:(?:localhost|[a-z0-9-]+\\.localhost|127\\.0\\.0\\.1|\\[|[a-z0-9-]+\\.vercel\\.app)\\.?)' }],
    },
    {
      source: '/delivery',
      missing: [{ type: 'host', value: '(?:(?:localhost|[a-z0-9-]+\\.localhost|127\\.0\\.0\\.1|\\[|[a-z0-9-]+\\.vercel\\.app)\\.?)' }],
    },
    {
      source: '/meetings',
      missing: [{ type: 'host', value: '(?:(?:localhost|[a-z0-9-]+\\.localhost|127\\.0\\.0\\.1|\\[|[a-z0-9-]+\\.vercel\\.app)\\.?)' }],
    },
  ],
}
