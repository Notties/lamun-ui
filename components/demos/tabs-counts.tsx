import { BadgeCount } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsCountsDemo() {
  return (
    <Tabs defaultValue="open" className="w-full max-w-sm gap-3">
      <TabsList>
        <TabsTrigger value="open">
          Open <BadgeCount>4</BadgeCount>
        </TabsTrigger>
        <TabsTrigger value="closed">Closed</TabsTrigger>
        <TabsTrigger value="archive" disabled>
          Archive
        </TabsTrigger>
      </TabsList>
      <TabsContent value="open" className="text-muted-foreground">
        4 requests are waiting for a reply.
      </TabsContent>
      <TabsContent value="closed" className="text-muted-foreground">
        Closed requests stay for 90 days.
      </TabsContent>
    </Tabs>
  )
}
