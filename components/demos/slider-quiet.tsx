"use client"

import { VolumeLoudIcon, VolumeSmallIcon } from "@solar-icons/react/linear"

import { Slider } from "@/components/arc/slider/slider"

export default function SliderQuietDemo() {
  return (
    <div className="w-full max-w-sm">
      <Slider
        label="Volume"
        defaultValue={40}
        bubble={false}
        format={(value) => `${value}%`}
        start={<VolumeSmallIcon className="size-4" />}
        end={<VolumeLoudIcon className="size-4" />}
      />
    </div>
  )
}
