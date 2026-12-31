import { SignaturePad } from "@/components/arc/signature-pad/signature-pad"

export default function SignaturePadDemo() {
  return (
    <div className="w-full max-w-md">
      <SignaturePad signer="Ada Lovelace" fileName="ada-signature" />
    </div>
  )
}
