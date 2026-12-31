import { GalleryIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function CardMediaDemo() {
  return (
    <Card className="w-full max-w-xs overflow-hidden pt-0">
      <div className="flex aspect-video items-center justify-center bg-tag-blue text-tag-blue-foreground">
        <GalleryIcon className="size-8" />
      </div>
      <CardHeader>
        <CardTitle>Harbour suites</CardTitle>
        <CardDescription>Four rooms with a view of the pier</CardDescription>
      </CardHeader>
      <CardFooter>
        <Button variant="secondary" className="w-full">
          See rooms
        </Button>
      </CardFooter>
    </Card>
  )
}
