const lines = Array.from(
  { length: 24 },
  (_, index) => `10:${String(index + 12)} Order ${1019 + index} was paid`
)

export default function ScrollAreaNewestDemo() {
  return (
    <div className="w-full max-w-xs overflow-hidden rounded-lg bg-card ring-1 ring-border">
      <div
        className="flex h-44 flex-col-reverse overflow-y-auto p-3 font-mono text-xs fade-edges"
        tabIndex={0}
        aria-label="Log"
      >
        <div className="flex flex-col gap-1.5">
          {lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>
    </div>
  )
}
