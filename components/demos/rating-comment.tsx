"use client"

import * as React from "react"

import { Rating } from "@/components/arc/rating/rating"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"

export default function RatingCommentDemo() {
  const [stars, setStars] = React.useState(2)

  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-4">
      <Rating
        label="How was the delivery?"
        value={stars}
        onChange={setStars}
        valueLabels={["Awful", "Bad", "Okay", "Good", "Great"]}
      />
      {stars > 0 && stars < 4 && (
        <Textarea
          aria-label="What went wrong?"
          placeholder="What went wrong?"
          className="min-h-20"
        />
      )}
      <Button
        className="w-full"
        disabled={stars === 0}
        onClick={() => toast.success("Thank you")}
      >
        Send
      </Button>
    </div>
  )
}
