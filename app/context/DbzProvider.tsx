"use client";

import { createContext } from "react";
import { APIResponse } from "../types/apiresonse.";

export const DbzContext = createContext<Promise<APIResponse> | null>(null);

export default function DbzProvider({
  children,
  dbzPromise,
}: {
  children: React.ReactNode;
  dbzPromise: Promise<APIResponse>;
}) {
  return <DbzContext value={dbzPromise}>{children}</DbzContext>;
}
