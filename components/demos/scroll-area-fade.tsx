import { Button } from "@/components/ui/button"

const days = [
  { day: "Friday 25 Dec", plans: ["Send the holiday hours", "Close the books for week 51"] },
  { day: "Monday 28 Dec", plans: ["Call the landlord", "Count the stock in Chiang Mai"] },
  { day: "Thursday 31 Dec", plans: ["New Year's Eve", "Anan's last day"] },
  { day: "Monday 4 Jan", plans: ["Everyone's back", "Open the shop in Hat Yai"] },
]

export default function ScrollAreaFadeDemo() {
  return (
    <div className="flex h-72 w-full max-w-xs flex-col overflow-hidden rounded-xl bg-card ring-1 ring-border">
      <h3 className="px-4 pt-3.5 pb-2 text-base font-medium">Coming up</h3>
      <div tabIndex={0} role="region" aria-label="Coming up" className="min-h-0 flex-1 overflow-y-auto px-4 pb-3 fade-edges">
        {days.map(({ day, plans }) => (
          <section key={day} className="py-2">
            <h4 className="text-xs font-medium text-muted-foreground">{day}</h4>
            {plans.map((plan) => (
              <p key={plan} className="py-1.5 text-sm">
                {plan}
              </p>
            ))}
          </section>
        ))}
      </div>
      <div className="px-4 py-3">
        <Button variant="outline" size="sm" className="w-full">
          See the whole month
        </Button>
      </div>
    </div>
  )
}
