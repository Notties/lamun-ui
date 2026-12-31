import {
  BellIcon,
  ChatSquareIcon,
  ClockCircleIcon,
} from "@solar-icons/react/linear"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsLineDemo() {
  return (
    <Tabs defaultValue="updates" className="w-full max-w-sm gap-4">
      <TabsList variant="line">
        <TabsTrigger value="updates">
          <BellIcon data-icon="inline-start" />
          Updates
        </TabsTrigger>
        <TabsTrigger value="comments">
          <ChatSquareIcon data-icon="inline-start" />
          Comments
        </TabsTrigger>
        <TabsTrigger value="history">
          <ClockCircleIcon data-icon="inline-start" />
          History
        </TabsTrigger>
      </TabsList>
      <TabsContent value="updates" className="text-muted-foreground">
        No new updates in the pages you follow.
      </TabsContent>
      <TabsContent value="comments" className="text-muted-foreground">
        Comments you are mentioned in show up here.
      </TabsContent>
      <TabsContent value="history" className="text-muted-foreground">
        Every edit from the last 7 days.
      </TabsContent>
    </Tabs>
  )
}
