import { LogoMarquee } from "@/components/arc/blocks/logo-marquee/logo-marquee"

const svg = (shape: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${shape}</svg>`)}`
const brands = [
  {
    name: "ริมน้ำ",
    icon: svg('<path d="M2 8q5-5 10 0t10 0v3q-5 5-10 0T2 11z"/>'),
    color: "#2f6fed",
  },
  {
    name: "Two Tone",
    icon: svg('<circle cx="9" cy="12" r="7"/><circle cx="16" cy="12" r="6"/>'),
    colorIcon: svg(
      '<circle cx="9" cy="12" r="7" fill="#e8590c"/><circle cx="16" cy="12" r="6" fill="#1c7ed6" fill-opacity=".85"/>'
    ),
  },
  {
    name: "ใบไม้",
    icon: svg('<path d="M4 20C4 9 11 4 21 3c0 11-6 17-15 16z"/>'),
    color: "#2b8a3e",
  },
  { name: "Corner", icon: svg('<path d="M3 3h18v7H10v11H3z"/>') },
  {
    name: "Sunday",
    icon: svg(
      '<circle cx="12" cy="12" r="5"/><path d="M11 1h2v4h-2zM11 19h2v4h-2zM1 11h4v2H1zM19 11h4v2h-4z"/>'
    ),
    color: "#e67700",
  },
]

export default function LogoMarqueeNamesDemo() {
  return (
    <LogoMarquee
      title="ร้านที่ใช้อยู่ทุกวัน"
      description="ชื่อสมมติ ใส่ไว้เป็นตัวอย่าง"
      brands={brands}
    />
  )
}
