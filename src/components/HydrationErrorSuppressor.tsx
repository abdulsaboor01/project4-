"use client";

if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
  const originalError = console.error.bind(console);
  console.error = (...args: unknown[]) => {
    const full = args.map(a => (typeof a === "string" ? a : JSON.stringify(a))).join(" ");
    if (full.includes("bis_skin_checked") || full.includes("bis_register") || full.includes("__processed_")) return;
    originalError(...args);
  };
}

export default function HydrationErrorSuppressor() {
  return null;
}
