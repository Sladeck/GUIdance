import { Link, useParams } from "react-router"

import { staff } from "@/lib/staff"

export default function StaffMemberPage() {
  const { id } = useParams()
  const person = staff.find((s) => s.id === id)

  return (
    <div className="mx-auto max-w-5xl p-4 md:p-8">
      <Link to="/staff" className="text-sm underline">
        Back to staff
      </Link>
      <h1 className="mt-4 text-2xl font-semibold">{person?.name ?? "Not found"}</h1>
      {person && (
        <p className="mt-2">
          {person.role}, {person.ward}
        </p>
      )}
    </div>
  )
}
