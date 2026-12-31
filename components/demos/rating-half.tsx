"use client"

import * as React from "react"

import { Rating } from "@/components/arc/rating/rating"

export default function RatingHalfDemo() {
  const [stars, setStars] = React.useState(3.5)

  return (
    <div className="flex flex-col items-center gap-6">
      <Rating label="Food" allowHalf value={stars} onChange={setStars} />
      <Rating
        label="Service"
        defaultValue={4}
        valueLabels={["Poor", "Fair", "Good", "Great", "Perfect"]}
      />
    </div>
  )
}
