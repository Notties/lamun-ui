"use client"

import * as React from "react"
import { cn } from "cn"

import { Carousel } from "@/components/arc/carousel/carousel"

const rooms = [
  { name: "Sea view", className: "bg-tag-blue text-tag-blue-foreground" },
  { name: "Garden", className: "bg-tag-green text-tag-green-foreground" },
  { name: "Loft", className: "bg-tag-orange text-tag-orange-foreground" },
  { name: "Studio", className: "bg-tag-purple text-tag-purple-foreground" },
]

export default function CarouselThumbnailsDemo() {
  const [index, setIndex] = React.useState(1)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Carousel label="Rooms" index={index} onIndexChange={setIndex} slideSize="100cqw">
        {rooms.map((room) => (
          <div
            key={room.name}
            className={cn(
              "flex aspect-video items-center justify-center rounded-xl text-lg font-medium",
              room.className
            )}
          >
            {room.name}
          </div>
        ))}
      </Carousel>
      <div className="grid grid-cols-4 gap-2">
        {rooms.map((room, position) => (
          <button
            key={room.name}
            type="button"
            aria-label={`Show ${room.name}`}
            aria-pressed={index === position}
            onClick={() => setIndex(position)}
            className={cn(
              "h-12 rounded-md ring-offset-2 ring-offset-background transition-shadow outline-none focus-visible:ring-2 focus-visible:ring-ring",
              room.className,
              index === position && "ring-2 ring-primary"
            )}
          />
        ))}
      </div>
    </div>
  )
}
