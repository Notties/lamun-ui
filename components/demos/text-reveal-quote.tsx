import { TextReveal } from "@/components/arc/text-reveal/text-reveal"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function TextRevealQuoteDemo() {
  return (
    <figure className="flex max-w-md flex-col gap-4">
      <TextReveal
        as="p"
        className="text-xl leading-relaxed font-medium"
        text={"เมื่อก่อนนับสต็อกทั้งวัน\nตอนนี้ ครึ่งชั่วโมง ก็เสร็จ"}
      />
      <figcaption className="flex items-center gap-3 text-sm">
        <Avatar>
          <AvatarFallback>นก</AvatarFallback>
        </Avatar>
        <span>
          <span className="block font-medium">คุณนก สุดา</span>
          <span className="text-muted-foreground">เจ้าของร้านเครื่องเขียน</span>
        </span>
      </figcaption>
    </figure>
  )
}
