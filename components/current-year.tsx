"use client"

import { useSyncExternalStore } from "react"

const subscribe = () => () => {}

/**
 * The page is prerendered, so a server-rendered year would stay at the build year until the
 * next deploy. The prerendered HTML keeps the build year; the browser shows the current one.
 */
export function CurrentYear({ buildYear }: { buildYear: number }) {
  return useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => buildYear)
}
