import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, BarChart3, Shield, Zap, Leaf, Car, Building2, Phone } from "lucide-react"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-green-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex">
            <Link href="/" className="mr-6 flex items-center space-x-2">
              <Building2 className="h-6 w-6 text-blue-600" />
              <span className="font-bold text-xl">SmartCity AI</span>
            </Link>
          </div>
          <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
            <nav className="flex items-center space-x-6 text-sm font-medium">
              <Link href="#features" className="transition-colors hover:text-foreground/80">
                Features
              </Link>
              <Link href="#about" className="transition-colors hover:text-foreground/80">
                About
              </Link>
              <Link href="#contact" className="transition-colors hover:text-foreground/80">
                Contact
              </Link>
            </nav>
            <div className="flex items-center space-x-2">
              <ThemeToggle />
              <Link href="/login">
                <Button variant="outline" size="sm">
                  Login
                </Button>
              </Link>
              <Link href="/signup">
                <Button size="sm">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="container relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-4" variant="secondary">
              <Zap className="mr-1 h-3 w-3" />
              AI-Powered City Management
            </Badge>
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Building the{" "}
              <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Smart Cities
              </span>{" "}
              of Tomorrow
            </h1>
            <p className="mb-8 text-lg text-muted-foreground sm:text-xl">
              Harness the power of AI to optimize traffic flow, reduce energy consumption, monitor environmental
              conditions, and enhance public services for a sustainable future.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/signup">
                <Button size="lg" className="animate-pulse-glow">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/demo">
                <Button variant="outline" size="lg">
                  Watch Demo
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-blue-400/20 animate-float"></div>
          <div
            className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-green-400/20 animate-float"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-background/50">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Comprehensive City Management</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Monitor, analyze, and optimize every aspect of your city with our AI-powered platform.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card className="glassmorphism hover:scale-105 transition-transform duration-300">
              <CardHeader>
                <Car className="h-10 w-10 text-blue-600 mb-2" />
                <CardTitle>Traffic Management</CardTitle>
                <CardDescription>Real-time traffic flow optimization with predictive analytics</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Smart traffic light control</li>
                  <li>• Congestion prediction</li>
                  <li>• Route optimization</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="glassmorphism hover:scale-105 transition-transform duration-300">
              <CardHeader>
                <Zap className="h-10 w-10 text-yellow-600 mb-2" />
                <CardTitle>Energy Monitoring</CardTitle>
                <CardDescription>Optimize energy consumption across all city infrastructure</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Smart grid management</li>
                  <li>• Renewable energy tracking</li>
                  <li>• Usage optimization</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="glassmorphism hover:scale-105 transition-transform duration-300">
              <CardHeader>
                <Leaf className="h-10 w-10 text-green-600 mb-2" />
                <CardTitle>Environmental Health</CardTitle>
                <CardDescription>Monitor air quality, weather, and environmental conditions</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Air quality monitoring</li>
                  <li>• Weather tracking</li>
                  <li>• Pollution alerts</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="glassmorphism hover:scale-105 transition-transform duration-300">
              <CardHeader>
                <Phone className="h-10 w-10 text-purple-600 mb-2" />
                <CardTitle>Public Services</CardTitle>
                <CardDescription>Streamline emergency response and public service delivery</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Emergency response</li>
                  <li>• Service requests</li>
                  <li>• Resource allocation</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="glassmorphism hover:scale-105 transition-transform duration-300">
              <CardHeader>
                <BarChart3 className="h-10 w-10 text-red-600 mb-2" />
                <CardTitle>Analytics Dashboard</CardTitle>
                <CardDescription>Comprehensive insights with interactive data visualization</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Real-time metrics</li>
                  <li>• Predictive modeling</li>
                  <li>• Custom reports</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="glassmorphism hover:scale-105 transition-transform duration-300">
              <CardHeader>
                <Shield className="h-10 w-10 text-indigo-600 mb-2" />
                <CardTitle>Security & Privacy</CardTitle>
                <CardDescription>Enterprise-grade security with full data privacy compliance</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• End-to-end encryption</li>
                  <li>• GDPR compliant</li>
                  <li>• Audit trails</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center text-white">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to Transform Your City?</h2>
            <p className="mt-4 text-lg opacity-90">
              Join forward-thinking cities already using our platform to create smarter, more sustainable urban
              environments.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/signup">
                <Button size="lg" variant="secondary">
                  Start Your Free Trial
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-white border-white hover:bg-white hover:text-blue-600 bg-transparent"
                >
                  Contact Sales
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background/50 py-12">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <Link href="/" className="flex items-center space-x-2">
                <Building2 className="h-6 w-6 text-blue-600" />
                <span className="font-bold text-xl">SmartCity AI</span>
              </Link>
              <p className="mt-2 text-sm text-muted-foreground">
                Building the smart cities of tomorrow with AI-powered solutions.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Documentation
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Security
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
            © 2024 SmartCity AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
