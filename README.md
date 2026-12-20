# CloudVault Web

Web front-end for CloudVault, built with Next.js 16, React 19, Tailwind CSS 4 and shadcn/ui
(Base UI). It uses the FastAPI backend from the `cloud_vault` repository.

## Getting started

1. Start the API (`cloud_vault`) on http://127.0.0.1:8000.
2. Install the dependencies and create the local settings:

   ```bash
   npm install
   copy .env.example .env.local
   ```

   On Linux / macOS use `cp .env.example .env.local`.

3. Run the development server and open http://localhost:3000:

   ```bash
   npm run dev
   ```

| Setting                 | Description                                                               |
| ----------------------- | ------------------------------------------------------------------------- |
| `API_URL`               | FastAPI base URL. Only the Next.js server calls it, so no CORS is needed. |
| `REFRESH_TOKEN_MAX_AGE` | Refresh cookie lifetime in seconds; keep it equal to the API setting.     |
| `COOKIE_SECURE`         | Send cookies over HTTPS only. Defaults to `true` in production builds.    |
| `STORAGE_URL`           | MinIO public URL (`S3_PUBLIC_ENDPOINT` in the API), allowed by the CSP.   |

Useful scripts: `npm run lint`, `npm run typecheck`, `npm run format`, `npm run build`.

To run the production build so it can be opened from other devices on the network, see
[docs/deployment.md](docs/deployment.md).

## Project structure

```
app/
  (auth)/           login and register pages (guests only)
  (app)/            pages for signed-in users: home (in the (home) group, with its own loading skeleton), buckets, bucket details (with the files route), plans, points, settings
  error.tsx         error page with a Try again button
components/
  ui/               shadcn components
  form/             FormField and the fields built on it (text, textarea, checkbox, select), SubmitButton, FormAlert
  app/              application shell: sidebar, mobile menu, header, navigation links, theme button
  page-header.tsx, empty-state.tsx, detail-grid.tsx, confirm-dialog.tsx, form-dialog.tsx, ...
features/
  auth/
    actions.ts      Server Actions: login, register, logout
    schemas.ts      zod validation, same rules as the API
    types.ts        User, SessionTokens
    server/         server-only code: API calls, cookies, session, refresh,
                    apiRequestAsUser for protected endpoints
    ui/             AuthCard, LoginForm, RegisterForm, UserMenu
  buckets/
    actions.ts      Server Actions: create, update, delete
    schemas.ts      zod validation, same rules as the API
    server/         bucketsApi (/api/buckets) and the page queries
    ui/             BucketsTable, BucketForm and its dialog, delete dialog, summary line, details sheet, page menu, badges
  dashboard/
    ui/             StorageCard, PointsCard and RecentBuckets for the home page
  files/
    actions.ts      Server Actions: start, confirm and cancel an upload, download link, rename, move, delete
    upload.ts       the three upload steps; the file goes from the browser straight to MinIO
    schemas.ts      zod validation, same rules as the API
    permissions.ts  who can change a file: the bucket owner or its uploader
    server/         filesApi (/api/buckets/{id}/files, /api/files)
    ui/             FileList, upload dialog, preview, dialogs, menu, the per-folder files store
  folders/
    actions.ts      Server Actions: create, rename, move, delete
    schemas.ts      zod validation, same rules as the API
    tree.ts         tree, paths and move destinations built from the flat folder list
    permissions.ts  who can change a folder: the bucket owner or its creator
    server/         foldersApi (/api/buckets/{id}/folders, /api/folders) and the page query
    ui/             FolderBrowser, FolderTree, breadcrumbs, folder list, dialogs, menu
  plans/
    actions.ts      Server Action: change the plan
    labels.ts       plan name, price and limit labels shared by the cards
    types.ts        Plan, Subscription, CurrentPlan
    server/         plansApi (/api/tiers, /api/subscriptions) and the page queries
    ui/             CurrentPlanCard, PlanCard, ChangePlanButton and its confirm dialog
  points/
    actions.ts      Server Action: redeem a reward
    labels.ts       points, days and reward duration labels
    types.ts        PointsSummary, PointsActivity, Reward, Redemption
    server/         pointsApi (/api/points) and the page queries
    ui/             PointsOverview, PointsHistoryTable, RewardList, RedeemRewardButton and its confirm dialog
  settings/
    actions.ts      Server Actions: turn deduplication on or off, delete the account
    types.ts        UserSettings
    server/         settingsApi (/api/users/me) and the page query
    ui/             DedupSetting, the switch saved as soon as it changes; DeleteAccountSetting and its confirm dialog
  transactions/
    types.ts        Transaction, TransactionStatus
    server/         transactionsApi (/api/transactions) and the page query
    ui/             TransactionsTable with the status badges
lib/
  api/              server-side API client and ApiError
  config.ts         server settings from the environment
  routes.ts         route paths and safe redirects
  forms.ts          FormState and form helpers shared by all Server Actions
  format.ts         size, date and money formatting
proxy.ts            session refresh and redirects before every page
```

