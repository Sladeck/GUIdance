import { NavLink, Outlet } from "react-router"
import { Bell } from "lucide-react"

import { Button } from "@/components/ui/button"

const links = [
  { to: "/", label: "Schedule" },
  { to: "/staff", label: "Staff" },
  { to: "/settings", label: "Settings" },
]

export default function Root() {
  return (
    <div className="min-h-svh">
      <header className="flex h-14 items-center gap-6 border-b px-4">
        <span className="font-semibold">Rota</span>
        <nav className="flex gap-4 text-sm">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end
              className={({ isActive }) => (isActive ? "font-medium" : "text-muted-foreground")}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <Button variant="ghost" size="icon" className="ml-auto">
          <Bell />
          <span className="sr-only">Notifications</span>
        </Button>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
