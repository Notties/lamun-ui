import { ElasticSlider } from "@/components/arc/elastic-slider/elastic-slider"

export default function ElasticSliderDisabledDemo() {
  return (
    <div className="w-full max-w-xs">
      <ElasticSlider label="Brightness" defaultValue={40} disabled />
    </div>
  )
}
