"use client"

import * as React from "react"
import { CloseIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function SelectClearDemo() {
  const [status, setStatus] = React.useState("paid")

  return (
    <div className="flex items-center gap-1">
      <Select value={status} onValueChange={setStatus}>
        <SelectTrigger className="w-40" aria-label="Status">
          <SelectValue placeholder="Any status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="paid">Paid</SelectItem>
          <SelectItem value="waiting">Waiting</SelectItem>
          <SelectItem value="refunded">Refunded</SelectItem>
        </SelectContent>
      </Select>
      {status && (
        <Button
          variant="ghost"
          size="icon"
          aria-label="Clear the status"
          onClick={() => setStatus("")}
        >
          <CloseIcon />
        </Button>
      )}
    </div>
  )
}