Each feature keeps its server code in `server/` (marked `server-only`, so it can never be bundled
for the browser) and its components in `ui/`. Pages only compose feature components.

## Authentication

The app follows the backend-for-frontend pattern: the browser never sees the tokens.

1. **Login / register.** The forms post to Server Actions. The action validates the input with
   zod, calls `/api/auth/login` (or `/register` followed by `/login`) from the Next.js server and
   stores both tokens in cookies:
   - `cv_access_token`: the JWT, expires 30 seconds before the token itself;
   - `cv_refresh_token`: valid for `REFRESH_TOKEN_MAX_AGE`.

   Both cookies are `HttpOnly` (JavaScript cannot read them), `SameSite=Lax` and `Secure` in
   production.

2. **Requests.** Server Components read the access token with `getAccessToken()` and send it to
   the API as a Bearer token. `getCurrentUser()` calls `/api/auth/me` once per request.
3. **Refresh.** When the access cookie has expired, `proxy.ts` calls `/api/auth/refresh` with the
   refresh token, sets the new cookies on the response and passes them to the page in the same
   request. The API rotates refresh tokens and revokes every session when an old one is reused,
   so parallel requests with the same refresh token share a single refresh call. This sharing
   works inside one server process: run a single `next start`, or share the pending refreshes
   between the instances (e.g. in Redis) before running several behind a load balancer.
4. **Protection.** The proxy redirects visitors without a session to `/login?next=<page>` and
   signed-in users away from `/login` and `/register`. Pages also check the session with
   `requireUser()`. The `next` parameter only accepts paths on this site. It is parsed like the
   browser parses it, so `//evil.com`, `/\evil.com`, `/<tab>/evil.com` and `/.//evil.com` all open
   the home page instead.
