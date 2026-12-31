import { CodeBlock } from "@/components/arc/code-block/code-block"

const steps = [
  {
    title: "Get the code",
    code: "git clone https://example.com/shop.git",
    language: "bash",
  },
  {
    title: "Add your key",
    code: "SHOP_KEY=your-key-here",
    filename: ".env.local",
    language: "bash",
  },
  { title: "Start it", code: "bun dev", language: "bash" },
]

export default function CodeBlockStepsDemo() {
  return (
    <ol className="w-full max-w-lg space-y-5">
      {steps.map((step, index) => (
        <li key={step.title} className="flex gap-3">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-medium tabular-nums">
            {index + 1}
          </span>
          <div className="min-w-0 flex-1 space-y-2">
            <p className="text-sm font-medium">{step.title}</p>
            <CodeBlock
              code={step.code}
              filename={step.filename}
              language={step.language}
            />
          </div>
        </li>
      ))}
    </ol>
  )
}
