"use client";

import { ReactNode } from "react";
import { NavBar } from "./NavBar";
import { Toast } from "./Toast";

export function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <NavBar />
      <main className="min-h-screen">{children}</main>
      <Toast />
    </>
  );
}
