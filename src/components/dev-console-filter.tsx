"use client";

import { useEffect } from "react";

const reactDevtoolsChildrenSetMessage = "The children should not have changed if we pass in the same set.";

export function DevConsoleFilter() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "development") {
      return;
    }

    const originalError = console.error;

    console.error = (...args: unknown[]) => {
      const message = args.map((arg) => (typeof arg === "string" ? arg : "")).join(" ");

      if (message.includes(reactDevtoolsChildrenSetMessage)) {
        return;
      }

      originalError(...args);
    };

    return () => {
      console.error = originalError;
    };
  }, []);

  return null;
}
