"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, X, Lightbulb, Lock, Volume2 } from "lucide-react"

export function SecurityView() {
  const { devices, toggleDevice } = useApp()
  const [showAlert, setShowAlert] = useState(false)

  const cameraDevice = devices.find(d => d.type === "camera")
  const lightDevice = devices.find(d => d.type === "light")
  const lockDevice = devices.find(d => d.type === "lock")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Security Camera</h1>
        <p className="text-muted-foreground">Monitor your home in real-time</p>
      </div>

      {/* Camera Feed */}
      <Card className="border-0 shadow-sm relative overflow-hidden">
        <CardContent className="p-0">
          <div className="aspect-video bg-sidebar relative">
            {/*
              To change the video source, replace the src attribute below with a direct link to your video file.
              For example: src="https://your-video-url.com/video.mp4"
            */}
            <video
              className="absolute inset-0 w-full h-full object-cover"
              src="https://www.w3schools.com/html/mov_bbb.mp4"
              autoPlay
              loop
              muted
            />
            
            {/* Camera overlay info */}
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <Badge className="bg-destructive text-destructive-foreground">
                <span className="w-2 h-2 bg-destructive-foreground rounded-full mr-2 animate-pulse" />
                LIVE
              </Badge>
              <Badge variant="secondary" className="bg-sidebar-accent text-sidebar-accent-foreground">
                HD 1080p
              </Badge>
            </div>
            
            <div className="absolute top-4 right-4">
              <Badge variant="secondary" className="bg-sidebar-accent text-sidebar-accent-foreground">
                {new Date().toLocaleTimeString()}
              </Badge>
            </div>

            {/* Motion Alert Overlay */}
            {showAlert && (
              <div className="absolute inset-0 bg-destructive/80 flex items-center justify-center backdrop-blur-sm">
                <Card className="bg-card border-0 shadow-2xl max-w-sm mx-4">
                  <CardContent className="p-6 text-center">
                    <div className="p-4 rounded-full bg-destructive/20 w-fit mx-auto mb-4">
                      <AlertTriangle className="w-10 h-10 text-destructive" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Motion Detected!</h3>
                    <p className="text-muted-foreground mb-4">Movement detected at the front door camera</p>
                    <Button
                      onClick={() => setShowAlert(false)}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
                    >
                      <X className="w-4 h-4" />
                      Dismiss Alert
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Alert Trigger */}
      <div className="flex justify-center">
        <Button
          onClick={() => setShowAlert(true)}
          variant="outline"
          className="border-destructive text-destructive hover:bg-destructive/10 gap-2"
        >
          <AlertTriangle className="w-4 h-4" />
          Simulate Motion Alert
        </Button>
      </div>

      {/* Quick Controls */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Quick Controls</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Light Control */}
          {lightDevice && (
            <Card className={`border-0 shadow-sm ${lightDevice.isOn ? "bg-primary/10 ring-2 ring-primary/30" : "bg-card"}`}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl ${lightDevice.isOn ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`}>
                      <Lightbulb className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{lightDevice.name}</p>
                      <p className="text-xs text-muted-foreground">{lightDevice.isOn ? "ON" : "OFF"}</p>
                    </div>
                  </div>
                  <Switch
                    checked={lightDevice.isOn}
                    onCheckedChange={() => toggleDevice(lightDevice.id)}
                    className={lightDevice.isOn ? "data-[state=checked]:bg-primary" : ""}
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Lock Control */}
          {lockDevice && (
            <Card className={`border-0 shadow-sm ${lockDevice.isOn ? "bg-primary/10 ring-2 ring-primary/30" : "bg-card"}`}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl ${lockDevice.isOn ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`}>
                      <Lock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{lockDevice.name}</p>
                      <p className="text-xs text-muted-foreground">{lockDevice.isOn ? "Locked" : "Unlocked"}</p>
                    </div>
                  </div>
                  <Switch
                    checked={lockDevice.isOn}
                    onCheckedChange={() => toggleDevice(lockDevice.id)}
                    className={lockDevice.isOn ? "data-[state=checked]:bg-primary" : ""}
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Camera Control */}
          {cameraDevice && (
            <Card className={`border-0 shadow-sm ${cameraDevice.isOn ? "bg-primary/10 ring-2 ring-primary/30" : "bg-card"}`}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl ${cameraDevice.isOn ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`}>
                      <Volume2 className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Audio Recording</p>
                      <p className="text-xs text-muted-foreground">{cameraDevice.isOn ? "ON" : "OFF"}</p>
                    </div>
                  </div>
                  <Switch
                    checked={cameraDevice.isOn}
                    onCheckedChange={() => toggleDevice(cameraDevice.id)}
                    className={cameraDevice.isOn ? "data-[state=checked]:bg-primary" : ""}
                  />
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
