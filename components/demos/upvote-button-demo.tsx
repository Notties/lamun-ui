import { UpvoteButton } from "@/components/beui/upvote-button"

export default function UpvoteButtonDemo() {
  return (
    <div className="flex items-center gap-6">
      <UpvoteButton count={86} />
      <UpvoteButton count={86} orientation="horizontal" />
    </div>
  )
}
