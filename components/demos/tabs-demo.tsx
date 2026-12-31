import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsDemo() {
  return (
    <Tabs defaultValue="members" className="w-full max-w-sm gap-3">
      <TabsList>
        <TabsTrigger value="members">Members</TabsTrigger>
        <TabsTrigger value="guests">Guests</TabsTrigger>
        <TabsTrigger value="groups">Groups</TabsTrigger>
      </TabsList>
      <TabsContent value="members" className="text-muted-foreground">
        3 members can edit pages in this workspace.
      </TabsContent>
      <TabsContent value="guests" className="text-muted-foreground">
        Guests only see the pages shared with them.
      </TabsContent>
      <TabsContent value="groups" className="text-muted-foreground">
        Groups let you share with many people at once.
      </TabsContent>
    </Tabs>
  )
}
