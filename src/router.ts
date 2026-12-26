import type { RouteObject } from "react-router";

import { NotFound, RootError, RootLayout } from "./routes/__root";
import { AppHome } from "./routes/_authenticated/app";
import { AUTHENTICATED_ROUTE_ID, requireUser } from "./routes/_authenticated/route";
import { AuthPage } from "./routes/auth";
import { Index } from "./routes/index";
import { SignUpPage } from "./routes/signup";

export const routes: RouteObject[] = [
  {
    Component: RootLayout,
    ErrorBoundary: RootError,
    // Shown while the /app gate checks the session on a first load.
    HydrateFallback: () => null,
    children: [
      { path: "/", Component: Index },
      { path: "/auth", Component: AuthPage },
      { path: "/signup", Component: SignUpPage },
      {
        id: AUTHENTICATED_ROUTE_ID,
        loader: requireUser,
        children: [{ path: "/app", Component: AppHome }],
      },
      { path: "*", Component: NotFound },
    ],
  },
];
