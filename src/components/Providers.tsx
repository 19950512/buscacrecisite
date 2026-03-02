"use client";

import { SessionProvider } from "next-auth/react";
import { UserProvider } from "@/app/contexts/UserContext";
import { ThemeProvider } from "@/components/ThemeProvider";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ThemeProvider>
        <UserProvider>{children}</UserProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}
