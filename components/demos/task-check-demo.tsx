import { TaskCheck } from "@/components/beui/task-check"

export default function TaskCheckDemo() {
  return (
    <div className="flex flex-col items-start gap-3.5">
      <TaskCheck defaultChecked>Count the stock</TaskCheck>
      <TaskCheck>Order more boxes</TaskCheck>
      <TaskCheck>Call the printer</TaskCheck>
    </div>
  )
}
