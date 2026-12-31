import { NextIntlClientProvider, type Messages } from "next-intl"
import { getMessages } from "next-intl/server"

/** What the client components of every page say. */
const everywhere = [
  "code",
  "language",
  "nav",
  "pages",
  "search",
  "shortcuts",
  "themes",
  "toc",
] as const

/**
 * Gives client components their words. Only the named groups of messages/*.json
 * are sent with the page; server components read all of them where they are.
 */
export async function ClientMessages({
  also = [],
  children,
}: {
  /** Groups this part of the page needs besides those of every page. */
  also?: (keyof Messages)[]
  children: React.ReactNode
}) {
  const messages = await getMessages()
  const sent = Object.fromEntries([...everywhere, ...also].map((group) => [group, messages[group]]))

  return <NextIntlClientProvider messages={sent}>{children}</NextIntlClientProvider>
}
