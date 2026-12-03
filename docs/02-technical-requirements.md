# 02: Technical & Functional Requirements (build guide)

**Version:** 0.1 (draft)
**Date:** 2026-12-03
**Read first:** [01-business-requirements.md](01-business-requirements.md)

---

## 0. How to use this guide

This is a **guide, not a tutorial to copy from**. It tells you *what* to build, *why* it's shaped that way, and *where to learn how*. It deliberately contains no code. Writing the code yourself, with the docs open, is the point.

Every step has the same parts:

- **Goal.** What exists when you're done.
- **Do.** The tasks, in order.
- **Why.** The reasoning. If you disagree with it, raise it; don't skip it quietly.
- **Done when.** A checklist you can verify yourself.
- **Learn.** Official docs and good articles. Read them *before* you start the step.
- **Check yourself.** Questions you should be able to answer without looking. If you can't, re-read the Learn links before moving on.

**Rules of the road**

1. One step = one git branch = one or more small commits. Merge it only when every "Done when" box is ticked.
2. When you're stuck for more than 30 minutes, write down what you tried, then ask. Being stuck is normal; staying stuck silently is not.
3. Use **only fictional data** (BRD section 7, P1). Never paste anything from the real reference app.
4. Labels: **[Decided]** is agreed. **[Proposed]** is the default; challenge it if you have a reason. **[Open]** means ask before building.

---

## 1. The stack

| Concern | Choice | Status | Why |
|---|---|---|---|
| Build tool / dev server | **Vite** | Decided | Fast and simple. It hides little, so you see what's going on |
| Language | **TypeScript** | Decided | Types are the contract between the UI and the (future) backend |
| UI library | **React** | Decided | You already know it |
| Styling | **Tailwind CSS** | Decided | Utility classes. No naming fights. Design values in one place |
| Components | **shadcn/ui** | Decided | Accessible components *copied into your repo*: you own and can read the code |
| Server state | **TanStack Query** | Decided | Caching, loading and error states, refetching, mutations |
| Routing | **React Router** | Proposed | The most common choice, with good docs |
| Forms & validation | **React Hook Form + Zod** | Proposed | shadcn's form guide is built on these. Zod schemas double as types |
| Fake data | **Faker** | Proposed | Realistic *fictional* data (privacy rule P1) |
| Tests | **Vitest + React Testing Library** | Proposed | Vitest shares Vite's config. RTL tests what the user sees |
| Lint / format | **ESLint** (ships with the Vite template) + **Prettier** | Proposed | Catch mistakes early. Stop formatting debates |
| Package manager | **npm** | Proposed | Comes with Node. One less thing to learn |

> ⚠️ Tool versions change. If a command or option here no longer matches the official docs, **trust the docs** and tell your mentor, so we can update this guide.

---

## 2. Architecture in one picture

```
 ┌──────────────────────────────────────────────────────────┐
 │  Pages & components  (React + shadcn/ui + Tailwind)       │  what the user sees
 └───────────────▲──────────────────────────────────────────┘
                 │ call hooks: useBeneficiaries(), useRegisterBeneficiary()
 ┌───────────────┴──────────────────────────────────────────┐
 │  Query hooks  (TanStack Query)                            │  caching, loading/error,
 │  one file per feature: features/<x>/api/queries.ts        │  invalidation
 └───────────────▲──────────────────────────────────────────┘
                 │ call plain async functions: getBeneficiaries(params)
 ┌───────────────┴──────────────────────────────────────────┐
 │  API functions  features/<x>/api/<x>-api.ts               │  "the backend's menu"
 └───────────────▲──────────────────────────────────────────┘
                 │ go through ONE client
 ┌───────────────┴──────────────────────────────────────────┐
 │  API client  lib/api-client.ts                            │  delay, simulated failure,
 │  Release 1: fake (in-memory DB)   Later: real HTTP/fetch  │  auth/centre scoping
 └───────────────▲──────────────────────────────────────────┘
                 │
 ┌───────────────┴──────────────────────────────────────────┐
 │  Mock database  mocks/db.ts + mocks/seed.ts               │  fictional, relational data
 └──────────────────────────────────────────────────────────┘
```

**The key idea:** components never touch data directly. They ask a hook. The hook asks an API function. The API function goes through the client. When the real backend arrives, **only the client and API functions change**. Components and hooks stay the same. That's what "swapping in the backend is a one-layer change" means. [Decided]

