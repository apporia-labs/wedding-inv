"use client";

import { useEffect, useState } from "react";

export function useClipboard(timeout = 1800) {
  const [copiedValue, setCopiedValue] = useState<string | null>(null);

  useEffect(() => {
    if (!copiedValue) return;
    const timeoutId = window.setTimeout(() => setCopiedValue(null), timeout);
    return () => window.clearTimeout(timeoutId);
  }, [copiedValue, timeout]);

  async function copy(value: string) {
    await navigator.clipboard.writeText(value);
    setCopiedValue(value);
  }

  return { copiedValue, copy };
}
