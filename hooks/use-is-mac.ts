"use client"

import * as React from "react"

function subscribe() {
  return () => {}
}

// The server can't know the platform, so it renders the Ctrl versions first.
function useIsMac() {
  return React.useSyncExternalStore(
    subscribe,
    () => /Mac|iPhone|iPad/.test(navigator.userAgent),
    () => false
  )
}

export { useIsMac }
