"use client"

import { useState } from "react"
import { useApp } from "@/lib/app-context"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { 
  Home, 
  Camera, 
  Calendar, 
  Users, 
  Settings, 
  Activity, 
  User,
  Menu,
  X,
  LogOut,
  Shield
} from "lucide-react"

import { DashboardView } from "@/components/views/dashboard-view"
import { SecurityView } from "@/components/views/security-view"
import { SchedulingView } from "@/components/views/scheduling-view"
import { MembersView } from "@/components/views/members-view"
import { DevicesView } from "@/components/views/devices-view"
import { ActivityView } from "@/components/views/activity-view"
import { ProfileView } from "@/components/views/profile-view"

type ViewType = "dashboard" | "security" | "scheduling" | "members" | "devices" | "activity" | "profile"

const navItems = [
  { id: "dashboard" as ViewType, label: "Dashboard", icon: Home },
  { id: "security" as ViewType, label: "Security", icon: Camera },
  { id: "scheduling" as ViewType, label: "Scheduling", icon: Calendar },
  { id: "members" as ViewType, label: "Members", icon: Users, adminOnly: true },
  { id: "devices" as ViewType, label: "Devices", icon: Settings, adminOnly: true },
  { id: "activity" as ViewType, label: "Activity", icon: Activity },
  { id: "profile" as ViewType, label: "Profile", icon: User },
]

export function AppShell() {
  const { userName, userRole, logout } = useApp()
  const [currentView, setCurrentView] = useState<ViewType>("dashboard")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const getInitials = (name: string) => {
    return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
  }

  const renderView = () => {
    switch (currentView) {
      case "dashboard": return <DashboardView />
      case "security": return <SecurityView />
      case "scheduling": return <SchedulingView />
      case "members": return <MembersView />
      case "devices": return <DevicesView />
      case "activity": return <ActivityView />
      case "profile": return <ProfileView />
      default: return <DashboardView />
    }
  }

  const filteredNavItems = navItems.filter(item => !item.adminOnly || userRole === "admin")

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-sidebar border-r border-sidebar-border">
        {/* Logo */}
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-sidebar-primary">
              <Home className="w-6 h-6 text-sidebar-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-sidebar-foreground">IoT Hub</h1>
              <p className="text-xs text-sidebar-foreground/60">Smart Home</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {filteredNavItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                currentView === item.id
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
              {item.adminOnly && (
                <Badge variant="secondary" className="ml-auto text-[10px] px-1.5 py-0 bg-sidebar-accent text-sidebar-accent-foreground">
                  Admin
                </Badge>
              )}
            </button>
          ))}
        </nav>

        {/* User Section */}
        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-sidebar-accent">
            <Avatar className="h-10 w-10">
              <AvatarFallback className="bg-sidebar-primary text-sidebar-primary-foreground">
                {getInitials(userName)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sidebar-accent-foreground truncate">{userName}</p>
              <p className="text-xs text-sidebar-accent-foreground/60 flex items-center gap-1">
                <Shield className="w-3 h-3" />
                {userRole === "admin" ? "Admin" : "Member"}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={logout}
              className="text-sidebar-accent-foreground/60 hover:text-sidebar-accent-foreground hover:bg-sidebar-accent"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </aside>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar - Mobile */}
      <aside className={cn(
        "lg:hidden fixed inset-y-0 left-0 z-50 w-64 bg-sidebar border-r border-sidebar-border transform transition-transform duration-200",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        {/* Logo */}
        <div className="p-6 border-b border-sidebar-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-sidebar-primary">
              <Home className="w-6 h-6 text-sidebar-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-sidebar-foreground">IoT Hub</h1>
              <p className="text-xs text-sidebar-foreground/60">Smart Home</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-sidebar-foreground"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {filteredNavItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentView(item.id)
                setIsMobileMenuOpen(false)
              }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                currentView === item.id
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        {/* User Section */}
        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-sidebar-accent">
            <Avatar className="h-10 w-10">
              <AvatarFallback className="bg-sidebar-primary text-sidebar-primary-foreground">
                {getInitials(userName)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sidebar-accent-foreground truncate">{userName}</p>
              <p className="text-xs text-sidebar-accent-foreground/60 capitalize">{userRole}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen">
        {/* Mobile Header */}
        <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between p-4 bg-card border-b border-border">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </Button>
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-primary">
              <Home className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-foreground">IoT Hub</span>
          </div>
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-primary/20 text-primary text-xs">
              {getInitials(userName)}
            </AvatarFallback>
          </Avatar>
        </header>

        {/* Content */}
        <div className="flex-1 p-4 lg:p-8 overflow-auto">
          {renderView()}
        </div>
      </main>
    </div>
  )
}
