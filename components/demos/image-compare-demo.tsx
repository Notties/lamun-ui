import { ImageCompare } from "@/components/arc/image-compare/image-compare"

// Any two elements work. In an app these are the two images.
function Scene({ className, label }: { className: string; label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex size-full items-end justify-center overflow-hidden ${className}`}
    >
      <div className="size-1/2 translate-y-1/3 rounded-full bg-current" />
    </div>
  )
}

export default function ImageCompareDemo() {
  return (
    <div className="w-full max-w-md">
      <ImageCompare
        before={<Scene label="Before" className="bg-secondary text-faint-foreground" />}
        after={<Scene label="After" className="bg-tag-blue text-primary" />}
        aspectRatio="16 / 9"
      />
    </div>
  )
}
