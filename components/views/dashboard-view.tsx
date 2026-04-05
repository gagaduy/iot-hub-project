"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Cloud, Sun, Lightbulb, Wind, Lock, Thermometer, X, Check } from "lucide-react"

export function DashboardView() {
  const { userName, devices, rooms, toggleDevice } = useApp()
  const [selectedRoom, setSelectedRoom] = useState("All")
  const [showSuggestion, setShowSuggestion] = useState(true)

  const filteredDevices = selectedRoom === "All" 
    ? devices.filter(d => d.type !== "camera")
    : devices.filter(d => d.room === selectedRoom && d.type !== "camera")

  const handleConfirmSuggestion = () => {
    const acDevice = devices.find(d => d.type === "ac")
    if (acDevice && !acDevice.isOn) {
      toggleDevice(acDevice.id)
    }
    setShowSuggestion(false)
  }

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case "light": return <Lightbulb className="w-6 h-6" />
      case "ac": return <Thermometer className="w-6 h-6" />
      case "fan": return <Wind className="w-6 h-6" />
      case "lock": return <Lock className="w-6 h-6" />
      default: return <Lightbulb className="w-6 h-6" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Hello, {userName}</h1>
          <p className="text-muted-foreground">Welcome to your smart home</p>
        </div>
        <Card className="bg-card border-0 shadow-sm">
          <CardContent className="flex items-center gap-3 p-4">
            <div className="p-2 rounded-xl bg-warning/20">
              <Sun className="w-6 h-6 text-warning-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Ho Chi Minh City</p>
              <p className="font-semibold text-foreground flex items-center gap-2">
                32C <Cloud className="w-4 h-4 text-muted-foreground" />
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Smart Suggestion */}
      {showSuggestion && (
        <Card className="bg-warning/10 border-warning/30 shadow-sm">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-warning/20 shrink-0">
                  <Thermometer className="w-5 h-5 text-warning-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Sensor Alert: Temp is 32C</h3>
                  <p className="text-sm text-muted-foreground">Turn on AC to cool down your home?</p>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setShowSuggestion(false)}
                  className="gap-1"
                >
                  <X className="w-4 h-4" />
                  Ignore
                </Button>
                <Button
                  size="sm"
                  onClick={handleConfirmSuggestion}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground gap-1"
                >
                  <Check className="w-4 h-4" />
                  Confirm
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Room Filters */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={selectedRoom === "All" ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedRoom("All")}
          className={selectedRoom === "All" ? "bg-primary text-primary-foreground" : ""}
        >
          All
        </Button>
        {rooms.map((room) => (
          <Button
            key={room.id}
            variant={selectedRoom === room.name ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedRoom(room.name)}
            className={selectedRoom === room.name ? "bg-primary text-primary-foreground" : ""}
          >
            {room.name}
          </Button>
        ))}
      </div>

      {/* Device Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredDevices.map((device) => (
          <Card key={device.id} className={`border-0 shadow-sm transition-all ${device.isOn ? "bg-primary/10 ring-2 ring-primary/30" : "bg-card"}`}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-xl ${device.isOn ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`}>
                  {getDeviceIcon(device.type)}
                </div>
                <Badge variant={device.isOn ? "default" : "secondary"} className={device.isOn ? "bg-primary text-primary-foreground" : ""}>
                  {device.isOn ? "ON" : "OFF"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="text-base mb-1">{device.name}</CardTitle>
              <p className="text-sm text-muted-foreground mb-3">{device.room}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Power</span>
                <Switch
                  checked={device.isOn}
                  onCheckedChange={() => toggleDevice(device.id)}
                  className={device.isOn ? "data-[state=checked]:bg-primary" : ""}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredDevices.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No devices found in this room</p>
        </div>
      )}
    </div>
  )
}
