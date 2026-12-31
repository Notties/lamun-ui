"use client"

import { LogoMarquee } from "@/components/arc/blocks/logo-marquee/logo-marquee"

// Made-up marks. A real one is the URL of a single-color SVG.
function mark(shape: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${shape}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const brands = [
  { name: "Orbit", color: "#2f6fed", icon: mark('<path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10Z"/>') },
  { name: "Peak", icon: mark('<path d="M12 3 23 21H1Z"/>') },
  { name: "Quarter", color: "#d9730d", icon: mark('<path d="M3 3h8v8H3zM13 13h8v8h-8zM13 3a8 8 0 0 1 8 8h-8zM3 13h8v8a8 8 0 0 1-8-8z"/>') },
  { name: "Tide", color: "#0f7b6c", icon: mark('<path d="M2 7q5-5 10 0t10 0v4q-5 5-10 0T2 11zM2 15q5-5 10 0t10 0v4q-5 5-10 0T2 19z"/>') },
  { name: "Facet", icon: mark('<path d="m12 2 10 10-10 10L2 12Z"/>') },
  { name: "Stack", color: "#9065b0", icon: mark('<rect x="3" y="3" width="18" height="5" rx="2"/><rect x="3" y="10" width="13" height="5" rx="2"/><rect x="3" y="17" width="8" height="5" rx="2"/>') },
]

export default function LogoMarqueeDemo() {
  return (
    <LogoMarquee
      title="Works with your tools"
      description="Connect the apps your team already uses."
      brands={brands}
    />
  )
}
