import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const colors = [
  "bg-tag-blue text-tag-blue-foreground",
  "bg-tag-green text-tag-green-foreground",
  "bg-tag-orange text-tag-orange-foreground",
  "bg-tag-pink text-tag-pink-foreground",
  "bg-tag-purple text-tag-purple-foreground",
]
const colorOf = (name: string) =>
  colors[[...name].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % colors.length]
const people = ["Maya Chen", "Leo Park", "Sara Ruiz", "Tom Baker", "Anong Suk"]

export default function AvatarColorsDemo() {
  return (
    <div className="flex items-center gap-2">
      {people.map((name) => (
        <Avatar key={name} title={name}>
          <AvatarFallback className={colorOf(name)}>
            {name.split(" ").map((word) => word[0])}
          </AvatarFallback>
        </Avatar>
      ))}
    </div>
  )
}
