import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"

const branches = [
  "Asok",
  "Bang Na",
  "Chatuchak",
  "Don Mueang",
  "Ekkamai",
  "Huai Khwang",
  "Lat Phrao",
  "Phra Khanong",
  "Rama 9",
  "Thong Lo",
]

export default function CardScrollDemo() {
  return (
    <Card className="w-full max-w-xs gap-0 pb-0">
      <CardHeader className="border-b">
        <CardTitle>Branches</CardTitle>
        <CardDescription>{branches.length} are open today</CardDescription>
      </CardHeader>
      <ScrollArea className="h-44">
        <ul className="divide-y px-4">
          {branches.map((name) => (
            <li key={name} className="py-2.5">
              {name}
            </li>
          ))}
        </ul>
      </ScrollArea>
      <CardFooter className="border-t py-3">
        <Button variant="ghost" size="sm" className="w-full">
          See them on a map
        </Button>
      </CardFooter>
    </Card>
  )
}
