import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { createBrowserRouter, RouterProvider } from "react-router"

import "./index.css"
import Root from "@/routes/root"
import Schedule from "@/routes/schedule"
import Settings from "@/routes/settings"
import Staff from "@/routes/staff"
import StaffMemberPage from "@/routes/staff-member"

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Schedule },
      { path: "staff", Component: Staff },
      { path: "staff/:id", Component: StaffMemberPage },
      { path: "settings", Component: Settings },
    ],
  },
])

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
