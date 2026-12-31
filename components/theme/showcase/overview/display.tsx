import type { VariantProps } from "class-variance-authority"
import {
  AddIcon,
  BoxIcon,
  CheckCircleIcon,
  CloseCircleIcon,
  DangerTriangleIcon,
  InfoCircleIcon,
  LightbulbIcon,
} from "@solar-icons/react/linear"

import {
  Sample,
  type OverviewContent,
} from "@/components/theme/showcase/overview/cell"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar"
import { Badge, BadgeDot, type badgeVariants } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type BadgeVariant = NonNullable<VariantProps<typeof badgeVariants>["variant"]>

const tags: [BadgeVariant, string][] = [
  ["gray", "Gray"],
  ["brown", "Brown"],
  ["orange", "Orange"],
  ["yellow", "Yellow"],
  ["green", "Green"],
  ["blue", "Blue"],
  ["purple", "Purple"],
  ["pink", "Pink"],
  ["red", "Red"],
]

const avatarSizes = ["xs", "sm", "default", "lg"] as const

export const displayCells: Record<string, OverviewContent> = {
  badge: {
    content: (
      <>
        <Sample label="Status" className="flex flex-wrap items-center gap-1.5">
          <Badge>Beta</Badge>
          <Badge variant="secondary">Draft</Badge>
          <Badge variant="info">New</Badge>
          <Badge variant="success">
            <BadgeDot />
            Live
          </Badge>
          <Badge variant="warning">Pending</Badge>
          <Badge variant="destructive">Failed</Badge>
          <Badge variant="outline">Archived</Badge>
          <Badge variant="solid">12</Badge>
        </Sample>
        <Sample label="Tags" className="flex flex-wrap items-center gap-1.5">
          {tags.map(([variant, label]) => (
            <Badge key={variant} variant={variant} className="text-xs">
              {label}
            </Badge>
          ))}
        </Sample>
      </>
    ),
  },
  kbd: {
    content: (
      <>
        <Sample label="Keys and shortcuts" className="flex flex-wrap items-center gap-2">
          <Kbd>Esc</Kbd>
          <Kbd>Enter</Kbd>
          <KbdGroup keys={["mod", "K"]} />
          <KbdGroup keys={["mod", "shift", "L"]} />
        </Sample>
        <Sample label="In text">
          <p className="text-sm text-muted-foreground">
            Type <Kbd>/</Kbd> for blocks and <Kbd>@</Kbd> to mention someone.
          </p>
        </Sample>
      </>
    ),
  },
  avatar: {
    content: (
      <>
        <Sample label="Sizes" className="flex items-end gap-2">
          {avatarSizes.map((size) => (
            <Avatar key={size} size={size}>
              <AvatarFallback className="bg-tag-orange text-tag-orange-foreground">
                AL
              </AvatarFallback>
            </Avatar>
          ))}
        </Sample>
        <Sample label="Group and status" className="flex items-center gap-4">
          <AvatarGroup>
            <Avatar>
              <AvatarFallback className="bg-tag-blue text-tag-blue-foreground">
                MK
              </AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback className="bg-tag-purple text-tag-purple-foreground">
                SR
              </AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback className="bg-tag-green text-tag-green-foreground">
                JT
              </AvatarFallback>
            </Avatar>
            <AvatarGroupCount>+4</AvatarGroupCount>
          </AvatarGroup>
          <Avatar>
            <AvatarFallback>AL</AvatarFallback>
            <AvatarBadge className="bg-success-foreground" />
          </Avatar>
        </Sample>
      </>
    ),
  },
  card: {
    content: (
      <Card size="sm">
        <CardHeader>
          <CardDescription>Page views</CardDescription>
          <CardTitle className="text-2xl tabular-nums">12,408</CardTitle>
          <CardAction>
            <Badge variant="success">+12%</Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="text-xs text-muted-foreground">Last 30 days</CardFooter>
      </Card>
    ),
  },
  table: {
    content: (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Domain</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Visits</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">acme.site</TableCell>
            <TableCell>
              <Badge variant="success">
                <BadgeDot />
                Live
              </Badge>
            </TableCell>
            <TableCell className="text-right tabular-nums">2,341</TableCell>
          </TableRow>
          <TableRow data-state="selected">
            <TableCell className="font-medium">docs.acme.site</TableCell>
            <TableCell>
              <Badge variant="warning">Pending</Badge>
            </TableCell>
            <TableCell className="text-right tabular-nums">812</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">blog.acme.site</TableCell>
            <TableCell>
              <Badge variant="destructive">Failed</Badge>
            </TableCell>
            <TableCell className="text-right tabular-nums">0</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    ),
  },
  alert: {
    content: (
      <div className="flex flex-col gap-2">
        <Alert>
          <LightbulbIcon />
          <AlertTitle>Type / for commands</AlertTitle>
          <AlertDescription>Headings, lists, tables and more.</AlertDescription>
        </Alert>
        <Alert variant="info">
          <InfoCircleIcon />
          <AlertTitle>Sync runs every hour</AlertTitle>
        </Alert>
        <Alert variant="success">
          <CheckCircleIcon />
          <AlertTitle>Domain verified</AlertTitle>
        </Alert>
        <Alert variant="warning">
          <DangerTriangleIcon />
          <AlertTitle>Your plan renews in 3 days</AlertTitle>
        </Alert>
        <Alert variant="destructive">
          <CloseCircleIcon />
          <AlertTitle>Couldn&apos;t reach the server</AlertTitle>
        </Alert>
      </div>
    ),
  },
  empty: {
    content: (
      <Empty className="p-4">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <BoxIcon />
          </EmptyMedia>
          <EmptyTitle>No pages yet</EmptyTitle>
          <EmptyDescription>Create a page to start writing.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button size="sm">
            <AddIcon data-icon="inline-start" />
            New page
          </Button>
        </EmptyContent>
      </Empty>
    ),
  },
  skeleton: {
    content: (
      <>
        <div className="flex items-center gap-3">
          <Skeleton className="size-8 rounded-full" />
          <div className="flex flex-1 flex-col gap-1.5">
            <Skeleton className="h-3 w-3/5" />
            <Skeleton className="h-3 w-2/5" />
          </div>
        </div>
        <Skeleton className="h-16 w-full rounded-lg" />
        <div className="flex gap-2">
          <Skeleton className="h-7 w-20" />
          <Skeleton className="h-7 w-16" />
        </div>
      </>
    ),
  },
  spinner: {
    content: (
      <>
        <Sample label="Sizes" className="flex items-center gap-4">
          <Spinner className="size-3" />
          <Spinner />
          <Spinner className="size-5" />
          <Spinner className="size-6 text-primary" />
        </Sample>
        <Sample label="With text">
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Spinner />
            Syncing changes…
          </p>
        </Sample>
        <Sample label="In a button">
          <Button variant="outline" disabled>
            <Spinner data-icon="inline-start" />
            Publishing
          </Button>
        </Sample>
      </>
    ),
  },
  separator: {
    content: (
      <div className="text-sm">
        <p className="font-medium">Design system</p>
        <p className="text-xs text-muted-foreground">Tokens, components and docs.</p>
        <Separator className="my-3" />
        <div className="flex h-4 items-center gap-3 text-muted-foreground">
          <span>Docs</span>
          <Separator orientation="vertical" />
          <span>Changelog</span>
          <Separator orientation="vertical" />
          <span>Support</span>
        </div>
      </div>
    ),
  },
}
