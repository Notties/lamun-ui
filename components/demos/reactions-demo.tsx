"use client"

import { ConfettiIcon, HeartIcon, LikeIcon } from "@solar-icons/react/linear"

import { Reactions } from "@/components/arc/reactions/reactions"

const options = [
  { id: "like", label: "Like", icon: LikeIcon },
  { id: "love", label: "Love", icon: HeartIcon },
  { id: "party", label: "Celebrate", icon: ConfettiIcon },
]

export default function ReactionsDemo() {
  return (
    <Reactions
      options={options}
      defaultValue={[
        { id: "like", count: 3, reacted: false },
        { id: "love", count: 1, reacted: true },
      ]}
    />
  )
}
