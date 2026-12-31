import { Rating } from "@/components/arc/rating/rating"

export default function RatingThaiDemo() {
  return (
    <div className="flex flex-col items-center gap-6">
      <Rating
        label="รสชาติ"
        allowClear={false}
        emptyLabel="ยังไม่ให้คะแนน"
        valueLabels={["แย่", "พอใช้", "ดี", "ดีมาก", "อร่อยสุดๆ"]}
      />
      <Rating
        label="บริการ"
        allowClear={false}
        defaultValue={5}
        emptyLabel="ยังไม่ให้คะแนน"
        valueLabels={["แย่", "พอใช้", "ดี", "ดีมาก", "ประทับใจ"]}
      />
    </div>
  )
}
