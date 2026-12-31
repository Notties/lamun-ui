import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export default function CardLoadingDemo() {
  return (
    <div
      className="grid w-full max-w-lg gap-3 sm:grid-cols-2"
      role="status"
      aria-label="Loading"
    >
      {[0, 1].map((card) => (
        <Card key={card} size="sm">
          <CardHeader>
            <Skeleton className="h-4 w-24" />
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            <Skeleton className="h-7 w-32" />
            <Skeleton className="h-3 w-20" />
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
