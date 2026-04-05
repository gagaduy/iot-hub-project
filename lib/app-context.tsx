"use client"

import { createContext, useContext, useState, ReactNode } from "react"

export type UserRole = "admin" | "member" | null

export type Device = {
  id: string
  name: string
  room: string
  isOn: boolean
  type: "light" | "ac" | "fan" | "lock" | "camera"
}

export type FamilyMember = {
  id: string
  name: string
  role: "admin" | "member"
  isActive: boolean
}

export type Schedule = {
  id: string
  deviceId: string
  time: string
  action: "on" | "off"
  days: string[]
}

export type ActivityLog = {
  id: string
  timestamp: string
  action: string
  category: "security" | "automation" | "system"
  device?: string
}

export type Room = {
  id: string
  name: string
}

type AppContextType = {
  isLoggedIn: boolean
  userRole: UserRole
  userName: string
  devices: Device[]
  rooms: Room[]
  familyMembers: FamilyMember[]
  schedules: Schedule[]
  activityLogs: ActivityLog[]
  login: (role: UserRole) => void
  logout: () => void
  toggleDevice: (id: string) => void
  addDevice: (device: Omit<Device, "id">) => void
  addRoom: (name: string) => void
  addFamilyMember: (member: Omit<FamilyMember, "id">) => void
  toggleMemberActive: (id: string) => void
  addSchedule: (schedule: Omit<Schedule, "id">) => void
  deleteSchedule: (id: string) => void
  setTemperature: (temp: number) => void
  temperature: number
  updateUserProfile: (name: string, email: string) => void
  userEmail: string
}

const AppContext = createContext<AppContextType | undefined>(undefined)

const initialDevices: Device[] = [
  { id: "1", name: "Main Light", room: "Living Room", isOn: false, type: "light" },
  { id: "2", name: "Smart AC", room: "Living Room", isOn: false, type: "ac" },
  { id: "3", name: "Fan", room: "Bedroom", isOn: false, type: "fan" },
  { id: "4", name: "Door Lock", room: "Living Room", isOn: true, type: "lock" },
  { id: "5", name: "Bedroom Light", room: "Bedroom", isOn: false, type: "light" },
  { id: "6", name: "Security Camera", room: "Living Room", isOn: true, type: "camera" },
]

const initialRooms: Room[] = [
  { id: "1", name: "Living Room" },
  { id: "2", name: "Bedroom" },
]

const initialFamilyMembers: FamilyMember[] = [
  { id: "1", name: "Dad", role: "admin", isActive: true },
  { id: "2", name: "Mom", role: "member", isActive: true },
  { id: "3", name: "Son", role: "member", isActive: true },
]

const initialSchedules: Schedule[] = [
  { id: "1", deviceId: "2", time: "07:00", action: "on", days: ["M", "T", "W", "Th", "F"] },
  { id: "2", deviceId: "2", time: "22:00", action: "off", days: ["M", "T", "W", "Th", "F", "Sa", "Su"] },
]

const initialActivityLogs: ActivityLog[] = [
  { id: "1", timestamp: "2024-01-15 08:30:00", action: "Smart AC turned ON automatically", category: "automation", device: "Smart AC" },
  { id: "2", timestamp: "2024-01-15 09:15:00", action: "Motion detected at front door", category: "security" },
  { id: "3", timestamp: "2024-01-15 10:00:00", action: "Living Room Light turned OFF", category: "automation", device: "Main Light" },
  { id: "4", timestamp: "2024-01-15 12:30:00", action: "Door Lock engaged", category: "security", device: "Door Lock" },
  { id: "5", timestamp: "2024-01-15 14:00:00", action: "System backup completed", category: "system" },
  { id: "6", timestamp: "2024-01-15 16:45:00", action: "Bedroom Fan turned ON by user", category: "automation", device: "Fan" },
  { id: "7", timestamp: "2024-01-15 18:00:00", action: "Security camera recording started", category: "security", device: "Security Camera" },
]

export function AppProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userRole, setUserRole] = useState<UserRole>(null)
  const [userName, setUserName] = useState("Duong Van Duy")
  const [userEmail, setUserEmail] = useState("duy@iothub.com")
  const [devices, setDevices] = useState<Device[]>(initialDevices)
  const [rooms, setRooms] = useState<Room[]>(initialRooms)
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>(initialFamilyMembers)
  const [schedules, setSchedules] = useState<Schedule[]>(initialSchedules)
  const [activityLogs] = useState<ActivityLog[]>(initialActivityLogs)
  const [temperature, setTemperature] = useState(24)

  const login = (role: UserRole) => {
    setIsLoggedIn(true)
    setUserRole(role)
  }

  const logout = () => {
    setIsLoggedIn(false)
    setUserRole(null)
  }

  const toggleDevice = (id: string) => {
    setDevices(prev => prev.map(d => d.id === id ? { ...d, isOn: !d.isOn } : d))
  }

  const addDevice = (device: Omit<Device, "id">) => {
    const newDevice = { ...device, id: Date.now().toString() }
    setDevices(prev => [...prev, newDevice])
  }

  const addRoom = (name: string) => {
    const newRoom = { id: Date.now().toString(), name }
    setRooms(prev => [...prev, newRoom])
  }

  const addFamilyMember = (member: Omit<FamilyMember, "id">) => {
    const newMember = { ...member, id: Date.now().toString() }
    setFamilyMembers(prev => [...prev, newMember])
  }

  const toggleMemberActive = (id: string) => {
    setFamilyMembers(prev => prev.map(m => m.id === id ? { ...m, isActive: !m.isActive } : m))
  }

  const addSchedule = (schedule: Omit<Schedule, "id">) => {
    const newSchedule = { ...schedule, id: Date.now().toString() }
    setSchedules(prev => [...prev, newSchedule])
  }

  const deleteSchedule = (id: string) => {
    setSchedules(prev => prev.filter(s => s.id !== id))
  }

  const updateUserProfile = (name: string, email: string) => {
    setUserName(name)
    setUserEmail(email)
  }

  return (
    <AppContext.Provider value={{
      isLoggedIn,
      userRole,
      userName,
      userEmail,
      devices,
      rooms,
      familyMembers,
      schedules,
      activityLogs,
      login,
      logout,
      toggleDevice,
      addDevice,
      addRoom,
      addFamilyMember,
      toggleMemberActive,
      addSchedule,
      deleteSchedule,
      setTemperature,
      temperature,
      updateUserProfile,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error("useApp must be used within AppProvider")
  return context
}
