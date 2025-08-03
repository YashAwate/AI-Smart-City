"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts"
import { Zap, Sun, Battery, Home, Building, Factory, TrendingDown, TrendingUp, Leaf } from "lucide-react"

// Mock energy data
const energyConsumptionData = [
  { hour: "00:00", residential: 120, commercial: 180, industrial: 250 },
  { hour: "04:00", residential: 80, commercial: 100, industrial: 200 },
  { hour: "08:00", residential: 200, commercial: 350, industrial: 400 },
  { hour: "12:00", residential: 180, commercial: 400, industrial: 450 },
  { hour: "16:00", residential: 220, commercial: 380, industrial: 420 },
  { hour: "20:00", residential: 280, commercial: 320, industrial: 380 },
]

const renewableEnergyData = [
  { month: "Jan", solar: 45, wind: 32, hydro: 23 },
  { month: "Feb", solar: 52, wind: 28, hydro: 25 },
  { month: "Mar", solar: 68, wind: 35, hydro: 27 },
  { month: "Apr", solar: 75, wind: 42, hydro: 28 },
  { month: "May", solar: 88, wind: 38, hydro: 30 },
  { month: "Jun", solar: 95, wind: 35, hydro: 32 },
]

const energySourcesData = [
  { name: "Solar", value: 35, color: "#f59e0b" },
  { name: "Wind", value: 25, color: "#3b82f6" },
  { name: "Hydro", value: 20, color: "#06b6d4" },
  { name: "Grid", value: 20, color: "#6b7280" },
]

const gridStatus = [
  { sector: "Residential", load: 85, capacity: 100, efficiency: 92 },
  { sector: "Commercial", load: 70, capacity: 100, efficiency: 88 },
  { sector: "Industrial", load: 95, capacity: 100, efficiency: 85 },
  { sector: "Public", load: 60, capacity: 100, efficiency: 94 },
]

export default function EnergyPage() {
  const downloadEnergyReport = () => {
    const reportData = {
      title: "Energy Monitoring Report",
      generatedAt: new Date().toISOString(),
      summary: {
        totalConsumption: "847 MWh",
        renewableShare: "80%",
        gridEfficiency: "92.3%",
        costSavings: "$124k",
      },
      energyConsumptionData: energyConsumptionData,
      renewableEnergyData: renewableEnergyData,
      energySourcesData: energySourcesData,
      gridStatus: gridStatus,
    }

    const dataStr = JSON.stringify(reportData, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)

    const link = document.createElement("a")
    link.href = url
    link.download = `energy-report-${new Date().toISOString().split("T")[0]}.json`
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
          <h1 className="text-3xl font-bold tracking-tight">Energy Monitoring</h1>
          <p className="text-muted-foreground">Smart grid management and renewable energy optimization</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Leaf className="mr-2 h-4 w-4" />
            Carbon Report
          </Button>
          <Button onClick={downloadEnergyReport}>
            <TrendingUp className="mr-2 h-4 w-4" />
            Efficiency Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="glassmorphism">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Consumption</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">847 MWh</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <TrendingDown className="w-3 h-3 mr-1" />
                -12%
              </span>
              vs last month
            </p>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Renewable Share</CardTitle>
            <Sun className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">80%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" />
                +5%
              </span>
              renewable energy
            </p>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Grid Efficiency</CardTitle>
            <Battery className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92.3%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" />
                +2.1%
              </span>
              efficiency
            </p>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cost Savings</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$124k</div>
            <p className="text-xs text-muted-foreground">monthly savings</p>
          </CardContent>
        </Card>
      </div>

      {/* Energy Consumption Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Energy Consumption by Sector</CardTitle>
          <CardDescription>Hourly energy usage across different sectors</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              residential: {
                label: "Residential",
                color: "hsl(var(--chart-1))",
              },
              commercial: {
                label: "Commercial",
                color: "hsl(var(--chart-2))",
              },
              industrial: {
                label: "Industrial",
                color: "hsl(var(--chart-3))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={energyConsumptionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  type="monotone"
                  dataKey="residential"
                  stackId="1"
                  stroke="var(--color-residential)"
                  fill="var(--color-residential)"
                  fillOpacity={0.3}
                />
                <Area
                  type="monotone"
                  dataKey="commercial"
                  stackId="1"
                  stroke="var(--color-commercial)"
                  fill="var(--color-commercial)"
                  fillOpacity={0.3}
                />
                <Area
                  type="monotone"
                  dataKey="industrial"
                  stackId="1"
                  stroke="var(--color-industrial)"
                  fill="var(--color-industrial)"
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Renewable Energy and Sources */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Renewable Energy Production */}
        <Card>
          <CardHeader>
            <CardTitle>Renewable Energy Production</CardTitle>
            <CardDescription>Monthly renewable energy generation</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                solar: {
                  label: "Solar",
                  color: "#f59e0b",
                },
                wind: {
                  label: "Wind",
                  color: "#3b82f6",
                },
                hydro: {
                  label: "Hydro",
                  color: "#06b6d4",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={renewableEnergyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="solar" stroke="var(--color-solar)" strokeWidth={2} />
                  <Line type="monotone" dataKey="wind" stroke="var(--color-wind)" strokeWidth={2} />
                  <Line type="monotone" dataKey="hydro" stroke="var(--color-hydro)" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Energy Sources Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Energy Sources Distribution</CardTitle>
            <CardDescription>Current energy mix composition</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                solar: { label: "Solar", color: "#f59e0b" },
                wind: { label: "Wind", color: "#3b82f6" },
                hydro: { label: "Hydro", color: "#06b6d4" },
                grid: { label: "Grid", color: "#6b7280" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={energySourcesData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {energySourcesData.map((entry, index) => (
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

      {/* Grid Status */}
      <Card>
        <CardHeader>
          <CardTitle>Grid Status by Sector</CardTitle>
          <CardDescription>Real-time load, capacity, and efficiency monitoring</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {gridStatus.map((sector) => (
              <div key={sector.sector} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    {sector.sector === "Residential" && <Home className="h-4 w-4 text-blue-600" />}
                    {sector.sector === "Commercial" && <Building className="h-4 w-4 text-green-600" />}
                    {sector.sector === "Industrial" && <Factory className="h-4 w-4 text-orange-600" />}
                    {sector.sector === "Public" && <Zap className="h-4 w-4 text-purple-600" />}
                    <span className="font-medium">{sector.sector}</span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm">
                    <span>Load: {sector.load}%</span>
                    <span>Efficiency: {sector.efficiency}%</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Load</span>
                      <span>{sector.load}%</span>
                    </div>
                    <Progress
                      value={sector.load}
                      className={`h-2 ${sector.load > 90 ? "text-red-500" : sector.load > 70 ? "text-yellow-500" : "text-green-500"}`}
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Efficiency</span>
                      <span>{sector.efficiency}%</span>
                    </div>
                    <Progress value={sector.efficiency} className="h-2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
