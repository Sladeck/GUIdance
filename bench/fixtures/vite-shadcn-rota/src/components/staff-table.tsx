import { useState } from "react"
import { useNavigate } from "react-router"
import { Pencil, Trash2 } from "lucide-react"

import { RemoveDialog } from "@/components/remove-dialog"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { StaffMember } from "@/lib/staff"

const dot: Record<StaffMember["status"], string> = {
  "on shift": "bg-emerald-500",
  off: "bg-neutral-300",
  "on leave": "bg-amber-400",
}

export function StaffTable({ rows }: { rows: StaffMember[] }) {
  const navigate = useNavigate()
  const [removing, setRemoving] = useState<StaffMember | null>(null)

  return (
    <>
      <Table className="min-w-[720px] text-xs">
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Ward</TableHead>
            <TableHead>Hours this week</TableHead>
            <TableHead />
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((s) => (
            <TableRow
              key={s.id}
              className="cursor-pointer"
              onClick={() => navigate(`/staff/${s.id}`)}
            >
              <TableCell className="font-medium">{s.name}</TableCell>
              <TableCell className="text-muted-foreground">{s.role}</TableCell>
              <TableCell>{s.ward}</TableCell>
              <TableCell>{s.hours}</TableCell>
              <TableCell>
                <span className={`inline-block size-2 rounded-full ${dot[s.status]}`} />
              </TableCell>
              <TableCell>
                <div className="flex justify-end gap-0.5">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-5"
                    onClick={(e) => {
                      e.stopPropagation()
                      navigate(`/staff/${s.id}`)
                    }}
                  >
                    <Pencil className="size-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-5"
                    onClick={(e) => {
                      e.stopPropagation()
                      setRemoving(s)
                    }}
                  >
                    <Trash2 className="size-3" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <RemoveDialog member={removing} onClose={() => setRemoving(null)} />
    </>
  )
}
