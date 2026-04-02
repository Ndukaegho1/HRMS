import type { PropsWithChildren } from "react";

export function PlainLayout({ children }: PropsWithChildren) {
  return <main className="min-h-screen bg-white">{children}</main>;
}
