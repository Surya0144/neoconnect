import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function HubPage() {
  return (
    <div className="container mx-auto py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Public Hub</h1>
        <p className="text-muted-foreground">Transparency and impact tracking for all staff.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cases Resolved This Quarter</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">142</div>
            <p className="text-xs text-muted-foreground">+20.1% from last quarter</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Resolution Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.2 Days</div>
            <p className="text-xs text-muted-foreground">-1.5 days from last quarter</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Polls</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">Pending staff votes</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Quarterly Digest</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-4 py-2">
              <h3 className="font-semibold text-lg">New Safety Protocols Implemented</h3>
              <p className="text-sm text-muted-foreground">Based on your feedback from last month, we have installed new lighting in Parking Lot B.</p>
              <span className="text-xs text-blue-500 font-medium">Oct 24, 2024</span>
            </div>
            <div className="border-l-4 border-blue-500 pl-4 py-2">
              <h3 className="font-semibold text-lg">Cafeteria Menu Update</h3>
              <p className="text-sm text-muted-foreground">The results of the recent staff poll are in. Healthier options will be added starting next Monday.</p>
              <span className="text-xs text-blue-500 font-medium">Oct 15, 2024</span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Minutes Archive</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4 text-sm">
              <li className="flex justify-between items-center">
                <span>Q3 2024 Townhall Minutes</span>
                <a href="#" className="text-blue-500 hover:underline">Download PDF</a>
              </li>
              <li className="flex justify-between items-center">
                <span>September Management Review</span>
                <a href="#" className="text-blue-500 hover:underline">Download PDF</a>
              </li>
              <li className="flex justify-between items-center">
                <span>August Safety Committee</span>
                <a href="#" className="text-blue-500 hover:underline">Download PDF</a>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
