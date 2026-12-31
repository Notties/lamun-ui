"use client"

import { HeartIcon, LightbulbIcon, LikeIcon } from "@solar-icons/react/linear"

import { Reactions } from "@/components/arc/reactions/reactions"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const options = [
  { id: "like", label: "Like", icon: LikeIcon },
  { id: "love", label: "Love", icon: HeartIcon },
  { id: "idea", label: "Good idea", icon: LightbulbIcon },
]

export default function ReactionsCommentDemo() {
  return (
    <div className="flex w-full max-w-sm gap-3 text-sm">
      <Avatar size="sm">
        <AvatarFallback>AS</AvatarFallback>
      </Avatar>
      <div className="flex flex-col gap-2">
        <p>
          <span className="font-medium">Anong Suk</span>
          <span className="ml-2 text-xs text-muted-foreground">10:24</span>
        </p>
        <p>Could we open at 9:00 on Saturdays? People are waiting at the door.</p>
        <Reactions
          label="Reactions to Anong's comment"
          options={options}
          defaultValue={[
            { id: "idea", count: 4, reacted: true },
            { id: "like", count: 2, reacted: false },
          ]}
        />
      </div>
    </div>
  )
}
