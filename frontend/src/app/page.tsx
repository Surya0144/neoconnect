import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-8">
      <div className="space-y-4 max-w-2xl mx-auto">
        <h1 className="text-5xl font-extrabold tracking-tight lg:text-6xl">
          Welcome to <span className="text-blue-600">NeoConnect</span>
        </h1>
        <p className="text-xl text-muted-foreground">
          The central hub for staff feedback, safety reporting, and transparent case management.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl px-4">
        <div className="flex flex-col space-y-4 p-6 border rounded-lg bg-card text-card-foreground shadow-sm">
          <h2 className="text-2xl font-bold">Staff</h2>
          <p className="flex-1 text-muted-foreground">Submit feedback, complain about an issue, or report a safety concern.</p>
          <Link href="/submit" className="w-full">
            <Button className="w-full">Submit a Case</Button>
          </Link>
        </div>

        <div className="flex flex-col space-y-4 p-6 border rounded-lg bg-card text-card-foreground shadow-sm">
          <h2 className="text-2xl font-bold">Management</h2>
          <p className="flex-1 text-muted-foreground">Review, assign, and resolve active staff cases efficiently.</p>
          <Link href="/dashboard" className="w-full">
            <Button variant="secondary" className="w-full">Go to Inbox</Button>
          </Link>
        </div>

        <div className="flex flex-col space-y-4 p-6 border rounded-lg bg-card text-card-foreground shadow-sm">
          <h2 className="text-2xl font-bold">Everyone</h2>
          <p className="flex-1 text-muted-foreground">View system metrics, recent updates, and participate in staff polls.</p>
          <Link href="/hub" className="w-full">
            <Button variant="outline" className="w-full">Visit Public Hub</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
