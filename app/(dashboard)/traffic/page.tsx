"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, AreaChart, Area } from "recharts"
import { Car, Clock, TrendingUp, AlertTriangle, CheckCircle, Navigation } from "lucide-react"

// Mock traffic data
const trafficFlowData = [
  { time: "06:00", mainSt: 120, parkAve: 80, broadway: 95 },
  { time: "07:00", mainSt: 180, parkAve: 140, broadway: 160 },
  { time: "08:00", mainSt: 320, parkAve: 280, broadway: 300 },
  { time: "09:00", mainSt: 280, parkAve: 240, broadway: 250 },
  { time: "10:00", mainSt: 200, parkAve: 180, broadway: 190 },
  { time: "11:00", mainSt: 220, parkAve: 200, broadway: 210 },
  { time: "12:00", mainSt: 250, parkAve: 230, broadway: 240 },
]

const congestionData = [
  { day: "Mon", level: 65 },
  { day: "Tue", level: 70 },
  { day: "Wed", level: 68 },
  { day: "Thu", level: 75 },
  { day: "Fri", level: 85 },
  { day: "Sat", level: 45 },
  { day: "Sun", level: 35 },
]

const incidents = [
  { id: 1, type: "Accident", location: "Main St & 5th Ave", time: "2 min ago", severity: "high" },
  { id: 2, type: "Construction", location: "Broadway & 3rd St", time: "1 hour ago", severity: "medium" },
  { id: 3, type: "Event", location: "City Park Area", time: "3 hours ago", severity: "low" },
  { id: 4, type: "Road Closure", location: "Park Ave", time: "5 hours ago", severity: "high" },
]

const trafficLights = [
  { id: 1, location: "Main St & 1st Ave", status: "optimal", lastUpdate: "2 min ago" },
  { id: 2, location: "Broadway & 2nd St", status: "warning", lastUpdate: "5 min ago" },
  { id: 3, location: "Park Ave & 3rd St", status: "optimal", lastUpdate: "1 min ago" },
  { id: 4, location: "Main St & 4th Ave", status: "error", lastUpdate: "10 min ago" },
]

export default function TrafficPage() {
  const downloadTrafficReport = () => {
    const reportData = {
      title: "Traffic Insights Report",
      generatedAt: new Date().toISOString(),
      summary: {
        currentTraffic: 2847,
        avgSpeed: "42 mph",
        activeIncidents: 4,
        congestionLevel: "Medium (68%)",
      },
      trafficFlowData: trafficFlowData,
      congestionData: congestionData,
      incidents: incidents,
      trafficLights: trafficLights,
    }

    const dataStr = JSON.stringify(reportData, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)

    const link = document.createElement("a")
    link.href = url
    link.download = `traffic-report-${new Date().toISOString().split("T")[0]}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Traffic Insights</h1>
          <p className="text-muted-foreground">Real-time traffic monitoring and intelligent flow optimization</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Navigation className="mr-2 h-4 w-4" />
            Route Optimizer
          </Button>
          <Button onClick={downloadTrafficReport}>
            <TrendingUp className="mr-2 h-4 w-4" />
            Traffic Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="glassmorphism">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Traffic</CardTitle>
            <Car className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,847</div>
            <p className="text-xs text-muted-foreground">vehicles in city center</p>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Speed</CardTitle>
            <Navigation className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42 mph</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+5 mph</span> from yesterday
            </p>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Incidents</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground">2 high priority</p>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Congestion Level</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Medium</div>
            <p className="text-xs text-muted-foreground">68% congestion index</p>
          </CardContent>
        </Card>
      </div>

      {/* Traffic Flow Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Real-time Traffic Flow</CardTitle>
          <CardDescription>Vehicle count by major routes throughout the day</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              mainSt: {
                label: "Main Street",
                color: "hsl(var(--chart-1))",
              },
              parkAve: {
                label: "Park Avenue",
                color: "hsl(var(--chart-2))",
              },
              broadway: {
                label: "Broadway",
                color: "hsl(var(--chart-3))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trafficFlowData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  type="monotone"
                  dataKey="mainSt"
                  stackId="1"
                  stroke="var(--color-mainSt)"
                  fill="var(--color-mainSt)"
                  fillOpacity={0.3}
                />
                <Area
                  type="monotone"
                  dataKey="parkAve"
                  stackId="1"
                  stroke="var(--color-parkAve)"
                  fill="var(--color-parkAve)"
                  fillOpacity={0.3}
                />
                <Area
                  type="monotone"
                  dataKey="broadway"
                  stackId="1"
                  stroke="var(--color-broadway)"
                  fill="var(--color-broadway)"
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Congestion Levels */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Congestion Patterns</CardTitle>
          <CardDescription>Average congestion levels by day of week</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              level: {
                label: "Congestion Level",
                color: "hsl(var(--chart-1))",
              },
            }}
            className="h-[200px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={congestionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="level" fill="var(--color-level)" radius={4} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Incidents and Traffic Lights */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Active Incidents */}
        <Card>
          <CardHeader>
            <CardTitle>Active Traffic Incidents</CardTitle>
            <CardDescription>Current incidents affecting traffic flow</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {incidents.map((incident) => (
                <div key={incident.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle
                      className={`h-4 w-4 ${
                        incident.severity === "high"
                          ? "text-red-500"
                          : incident.severity === "medium"
                            ? "text-yellow-500"
                            : "text-blue-500"
                      }`}
                    />
                    <div>
                      <p className="font-medium">{incident.type}</p>
                      <p className="text-sm text-muted-foreground">{incident.location}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge
                      variant={
                        incident.severity === "high"
                          ? "destructive"
                          : incident.severity === "medium"
                            ? "default"
                            : "secondary"
                      }
                    >
                      {incident.severity}
                    </Badge>
                    <p className="text-xs text-muted-foreground">{incident.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Traffic Light Status */}
        <Card>
          <CardHeader>
            <CardTitle>Traffic Light Status</CardTitle>
            <CardDescription>Smart traffic light system monitoring</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {trafficLights.map((light) => (
                <div key={light.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        light.status === "optimal"
                          ? "bg-green-500"
                          : light.status === "warning"
                            ? "bg-yellow-500"
                            : "bg-red-500"
                      }`}
                    />
                    <div>
                      <p className="font-medium">{light.location}</p>
                      <p className="text-sm text-muted-foreground">Last update: {light.lastUpdate}</p>
                    </div>
                  </div>
                  <Badge
                    variant={
                      light.status === "optimal" ? "default" : light.status === "warning" ? "secondary" : "destructive"
                    }
                  >
                    {light.status === "optimal" && <CheckCircle className="w-3 h-3 mr-1" />}
                    {light.status === "warning" && <Clock className="w-3 h-3 mr-1" />}
                    {light.status === "error" && <AlertTriangle className="w-3 h-3 mr-1" />}
                    {light.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
