"use client"

import { ShareButton } from "@/components/beui/share-button"

export default function ShareButtonDemo() {
  return (
    <div className="pt-16">
      <ShareButton
        onAction={async (id) => {
          if (id === "copy") await navigator.clipboard.writeText(window.location.href)
        }}
      />
    </div>
  )
}
