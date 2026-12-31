import { Rating } from "@/components/arc/rating/rating"

export default function RatingSizesDemo() {
  return (
    <div className="flex flex-col items-center gap-5">
      <Rating size="sm" label="Small" defaultValue={3} />
      <Rating size="lg" label="Large" defaultValue={3} />
      <Rating label="Average score" value={4.5} allowHalf readOnly />
      <Rating label="After your stay" disabled />
    </div>
  )
}
