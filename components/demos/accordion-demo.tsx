import { Accordion } from "@/components/arc/accordion/accordion"

export default function AccordionDemo() {
  return (
    <div className="w-full max-w-md">
      <Accordion
        items={[
          {
            title: "Can I cancel anytime?",
            content: "Yes. Your plan stays active until the period ends.",
          },
          {
            title: "Do you offer refunds?",
            content: "Within 14 days of purchase, no questions asked.",
          },
          {
            title: "ออกใบกำกับภาษีให้ได้ไหม",
            content: "ได้ กรอกเลขผู้เสียภาษีในหน้าการชำระเงิน แล้วดาวน์โหลดได้ทันที",
          },
        ]}
      />
    </div>
  )
}
