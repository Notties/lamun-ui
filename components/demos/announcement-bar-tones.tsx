import { AnnouncementBar } from "@/components/arc/announcement-bar/announcement-bar"

export default function AnnouncementBarTonesDemo() {
  return (
    <div className="w-full">
      <AnnouncementBar
        label="Sale"
        tone="inverted"
        dismissible={false}
        messages={[
          {
            id: "sale",
            message: "Year-end prices end soon.",
            countdown: { to: "2027-12-31T17:00:00Z" },
            action: { label: "See plans", href: "#announcement-bar" },
          },
        ]}
      />
    </div>
  )
}
