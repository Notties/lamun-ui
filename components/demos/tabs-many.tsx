import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const months = ["January", "February", "March", "April", "May", "June", "July", "August"]

export default function TabsManyDemo() {
  return (
    <Tabs defaultValue="March" className="w-full max-w-sm">
      <div className="overflow-x-auto pb-1 fade-edges [scrollbar-width:none]">
        <TabsList variant="line" className="min-w-full justify-start">
          {months.map((month) => (
            <TabsTrigger key={month} value={month} className="flex-none">
              {month}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      {months.map((month) => (
        <TabsContent key={month} value={month} className="text-sm text-muted-foreground">
          Sales in {month}
        </TabsContent>
      ))}
    </Tabs>
  )
}
