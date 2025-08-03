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
import {
  Phone,
  Ambulance,
  Shield,
  Truck,
  MapPin,
  Clock,
  Users,
  CheckCircle,
  AlertCircle,
  TrendingUp,
} from "lucide-react"

// Mock services data
const emergencyResponseData = [
  { month: "Jan", police: 145, fire: 32, medical: 89 },
  { month: "Feb", police: 132, fire: 28, medical: 95 },
  { month: "Mar", police: 156, fire: 35, medical: 102 },
  { month: "Apr", police: 128, fire: 30, medical: 87 },
  { month: "May", police: 142, fire: 25, medical: 94 },
  { month: "Jun", police: 135, fire: 29, medical: 91 },
]

const serviceRequestsData = [
  { category: "Waste Management", completed: 245, pending: 23 },
  { category: "Street Maintenance", completed: 189, pending: 34 },
  { category: "Public Lighting", completed: 156, pending: 12 },
  { category: "Park Services", completed: 98, pending: 8 },
  { category: "Water Services", completed: 167, pending: 19 },
]

const responseTimeData = [
  { service: "Police", avgTime: 4.2, target: 5.0 },
  { service: "Fire Dept", avgTime: 3.8, target: 4.0 },
  { service: "EMS", avgTime: 6.1, target: 8.0 },
  { service: "Public Works", avgTime: 24.5, target: 48.0 },
]

const serviceDistribution = [
  { name: "Emergency", value: 25, color: "#ef4444" },
  { name: "Maintenance", value: 35, color: "#f59e0b" },
  { name: "Public Works", value: 30, color: "#3b82f6" },
  { name: "Other", value: 10, color: "#6b7280" },
]

const activeIncidents = [
  {
    id: 1,
    type: "Medical Emergency",
    location: "5th Ave & Main St",
    time: "5 min ago",
    priority: "high",
    status: "dispatched",
  },
  {
    id: 2,
    type: "Traffic Accident",
    location: "Highway 101",
    time: "12 min ago",
    priority: "medium",
    status: "resolved",
  },
  {
    id: 3,
    type: "Fire Alarm",
    location: "Downtown Mall",
    time: "18 min ago",
    priority: "high",
    status: "investigating",
  },
  { id: 4, type: "Noise Complaint", location: "Oak Street", time: "1 hour ago", priority: "low", status: "pending" },
]

export default function ServicesPage() {
  const downloadServiceReport = () => {
    const reportData = {
      title: "Public Services Report",
      generatedAt: new Date().toISOString(),
      summary: {
        activeIncidents: 12,
        responseTime: "4.7 min",
        serviceRequests: 96,
        resolutionRate: "94%",
      },
      emergencyResponseData: emergencyResponseData,
      serviceRequestsData: serviceRequestsData,
      responseTimeData: responseTimeData,
      serviceDistribution: serviceDistribution,
      activeIncidents: activeIncidents,
    }

    const dataStr = JSON.stringify(reportData, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)

    const link = document.createElement("a")
    link.href = url
    link.download = `services-report-${new Date().toISOString().split("T")[0]}.json`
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
          <h1 className="text-3xl font-bold tracking-tight">Public Services</h1>
          <p className="text-muted-foreground">Emergency response coordination and public service management</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <MapPin className="mr-2 h-4 w-4" />
            Emergency Map
          </Button>
          <Button onClick={downloadServiceReport}>
            <TrendingUp className="mr-2 h-4 w-4" />
            Service Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="glassmorphism">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Incidents</CardTitle>
            <Phone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-red-600">3 high priority</span>
            </p>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.7 min</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">-12%</span> vs target
            </p>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Service Requests</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">96</div>
            <p className="text-xs text-muted-foreground">pending resolution</p>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolution Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94%</div>
            <p className="text-xs text-muted-foreground">within SLA targets</p>
          </CardContent>
        </Card>
      </div>

      {/* Emergency Response Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Emergency Response Trends</CardTitle>
          <CardDescription>Monthly emergency service calls by department</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              police: {
                label: "Police",
                color: "hsl(var(--chart-1))",
              },
              fire: {
                label: "Fire Department",
                color: "hsl(var(--chart-2))",
              },
              medical: {
                label: "Medical/EMS",
                color: "hsl(var(--chart-3))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={emergencyResponseData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="police" stroke="var(--color-police)" strokeWidth={2} />
                <Line type="monotone" dataKey="fire" stroke="var(--color-fire)" strokeWidth={2} />
                <Line type="monotone" dataKey="medical" stroke="var(--color-medical)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Service Requests and Distribution */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Service Requests */}
        <Card>
          <CardHeader>
            <CardTitle>Service Requests by Category</CardTitle>
            <CardDescription>Completed vs pending service requests</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                completed: {
                  label: "Completed",
                  color: "hsl(var(--chart-1))",
                },
                pending: {
                  label: "Pending",
                  color: "hsl(var(--chart-2))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={serviceRequestsData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="category" type="category" width={120} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="completed" fill="var(--color-completed)" radius={2} />
                  <Bar dataKey="pending" fill="var(--color-pending)" radius={2} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Service Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Service Type Distribution</CardTitle>
            <CardDescription>Breakdown of service types</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                emergency: { label: "Emergency", color: "#ef4444" },
                maintenance: { label: "Maintenance", color: "#f59e0b" },
                publicWorks: { label: "Public Works", color: "#3b82f6" },
                other: { label: "Other", color: "#6b7280" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={serviceDistribution}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {serviceDistribution.map((entry, index) => (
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

      {/* Response Times and Active Incidents */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Response Times */}
        <Card>
          <CardHeader>
            <CardTitle>Average Response Times</CardTitle>
            <CardDescription>Current performance vs SLA targets</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {responseTimeData.map((service) => (
                <div key={service.service} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {service.service === "Police" && <Shield className="h-4 w-4 text-blue-600" />}
                      {service.service === "Fire Dept" && <Ambulance className="h-4 w-4 text-red-600" />}
                      {service.service === "EMS" && <Phone className="h-4 w-4 text-green-600" />}
                      {service.service === "Public Works" && <Truck className="h-4 w-4 text-orange-600" />}
                      <span className="font-medium">{service.service}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-medium">{service.avgTime} min</span>
                      <p className="text-xs text-muted-foreground">Target: {service.target} min</p>
                    </div>
                  </div>
                  <Progress
                    value={(service.avgTime / service.target) * 100}
                    className={`h-2 ${service.avgTime <= service.target ? "text-green-500" : "text-red-500"}`}
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Active Incidents */}
        <Card>
          <CardHeader>
            <CardTitle>Active Incidents</CardTitle>
            <CardDescription>Real-time incident monitoring and status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeIncidents.map((incident) => (
                <div key={incident.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <AlertCircle
                      className={`h-4 w-4 ${
                        incident.priority === "high"
                          ? "text-red-500"
                          : incident.priority === "medium"
                            ? "text-yellow-500"
                            : "text-blue-500"
                      }`}
                    />
                    <div>
                      <p className="font-medium">{incident.type}</p>
                      <p className="text-sm text-muted-foreground">{incident.location}</p>
                      <p className="text-xs text-muted-foreground">{incident.time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge
                      variant={
                        incident.priority === "high"
                          ? "destructive"
                          : incident.priority === "medium"
                            ? "default"
                            : "secondary"
                      }
                    >
                      {incident.priority}
                    </Badge>
                    <p className="text-xs mt-1">
                      <Badge
                        variant={
                          incident.status === "resolved"
                            ? "default"
                            : incident.status === "dispatched"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {incident.status}
                      </Badge>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
