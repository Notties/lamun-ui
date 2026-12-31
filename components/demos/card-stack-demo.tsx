"use client"

import { CardStack } from "@/components/arc/card-stack/card-stack"

const cities = [
  { id: "cnx", name: "Chiang Mai", detail: "Old town and mountain air" },
  { id: "lis", name: "Lisbon", detail: "Hills, tiles and the ocean" },
  { id: "osl", name: "Oslo", detail: "Forests at the end of the tram" },
  { id: "kyo", name: "Kyoto", detail: "Temples and quiet lanes" },
]

export default function CardStackDemo() {
  return (
    <CardStack
      items={cities}
      getKey={(city) => city.id}
      getLabel={(city) => city.name}
      renderCard={(city) => (
        <div className="flex h-full flex-col justify-end p-5">
          <h3 className="text-title font-heading">{city.name}</h3>
          <p className="text-sm text-muted-foreground">{city.detail}</p>
        </div>
      )}
      labels={{ left: "Skip", right: "Shortlist" }}
    />
  )
}
