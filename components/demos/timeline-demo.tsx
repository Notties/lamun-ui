import {
  CheckCircleIcon,
  CloseCircleIcon,
  PenIcon,
} from "@solar-icons/react/linear"

import { Timeline } from "@/components/arc/timeline/timeline"

const events = [
  {
    id: "e1",
    at: "2026-09-22T09:12:00Z",
    actor: "Maya",
    title: "merged Checkout redesign into main",
    meta: "PR #482",
    tone: "success" as const,
    icon: <CheckCircleIcon />,
  },
  {
    id: "e2",
    at: "2026-09-22T08:40:00Z",
    title: "Deploy failed",
    tone: "danger" as const,
    icon: <CloseCircleIcon />,
    detail: "Build step exited 1",
  },
  {
    id: "e3",
    at: "2026-09-21T15:05:00Z",
    actor: "Leo",
    title: "opened Checkout redesign",
    meta: "PR #482",
    icon: <PenIcon />,
  },
]

export default function TimelineDemo() {
  return (
    <div className="w-full max-w-md">
      <Timeline
        events={events}
        now={Date.UTC(2026, 8, 22, 10)}
        label="Project activity"
        maxHeight={420}
      />
    </div>
  )
}
