"use client";

import { authClient } from "@/lib/auth-client";

const useAuth = () => {
  const { data: session, isPending, error } = authClient.useSession();

  // Get logged-in user
  const user = session?.user || null;

  // Check login status
  const isAuthenticated = !!user;

  return {
    user,
    session,
    isPending,
    isAuthenticated,
    error,
  };
};

export default useAuth;
