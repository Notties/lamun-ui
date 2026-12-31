"use client"

import * as React from "react"

import { Rating } from "@/components/arc/rating/rating"

export default function RatingDemo() {
  const [stars, setStars] = React.useState(4)

  return <Rating label="Overall experience" value={stars} onChange={setStars} />
}
