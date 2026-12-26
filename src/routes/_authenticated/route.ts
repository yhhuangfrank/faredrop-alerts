import type { User } from "@supabase/supabase-js";
import { redirect, useRouteLoaderData } from "react-router";

import { supabase } from "@/integrations/supabase/client";

export const AUTHENTICATED_ROUTE_ID = "_authenticated";

/** Loader of the layout route around every signed-in page: the single auth gate. */
export async function requireUser(): Promise<User> {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) throw redirect("/auth");
  return data.user;
}

/** The user the gate let through. Only for pages nested under the gate. */
export function useAuthenticatedUser(): User {
  const user = useRouteLoaderData<User>(AUTHENTICATED_ROUTE_ID);
  if (!user) throw new Error("useAuthenticatedUser must be used under the _authenticated route");
  return user;
}
