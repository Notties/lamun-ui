"use client"

import { HeartIcon, LikeIcon } from "@solar-icons/react/linear"

import { Reactions } from "@/components/arc/reactions/reactions"

const options = [
  { id: "like", label: "Like", icon: LikeIcon },
  { id: "love", label: "Love", icon: HeartIcon },
]

export default function ReactionsEmptyDemo() {
  return <Reactions label="Reactions to the update" options={options} />
}
