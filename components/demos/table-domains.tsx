import { MenuDotsIcon, RoundArrowUpIcon } from "@solar-icons/react/bold"
import { PenIcon, TrashBinTrashIcon } from "@solar-icons/react/linear"

import { Badge, BadgeDot } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

function DomainActions() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Domain actions"
          className="text-icon"
        >
          <MenuDotsIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem>
          <PenIcon />
          Update domain name
        </DropdownMenuItem>
        <DropdownMenuItem variant="destructive" disabled>
          <TrashBinTrashIcon />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default function TableDomainsDemo() {
  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead>Domain</TableHead>
          <TableHead>Homepage</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="w-10">
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>
            <span className="rounded-sm bg-secondary px-1.5 py-0.5">
              acme.example.site
            </span>
          </TableCell>
          <TableCell className="text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <RoundArrowUpIcon className="size-4 text-link" />
              <a href="#" className="text-link hover:underline">
                Upgrade
              </a>
              to Plus
            </span>
          </TableCell>
          <TableCell>
            <Badge variant="success">
              <BadgeDot />
              Live
            </Badge>
          </TableCell>
          <TableCell className="text-right">
            <DomainActions />
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell>
            <span className="rounded-sm bg-secondary px-1.5 py-0.5">
              docs.acme.com
            </span>
          </TableCell>
          <TableCell>Help center</TableCell>
          <TableCell>
            <Badge variant="warning">Verifying</Badge>
          </TableCell>
          <TableCell className="text-right">
            <DomainActions />
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}
