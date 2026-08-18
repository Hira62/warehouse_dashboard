import { createContext, useContext, useEffect, useState } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [darkMode, setDarkMode] = useState(true)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [aiPanelOpen, setAiPanelOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('light', !darkMode)
  }, [darkMode])

  const value = {
    darkMode,
    toggleDarkMode: () => setDarkMode(v => !v),
    sidebarCollapsed,
    toggleSidebar: () => setSidebarCollapsed(v => !v),
    aiPanelOpen,
    toggleAiPanel: () => setAiPanelOpen(v => !v),
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
