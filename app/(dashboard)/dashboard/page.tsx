"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { ArrowUp, ArrowDown, Users, Car, Zap, Leaf, Phone, TrendingUp, AlertCircle, CheckCircle } from "lucide-react"

// Mock data for dashboard
const trafficData = [
  { hour: "00:00", vehicles: 120 },
  { hour: "04:00", vehicles: 80 },
  { hour: "08:00", vehicles: 450 },
  { hour: "12:00", vehicles: 380 },
  { hour: "16:00", vehicles: 520 },
  { hour: "20:00", vehicles: 290 },
]

const energyData = [
  { month: "Jan", consumption: 450, generation: 380 },
  { month: "Feb", consumption: 420, generation: 400 },
  { month: "Mar", consumption: 480, generation: 450 },
  { month: "Apr", consumption: 460, generation: 480 },
  { month: "May", consumption: 500, generation: 520 },
  { month: "Jun", consumption: 480, generation: 490 },
]

const airQualityData = [
  { name: "Good", value: 45, color: "#22c55e" },
  { name: "Moderate", value: 35, color: "#eab308" },
  { name: "Poor", value: 20, color: "#ef4444" },
]

const serviceRequests = [
  { id: 1, type: "Street Light", status: "resolved", priority: "low" },
  { id: 2, type: "Pothole", status: "in-progress", priority: "high" },
  { id: 3, type: "Tree Trimming", status: "pending", priority: "medium" },
  { id: 4, type: "Waste Collection", status: "resolved", priority: "low" },
]

const downloadReport = () => {
  // Create mock report data
  const reportData = {
    title: "Smart City Dashboard Report",
    generatedAt: new Date().toISOString(),
    summary: {
      activeCitizens: 124532,
      trafficFlow: 1247,
      energyUsage: "89.2%",
      airQuality: "Good (AQI: 45)",
    },
    trafficData: trafficData,
    energyData: energyData,
    airQualityData: airQualityData,
    serviceRequests: serviceRequests,
  }

  // Convert to JSON and create downloadable file
  const dataStr = JSON.stringify(reportData, null, 2)
  const dataBlob = new Blob([dataStr], { type: "application/json" })
  const url = URL.createObjectURL(dataBlob)

  // Create download link
  const link = document.createElement("a")
  link.href = url
  link.download = `smart-city-dashboard-report-${new Date().toISOString().split("T")[0]}.json`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's what's happening in your smart city.</p>
        </div>
        <Button onClick={downloadReport}>
          <TrendingUp className="mr-2 h-4 w-4" />
          Generate Report
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="glassmorphism">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Citizens</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">124,532</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <ArrowUp className="w-3 h-3 mr-1" />
                +2.1%
              </span>
              from last month
            </p>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Traffic Flow</CardTitle>
            <Car className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,247</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-red-600 flex items-center">
                <ArrowDown className="w-3 h-3 mr-1" />
                -5.4%
              </span>
              vehicles/hour
            </p>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Energy Usage</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89.2%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <ArrowUp className="w-3 h-3 mr-1" />
                +12%
              </span>
              efficiency
            </p>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Air Quality</CardTitle>
            <Leaf className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Good</div>
            <p className="text-xs text-muted-foreground">AQI: 45 - Healthy air</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* Traffic Chart */}
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle>Traffic Flow Today</CardTitle>
            <CardDescription>Hourly vehicle count across the city</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                vehicles: {
                  label: "Vehicles",
                  color: "hsl(var(--chart-1))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trafficData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="vehicles" fill="var(--color-vehicles)" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Air Quality Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Air Quality Distribution</CardTitle>
            <CardDescription>City-wide air quality levels</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                good: { label: "Good", color: "#22c55e" },
                moderate: { label: "Moderate", color: "#eab308" },
                poor: { label: "Poor", color: "#ef4444" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={airQualityData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {airQualityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Energy Consumption Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Energy Consumption vs Generation</CardTitle>
          <CardDescription>Monthly energy data comparison</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              consumption: {
                label: "Consumption",
                color: "hsl(var(--chart-1))",
              },
              generation: {
                label: "Generation",
                color: "hsl(var(--chart-2))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={energyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="consumption" stroke="var(--color-consumption)" strokeWidth={2} />
                <Line type="monotone" dataKey="generation" stroke="var(--color-generation)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Service Requests */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Service Requests</CardTitle>
            <CardDescription>Latest citizen service requests</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {serviceRequests.map((request) => (
                <div key={request.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{request.type}</p>
                      <p className="text-sm text-muted-foreground">Request #{request.id}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge
                      variant={
                        request.priority === "high"
                          ? "destructive"
                          : request.priority === "medium"
                            ? "default"
                            : "secondary"
                      }
                    >
                      {request.priority}
                    </Badge>
                    <Badge
                      variant={
                        request.status === "resolved"
                          ? "default"
                          : request.status === "in-progress"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {request.status === "resolved" && <CheckCircle className="w-3 h-3 mr-1" />}
                      {request.status === "in-progress" && <AlertCircle className="w-3 h-3 mr-1" />}
                      {request.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Health */}
        <Card>
          <CardHeader>
            <CardTitle>System Health</CardTitle>
            <CardDescription>Current status of city infrastructure</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Traffic Management</span>
                  <span className="text-sm text-muted-foreground">98%</span>
                </div>
                <Progress value={98} className="h-2" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Energy Grid</span>
                  <span className="text-sm text-muted-foreground">94%</span>
                </div>
                <Progress value={94} className="h-2" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Environmental Sensors</span>
                  <span className="text-sm text-muted-foreground">100%</span>
                </div>
                <Progress value={100} className="h-2" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Public Services</span>
                  <span className="text-sm text-muted-foreground">89%</span>
                </div>
                <Progress value={89} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
