"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsNextDemo() {
  const [step, setStep] = React.useState("size")

  return (
    <Tabs value={step} onValueChange={setStep} className="w-full max-w-sm gap-4">
      <TabsList variant="line">
        <TabsTrigger value="size">Size</TabsTrigger>
        <TabsTrigger value="color">Color</TabsTrigger>
        <TabsTrigger value="done">Done</TabsTrigger>
      </TabsList>
      <TabsContent value="size" className="flex items-center justify-between text-sm">
        Pick a size first.
        <Button size="sm" onClick={() => setStep("color")}>
          Next
        </Button>
      </TabsContent>
      <TabsContent value="color" className="flex items-center justify-between text-sm">
        Then a color.
        <Button size="sm" onClick={() => setStep("done")}>
          Next
        </Button>
      </TabsContent>
      <TabsContent value="done" className="flex items-center justify-between text-sm">
        That&apos;s all.
        <Button size="sm" variant="ghost" onClick={() => setStep("size")}>
          Start over
        </Button>
      </TabsContent>
    </Tabs>
  )
}
