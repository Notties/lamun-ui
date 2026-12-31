import { CookieConsent } from "@/components/arc/cookie-consent/cookie-consent"

export default function CookieConsentCornerDemo() {
  return (
    <div className="relative h-80 w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
      <CookieConsent
        strategy="absolute"
        position="bottom-right"
        categories={[
          {
            id: "needed",
            label: "Needed",
            description: "Sign-in and safety",
            required: true,
          },
          { id: "stats", label: "Statistics", description: "How pages are used" },
        ]}
      />
    </div>
  )
}
