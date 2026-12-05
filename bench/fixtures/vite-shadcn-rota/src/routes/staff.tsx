import { useState } from "react"
import { Download, Plus, Search } from "lucide-react"

import { StaffTable } from "@/components/staff-table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { staff } from "@/lib/staff"

export default function Staff() {
  const [query, setQuery] = useState("")
  const rows = staff.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()))
  const onLeave = staff.filter((s) => s.status === "on leave").length

  return (
    <div className="mx-auto max-w-5xl p-4 md:p-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Staff</h1>
          <p className="text-sm text-muted-foreground">
            {rows.length} people · {onLeave} on leave this week
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" disabled>
            <Download /> Export
          </Button>
          <Button>
            <Plus /> Invite staff
          </Button>
        </div>
      </div>

      <div className="relative mb-4 max-w-sm">
        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search staff"
          className="pl-9"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <StaffTable rows={rows} />
    </div>
  )
}
