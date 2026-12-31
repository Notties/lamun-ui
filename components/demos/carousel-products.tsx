"use client"

import { AddCircleIcon } from "@solar-icons/react/linear"
import { cn } from "cn"

import { Carousel } from "@/components/arc/carousel/carousel"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

const products = [
  { name: "กาแฟดริป", price: "฿85", color: "bg-tag-brown" },
  { name: "ชาเขียวมัทฉะ", price: "฿95", color: "bg-tag-green" },
  { name: "โกโก้เย็น", price: "฿75", color: "bg-tag-orange" },
  { name: "น้ำส้มคั้น", price: "฿60", color: "bg-tag-yellow" },
]

export default function CarouselProductsDemo() {
  return (
    <div className="w-full max-w-md">
      <Carousel
        label="เมนูแนะนำ"
        defaultIndex={1}
        slideSize="200px"
        slideLabel={(index, count) => `เมนูที่ ${index + 1} จาก ${count}`}
      >
        {products.map((product) => (
          <div
            key={product.name}
            className="overflow-hidden rounded-xl bg-card ring-1 ring-border"
          >
            <div className={cn("h-24", product.color)} />
            <div className="flex items-center justify-between gap-2 p-3">
              <div>
                <p className="text-sm font-medium">{product.name}</p>
                <p className="text-xs text-muted-foreground tabular-nums">
                  {product.price}
                </p>
              </div>
              <Button
                size="icon-sm"
                variant="outline"
                aria-label={`เพิ่ม ${product.name}`}
                onClick={() => toast.success(`เพิ่ม ${product.name} แล้ว`)}
              >
                <AddCircleIcon />
              </Button>
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  )
}
