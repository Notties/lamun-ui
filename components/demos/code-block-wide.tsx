import { CodeBlock } from "@/components/arc/code-block/code-block"

export default function CodeBlockWideDemo() {
  return (
    <div className="w-full max-w-sm">
      <CodeBlock
        filename="order.json"
        language="json"
        code={`{
  "id": "ORD-1042",
  "customer": { "name": "นก สุดา", "phone": "+66812345678", "address": "88/12 Rama 9 Road, Huai Khwang, Bangkok 10310" },
  "total": 1284
}`}
      />
    </div>
  )
}
