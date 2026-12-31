import { MultiSelect } from "@/components/arc/multi-select/multi-select"

export default function MultiSelectManyDemo() {
  return (
    <div className="w-full max-w-xs">
      <MultiSelect
        label="Branches"
        description="Reports cover every branch you pick."
        maxVisible={1}
        defaultValue={["bkk", "cnx", "hkt"]}
        options={[
          { value: "bkk", label: "กรุงเทพ" },
          { value: "cnx", label: "เชียงใหม่" },
          { value: "hkt", label: "ภูเก็ต" },
          { value: "kkc", label: "ขอนแก่น" },
        ]}
      />
    </div>
  )
}
