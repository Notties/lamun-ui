import { Stepper } from "@/components/arc/stepper/stepper"

export default function StepperParcelDemo() {
  return (
    <div className="w-full max-w-xs">
      <Stepper
        label="สถานะพัสดุ"
        orientation="vertical"
        current={2}
        steps={[
          { id: "paid", label: "ชำระเงินแล้ว", description: "12 ต.ค. 14:20" },
          { id: "packed", label: "แพ็กของเสร็จ", description: "13 ต.ค. 09:05" },
          { id: "way", label: "กำลังไปส่ง", description: "ถึงวันนี้ก่อน 18:00" },
          { id: "done", label: "ส่งถึงแล้ว" },
        ]}
      />
    </div>
  )
}
