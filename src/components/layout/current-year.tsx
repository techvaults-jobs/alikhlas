"use client";

import { useEffect, useState } from "react";

// Reads the clock after mount so the prerendered shell stays static.
export function CurrentYear() {
  const [year, setYear] = useState<number | null>(null);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- one-off client read
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span>{year ?? "2026"}</span>;
}
