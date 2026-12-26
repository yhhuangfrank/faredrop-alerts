# Routes

Pages of the single-page app. Routing is client-side with React Router, and every route is
registered by hand in `src/router.ts`; adding a file here does not create a route.

| File                      | URL                                                         |
| ------------------------- | ----------------------------------------------------------- |
| `__root.tsx`              | layout around every page, plus the 404 and error pages      |
| `index.tsx`               | `/`                                                         |
| `auth.tsx`                | `/auth` (sign in)                                           |
| `signup.tsx`              | `/signup`                                                   |
| `_authenticated/route.ts` | no URL: the auth gate that signed-in pages are nested under |
| `_authenticated/app.tsx`  | `/app`                                                      |

Set a page's title and description with `usePageMeta`.
