import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export default function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open in side peek</Button>
      </SheetTrigger>
      <SheetContent className="sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Product roadmap</SheetTitle>
          <SheetDescription>Last edited by Alex.</SheetDescription>
        </SheetHeader>
        <dl className="grid grid-cols-[7rem_1fr] items-center gap-y-3 px-5 text-sm">
          <dt className="text-muted-foreground">Status</dt>
          <dd>
            <Badge variant="blue" className="text-xs">
              In progress
            </Badge>
          </dd>
          <dt className="text-muted-foreground">Owner</dt>
          <dd className="flex items-center gap-2">
            <Avatar size="xs">
              <AvatarFallback>AL</AvatarFallback>
            </Avatar>
            Alex
          </dd>
          <dt className="text-muted-foreground">Quarter</dt>
          <dd>Q4</dd>
        </dl>
        <SheetFooter>
          <Button>Open as full page</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
