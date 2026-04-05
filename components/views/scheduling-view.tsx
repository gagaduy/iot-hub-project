"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"
import { Thermometer, Plus, Minus, Clock, Trash2, Calendar } from "lucide-react"

const DAYS = ["M", "T", "W", "Th", "F", "Sa", "Su"]
const DAY_NAMES: Record<string, string> = {
  "M": "Monday",
  "T": "Tuesday", 
  "W": "Wednesday",
  "Th": "Thursday",
  "F": "Friday",
  "Sa": "Saturday",
  "Su": "Sunday"
}

export function SchedulingView() {
  const { devices, toggleDevice, schedules, addSchedule, deleteSchedule, temperature, setTemperature } = useApp()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newTime, setNewTime] = useState("08:00")
  const [newAction, setNewAction] = useState<"on" | "off">("on")
  const [selectedDays, setSelectedDays] = useState<string[]>(["M", "T", "W", "Th", "F"])

  const acDevice = devices.find(d => d.type === "ac")
  const acSchedules = schedules.filter(s => s.deviceId === acDevice?.id)

  const handleIncreaseTemp = () => {
    if (temperature < 30) setTemperature(temperature + 1)
  }

  const handleDecreaseTemp = () => {
    if (temperature > 16) setTemperature(temperature - 1)
  }

  const toggleDay = (day: string) => {
    setSelectedDays(prev => 
      prev.includes(day) 
        ? prev.filter(d => d !== day)
        : [...prev, day]
    )
  }

  const handleAddSchedule = () => {
    if (acDevice && selectedDays.length > 0) {
      addSchedule({
        deviceId: acDevice.id,
        time: newTime,
        action: newAction,
        days: selectedDays
      })
      setIsModalOpen(false)
      setNewTime("08:00")
      setNewAction("on")
      setSelectedDays(["M", "T", "W", "Th", "F"])
    }
  }

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(":")
    const hour = parseInt(hours)
    const ampm = hour >= 12 ? "PM" : "AM"
    const displayHour = hour % 12 || 12
    return `${displayHour}:${minutes} ${ampm}`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Device Scheduling</h1>
        <p className="text-muted-foreground">Manage Smart AC settings and schedules</p>
      </div>

      {/* AC Control Card */}
      {acDevice && (
        <Card className={`border-0 shadow-sm ${acDevice.isOn ? "bg-primary/10 ring-2 ring-primary/30" : "bg-card"}`}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-xl ${acDevice.isOn ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`}>
                  <Thermometer className="w-8 h-8" />
                </div>
                <div>
                  <CardTitle>{acDevice.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{acDevice.room}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={acDevice.isOn ? "default" : "secondary"} className={acDevice.isOn ? "bg-primary text-primary-foreground" : ""}>
                  {acDevice.isOn ? "ON" : "OFF"}
                </Badge>
                <Switch
                  checked={acDevice.isOn}
                  onCheckedChange={() => toggleDevice(acDevice.id)}
                  className={acDevice.isOn ? "data-[state=checked]:bg-primary" : ""}
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Temperature Control */}
            <div className="flex items-center justify-center gap-6 py-6">
              <Button
                variant="outline"
                size="icon"
                onClick={handleDecreaseTemp}
                className="h-12 w-12 rounded-full"
                disabled={temperature <= 16}
              >
                <Minus className="w-5 h-5" />
              </Button>
              <div className="text-center">
                <div className="text-5xl font-bold text-foreground">{temperature}°C</div>
                <p className="text-sm text-muted-foreground mt-1">Target Temperature</p>
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={handleIncreaseTemp}
                className="h-12 w-12 rounded-full"
                disabled={temperature >= 30}
              >
                <Plus className="w-5 h-5" />
              </Button>
            </div>

            {/* Temperature Range Indicator */}
            <div className="relative h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className="absolute h-full bg-primary rounded-full transition-all"
                style={{ width: `${((temperature - 16) / 14) * 100}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>16°C</span>
              <span>30°C</span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Schedules Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Schedules</h2>
          <Button
            onClick={() => setIsModalOpen(true)}
            className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Schedule
          </Button>
        </div>

        <div className="space-y-3">
          {acSchedules.map((schedule) => (
            <Card key={schedule.id} className="border-0 shadow-sm bg-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-xl bg-muted">
                      <Clock className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        Turn {schedule.action.toUpperCase()} at {formatTime(schedule.time)}
                      </p>
                      <div className="flex gap-1 mt-1">
                        {schedule.days.map((day) => (
                          <Badge key={day} variant="secondary" className="text-xs px-1.5">
                            {day}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteSchedule(schedule.id)}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}

          {acSchedules.length === 0 && (
            <Card className="border-0 shadow-sm bg-card">
              <CardContent className="p-8 text-center">
                <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">No schedules set</p>
                <p className="text-sm text-muted-foreground">Add a schedule to automate your AC</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Add Schedule Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add New Schedule</DialogTitle>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <FieldGroup>
              <Field>
                <FieldLabel>Time</FieldLabel>
                <Input
                  type="time"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="h-11"
                />
              </Field>
              <Field>
                <FieldLabel>Action</FieldLabel>
                <Select value={newAction} onValueChange={(v) => setNewAction(v as "on" | "off")}>
                  <SelectTrigger className="h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="on">Turn ON</SelectItem>
                    <SelectItem value="off">Turn OFF</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </FieldGroup>

            <div>
              <FieldLabel className="mb-2 block">Repeat on Days</FieldLabel>
              <div className="flex flex-wrap gap-2">
                {DAYS.map((day) => (
                  <Button
                    key={day}
                    variant={selectedDays.includes(day) ? "default" : "outline"}
                    size="sm"
                    onClick={() => toggleDay(day)}
                    className={`w-10 h-10 p-0 ${selectedDays.includes(day) ? "bg-primary text-primary-foreground" : ""}`}
                  >
                    {day}
                  </Button>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleAddSchedule}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              disabled={selectedDays.length === 0}
            >
              Save Schedule
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
