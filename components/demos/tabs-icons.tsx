import { ListIcon, MapIcon, WidgetIcon } from "@solar-icons/react/linear"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsIconsDemo() {
  return (
    <Tabs defaultValue="list" className="items-center">
      <TabsList>
        <TabsTrigger value="list">
          <ListIcon />
          List
        </TabsTrigger>
        <TabsTrigger value="board">
          <WidgetIcon />
          Board
        </TabsTrigger>
        <TabsTrigger value="map" aria-label="Map">
          <MapIcon />
        </TabsTrigger>
      </TabsList>
      <TabsContent value="list" className="text-sm text-muted-foreground">
        One order per line.
      </TabsContent>
      <TabsContent value="board" className="text-sm text-muted-foreground">
        Orders by status.
      </TabsContent>
      <TabsContent value="map" className="text-sm text-muted-foreground">
        Orders by province.
      </TabsContent>
    </Tabs>
  )
}
