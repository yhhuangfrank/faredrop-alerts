import { matchRoutes } from "react-router";
import { describe, expect, it } from "vitest";

import { routes } from "@/router";
import { AUTHENTICATED_ROUTE_ID } from "@/routes/_authenticated/route";

// Match routes without running loaders or rendering: loaders need a network the test run lacks.
describe("App routing", () => {
  it.each(["/", "/auth", "/signup", "/app"])("matches a page for %s", (path) => {
    expect(matchRoutes(routes, path)?.at(-1)?.route.path).toBe(path);
  });

  it("keeps /app behind the auth gate", () => {
    const ids = matchRoutes(routes, "/app")?.map((match) => match.route.id);

    expect(ids).toContain(AUTHENTICATED_ROUTE_ID);
  });

  it("falls back to the not found page for unknown paths", () => {
    expect(matchRoutes(routes, "/nope")?.at(-1)?.route.path).toBe("*");
  });
});