**A common confusion to clear up early:** TanStack Query **does not make API calls**. It *manages* the results of calls you make: it caches them, deduplicates them, refetches them and tracks loading and error. The thing that makes the call is your API client. So there are two separate files with two jobs:

- `lib/api-client.ts` makes requests. In Release 1 it fakes them.
- `lib/query-client.ts` creates and configures TanStack Query's `QueryClient` (cache settings, retry rules).

---

## 3. Folder structure

[Decided: feature folders] Code that changes together lives together. Shared, generic pieces go in `components/` and `lib/`.

```
src/
├── app/                      # wiring the app together
│   ├── providers.tsx         # QueryClientProvider, SessionProvider, Router
│   ├── router.tsx            # route table
│   └── layouts/
│       └── dashboard-layout.tsx   # sidebar + header + <Outlet/>
│
├── features/                 # one folder per business area
│   ├── auth/
│   │   ├── components/       # sign-in form
│   │   ├── session-context.tsx   # who is logged in, which centre
│   │   └── require-auth.tsx      # route guard
│   ├── beneficiaries/
│   │   ├── api/
│   │   │   ├── beneficiaries-api.ts   # plain async functions
│   │   │   ├── queries.ts             # useQuery/useMutation hooks
│   │   │   └── query-keys.ts          # query key factory
│   │   ├── components/       # table, form, history dialog, summary cards
│   │   ├── pages/            # beneficiaries-page.tsx, ...
│   │   ├── schemas.ts        # Zod schemas (form validation)
│   │   └── types.ts          # feature-only types (filters, form values)
│   ├── dashboard/
│   ├── complaints/
│   ├── reports/
│   └── settings/
│
├── components/
│   ├── ui/                   # shadcn components (generated; you own them)
│   └── shared/               # your generic pieces: PageHeader, EmptyState, ErrorState
│
├── domain/                   # business types and rules shared by features
│   ├── types.ts              # Beneficiary, Centre, AttendanceRecord, Complaint...
│   ├── options.ts            # enums: gender, employment, education, priority (code + label)
│   └── training-status.ts    # THE one definition of Mobilized/Trained (BR-07)
│
├── lib/                      # framework-level helpers
│   ├── api-client.ts
│   ├── query-client.ts
│   ├── phone.ts              # normalise/validate phone (BR-10)
│   └── utils.ts              # shadcn's cn() helper lives here
│
├── mocks/
│   ├── db.ts                 # in-memory tables + helpers
│   └── seed.ts               # Faker-generated fictional data
│
├── test/                     # test setup and helpers
└── main.tsx
```

**Rules for the structure**

1. A feature may import from `components/`, `lib/` and `domain/`. It **must not** reach into another feature's internals. If two features need the same thing, move it to `domain/` or `components/shared/`.
2. Business rules (BR-xx) live in `domain/` as plain functions, not inside components. That way they can be tested without React and reused by the backend later.
3. Import with the `@/` alias (for example `@/lib/utils`), never with long `../../../` paths. You set this up in Step 0.3.

