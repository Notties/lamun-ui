"use client"

import * as React from "react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"

export default function SkeletonSwapDemo() {
  const [loading, setLoading] = React.useState(false)

  async function reload() {
    setLoading(true)
    // Your request goes here.
    await new Promise((resolve) => setTimeout(resolve, 1400))
    setLoading(false)
  }

  return (
    <div className="flex w-full max-w-xs flex-col items-start gap-4">
      <div className="flex h-10 w-full items-center gap-3" aria-busy={loading}>
        {loading ? (
          <>
            <Skeleton className="size-10 rounded-full" />
            <div className="flex flex-col gap-2">
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="h-3 w-36" />
            </div>
          </>
        ) : (
          <>
            <Avatar size="lg">
              <AvatarFallback className="bg-card">MC</AvatarFallback>
            </Avatar>
            <div className="text-sm">
              <p className="font-medium">Maya Chen</p>
              <p className="text-muted-foreground">Owner, Rama 9 branch</p>
            </div>
          </>
        )}
      </div>
      <Button size="sm" variant="outline" disabled={loading} onClick={reload}>
        Load again
      </Button>
    </div>
  )
}
