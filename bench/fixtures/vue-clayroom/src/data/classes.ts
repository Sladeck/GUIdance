export type Level = "beginner" | "intermediate" | "advanced"

export type PotteryClass = {
  id: string
  title: string
  level: Level
  day: string
  time: string
  teacher: string
  spotsLeft: number
  capacity: number
  photo: string
}

export const classes: PotteryClass[] = [
  { id: "c1", title: "Wheel throwing basics", level: "beginner", day: "Tue 2 Dec", time: "18:30", teacher: "Mei", spotsLeft: 5, capacity: 8, photo: "/photos/wheel.jpg" },
  { id: "c2", title: "Handbuilt mugs", level: "beginner", day: "Wed 3 Dec", time: "19:00", teacher: "Owen", spotsLeft: 1, capacity: 10, photo: "/photos/mugs.jpg" },
  { id: "c3", title: "Glazing lab", level: "intermediate", day: "Thu 4 Dec", time: "18:00", teacher: "Mei", spotsLeft: 0, capacity: 6, photo: "/photos/glaze.jpg" },
  { id: "c4", title: "Trimming and feet", level: "intermediate", day: "Sat 6 Dec", time: "10:00", teacher: "Ines", spotsLeft: 3, capacity: 8, photo: "/photos/trim.jpg" },
  { id: "c5", title: "Large forms", level: "advanced", day: "Sun 7 Dec", time: "14:00", teacher: "Ines", spotsLeft: 2, capacity: 5, photo: "/photos/large.jpg" },
]

export type Booking = { id: string; classId: string }

// Cancelling inside 48 hours of the class keeps the fee, and the spot goes to the waitlist at once.
export const bookings: Booking[] = [
  { id: "b1", classId: "c1" },
  { id: "b2", classId: "c4" },
]
