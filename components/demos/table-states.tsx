import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

function Head() {
  return (
    <TableHeader>
      <TableRow className="hover:bg-transparent">
        <TableHead>Name</TableHead>
        <TableHead>Owner</TableHead>
      </TableRow>
    </TableHeader>
  )
}

export default function TableStatesDemo() {
  return (
    <div className="flex w-full flex-col gap-8">
      <Table aria-label="Loading">
        <Head />
        <TableBody>
          {["w-32", "w-24", "w-40"].map((width) => (
            <TableRow key={width} className="hover:bg-transparent">
              <TableCell>
                <Skeleton className={`h-4 ${width}`} />
              </TableCell>
              <TableCell>
                <Skeleton className="h-4 w-16" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Table aria-label="Empty">
        <Head />
        <TableBody>
          <TableRow className="hover:bg-transparent">
            <TableCell colSpan={2} className="h-24 text-center text-muted-foreground">
              No projects match these filters.
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  )
}
