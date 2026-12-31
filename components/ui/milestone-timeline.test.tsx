import { describe, expect, test } from "bun:test"
import { renderToStaticMarkup } from "react-dom/server"

import { Milestone, MilestoneTimeline, MilestoneTitle } from "@/components/ui/milestone-timeline"

const render = (props?: React.ComponentProps<typeof MilestoneTimeline>) =>
  renderToStaticMarkup(
    <MilestoneTimeline aria-label="Order" {...props}>
      <Milestone status="complete" time="22 Sep" dateTime="2026-09-22">
        <MilestoneTitle>Paid</MilestoneTitle>
      </Milestone>
      <Milestone status="current" progress={4} time="Today">
        <MilestoneTitle>On its way</MilestoneTitle>
      </Milestone>
      <Milestone>
        <MilestoneTitle>A note</MilestoneTitle>
      </Milestone>
    </MilestoneTimeline>
  )

const fills = (html: string) =>
  [...html.matchAll(/--milestone-fill:([\d.]+)/g)].map((match) => Number(match[1]))

describe("MilestoneTimeline", () => {
  // The marks and the line are only drawn, so the status has to be in words.
  test("says the status before the title, in the words it's given", () => {
    expect(render()).toContain("Completed: </span>")
    expect(render()).toContain("In progress: </span>")
    expect(render()).not.toContain("Not started")
    const thai = render({ labels: { complete: "เสร็จแล้ว" } })
    expect(thai).toContain("เสร็จแล้ว: </span>")
    expect(thai).toContain("In progress: </span>")
  })

  test("marks only the current milestone as the current step", () => {
    expect(render().match(/<li[^>]*aria-current="step"/g)).toHaveLength(1)
  })

  test("fills the line of what's done, and part of the current one's", () => {
    expect(fills(render())).toEqual([1, 1, 0])
  })

  test("a time without a date for machines is plain text", () => {
    const html = render()
    expect(html.match(/<time /g)).toHaveLength(1)
    expect(html).toContain('dateTime="2026-09-22"')
  })

  // Without scripts, or before they load, nothing may stay hidden.
  test("nothing waits to be scrolled to on the server", () => {
    expect(render()).not.toContain("data-waiting=")
  })
})
