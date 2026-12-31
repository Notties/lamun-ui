import { BookmarkButton } from "@/components/beui/bookmark-button"

export default function BookmarkButtonDemo() {
  return (
    <div className="flex items-center gap-3">
      <BookmarkButton name="this article" />
      <BookmarkButton name="this article, too" showLabel={false} defaultSaved />
    </div>
  )
}
