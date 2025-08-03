"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts"
import { Leaf, Thermometer, Droplet, Wind, AlertTriangle, CheckCircle, TrendingUp } from "lucide-react"

// Mock environmental data
const airQualityData = [
  { time: "00:00", pm25: 15, pm10: 25, ozone: 45, no2: 20 },
  { time: "04:00", pm25: 12, pm10: 22, ozone: 40, no2: 18 },
  { time: "08:00", pm25: 28, pm10: 35, ozone: 55, no2: 35 },
  { time: "12:00", pm25: 22, pm10: 30, ozone: 50, no2: 28 },
  { time: "16:00", pm25: 25, pm10: 32, ozone: 52, no2: 30 },
  { time: "20:00", pm25: 18, pm10: 28, ozone: 48, no2: 25 },
]

const weatherData = [
  { day: "Mon", temp: 22, humidity: 65, windSpeed: 12 },
  { day: "Tue", temp: 25, humidity: 60, windSpeed: 15 },
  { day: "Wed", temp: 23, humidity: 70, windSpeed: 10 },
  { day: "Thu", temp: 26, humidity: 55, windSpeed: 18 },
  { day: "Fri", temp: 24, humidity: 68, windSpeed: 14 },
  { day: "Sat", temp: 27, humidity: 52, windSpeed: 16 },
  { day: "Sun", temp: 29, humidity: 48, windSpeed: 20 },
]

const noiseData = [
  { hour: "06", residential: 45, commercial: 55, industrial: 65 },
  { hour: "12", residential: 50, commercial: 68, industrial: 72 },
  { hour: "18", residential: 55, commercial: 70, industrial: 68 },
  { hour: "24", residential: 40, commercial: 45, industrial: 58 },
]

const sensorStatus = [
  { id: 1, type: "Air Quality", location: "Downtown", status: "active", lastReading: "2 min ago", value: "Good" },
  {
    id: 2,
    type: "Noise Level",
    location: "Industrial Zone",
    status: "warning",
    lastReading: "5 min ago",
    value: "High",
  },
  {
    id: 3,
    type: "Weather Station",
    location: "City Park",
    status: "active",
    lastReading: "1 min ago",
    value: "Normal",
  },
  {
    id: 4,
    type: "Water Quality",
    location: "River Monitoring",
    status: "maintenance",
    lastReading: "2 hours ago",
    value: "Offline",
  },
]

export default function EnvironmentPage() {
  const downloadEnvironmentReport = () => {
    const reportData = {
      title: "Environment Monitoring Report",
      generatedAt: new Date().toISOString(),
      summary: {
        airQualityIndex: "Good (AQI: 45)",
        temperature: "24°C",
        humidity: "68%",
        windSpeed: "14 km/h",
      },
      airQualityData: airQualityData,
      weatherData: weatherData,
      noiseData: noiseData,
      sensorStatus: sensorStatus,
    }

    const dataStr = JSON.stringify(reportData, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)

    const link = document.createElement("a")
    link.href = url
    link.download = `environment-report-${new Date().toISOString().split("T")[0]}.json`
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
          <h1 className="text-3xl font-bold tracking-tight">Environment Monitoring</h1>
          <p className="text-muted-foreground">Real-time environmental data and air quality management</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <AlertTriangle className="mr-2 h-4 w-4" />
            Alert Settings
          </Button>
          <Button onClick={downloadEnvironmentReport}>
            <TrendingUp className="mr-2 h-4 w-4" />
            Environment Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="glassmorphism">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Air Quality Index</CardTitle>
            <Leaf className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">Good</div>
            <p className="text-xs text-muted-foreground">AQI: 45 - Healthy air quality</p>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Temperature</CardTitle>
            <Thermometer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24°C</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" />
                +2°C
              </span>
              vs yesterday
            </p>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Humidity</CardTitle>
            <Droplet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">68%</div>
            <p className="text-xs text-muted-foreground">Comfortable level</p>
          </CardContent>
        </Card>

        <Card className="glassmorphism">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Wind Speed</CardTitle>
            <Wind className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">14 km/h</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-blue-600">SW direction</span>
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Air Quality Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Air Quality Trends</CardTitle>
          <CardDescription>Real-time air pollutant levels throughout the day</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              pm25: {
                label: "PM2.5",
                color: "hsl(var(--chart-1))",
              },
              pm10: {
                label: "PM10",
                color: "hsl(var(--chart-2))",
              },
              ozone: {
                label: "Ozone",
                color: "hsl(var(--chart-3))",
              },
              no2: {
                label: "NO2",
                color: "hsl(var(--chart-4))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={airQualityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="pm25" stroke="var(--color-pm25)" strokeWidth={2} />
                <Line type="monotone" dataKey="pm10" stroke="var(--color-pm10)" strokeWidth={2} />
                <Line type="monotone" dataKey="ozone" stroke="var(--color-ozone)" strokeWidth={2} />
                <Line type="monotone" dataKey="no2" stroke="var(--color-no2)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Weather and Noise */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Weather Forecast */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Weather Forecast</CardTitle>
            <CardDescription>Temperature, humidity, and wind speed trends</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                temp: {
                  label: "Temperature (°C)",
                  color: "hsl(var(--chart-1))",
                },
                humidity: {
                  label: "Humidity (%)",
                  color: "hsl(var(--chart-2))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weatherData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area
                    type="monotone"
                    dataKey="temp"
                    stroke="var(--color-temp)"
                    fill="var(--color-temp)"
                    fillOpacity={0.3}
                  />
                  <Area
                    type="monotone"
                    dataKey="humidity"
                    stroke="var(--color-humidity)"
                    fill="var(--color-humidity)"
                    fillOpacity={0.3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Noise Levels */}
        <Card>
          <CardHeader>
            <CardTitle>Noise Level Monitoring</CardTitle>
            <CardDescription>Noise pollution levels by zone type</CardDescription>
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
                <BarChart data={noiseData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="residential" fill="var(--color-residential)" radius={2} />
                  <Bar dataKey="commercial" fill="var(--color-commercial)" radius={2} />
                  <Bar dataKey="industrial" fill="var(--color-industrial)" radius={2} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Sensor Status */}
      <Card>
        <CardHeader>
          <CardTitle>Environmental Sensor Network</CardTitle>
          <CardDescription>Real-time status of environmental monitoring sensors</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {sensorStatus.map((sensor) => (
              <div key={sensor.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      sensor.status === "active"
                        ? "bg-green-500"
                        : sensor.status === "warning"
                          ? "bg-yellow-500"
                          : "bg-red-500"
                    }`}
                  />
                  <div>
                    <p className="font-medium">{sensor.type}</p>
                    <p className="text-sm text-muted-foreground">{sensor.location}</p>
                    <p className="text-xs text-muted-foreground">Last reading: {sensor.lastReading}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge
                    variant={
                      sensor.status === "active" ? "default" : sensor.status === "warning" ? "secondary" : "destructive"
                    }
                  >
                    {sensor.status === "active" && <CheckCircle className="w-3 h-3 mr-1" />}
                    {sensor.status === "warning" && <AlertTriangle className="w-3 h-3 mr-1" />}
                    {sensor.status === "maintenance" && <AlertTriangle className="w-3 h-3 mr-1" />}
                    {sensor.status}
                  </Badge>
                  <p className="text-sm font-medium mt-1">{sensor.value}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