**Learn:** [Bulletproof React: project structure](https://github.com/alan2207/bulletproof-react/blob/master/docs/project-structure.md). It's the model we're loosely following. Read it, and note where we differ.

---

## 4. Phase 0: Project setup

### Step 0.1: Tools on your machine
- **Do:** Install Node.js (the current **LTS** version), Git and VS Code. In VS Code, add the extensions *ESLint*, *Prettier*, *Tailwind CSS IntelliSense* and *Pretty TypeScript Errors*.
- **Why:** LTS means "long-term support", the stable version. The extensions catch errors as you type.
- **Done when:** checking the versions in a terminal prints a version for Node, npm and Git.
- **Learn:** [Node.js download](https://nodejs.org/en/download) · [Git basics](https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F)

### Step 0.2: Scaffold the app with Vite
- **Do:** Use Vite's "create" command with the **react-ts** template. Create the app in the repo root, or in an `app/` folder (decide with your mentor; the root is simpler). Install dependencies, start the dev server and open it in the browser.
- **Do:** Open every generated file and write one sentence on what each does, in your own notes: `index.html`, `main.tsx`, `App.tsx`, `vite.config.ts`, and the `tsconfig` files.
- **Why:** You'll be changing these files soon. Learn what they are before you change them.
- **Done when:** the starter page runs, and you can explain why `index.html` sits at the project root and not in `public/`.
- **Learn:** [Vite: Getting Started](https://vite.dev/guide/) · [Why Vite](https://vite.dev/guide/why.html)
- **Check yourself:** What's the difference between `npm run dev` and `npm run build`? What ends up in `dist/`?

### Step 0.3: Tailwind CSS + shadcn/ui
- **Do:** Follow the **shadcn/ui Vite installation guide** from start to finish. It also installs Tailwind and sets up the `@/` path alias (in both the TypeScript config and the Vite config). Choose a base colour when asked.
- **Do:** Add a single **Button** component with the shadcn CLI. Render it on the page to prove the setup works.
- **Do:** Open the generated `components/ui/button.tsx` and read it. Notice it's *your* code now, not hidden inside `node_modules`.
- **Why:** shadcn is not a dependency you install. It's a generator that copies component source into your repo. You can read and change every component, which suits a learning project.
- **Design rule:** colours, radius and spacing come from the **theme CSS variables** shadcn creates in your main CSS file. **Never hard-code a colour such as `#1a2b3c` in a component.** If you need a new value, add a variable to the theme first and say why in a comment.
- **Done when:** a styled shadcn Button renders, and importing with `@/components/ui/button` works.
- **Learn:** [shadcn/ui: Vite installation](https://ui.shadcn.com/docs/installation/vite) · [shadcn/ui: Theming](https://ui.shadcn.com/docs/theming) · [Tailwind: utility-first fundamentals](https://tailwindcss.com/docs/styling-with-utility-classes)
- **Check yourself:** Why did the path alias have to go in *two* config files? What does the `cn()` helper in `lib/utils.ts` solve?

### Step 0.4: Linting and formatting
- **Do:** Keep the ESLint config that came with Vite. Add Prettier, and make sure ESLint and Prettier don't fight (use the official "eslint-config-prettier"). Add a `format` script to `package.json`. Turn on format-on-save in VS Code.
- **Done when:** saving a messy file tidies it, and `npm run lint` passes.
- **Learn:** [Prettier: Install](https://prettier.io/docs/install) · [Prettier vs linters](https://prettier.io/docs/comparison)

### Step 0.5: Folders, router and providers
- **Do:** Create the folder skeleton from section 3. Empty folders are fine. Delete the Vite demo content.
- **Do:** Install React Router. Create the route table with these routes: `/sign-in`, `/dashboard`, `/beneficiaries`, `/complaints`, `/reports` and `/settings`, plus a "not found" page. Each page can just be a heading for now.
- **Do:** Build `dashboard-layout.tsx`: a sidebar with the five links (in the order from the discovery notes), a header area and an outlet for the page. Use shadcn's **Sidebar** component, or a simple layout of your own.
- **Do:** Create `app/providers.tsx`, the one place where app-wide providers wrap the app. For now it holds just the router.
- **Why:** The shell gives every later feature somewhere to live. One providers file keeps `main.tsx` clean and makes test setup easy later.
- **Done when:** you can click between all five pages, the active link is highlighted, and an unknown URL shows "not found".
- **Learn:** [React Router: Installation (declarative mode)](https://reactrouter.com/start/declarative/installation) · [React Router: Routing](https://reactrouter.com/start/declarative/routing) · [shadcn/ui: Sidebar](https://ui.shadcn.com/docs/components/sidebar)
- **Check yourself:** What is a "layout route", and why does the sign-in page sit *outside* it?

### Step 0.6: TanStack Query setup
- **Do:** Install TanStack Query **and its Devtools**. Create `lib/query-client.ts` that creates one `QueryClient` with sensible defaults. Suggested: a `staleTime` of about 30 seconds and `retry` of 1, then discuss why. Add the `QueryClientProvider` and the Devtools to `providers.tsx`.
- **Why:** There is one cache for the whole app, created once. Devtools show you what's cached, what's stale and what's fetching. You'll use them constantly.
- **Done when:** the Devtools panel opens in the browser (it's empty for now).
- **Learn:** [TanStack Query: Overview](https://tanstack.com/query/latest/docs/framework/react/overview) · [Quick Start](https://tanstack.com/query/latest/docs/framework/react/quick-start) · [Important Defaults](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults) (**required reading**) · [Devtools](https://tanstack.com/query/latest/docs/framework/react/devtools)
- **Check yourself:** What's the difference between `staleTime` and `gcTime`? Why does TanStack Query refetch when you switch back to the browser tab?

### Step 0.7: Testing setup
- **Do:** Install Vitest, React Testing Library, its `jest-dom` matchers and a browser-like environment (jsdom). Add the test settings to the Vite config. Create `src/test/setup.ts`. Write one test that renders the not-found page and checks its heading.
- **Why:** Test setup is fiddly. Doing it now, while the app is tiny, means every feature after this can have tests from its first day.
- **Done when:** `npm test` runs and passes one test.
- **Learn:** [Vitest: Getting Started](https://vitest.dev/guide/) · [React Testing Library: Intro](https://testing-library.com/docs/react-testing-library/intro/) · [Guiding principles](https://testing-library.com/docs/guiding-principles) · [Which query should I use?](https://testing-library.com/docs/queries/about#priority)

> **Phase 0 milestone:** merge it, then show your mentor the running shell, the Devtools and a passing test.

---

## 5. Phase 1: Foundations (domain, fake backend, session)

### Step 1.1: Domain types (`domain/types.ts`, `domain/options.ts`)
- **Do:** Write TypeScript types for the entities below. Use **string IDs** and store dates as **ISO strings** (for example `2026-12-03T10:00:00Z`).

| Entity | Fields (minimum) |
|---|---|
| State | id, name |
| Lga | id, name, stateId |
| Centre | id, siteCode (e.g. `LG0836`), name, address, lgaId |
| User (staff) | id, firstName, lastName, email, phone, role (`facilitator` for now), centreId |
| Beneficiary | id, firstName, middleName?, lastName, phone?, email?, age, gender, employmentCategory, educationLevel, hasDisability?, centreId, registeredAt, registeredBy (user id) |
| AttendanceRecord | id, beneficiaryId, centreId, week (1 or 2), sessionDate, notes?, recordedBy (user id), recordedAt |
| Complaint | id, centreId, reportedBy, type, priority, status, description, createdAt, updatedAt |

- **Do:** In `options.ts`, define each fixed list **once** as a list of `{ code, label }` pairs: gender, employment category, education level, complaint type, priority and status. Make the TypeScript type come *from* the list, so they can never drift apart (BR-11). Fix the typo: education is "MSc / MBA / M.Ed".
- **Why:** These types are the contract. Every later layer depends on them. Foreign keys (`centreId`, `beneficiaryId`) make the data **relational** from day one, which prepares you for the database phase. Notice that **training status is not a field** on Beneficiary. See Step 1.2.
- **Done when:** the types compile, and each option list is the single source used by forms, filters and tables.
- **Learn:** [TS Handbook: Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) · [Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html) · [Union types & narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) · [`as const`](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-4.html#const-assertions)
- **Check yourself:** Why store `centreId` on the AttendanceRecord when you could look it up through the beneficiary? (Hint: what happens if a beneficiary moves centre?)

### Step 1.2: The one definition of "trained" (`domain/training-status.ts`)
- ⚠️ **[Open] decision D1 in the BRD.** Confirm it before you build. The recommended rule: *trained = has a Week 1 **and** a Week 2 attendance record*. The training-completed date is the later of the two session dates.
- **Do:** Write plain functions (no React):
  - one that takes a beneficiary's attendance records and returns their status (`mobilized` / `trained`) and the completion date
  - one that counts mobilized and trained for a list of beneficiaries in a date range, using the period rules from BR-07
- **Do:** Write unit tests for them first, covering: no records, only Week 1, both weeks, both weeks but the completion date falls outside the range.
- **Why:** This is the fix for "totals disagree between pages" (BRD Q5). Every screen calls this one function, so a different answer can't appear anywhere. Deriving status rather than storing it means it can't go out of sync with the attendance records.
- **Done when:** all the cases above have passing tests.
- **Learn:** [Vitest: writing tests](https://vitest.dev/guide/#writing-tests) · [Kent C. Dodds: Write tests. Not too many. Mostly integration.](https://kentcdodds.com/blog/write-tests)
- **Check yourself:** What's the trade-off between *deriving* status and *storing* it? When would storing it be the better choice?

### Step 1.3: Fictional seed data (`mocks/seed.ts`, `mocks/db.ts`)
- **Do:** Install Faker. Use a fixed **seed**, so the same data comes out on every reload. Generate:
  - 2 states → 2 LGAs each → 2 centres each (8 centres)
  - 1 facilitator user per centre
  - about 40 beneficiaries per centre, some with attendance for Week 1, some for both weeks, some for neither
  - about 6 complaints per centre, in mixed statuses
- **Do:** `db.ts` holds the data in memory as simple arrays or maps ("tables"), with small helper functions to find, insert and update records.
- **Why:** The data needs to be realistic enough to test search, pagination (40 people means 3 pages of 15) and status logic, and it must be **fictional** (P1). A fixed seed makes bugs reproducible.
- **Done when:** logging the database shows related records, and every `centreId` points to a centre that exists.
- **Learn:** [Faker: Usage](https://fakerjs.dev/guide/usage.html) · [Faker: Reproducible results (seeding)](https://fakerjs.dev/guide/usage.html#reproducible-results) · [Faker: Localization](https://fakerjs.dev/guide/localization.html) (look for Nigerian-English locale support)

### Step 1.4: The fake API client (`lib/api-client.ts`)
- **Do:** Build a small client that every API function goes through. It must:
  1. **Wait** a random 300–800 ms, so loading states are real.
  2. **Fail randomly** at a rate read from an environment variable (for example `VITE_FAKE_API_FAILURE_RATE`, default 0). Throw a proper error with a message.
  3. **Scope to the session's centre** (BR-01, P3). Read the current user's `centreId`, and make it impossible for API functions to return other centres' data.
  4. Return **copies** of data, never the stored objects themselves. Otherwise a component could change the "database" by accident.
- **Why:** This is the seam where the real backend will plug in later. Rule 3 is the security habit: authorisation happens on the "server" side of the seam, never in the UI.
- **Done when:** setting the failure rate to 1 makes every request fail, and the app shows errors instead of crashing (you'll build the error UI in Phase 2).
- **Learn:** [Vite: Env variables and modes](https://vite.dev/guide/env-and-mode) · [MDN: Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise) · [MDN: async/await](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Promises)
- **Check yourself:** Why must variables be prefixed with `VITE_` before Vite exposes them? Why is a "secret" in a `VITE_` variable not secret at all?

### Step 1.5: Fake sign-in and session (`features/auth/`)
- **Do:** Build a sign-in page with a shadcn form: email and password. The fake API checks it against the seeded facilitators (any password works in Release 1). The session (user, role, centre) lives in a **React Context**, and is saved in `sessionStorage` so a page reload doesn't sign you out.
- **Do:** Build `require-auth.tsx`, a guard that sends signed-out users to `/sign-in`. Wrap the dashboard layout in it.
- **Do:** Show the user's name, state and site code in the header, as the reference app does. Add a working "Sign out" action, which must also **clear the TanStack Query cache**.
- **Why:** Context is for **client state** that the whole app needs (who am I?), never for server data [Decided]. The cache has to be cleared on sign-out, or the next user would briefly see the previous user's data. That would be a privacy bug.
- **Done when:** you can sign in as two different facilitators and see different centre names, signed-out users can't reach `/beneficiaries`, and after signing out the Devtools show an empty cache.
- **Learn:** [React: Passing data deeply with context](https://react.dev/learn/passing-data-deeply-with-context) · [React: Scaling up with reducer and context](https://react.dev/learn/scaling-up-with-reducer-and-context) · [MDN: sessionStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage) · [TkDodo: React Query as a state manager](https://tkdodo.eu/blog/react-query-as-a-state-manager)
- **Check yourself:** What exactly is the difference between "server state" and "client state"? Name two of each in this app.

> **Phase 1 milestone:** sign in, see your centre in the header, and see `training-status` tests pass.

---

## 6. Phase 2: Beneficiaries (first feature)

### 6.1 Functional requirements

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-B1 | List the centre's beneficiaries | Columns: Name, Phone, Email, Week 1 ✓/–, Week 2 ✓/–, Status, Actions. Only this centre's records (BR-01). |
| FR-B2 | Pagination | 15 per page. Shows "Page X of N". Next and Previous buttons, disabled at the ends. The page number lives in the URL (`?page=2`). |
| FR-B3 | Search | Searches name, phone and email. Waits about 300 ms after the user stops typing before searching. Resets to page 1. The search term lives in the URL (`?q=`). |
| FR-B4 | Summary cards | Total mobilized, total trained, gender split and employment split, all calculated with `domain/training-status.ts`. |
| FR-B5 | Register a beneficiary | Fields and rules as in 6.2. The centre comes from the session. On success: the dialog closes, a toast says "Beneficiary registered", and the list and summary update without a page reload. |
| FR-B6 | Edit a beneficiary | Same form, pre-filled. Same rules. |
| FR-B7 | Record attendance | From a row action: pick Week (1/2), date (default today, not in the future) and optional notes. Blocked if that week is already recorded (BR-06). The decision about Week 2 without Week 1 is **[Open] D3**. |
| FR-B8 | Training history | From a row action: shows status, number of sessions, then each record (week, date, centre, recorded by, notes, recorded at). |
| FR-B9 | Loading, empty and error states | Loading shows a skeleton table. No results shows an empty state with a "Register" button. An error shows a message with a "Try again" button. |
| FR-B10 | Duplicate warning | When registering, a matching phone or email at the same centre shows a warning that the user can override (BR-12). |

### 6.2 Field and validation rules (Zod schema in `features/beneficiaries/schemas.ts`)

| Field | Rule |
|---|---|
| First / last name | Required. Trimmed. 2–50 characters. Letters, spaces, hyphens and apostrophes only |
| Middle name | Optional. Same character rules |
| Phone | Optional, but phone **or** email is required (BR-04). Accepts `080…`, `81…` or `+234…`. Stored as `+234` plus 10 digits (BR-10). Shows a clear error if the length is wrong |
| Email | Optional (but see the phone rule). Must be valid. Stored in lowercase |
| Age | Required. A whole number. Range from the single `AGE_RANGE` constant (**[Open] D2**, default 15–65) |
| Gender, employment category, education level | Required. Only codes from `domain/options.ts`. **No preselected value** |
| Living with disability | Optional, Yes/No |

### 6.3 Build steps

**Step 2.1: API functions.** In `beneficiaries-api.ts`, write plain async functions: list (with page, page size and search), get one, create, update, list a beneficiary's attendance, record attendance, and summary. The list returns `{ items, page, pageSize, total }`, the same shape a real backend would send.
- **Why:** The page shape is a *contract*. Doing pagination "server-side" now means nothing changes when the real API arrives.

**Step 2.2: Query keys and hooks.** In `query-keys.ts`, build a **query key factory**: one object that produces every key for this feature (all, lists, list(filters), detail(id), attendance(id), summary). In `queries.ts`, write one hook per API function. Reads use `useQuery`, writes use `useMutation`. After each mutation, **invalidate** the lists, the summary and the affected detail.
- **Why:** If keys are typed by hand in many places, sooner or later one won't match and the screen won't update. Invalidation is how "the list updates without a reload" works.
- **Learn:** [Query Keys](https://tanstack.com/query/latest/docs/framework/react/guides/query-keys) · [TkDodo: Effective React Query Keys](https://tkdodo.eu/blog/effective-react-query-keys) · [Mutations](https://tanstack.com/query/latest/docs/framework/react/guides/mutations) · [Invalidation from mutations](https://tanstack.com/query/latest/docs/framework/react/guides/invalidations-from-mutations) · [Paginated queries & `placeholderData`](https://tanstack.com/query/latest/docs/framework/react/guides/paginated-queries) · [TkDodo: Practical React Query](https://tkdodo.eu/blog/practical-react-query)
- **Check yourself:** Why does the page number belong in the query key? What would go wrong if it didn't?

**Step 2.3: The list page.** Use the shadcn **Table** component to build the table (FR-B1). Add pagination (FR-B2) and search (FR-B3), with both stored in the URL's search parameters. Add the loading, empty and error states (FR-B9) as reusable components in `components/shared/`. Use `placeholderData` so the old page stays visible while the next one loads.
- **Learn:** [shadcn/ui: Table](https://ui.shadcn.com/docs/components/table) · [shadcn/ui: Skeleton](https://ui.shadcn.com/docs/components/skeleton) · [React Router: search params (`useSearchParams`)](https://reactrouter.com/api/hooks/useSearchParams) · [Josh Comeau: debouncing explained](https://www.joshwcomeau.com/snippets/javascript/debounce/)
- **Check yourself:** Why put the page and search in the URL rather than in `useState`? (Try refreshing the page, or sharing a link.)

**Step 2.4: Summary cards.** Four shadcn **Card**s (FR-B4), fed by the summary hook. All numbers come from `training-status.ts`.

**Step 2.5: Phone helper.** In `lib/phone.ts`, write functions to normalise and validate phone numbers, test-first. Write the tests before the code: `08012345678`, `+2348012345678`, `8012345678`, spaces and dashes, and numbers that are too short or too long.
- **Learn:** [E.164 number format](https://en.wikipedia.org/wiki/E.164) · Optional: [libphonenumber-js](https://www.npmjs.com/package/libphonenumber-js). Discuss with your mentor whether to use a library or write your own; a home-made one teaches more.

**Step 2.6: The register/edit form.** Write the Zod schema (6.2). Build the form with React Hook Form and shadcn form components, inside a **Dialog** (or a **Sheet** if it feels cramped). Use the same component for register and edit. Show errors next to each field. Disable the submit button while saving. Show a toast when it succeeds (FR-B5, B6, B10).
- **Learn:** [shadcn/ui: Forms with React Hook Form](https://ui.shadcn.com/docs/forms/react-hook-form) · [React Hook Form: Get Started](https://react-hook-form.com/get-started) · [Zod: Basic usage](https://zod.dev/basics) · [Zod: Refinements (cross-field rules such as "phone or email")](https://zod.dev/api#refinements) · [shadcn/ui: Dialog](https://ui.shadcn.com/docs/components/dialog) · [shadcn/ui: Sonner (toasts)](https://ui.shadcn.com/docs/components/sonner)
- **Check yourself:** The fake API checks the data too, not just the form. Why validate in both places?

**Step 2.7: Attendance and history.** Add row actions with a **Dropdown Menu**: "Record attendance" opens a small form (FR-B7), and "Training history" opens a dialog (FR-B8). Recording attendance must update the row's ✓ marks, its status and the summary cards. If it doesn't, check your invalidation.
- **Learn:** [shadcn/ui: Dropdown Menu](https://ui.shadcn.com/docs/components/dropdown-menu) · [shadcn/ui: Date Picker](https://ui.shadcn.com/docs/components/date-picker)

**Step 2.8: Tests.** Write at least these:
1. The phone helper and the Zod schema (unit tests).
2. The list page shows a loading state, then rows.
3. Submitting the form with neither phone nor email shows the error.
4. Registering someone makes them appear in the list.

Wrap the components under test in a fresh QueryClient for each test, with retries turned off.
- **Learn:** [TanStack Query: Testing](https://tanstack.com/query/latest/docs/framework/react/guides/testing) · [TkDodo: Testing React Query](https://tkdodo.eu/blog/testing-react-query) · [Testing Library: user-event](https://testing-library.com/docs/user-event/intro)

> **Phase 2 milestone (demo):** sign in, then search, page through the list, register someone with a messy phone number (it gets stored cleanly), record Week 1 and Week 2 attendance, and watch the status and summary change. Turn the failure rate up and show that the errors are handled.

---

## 7. Phases 3–6: the remaining facilitator features

These follow the **same pattern** as Phase 2: API functions, then a key factory and hooks, then components, then tests. The steps are kept shorter, because by now you know the moves. Write your own step list for each phase *before* starting, and review it with your mentor. Planning it yourself is part of the exercise.

### Phase 3: Dashboard
| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-D1 | KPI cards | Mobilized, Trained (with male/female split) and Open Complaints, for this centre. |
| FR-D2 | Period filter | Today / This Week / This Month (default) / This Quarter / This Year. Stored in the URL. The counts follow BR-07. |
| FR-D3 | Quick register | A button that opens the same register dialog from Phase 2. Reuse it, don't copy it. |
| FR-D4 | Consistency | The numbers equal the Beneficiaries page's numbers for the same period. Write a test that proves it. |

- **Learn:** [shadcn/ui: Select](https://ui.shadcn.com/docs/components/select) · [date-fns](https://date-fns.org/docs/Getting-Started) (period start and end dates; or `Intl` and plain `Date`, if you'd rather avoid a dependency)
- **Check yourself:** Where should "This Quarter" be turned into a start and end date: the component, the hook or `domain/`? Why?

### Phase 4: Complaints
| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-C1 | List | Columns: ID (site code + number), Type, Priority, Status, Date, Actions. This centre only. |
| FR-C2 | Filters | Search, plus Status, Priority and Type, all taken from `domain/options.ts` and stored in the URL. |
| FR-C3 | Report an issue | Type (required, none preselected, with help text), Priority (Routine/High/Urgent), Description (required, 20–1000 characters, with a warning not to include personal contact details: P4). New complaints are Open. |
| FR-C4 | Delete | Only while the complaint is Open (BR-09). Ask for confirmation with an **Alert Dialog**, never the browser's `confirm()`. |
| FR-C5 | No status changes | Facilitators see the status but can't change it. |

- **Learn:** [shadcn/ui: Alert Dialog](https://ui.shadcn.com/docs/components/alert-dialog) · [shadcn/ui: Badge](https://ui.shadcn.com/docs/components/badge) (for status and priority) · [TanStack Query: Optimistic updates](https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates) (optional stretch goal for delete)

### Phase 5: Reports
| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-R1 | Date range | Start and end dates, defaulting to the last 7 days. The end date can't be before the start date. |
| FR-R2 | Breakdowns | Mobilized vs Trained by gender, employment category and education level, shown as progress bars. **Every** category appears, even ones with zero people (Q6). |
| FR-R3 | Consistency | Same definitions as the dashboard (BR-07). |

- **Learn:** [shadcn/ui: Progress](https://ui.shadcn.com/docs/components/progress) · [shadcn/ui: Charts](https://ui.shadcn.com/docs/components/chart) (stretch goal) · [shadcn/ui: Date Picker (range)](https://ui.shadcn.com/docs/components/date-picker)

### Phase 6: Settings
| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-S1 | View profile | Name, gender, email, phone, bio, plus the assigned centre (read-only). |
| FR-S2 | Edit profile | The same validation helpers as beneficiaries (reuse the phone helper). After saving, the header shows the new name. |
| FR-S3 | Excluded | No bank details, no NIN, no change of password in Release 1 (BRD 4.2). |

- **Check yourself:** After the profile is edited, the header must update, but the header reads from session context, not from the query cache. How do you keep the two in step? (There are several valid answers; compare them.)

---

## 8. Non-functional requirements (apply to every phase)

| ID | Area | Requirement |
|---|---|---|
| NFR-1 | Accessibility | Everything works with the keyboard. Every input has a label. Focus moves into dialogs and back out when they close (shadcn/Radix does this for you; don't break it). Status is never shown by colour alone. Learn: [web.dev: Learn Accessibility](https://web.dev/learn/accessibility) |
| NFR-2 | Responsiveness | Built for laptop screens first. Usable at 375 px wide: tables scroll sideways and dialogs fit the screen. Learn: [Tailwind: Responsive design](https://tailwindcss.com/docs/responsive-design) |
| NFR-3 | Feedback | Every action that loads data shows loading, empty and error states. Every write shows success or failure. Buttons are disabled while their request is running. |
| NFR-4 | Type safety | TypeScript `strict` mode stays on. Avoid `any`; if you truly need it, add a comment saying why. |
| NFR-5 | Privacy | Only fictional data. No data from other centres in any response (BR-01). Clear the cache on sign-out. |
| NFR-6 | Code quality | Lint passes. Formatting is automatic. No business rule is written twice. Components stay small; split them when one grows past about 150 lines. |
| NFR-7 | Tests | Every `domain/` rule and helper has unit tests. Every feature has at least one test of the user's main path through it. |

---

## 9. Definition of Done (per step)

- [ ] Every "Done when" box is ticked
- [ ] Lint, type check and tests pass
- [ ] Tested by hand in the browser, including with the fake API's failure rate turned up
- [ ] No real data, no hard-coded colours, no `console.log` left behind
- [ ] Small commits with clear messages, on a branch named after the step (for example `step-2.6-register-form`)
- [ ] One short paragraph in your learning log: what you learned, what confused you, and what you'd do differently

**Learn:** [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) (optional but nice) · [How to write a good commit message](https://cbea.ms/git-commit/)

---

## 10. What comes after Release 1 (preview, not to build yet)

1. **Backend and database.** Replace the fake client with a real API. The tables in Step 1.1 become database tables; the `centreId` scoping moves into the server's authorisation checks.
2. **Real authentication and roles.** Proper login, password reset, and the lead and admin roles.
3. **Release 2 features.** Bulk upload, public self-registration with consent, exports, and photo uploads.

Whether and how the frontend changes for each of these is the test of how well Release 1 was layered.

---

## 11. Resource index

**Core docs**
- Vite: https://vite.dev/guide/
- React: https://react.dev/learn
- TypeScript Handbook: https://www.typescriptlang.org/docs/handbook/intro.html
- Tailwind CSS: https://tailwindcss.com/docs
- shadcn/ui: https://ui.shadcn.com/docs
- TanStack Query (React): https://tanstack.com/query/latest/docs/framework/react/overview
- React Router: https://reactrouter.com/home
- React Hook Form: https://react-hook-form.com/
- Zod: https://zod.dev/
- Faker: https://fakerjs.dev/
- Vitest: https://vitest.dev/
- Testing Library: https://testing-library.com/

**Worth reading in full**
- TkDodo's blog on React Query, especially "Practical React Query", "Effective React Query Keys" and "React Query as a State Manager": https://tkdodo.eu/blog/practical-react-query
- React docs, "Thinking in React": https://react.dev/learn/thinking-in-react
- React docs, "You Might Not Need an Effect": https://react.dev/learn/you-might-not-need-an-effect
- Bulletproof React (structure and patterns): https://github.com/alan2207/bulletproof-react
