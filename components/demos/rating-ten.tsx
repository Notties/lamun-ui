import { Rating } from "@/components/arc/rating/rating"

export default function RatingTenDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <Rating
        label="How likely are you to come back?"
        max={10}
        size="sm"
        defaultValue={8}
        description="1 is never, 10 is for sure"
      />
    </div>
  )
}
