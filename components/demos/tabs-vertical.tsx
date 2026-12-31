import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsVerticalDemo() {
  return (
    <Tabs defaultValue="profile" orientation="vertical" className="w-full max-w-md gap-6">
      <TabsList>
        <TabsTrigger value="profile">Profile</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
        <TabsTrigger value="billing">Billing</TabsTrigger>
      </TabsList>
      <TabsContent value="profile" className="text-muted-foreground">
        Your name, photo and language.
      </TabsContent>
      <TabsContent value="security" className="text-muted-foreground">
        Password and signed-in devices.
      </TabsContent>
      <TabsContent value="billing" className="text-muted-foreground">
        Plan, invoices and tax details.
      </TabsContent>
    </Tabs>
  )
}
