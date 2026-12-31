import { Rating } from "@/components/arc/rating/rating"

const counts = [
  [5, 182],
  [4, 64],
  [3, 21],
  [2, 8],
  [1, 5],
]

export default function RatingSummaryDemo() {
  return (
    <div className="flex w-full max-w-md flex-wrap items-center justify-center gap-x-8 gap-y-5">
      <div className="flex flex-col items-center gap-1">
        <p className="text-4xl font-semibold tabular-nums">4.5</p>
        <Rating
          label="Average of 280 reviews"
          size="sm"
          value={4.5}
          allowHalf
          readOnly
          showValue={false}
        />
      </div>
      <ul className="min-w-48 flex-1 space-y-1.5">
        {counts.map(([stars, count]) => (
          <li key={stars} className="flex items-center gap-3 text-xs tabular-nums">
            <span className="w-2">{stars}</span>
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
              <span
                className="block h-full rounded-full bg-primary"
                style={{ width: `${(count / 280) * 100}%` }}
              />
            </span>
            <span className="w-7 text-right text-muted-foreground">{count}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
