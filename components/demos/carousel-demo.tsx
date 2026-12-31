import { Carousel } from "@/components/arc/carousel/carousel"

const slides = [
  { name: "Sea view", className: "bg-tag-blue text-tag-blue-foreground" },
  { name: "Garden", className: "bg-tag-green text-tag-green-foreground" },
  { name: "Loft", className: "bg-tag-orange text-tag-orange-foreground" },
]

export default function CarouselDemo() {
  return (
    <div className="w-full max-w-md">
      <Carousel label="Harbour suites">
        {slides.map((slide) => (
          <div
            key={slide.name}
            className={`flex aspect-video items-center justify-center rounded-xl text-lg font-medium ${slide.className}`}
          >
            {slide.name}
          </div>
        ))}
      </Carousel>
    </div>
  )
}
