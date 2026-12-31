import { ContactSection } from "@/components/arc/blocks/contact-section/contact-section"

export default function ContactSectionBranchesDemo() {
  return (
    <div className="w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
      <ContactSection
        variant="offices"
        title="Our branches"
        description="Come by, or write first."
        offices={[
          {
            city: "Rama 9",
            timeZone: "Asia/Bangkok",
            address: ["88/12 Rama 9 Road", "Bangkok 10310"],
            email: "r9@example.com",
            hours: [10, 20],
          },
          {
            city: "Chiang Mai",
            timeZone: "Asia/Bangkok",
            address: ["14 Nimman Road", "Chiang Mai 50200"],
            email: "cnx@example.com",
            hours: [9, 18],
          },
          {
            city: "Osaka",
            timeZone: "Asia/Tokyo",
            address: ["2-3 Umeda", "Osaka 530-0001"],
            email: "osaka@example.com",
            hours: [11, 21],
          },
        ]}
      />
    </div>
  )
}
