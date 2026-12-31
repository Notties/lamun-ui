import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsFullDemo() {
  return (
    <Tabs defaultValue="delivery" className="w-full max-w-sm">
      <TabsList className="w-full">
        <TabsTrigger value="delivery" className="flex-1">
          Delivery
        </TabsTrigger>
        <TabsTrigger value="pickup" className="flex-1">
          Pick up
        </TabsTrigger>
      </TabsList>
      <TabsContent value="delivery" className="pt-2">
        <Input placeholder="Where to?" aria-label="Address" />
      </TabsContent>
      <TabsContent value="pickup" className="pt-2">
        <Input placeholder="Which branch?" aria-label="Branch" />
      </TabsContent>
    </Tabs>
  )
}
