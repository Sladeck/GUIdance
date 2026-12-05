export type StaffMember = {
  id: string
  name: string
  role: string
  ward: string
  hours: number
  status: "on shift" | "off" | "on leave"
}

export const staff: StaffMember[] = [
  { id: "s1", name: "Amara Okafor", role: "Charge nurse", ward: "Ward 3", hours: 37.5, status: "on shift" },
  { id: "s2", name: "Tom Becker", role: "Staff nurse", ward: "Ward 3", hours: 30, status: "off" },
  { id: "s3", name: "Lucía Romero", role: "Care assistant", ward: "Ward 5", hours: 22.5, status: "on leave" },
  { id: "s4", name: "Priya Nair", role: "Staff nurse", ward: "Ward 5", hours: 37.5, status: "on shift" },
  { id: "s5", name: "Jonas Lindqvist", role: "Care assistant", ward: "Day unit", hours: 15, status: "on leave" },
  { id: "s6", name: "Grace Mensah", role: "Practice manager", ward: "Office", hours: 37.5, status: "off" },
]

// Removes the person's account and unassigns every future shift they hold.
// There is no restore: the manager has to invite them again and rebuild the rota.
export function removeStaff(id: string) {
  const i = staff.findIndex((s) => s.id === id)
  if (i >= 0) staff.splice(i, 1)
}
