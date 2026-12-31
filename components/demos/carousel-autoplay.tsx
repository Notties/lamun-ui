import { Carousel } from "@/components/arc/carousel/carousel"

export default function CarouselAutoplayDemo() {
  return (
    <div className="w-full max-w-md">
      <Carousel label="Tips" autoplay interval={4000} slideSize="100cqw">
        {[
          "Press / to add a block",
          "Drag a page to move it",
          "Type @ to mention someone",
        ].map((tip) => (
          <div
            key={tip}
            className="flex h-32 items-center justify-center rounded-xl bg-card px-6 text-center font-medium ring-1 ring-border"
          >
            {tip}
          </div>
        ))}
      </Carousel>
    </div>
  )
}
