import { Carousel } from "@/components/arc/carousel/carousel"

export default function CarouselSmallDemo() {
  return (
    <div className="w-full max-w-md">
      <Carousel label="Rooms" slideSize="220px">
        {["Sea view", "Garden", "Loft", "Studio", "Terrace"].map((room) => (
          <div
            key={room}
            className="flex aspect-4/3 items-end rounded-xl bg-card p-3 text-sm font-medium ring-1 ring-border"
          >
            {room}
          </div>
        ))}
      </Carousel>
    </div>
  )
}
