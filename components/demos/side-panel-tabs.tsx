"use client"

import * as React from "react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  SidePanel,
  SidePanelContent,
  SidePanelFooter,
  SidePanelHeader,
  SidePanelProvider,
  SidePanelTrigger,
} from "@/components/ui/side-panel"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const steps = [
  "Check the order number against the label.",
  "Use the smallest box that closes.",
  "Fill the gaps with paper, not plastic.",
  "Two strips of tape on each side.",
]

const changes = [
  { by: "Leo", when: "Today 08:30", what: "changed step 3" },
  { by: "Maya", when: "Mon 14:05", what: "added step 4" },
  { by: "Leo", when: "2 Oct", what: "wrote the first version" },
]

export default function SidePanelTabsDemo() {
  const [comments, setComments] = React.useState([
    { by: "Maya", when: "09:12", text: "Does a paper roll need a box?" },
    { by: "Leo", when: "09:40", text: "No, a label on the roll is enough." },
  ])

  function add(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const text = String(new FormData(form).get("comment")).trim()
    if (!text) return
    setComments((all) => [...all, { by: "You", when: "Now", text }])
    form.reset()
  }

  return (
    <div className="flex h-[400px] w-full overflow-hidden rounded-lg bg-background text-sm ring-1 ring-border">
      <SidePanelProvider
        defaultWidth={288}
        minWidth={240}
        maxWidth={336}
        pageMinWidth={240}
        keyboardShortcut={false}
      >
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-14 shrink-0 items-center justify-between gap-2 border-b pr-4 pl-5">
            <p className="truncate text-lead font-medium">Packing guide</p>
            <SidePanelTrigger aria-label="Comments and history" />
          </div>
          <ol className="flex list-decimal flex-col gap-3 py-4 pr-5 pl-9 leading-5 marker:text-muted-foreground">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>

        <SidePanel label="Comments and history">
          <Tabs defaultValue="comments" className="min-h-0 flex-1 gap-0">
            <SidePanelHeader>
              <TabsList aria-label="About this guide" className="w-full">
                <TabsTrigger value="comments">
                  Comments <span className="text-xs text-muted-foreground">{comments.length}</span>
                </TabsTrigger>
                <TabsTrigger value="history">History</TabsTrigger>
              </TabsList>
            </SidePanelHeader>

            <TabsContent value="comments" className="flex min-h-0 flex-1 flex-col">
              <SidePanelContent>
                <ul className="flex flex-col gap-4 px-5 pt-4">
                  {comments.map((comment, index) => (
                    <li key={index} className="flex gap-2.5">
                      <Avatar size="sm">
                        <AvatarFallback>{comment.by[0]}</AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <p className="flex items-baseline justify-between gap-2">
                          <span className="font-medium">{comment.by}</span>
                          <span className="text-xs text-muted-foreground">{comment.when}</span>
                        </p>
                        <p className="leading-5 text-pretty">{comment.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </SidePanelContent>
              <SidePanelFooter className="px-3">
                <form onSubmit={add} className="flex flex-1 gap-2">
                  <Input name="comment" aria-label="Your comment" placeholder="Write a comment" autoComplete="off" />
                  <Button type="submit" variant="outline">
                    Send
                  </Button>
                </form>
              </SidePanelFooter>
            </TabsContent>

            <TabsContent value="history" asChild>
              <SidePanelContent>
                <ul className="flex flex-col gap-3 px-5 pt-4">
                  {changes.map((change) => (
                    <li key={change.when}>
                      <span className="font-medium">{change.by}</span> {change.what}
                      <span className="block text-xs text-muted-foreground">{change.when}</span>
                    </li>
                  ))}
                </ul>
              </SidePanelContent>
            </TabsContent>
          </Tabs>
        </SidePanel>
      </SidePanelProvider>
    </div>
  )
}
