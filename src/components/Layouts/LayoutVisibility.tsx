"use client";

import { PropsWithChildren } from "react";
import { usePathname } from "next/navigation";

export default function LayoutVisibility({ children }: PropsWithChildren) {
  const pathname = usePathname() || "/";

  // Hide the main layout (sidebar/header) for any auth routes
  if (pathname.startsWith("/auth")) {
    return <>{null}</>;
  }

  return <>{children}</>;
}
