# FairGarden Development

<!-- fg:version -->

Version **26.12.01-alpha.11**

<!-- /fg:version -->

<!-- fg:modules -->

| Module | Version | Pinned at | Path |
| --- | --- | --- | --- |
| [`@fairgarden/delivery`](https://github.com/fairgarden/delivery)<br>Sends what an organization's services have for its members: by email, by post or in person | 0.1.0-alpha.2 | [57bfda9](https://github.com/fairgarden/delivery/commit/57bfda914c4530143e58bc6ee62389daa3c24ce2) — unreleased, after v0.1.0-alpha.1 | `apps/delivery` |
| [`@fairgarden/id`](https://github.com/fairgarden/id) | 0.1.0-alpha.8 | [9572e84](https://github.com/fairgarden/id/commit/9572e8442dfc549b02291ed238cb500c4c4c5b2c) — unreleased, after v0.1.0-alpha.7 | `apps/id` |
| [`@fairgarden/meetings`](https://github.com/fairgarden/meetings)<br>Plans an organization’s meetings, holds them, and keeps the minutes | 0.1.0-alpha.0 | [126506e](https://github.com/fairgarden/meetings/commit/126506e3044bcb379e5d841dfc796fe202456d70) — untagged | `apps/meetings` |
| [`@fairgarden/members`](https://github.com/fairgarden/members) | 0.1.0-alpha.8 | [3e56309](https://github.com/fairgarden/members/commit/3e563091ffcf68fdc4c02e753b6cbfdd4ef3fc6a) — unreleased, after v0.1.0-alpha.7 | `apps/members` |
| [`@fairgarden/procedure`](https://github.com/fairgarden/procedure)<br>An organization's bylaws, and its policies and procedures: drafted as what people do, decided by rules anyone can read, run as Open Policy Agent policy | 0.1.0-alpha.11 | [e6c964f](https://github.com/fairgarden/procedure/commit/e6c964f326aa9279930865f5190b6b9c33dae93d) — unreleased, after v0.1.0-alpha.10 | `apps/procedure` |
| [`@fairgarden/certification`](https://github.com/fairgarden/certification)<br>Browser tests across a distribution's modules, as a monolith or each on its own, and the checks an app passes to be certified for FairGarden | 0.1.0-alpha.6 | [b12aa59](https://github.com/fairgarden/certification/commit/b12aa594bfe2b6dcad95f707134e51503cbb1edf) — unreleased, after v0.1.0-alpha.5 | `packages/certification` |
| [`@fairgarden/design`](https://github.com/fairgarden/design)<br>FairGarden Design System | 0.1.0-alpha.14 | [v0.1.0-alpha.14](https://github.com/fairgarden/design/tree/v0.1.0-alpha.14) | `packages/design` |
| [`@fairgarden/distribution`](https://github.com/fairgarden/distribution)<br>Compose versioned modules into a distribution, and extend one distribution from another | 0.1.0-alpha.15 | [v0.1.0-alpha.15](https://github.com/fairgarden/distribution/tree/v0.1.0-alpha.15) | `packages/distribution` |
| [`@fairgarden/indicators`](https://github.com/fairgarden/indicators)<br>Put locale, preferences and flags into the path, so every variant of a Next.js page is a static cache key | 0.1.0-alpha.3 | [v0.1.0-alpha.3](https://github.com/fairgarden/indicators/tree/v0.1.0-alpha.3) | `packages/indicators` |
| [`@fairgarden/localization`](https://github.com/fairgarden/localization)<br>Fluent translations for React: compiled at build time, typed from the source locale, formatted on the server | 0.1.0-alpha.3 | [v0.1.0-alpha.3](https://github.com/fairgarden/localization/tree/v0.1.0-alpha.3) | `packages/localization` |
| [`@fairgarden/monolith`](https://github.com/fairgarden/monolith)<br>Compose several Next.js apps into a single deployable monolith | 0.1.0-alpha.1 | [v0.1.0-alpha.1](https://github.com/fairgarden/monolith/tree/v0.1.0-alpha.1) | `packages/monolith` |
| [`@fairgarden/policy`](https://github.com/fairgarden/policy)<br>An organization's policy as Open Policy Agent bundles: built in layers from the repository, run in process, disclosed to members, every decision recorded | 0.1.0-alpha.8 | [v0.1.0-alpha.8](https://github.com/fairgarden/policy/tree/v0.1.0-alpha.8) | `packages/policy` |

A module pinned at a commit rather than a tag is being shipped ahead of
its last release, so its stated version is not what is deployed.

<!-- /fg:modules -->

This monorepo contains all the necessary packages to run the core of `FairGarden`.

## Dependencies

- [Node.js](https://nodejs.org/en/) - JavaScript runtime
- [pnpm](https://pnpm.io/) - Package manager
- [TurboRepo](https://turborepo.dev/) - Monorepo manager (installed by pnpm)

## Development

You should be able to develop on any machine with Node.js and `pnpm` installed (see [Dependencies](#dependencies)).

### Installing Dependencies

```bash
pnpm install
```

### Running and Building

Every app is served from one Next.js app, the monolith in `apps/monolith`, at
<http://localhost:3000>: id at `/id`, members at `/members`, procedure at
`/procedure`.

```bash
pnpm dev     # the monolith in dev mode
pnpm build   # the monolith, as it is deployed
```

Or each app on its own, as a deployment without the monolith runs them: id at
<http://localhost:3010>, members at <http://localhost:3020> and procedure at
<http://localhost:3040>.

```bash
pnpm modular:dev
pnpm modular:build
```

Each app's `.env.development` points it at the others on their own ports;
`apps/monolith/.env.development` says the same for one origin. Both share the
apps' embedded databases, so switching between them keeps your accounts.

Neither builds the documentation sites. They have commands of their own, each
site on its own port (3030–3038):

```bash
pnpm docs:dev
pnpm docs:build
```

What the site is called, and the logos the apps show, are in [`brand`](brand),
however they are deployed. They ship with the build.

The monolith compiles each app from its source, so `pnpm build` builds the
libraries every app uses but none of the apps on their own. turbo tracks that
with a `build:libs` task: a library's is its build, and an app's is only its
libraries' (see `turbo.json`). A new app mounted in the monolith needs its own
`<package>#build:libs` entry like the others.

Before building, both check that the deployment has everything its apps need
set, and on Vercel refuse to go on without it, naming each variable and what it
is for. `pnpm dist env setup` adds them to the Vercel project through its CLI —
one project for the monolith, or one per app built with `modular:build` —
generating the secrets, and asking only for what it cannot know, such as the
SMTP server. `pnpm dist env rotate` rotates those secrets with no downtime, and
`pnpm dist env workflow` writes a workflow that does it every month.

Both builds then migrate the databases of what they built, with
`fg-dist migrate`: the monolith's every app it mounts, each app alone its own.
On Vercel that happens in a production build, and in a preview build only once
`FG_MIGRATE=build` is set for Preview — which is right when each preview has a
database of its own. Anywhere else it takes `FG_MIGRATE=build` too, so a local
`pnpm build` leaves your databases alone.

Each app's `vercel.json` has the commands for a Vercel project whose Root
Directory is that app: `apps/monolith` for the monolith, or `apps/id` and
`apps/members` for a project each. They install from this root, so an app gets
this repository's modules and policies rather than its own lockfile's.

### Testing

```bash
pnpm test                   # each module's unit tests
pnpm test:e2e               # each app's browser tests, then those across them
pnpm certify distribution   # only those across them: every app together, as a
                            # monolith and each on its own
```

Each app's own browser tests use stand-ins for the others.
[`packages/certification`](packages/certification) starts the real ones, built
for production, and tests what crosses from one to another: one sign-in for
every service, claims members keeps reaching a third, signing out of all of them.

It also certifies an app somebody else made, before it is added here:

```bash
pnpm certify app apps/events
```

Its [readme](packages/certification/Readme.md) has what an app has to meet, and
its docs how an app says what to check.

### Linting

```bash
pnpm lint
```

## Versioning

It is distributed using calendar versions — the year, the month and which release of that month — with each package being versioned independently using semantic versioning.

For example, the `@fairgarden/core` package may be at version `26.09.01` (the first release of September 2026), while the `@fairgarden/design` package may be at version `1.2.3`. This gives you the best of both worlds, descriptive versioning for each package, but a more user friendly version for end users.

## Monorepo

This is a monorepo for distribution and development purposes only. Each package is published to npm as a separate package and maintained at its' individual repo.

<!-- fg:releasing -->

## Releasing

The version is the month it is released in and which release of the month it
is: `26.09.01` is September 2026's first, and `26.09.01-alpha.0` that release's
first alpha. The version in `package.json` is always the next one, and its
release notes are the top section of `CHANGELOG.md` — the modules bumped since
the last release, linked to their own notes, and any change to policy.

1. **Publish it.** Run the *Publish* workflow from the Actions tab. It refuses a
   version already on npm, or one from a month that is over. Once it is out,
   open pull requests are held — their changelog check fails — so nothing is
   noted under a version that has already shipped.
2. **Start the next version.** `pnpm next-version` moves the version to the next
   alpha, or to the month's first release once the month has turned, and starts
   its section of the changelog. `--id beta` or `--stable` takes the release
   through its stages instead. Commit it on a branch and open a pull request;
   merging it lifts the hold.

A held pull request goes on once it is brought up to date with main and, if it
added a line, that line is moved into the new version's section.

Every push to main publishes `@fairgarden/core@canary`, with the commit each module is
pinned at. A canary is not a release and carries no promise.

<!-- /fg:releasing -->
