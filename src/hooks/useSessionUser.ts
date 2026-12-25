import { queryOptions, useQuery } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";

/**
 * Signed-in user for public pages. Uses getUser(), like the /app gate, so the two never disagree
 * and bounce a visitor between them. The root auth listener keeps it fresh.
 */
export const sessionUserQuery = queryOptions({
  queryKey: ["session-user"],
  queryFn: async () => {
    const { data } = await supabase.auth.getUser();
    return data.user;
  },
  staleTime: Infinity,
});

export function useSessionUser() {
  return useQuery(sessionUserQuery).data ?? null;
}
