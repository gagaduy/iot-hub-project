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
import { Plus, Lightbulb, Thermometer, Wind, Lock, Camera, Home, Shield } from "lucide-react"

export function DevicesView() {
  const { devices, rooms, addDevice, addRoom, toggleDevice, userRole } = useApp()
  const [isDeviceModalOpen, setIsDeviceModalOpen] = useState(false)
  const [isRoomModalOpen, setIsRoomModalOpen] = useState(false)
  const [newDeviceName, setNewDeviceName] = useState("")
  const [newDeviceRoom, setNewDeviceRoom] = useState("")
  const [newDeviceType, setNewDeviceType] = useState<"light" | "ac" | "fan" | "lock" | "camera">("light")
  const [newRoomName, setNewRoomName] = useState("")

  const isAdmin = userRole === "admin"

  const handleAddDevice = () => {
    if (newDeviceName.trim() && newDeviceRoom) {
      addDevice({
        name: newDeviceName.trim(),
        room: newDeviceRoom,
        type: newDeviceType,
        isOn: false
      })
      setIsDeviceModalOpen(false)
      setNewDeviceName("")
      setNewDeviceRoom("")
      setNewDeviceType("light")
    }
  }

  const handleAddRoom = () => {
    if (newRoomName.trim()) {
      addRoom(newRoomName.trim())
      setIsRoomModalOpen(false)
      setNewRoomName("")
    }
  }

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case "light": return <Lightbulb className="w-5 h-5" />
      case "ac": return <Thermometer className="w-5 h-5" />
      case "fan": return <Wind className="w-5 h-5" />
      case "lock": return <Lock className="w-5 h-5" />
      case "camera": return <Camera className="w-5 h-5" />
      default: return <Lightbulb className="w-5 h-5" />
    }
  }

  if (!isAdmin) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Device & Room Management</h1>
          <p className="text-muted-foreground">Manage devices and rooms in your home</p>
        </div>
        <Card className="border-0 shadow-sm bg-card">
          <CardContent className="p-8 text-center">
            <Shield className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-foreground font-medium">Admin Access Required</p>
            <p className="text-sm text-muted-foreground">Only administrators can manage devices and rooms</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Device & Room Management</h1>
          <p className="text-muted-foreground">Manage devices and rooms in your home</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setIsRoomModalOpen(true)}
            className="gap-2"
          >
            <Home className="w-4 h-4" />
            Add Room
          </Button>
          <Button
            onClick={() => setIsDeviceModalOpen(true)}
            className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Device
          </Button>
        </div>
      </div>

      {/* Rooms Section */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Rooms ({rooms.length})</h2>
        <div className="flex flex-wrap gap-2">
          {rooms.map((room) => (
            <Badge key={room.id} variant="secondary" className="text-sm py-1.5 px-3">
              <Home className="w-3 h-3 mr-1.5" />
              {room.name}
            </Badge>
          ))}
        </div>
      </div>

      {/* Devices Grid */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">All Devices ({devices.length})</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {devices.map((device) => (
            <Card key={device.id} className={`border-0 shadow-sm ${device.isOn ? "bg-primary/10 ring-2 ring-primary/30" : "bg-card"}`}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-xl ${device.isOn ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`}>
                    {getDeviceIcon(device.type)}
                  </div>
                  <Badge variant={device.isOn ? "default" : "secondary"} className={device.isOn ? "bg-primary text-primary-foreground" : ""}>
                    {device.isOn ? "ON" : "OFF"}
                  </Badge>
                </div>
                <h3 className="font-medium text-foreground">{device.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{device.room}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground capitalize">{device.type}</span>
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
      </div>

      {/* Add Device Modal */}
      <Dialog open={isDeviceModalOpen} onOpenChange={setIsDeviceModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add New Device</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <FieldGroup>
              <Field>
                <FieldLabel>Device Name</FieldLabel>
                <Input
                  placeholder="Enter device name"
                  value={newDeviceName}
                  onChange={(e) => setNewDeviceName(e.target.value)}
                  className="h-11"
                />
              </Field>
              <Field>
                <FieldLabel>Device Type</FieldLabel>
                <Select value={newDeviceType} onValueChange={(v) => setNewDeviceType(v as typeof newDeviceType)}>
                  <SelectTrigger className="h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">
                      <div className="flex items-center gap-2">
                        <Lightbulb className="w-4 h-4" />
                        Light
                      </div>
                    </SelectItem>
                    <SelectItem value="ac">
                      <div className="flex items-center gap-2">
                        <Thermometer className="w-4 h-4" />
                        AC
                      </div>
                    </SelectItem>
                    <SelectItem value="fan">
                      <div className="flex items-center gap-2">
                        <Wind className="w-4 h-4" />
                        Fan
                      </div>
                    </SelectItem>
                    <SelectItem value="lock">
                      <div className="flex items-center gap-2">
                        <Lock className="w-4 h-4" />
                        Lock
                      </div>
                    </SelectItem>
                    <SelectItem value="camera">
                      <div className="flex items-center gap-2">
                        <Camera className="w-4 h-4" />
                        Camera
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel>Room</FieldLabel>
                <Select value={newDeviceRoom} onValueChange={setNewDeviceRoom}>
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Select a room" />
                  </SelectTrigger>
                  <SelectContent>
                    {rooms.map((room) => (
                      <SelectItem key={room.id} value={room.name}>
                        {room.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            </FieldGroup>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeviceModalOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleAddDevice}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              disabled={!newDeviceName.trim() || !newDeviceRoom}
            >
              Save Device
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Room Modal */}
      <Dialog open={isRoomModalOpen} onOpenChange={setIsRoomModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add New Room</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <Field>
              <FieldLabel>Room Name</FieldLabel>
              <Input
                placeholder="e.g., Kitchen, Bathroom, Office"
                value={newRoomName}
                onChange={(e) => setNewRoomName(e.target.value)}
                className="h-11"
              />
            </Field>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsRoomModalOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleAddRoom}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              disabled={!newRoomName.trim()}
            >
              Add Room
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
