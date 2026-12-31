import { AnimatedCounter } from "@/components/arc/animated-counter/animated-counter"

export default function AnimatedCounterFormatsDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-12">
      <AnimatedCounter
        label="Uptime"
        value={99.98}
        decimals={2}
        suffix="%"
        animateOnView
      />
      <AnimatedCounter label="Customers" value={4820} suffix="+" animateOnView />
    </div>
  )
}
