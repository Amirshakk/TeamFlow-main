import { Search, Bell, User } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { useCommandPalette } from '@/contexts/CommandPaletteContext'

export default function Navbar() {
  const { user } = useAuth()
  const { open } = useCommandPalette()

  return (
    <header className="glass border-b border-border px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1">
        <button
          onClick={open}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border text-muted-foreground hover:text-foreground transition-all duration-200 text-sm"
        >
          <Search className="w-4 h-4" />
          <span>Search...</span>
          <kbd className="hidden sm:inline-flex h-5 select-none items-center gap-1 rounded border border-border bg-background px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
            <span className="text-xs">⌘</span>K
          </kbd>
        </button>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-lg hover:bg-card transition-colors">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
        </button>
        
        <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-card border border-border">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <User className="w-4 h-4 text-primary" />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium">{user?.name}</p>
            <p className="text-xs text-muted-foreground">{user?.email}</p>
          </div>
        </div>
      </div>
    </header>
  )
}

