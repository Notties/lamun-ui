import { CardIcon, QrCodeIcon, WalletMoneyIcon } from "@solar-icons/react/linear"

import { RadioCards } from "@/components/arc/radio-cards/radio-cards"

export default function RadioCardsPaymentDemo() {
  return (
    <div className="w-full max-w-md">
      <RadioCards
        aria-label="วิธีชำระเงิน"
        layout="list"
        defaultValue="promptpay"
        options={[
          {
            value: "promptpay",
            label: "พร้อมเพย์ QR",
            icon: <QrCodeIcon className="size-5" />,
            description: "สแกนด้วยแอปธนาคารไหนก็ได้",
            meta: "ฟรี",
          },
          {
            value: "card",
            label: "บัตรเครดิต",
            icon: <CardIcon className="size-5" />,
            description: "ผ่อน 0% ได้ถึง 6 เดือน",
            meta: "+3%",
          },
          {
            value: "cash",
            label: "เก็บเงินปลายทาง",
            icon: <WalletMoneyIcon className="size-5" />,
            disabled: true,
            disabledReason: "ใช้ได้กับยอดไม่เกิน 5,000 บาท",
          },
        ]}
      />
    </div>
  )
}
