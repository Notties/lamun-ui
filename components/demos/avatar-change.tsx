"use client"

import * as React from "react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

export default function AvatarChangeDemo() {
  const [picture, setPicture] = React.useState("")

  return (
    <div className="flex items-center gap-4">
      <Avatar size="lg" className="size-16">
        <AvatarImage src={picture || undefined} alt="" />
        <AvatarFallback className="text-lg">MC</AvatarFallback>
      </Avatar>
      <div className="flex flex-col items-start gap-1.5">
        <div className="flex gap-2">
          <Button variant="outline" size="sm" asChild>
            <label className="cursor-pointer focus-within:ring-2 focus-within:ring-ring">
              {picture ? "Change" : "Add a picture"}
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(event) =>
                  setPicture(
                    event.target.files?.[0]
                      ? URL.createObjectURL(event.target.files[0])
                      : ""
                  )
                }
              />
            </label>
          </Button>
          {picture && (
            <Button variant="ghost" size="sm" onClick={() => setPicture("")}>
              Remove
            </Button>
          )}
        </div>
        <p className="text-xs text-muted-foreground">JPG or PNG, square looks best.</p>
      </div>
    </div>
  )
}
