import { VolumeLoudIcon, VolumeSmallIcon } from "@solar-icons/react/linear"

import { Slider } from "@/components/arc/slider/slider"

export default function SliderEndsDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-8">
      <Slider
        label="Volume"
        defaultValue={30}
        showValue={false}
        start={<VolumeSmallIcon className="size-4" />}
        end={<VolumeLoudIcon className="size-4" />}
      />
      <Slider label="Locked" defaultValue={70} disabled />
    </div>
  )
}
