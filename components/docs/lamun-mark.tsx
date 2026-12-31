import * as React from "react"

// Lamun is Thai for gentle, so its L is one line with a soft bend and round
// ends. app/icon.svg and app/favicon.ico are the same drawing.
function LamunMark(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden {...props}>
      <rect width="32" height="32" rx="9" className="fill-foreground" />
      <path d="M12 8.5v9.5a5 5 0 0 0 5 5h4.5" strokeWidth="4" strokeLinecap="round" className="stroke-background" />
    </svg>
  )
}

export { LamunMark }
