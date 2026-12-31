import { notFound } from "next/navigation"

// It never renders, so there's no navigation for Next to check in development.
export const instant = false

// Any other address: not-found.tsx, in the reader's language.
export default function UnknownPage() {
  notFound()
}
