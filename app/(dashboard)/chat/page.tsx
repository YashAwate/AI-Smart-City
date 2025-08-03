"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bot, Send, User, Sparkles, BarChart3, Car, Zap, Leaf } from "lucide-react"

interface Message {
  id: string
  content: string
  sender: "user" | "ai"
  timestamp: Date
  type?: "text" | "chart" | "action"
}

const suggestedQueries = [
  "What's the current traffic situation in downtown?",
  "Show me energy consumption trends",
  "How is the air quality today?",
  "Generate a traffic optimization report",
  "What are the peak energy usage hours?",
  "Analyze environmental sensor data",
]

// Mock AI responses
const getAIResponse = (query: string): string => {
  const lowerQuery = query.toLowerCase()

  if (lowerQuery.includes("traffic")) {
    return "Based on current traffic data, downtown is experiencing moderate congestion with an average speed of 42 mph. Main Street shows the highest vehicle count at 320 vehicles/hour during peak times. I recommend implementing dynamic traffic light timing to reduce congestion by approximately 15%."
  } else if (lowerQuery.includes("energy")) {
    return "Current energy consumption is at 847 MWh with 80% renewable energy share. Peak usage occurs between 4-6 PM in commercial sectors. Solar generation is performing 12% above forecast, contributing significantly to grid efficiency. Consider load balancing during peak hours."
  } else if (lowerQuery.includes("air quality") || lowerQuery.includes("environment")) {
    return "Air quality index is currently 45 (Good). PM2.5 levels are within healthy ranges at 15 μg/m³. Environmental sensors show optimal conditions across the city. Wind patterns from the southwest are helping disperse any pollutants effectively."
  } else if (lowerQuery.includes("report")) {
    return "I can generate comprehensive reports for traffic, energy, environment, or public services. Which specific report would you like me to create? Reports include data visualization, trend analysis, and actionable recommendations."
  } else {
    return "I'm your Smart City AI assistant. I can help you analyze traffic patterns, monitor energy consumption, track environmental conditions, manage public services, and generate detailed reports. What would you like to know about your city's operations?"
  }
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "Hello! I'm your Smart City AI assistant. I can help you analyze city data, generate reports, and provide insights about traffic, energy, environment, and public services. How can I assist you today?",
      sender: "ai",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector("[data-radix-scroll-area-viewport]")
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight
      }
    }
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: getAIResponse(inputValue),
        sender: "ai",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiResponse])
      setIsTyping(false)
    }, 1500)
  }

  const handleSuggestedQuery = (query: string) => {
    setInputValue(query)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="flex-1 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">AI Assistant</h1>
            <p className="text-muted-foreground">Get intelligent insights about your smart city operations</p>
          </div>
          <Badge variant="secondary" className="flex items-center gap-2">
            <Sparkles className="h-4 w-4" />
            AI Powered
          </Badge>
        </div>

        {/* Chat Interface */}
        <Card className="h-[600px] flex flex-col">
          <CardHeader className="border-b">
            <CardTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-blue-600" />
              Smart City AI Assistant
            </CardTitle>
          </CardHeader>

          <CardContent className="flex-1 p-0">
            <ScrollArea className="h-full p-4" ref={scrollAreaRef}>
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {message.sender === "ai" && (
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-blue-100 text-blue-600">
                          <Bot className="h-4 w-4" />
                        </AvatarFallback>
                      </Avatar>
                    )}

                    <div
                      className={`max-w-[80%] rounded-lg p-3 ${
                        message.sender === "user" ? "bg-blue-600 text-white" : "bg-muted"
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      <p className="text-xs opacity-70 mt-1">{message.timestamp.toLocaleTimeString()}</p>
                    </div>

                    {message.sender === "user" && (
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-green-100 text-green-600">
                          <User className="h-4 w-4" />
                        </AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                ))}

                {isTyping && (
                  <div className="flex gap-3 justify-start">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-blue-100 text-blue-600">
                        <Bot className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="bg-muted rounded-lg p-3">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>

          {/* Input Area */}
          <div className="border-t p-4">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me about traffic, energy, environment, or public services..."
                className="flex-1"
              />
              <Button onClick={handleSendMessage} disabled={!inputValue.trim() || isTyping}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Suggested Queries */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Suggested Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 md:grid-cols-2">
              {suggestedQueries.map((query, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="justify-start h-auto p-3 text-left bg-transparent"
                  onClick={() => handleSuggestedQuery(query)}
                >
                  <div className="flex items-center gap-2">
                    {query.includes("traffic") && <Car className="h-4 w-4 text-blue-600" />}
                    {query.includes("energy") && <Zap className="h-4 w-4 text-yellow-600" />}
                    {query.includes("air quality") && <Leaf className="h-4 w-4 text-green-600" />}
                    {query.includes("report") && <BarChart3 className="h-4 w-4 text-purple-600" />}
                    <span className="text-sm">{query}</span>
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
