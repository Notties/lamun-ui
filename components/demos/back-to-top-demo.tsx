"use client"

import { useRef } from "react"

import { BackToTop } from "@/components/beui/back-to-top"

export default function BackToTopDemo() {
  const listRef = useRef<HTMLDivElement>(null)

  return (
    <div className="relative w-full max-w-sm overflow-hidden rounded-lg border bg-card">
      <div ref={listRef} role="region" aria-label="Release notes" tabIndex={0} className="h-64 overflow-y-auto p-5 text-sm fade-edges">
        {Array.from({ length: 24 }, (_, index) => (
          <p key={index} className="border-b py-2.5 last:border-0">
            Version 2.{24 - index}
          </p>
        ))}
      </div>
      <BackToTop target={listRef} threshold={80} className="absolute right-4 bottom-4" />
    </div>
  )
}
