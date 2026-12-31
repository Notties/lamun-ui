"use client"

import * as React from "react"
import { VolumeLoudIcon, VolumeSmallIcon } from "@solar-icons/react/linear"

import { ElasticSlider } from "@/components/arc/elastic-slider/elastic-slider"

export default function ElasticSliderDemo() {
  const [volume, setVolume] = React.useState(60)

  return (
    <div className="w-full max-w-xs">
      <ElasticSlider
        label="Volume"
        value={volume}
        onValueChange={setVolume}
        format={(value) => `${value}%`}
        startIcon={<VolumeSmallIcon className="size-4" />}
        endIcon={<VolumeLoudIcon className="size-4" />}
      />
    </div>
  )
}
