"use client"

import { AppProvider, useApp } from "@/lib/app-context"
import { LoginView } from "@/components/views/login-view"
import { AppShell } from "@/components/app-shell"

function AppContent() {
  const { isLoggedIn } = useApp()
  
  if (!isLoggedIn) {
    return <LoginView />
  }
  
  return <AppShell />
}

export default function Home() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}
