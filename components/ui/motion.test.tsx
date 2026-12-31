import { describe, expect, test } from "bun:test"
import { NextIntlClientProvider } from "next-intl"
import { renderToStaticMarkup } from "react-dom/server"

import { CopyButton } from "@/components/docs/code-block"
import { Checkbox } from "@/components/ui/checkbox"
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import messages from "@/messages/en.json"

// The transitions.dev recipes need some structure in the markup; these pin it.
describe("motion markup", () => {
  // The check draws itself (stroke-dashoffset), so the path stays in the DOM
  // while unchecked; unchecking reverses the draw instead of removing it.
  test("a checkbox keeps its check path while unchecked", () => {
    const html = renderToStaticMarkup(<Checkbox aria-label="Done" />)
    expect(html).toContain("<path")
    expect(html).toContain('data-state="unchecked"')
  })

  // One indicator slides between the tabs instead of each tab painting its own.
  test("a tab list has one sliding indicator", () => {
    const html = renderToStaticMarkup(
      <Tabs defaultValue="a">
        <TabsList>
          <TabsTrigger value="a">A</TabsTrigger>
          <TabsTrigger value="b">B</TabsTrigger>
        </TabsList>
      </Tabs>
    )
    expect(html.match(/data-slot="tabs-indicator"/g)?.length).toBe(1)
    expect(html).toMatch(/<span[^>]*aria-hidden="true"[^>]*data-slot="tabs-indicator"/)
  })

  // A tab list can scroll sideways (overflow-x-auto); an underline that
  // reached past its bottom edge would make it scroll down too.
  test("the underline stays inside the tab list", () => {
    const html = renderToStaticMarkup(
      <Tabs defaultValue="a">
        <TabsList variant="line">
          <TabsTrigger value="a">A</TabsTrigger>
        </TabsList>
      </Tabs>
    )
    const indicator = html.match(/<span[^>]*data-slot="tabs-indicator"[^>]*class="([^"]*)"/)?.[1] ?? ""
    expect(indicator).toContain("bottom-0")
    expect(indicator).not.toMatch(/-bottom-/)
  })

  // Icon swap: both icons share one slot and cross-fade.
  test("the copy button holds both icons", () => {
    const html = renderToStaticMarkup(
      <NextIntlClientProvider locale="en" messages={messages}>
        <CopyButton value="x" />
      </NextIntlClientProvider>
    )
    expect(html.match(/data-icon-swap="(copy|copied)"/g)).toEqual([
      'data-icon-swap="copy"',
      'data-icon-swap="copied"',
    ])
  })

  // The thumb bounces only after someone flips it, never on page load.
  test("a switch doesn't animate on mount", () => {
    const html = renderToStaticMarkup(<Switch defaultChecked aria-label="On" />)
    expect(html).not.toContain("data-animate")
  })

  test("collapsible content grows and shrinks", () => {
    const html = renderToStaticMarkup(
      <Collapsible open>
        <CollapsibleContent>Body</CollapsibleContent>
      </Collapsible>
    )
    expect(html).toContain("data-open:animate-collapsible-open")
    expect(html).toContain("data-closed:animate-collapsible-close")
    // A child's margin stays inside the box that shrinks (no jump at the end).
    expect(html).toContain("flow-root")
  })
})
