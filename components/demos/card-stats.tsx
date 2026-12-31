import { AltArrowRightIcon, FileTextIcon } from "@solar-icons/react/linear"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const stats = [
  { label: "Published sites", value: 0, detail: "No published sites" },
  { label: "Public forms", value: 0, detail: "No public forms" },
  { label: "Anyone with the link", value: 3, detail: null },
]

export default function CardStatsDemo() {
  return (
    <div className="grid w-full gap-3 sm:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardHeader>
            <CardDescription>{stat.label}</CardDescription>
            <CardTitle className="text-xl font-normal">{stat.value}</CardTitle>
            <CardAction>
              <Button
                variant="secondary"
                size="icon-xs"
                className="rounded-full text-icon"
                aria-label={`View ${stat.label.toLowerCase()}`}
              >
                <AltArrowRightIcon />
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            {stat.detail ?? (
              <span className="flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-sm bg-muted px-1 py-0.5 text-foreground ring-1 ring-input">
                  <FileTextIcon className="size-3.5 text-icon" />
                  Roadmap
                </span>
                +2
              </span>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
