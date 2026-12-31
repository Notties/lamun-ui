import { WaveText } from "@/components/arc/wave-text/wave-text"

export default function WaveTextColorDemo() {
  return (
    <div className="flex flex-col items-center gap-6 text-2xl font-medium">
      <WaveText
        text="Fresh every morning"
        trigger="hover"
        color="var(--tag-orange-foreground)"
        amplitude={0.8}
        stagger={0.05}
      />
      <WaveText
        text="อร่อยทุกเช้า"
        trigger="hover"
        color="var(--tag-green-foreground)"
        amplitude={0.25}
        stagger={0.015}
      />
    </div>
  )
}
