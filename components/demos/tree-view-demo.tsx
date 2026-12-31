import { TreeView, type TreeNode } from "@/components/arc/tree-view/tree-view"

const files: TreeNode[] = [
  {
    id: "app",
    label: "app",
    children: [
      { id: "page", label: "page.tsx" },
      { id: "layout", label: "layout.tsx" },
    ],
  },
  {
    id: "components",
    label: "components",
    children: [{ id: "button", label: "button.tsx" }],
  },
  { id: "readme", label: "README.md" },
]

export default function TreeViewDemo() {
  return (
    <div className="w-full max-w-xs">
      <TreeView nodes={files} defaultExpandedIds={["app"]} />
    </div>
  )
}
