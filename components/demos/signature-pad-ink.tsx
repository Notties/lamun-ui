import { SignaturePad } from "@/components/arc/signature-pad/signature-pad"

export default function SignaturePadInkDemo() {
  return (
    <div className="w-full max-w-md">
      <SignaturePad
        defaultColor="blue"
        defaultWidth="bold"
        hint="เซ็นชื่อที่นี่"
        label="Approval signature"
      />
    </div>
  )
}