5. **Logout.** The action revokes the refresh token in the API and deletes both cookies. Deleting
   the account from `/settings` ends the session the same way (see [Settings](#settings)).
6. **Headers.** `next.config.ts` sends a Content Security Policy with every response: scripts,
   styles and fonts only from this site, uploads and previews also from `STORAGE_URL`, no
   plugins, no framing (`frame-ancestors 'none'`, `X-Frame-Options: DENY`) and forms posted only
   to this site. It also sends `X-Content-Type-Options: nosniff`,
   `Referrer-Policy: strict-origin-when-cross-origin` and a `Permissions-Policy` without camera,
   microphone or location.

## Home

- `/` greets the user and shows three parts:
  - **Storage:** the plan, a bar with the storage used in every bucket the user owns, personal
    and shared, out of the limit, and the shared buckets used, from `GET /api/subscriptions/me`.
    The limits include the rewards bought with points ("includes 5 GB from points"). Change plan
    opens `/plans`.
  - **Points:** the balance and the login streak from `GET /api/points/me`. Rewards opens
    `/points`.
  - **Recent buckets:** the five buckets changed last, from `GET /api/buckets`, with their size,
    last change and access. Each one opens its bucket page.
- The storage bar is the same component as on the plans page (`StorageUsage`).
- The page lives in the `(home)` route group, so its `loading.tsx` applies only to it and not to
  the other pages under `(app)`.

## Buckets

- `/buckets` lists the buckets the user owns or is a member of. **New bucket** opens a dialog;
  the shared flag can only be chosen when creating, as in the API.
- Each row has a menu with Open, Edit and Delete. Only the owner sees Edit and Delete.
- `/buckets/<id>` has a compact header: the access badge, size, members and last change in one
  line, **New folder** and a menu with Details, Edit bucket and Delete bucket (only the owner sees
  Edit and Delete). Details opens a side panel with the description, owner and dates. The folders
  come right below the header. A bucket that does not exist or is not accessible shows a
  not-found message.
- Business rules (duplicate names, the shared bucket limit of the tier, ownership) stay in the
  API. The forms show its messages, e.g. "The 'free' tier does not allow shared buckets."
- After a change, the actions call `revalidatePath`, so the list and the details page show the
  new data without a reload.

## Folders

- The bucket page shows its folders: a tree on the left, the subfolders of the open folder on
  the right and, inside a folder, breadcrumbs above them (at the root they would only repeat
  the bucket name). The open folder is in the URL
  (`/buckets/<id>?folder=<folderId>`), so it survives a reload and can be shared. An unknown id,
  e.g. a deleted folder, opens the bucket root.
- The API returns all folders of a bucket as one flat list. `features/folders/tree.ts` builds the
  tree, the breadcrumbs and the move destinations from `parentId`, so opening a folder needs no
  extra request.
- The open folder is read on the client (`useFolderPath` in `features/folders/ui/open-folder.ts`).
  Folder links (`FolderLink`) only change the URL with `history.pushState`, which Next.js keeps in
  sync with `useSearchParams`: the page is not rendered again and nothing is fetched. Back/Forward
  work, and Ctrl/Cmd/middle click still open the folder in a new tab.
- While a bucket loads, `loading.tsx` shows the same header, tree and table as the real page, with
  placeholders for the bucket's data.
- **New folder** creates a folder inside the open one. Each folder has a menu with Rename, Move
  and Delete, shown only to the bucket owner and the folder's creator (the same rule as the API).
- Move lists the bucket root and every folder with its full path, except the folder itself and
  its subfolders. Deleting the open folder, or a folder above it, opens its parent.
- Rename and Move both call `PUT /api/folders/{id}`, which replaces the name and the parent:
  Rename sends the current parent and Move sends the current name.

## Files

- The open folder shows its subfolders first, then its files with their size, type and upload
  date. Opening a folder only changes the URL, so the browser loads its files from
  `GET /buckets/<id>/files?folder=<folderId>`, a route handler that calls
  `GET /api/buckets/{id}/files` with the session cookie. The files of each folder are kept while
  the user moves around and are loaded again after an upload, rename, move or delete.
- **Upload** (in the header, or in an empty folder) opens a dialog with a file picker and drag
  and drop. It shows the largest file the plan accepts and marks larger files before anything is
  sent. Each file is uploaded in three steps:
  1. `POST /api/buckets/{id}/files/uploads`: the API checks the name, the plan's file size and the
     storage quota, saves the file as pending and returns a presigned POST;
  2. the browser sends the file straight to MinIO, with every presigned field first and the file
     last, and shows the progress;
  3. `POST /api/files/{id}/confirm`: the API checks the size and the content (executables are
     refused) and the file becomes ready.
- If step 2 fails, the pending file is deleted so it does not keep its space. MinIO must allow the
  web app's origin (`MINIO_CORS_ALLOW_ORIGIN=http://localhost:3000` in the API).
- A click on a file opens the preview: images, PDFs, video and audio are shown in the page with an
  inline link from `GET /api/files/{id}/download?inline=true`. Other types offer a download.
- Each file has a menu with Preview and Download. Rename, Move and Delete are shown only to the
  bucket owner and the uploader. Rename and Move both call `PUT /api/files/{id}`. After an upload
  or a delete, the bucket size in the header is updated.
- A file stored as a duplicate (same content as another file of the uploader, with deduplication
  on) has a **Duplicate** badge next to its name.

## Plans and payments

- `/plans` (Plans in the sidebar, or the plan on the home page) shows three parts:
  - **Current plan:** its name, the date the subscription ends (none on the free plan), a bar
    with the storage used in every bucket the user owns, personal and shared, out of the limit,
    and the shared buckets used, with how much of the storage is in them. The limits come from
    `GET /api/subscriptions/me` and include the rewards bought with points, with a line such as
    "Includes 25 GB and 1 shared bucket bought with points." Storage above the limit, e.g. after a
    plan or a reward expired, is shown in red with the amount over it. A small amount on a large
    plan still shows on the bar ("Less than 1% used").
  - **Plans:** a card for each plan from `GET /api/tiers`, with its price for 30 days, storage,
    maximum file size and shared buckets. The current plan is highlighted.
  - **Payment history:** the payments from `GET /api/transactions`, newest first, with the
    date, plan, amount and status (Paid, Pending, Failed, Refunded).
- A more expensive plan has an **Upgrade** button and a cheaper one a **Switch** button. A
  confirm dialog says what happens before `POST /api/subscriptions` is called:
  - a paid plan is paid at once (the payment is simulated by the API) and lasts 30 days;
  - the free plan ends the subscription;
  - the remaining days of the current paid plan are not refunded.
- The API refuses a plan whose limits are below what the user already uses (storage or shared
  buckets). The dialog stays open and shows its message, e.g. "You use 6 GB, which is 1 GB more
  than the 5 GB of the 'free' plan."
- After a change, the action revalidates the whole signed-in area, so the plans page, the home
  page and the payment history show the new plan without a reload.
- A subscription is not renewed automatically. The API moves an expired plan back to free at the
  next sign-in or token refresh; to keep it, the user buys the plan again.

## Points

- `/points` (Points in the sidebar) shows:
  - **Available balance** and **Login streak**, from `GET /api/points/me`, with the longest
    streak and the days left to the 7-day bonus;
  - **Rewards:** the rewards from `GET /api/points/rewards` that the API applies, cheapest
    first, as a row of cards with what each gives, how long it lasts and its cost. The rewards
    marked `available: false` cannot be redeemed yet, so they are not shown;
  - **History:** the points earned and spent from `GET /api/points/me/history`, newest first. A
    bought reward shows when it ends.
- **Redeem** opens a confirm dialog that says what the reward costs and gives, then calls
  `POST /api/points/me/redemptions`. The button is disabled when the balance is too low ("150
  points more needed").
- The API checks the balance again. If it refuses, the dialog stays open and shows its message.
- After a redemption, the action revalidates the whole signed-in area, so the balance, the
  history and the limits on the plans page change without a reload.

## Settings

- `/settings` (Settings in the sidebar) has the **Deduplication** switch, read with
  `GET /api/users/me/settings`. It is off by default.
- The switch is saved as soon as it changes (`PUT /api/users/me/settings`), with no Save button.
  It shows the new value at once (`useOptimistic`); if the API refuses the change, it goes back to
  the saved value and the message is shown under it.
- Deduplication applies to new uploads: when the user uploads a file they already have, the API
  keeps one stored copy and marks the new file as a duplicate. Duplicates still count toward the
  storage, so the plan usage does not change.
- The **Account** card has **Delete account**. The dialog enables the delete only after the
  user types their username, since the API does not ask for the password.
- The action calls `DELETE /api/users/me`: the API deletes the buckets the user owns with their
  files, takes the user out of the other shared buckets and revokes every session. The action
  then removes the session cookies and opens the login page. If the API refuses, the dialog
  stays open and shows its message.

## Theme

- The moon / sun button in the header, next to the account menu, switches between the light
  and the dark theme. `next-themes` saves the choice in `localStorage`, so it stays after a
  reload. The app starts in light.
