/** Space-separated id lists joined in order, without blanks or repeats; undefined when empty. */
export function joinIds(...lists: (string | undefined)[]) {
  const ids = [...new Set(lists.flatMap((list) => list?.split(/\s+/) ?? []).filter(Boolean))]
  return ids.length ? ids.join(" ") : undefined
}
