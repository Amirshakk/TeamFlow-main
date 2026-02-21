import { useState, useEffect } from 'react'
import { Search, LayoutDashboard, KanbanSquare, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useCommandPalette } from '@/contexts/CommandPaletteContext'

const commands = [
  { id: 'dashboard', label: 'Go to Dashboard', icon: LayoutDashboard, path: '/' },
  { id: 'kanban', label: 'Go to Kanban Board', icon: KanbanSquare, path: '/kanban' },
]

export default function CommandPalette() {
  const { isOpen, close } = useCommandPalette()
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        close()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, close])

  const filteredCommands = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(search.toLowerCase())
  )

  const handleSelect = (path: string) => {
    navigate(path)
    close()
    setSearch('')
  }

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
              onClick={close}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg z-50"
            >
              <div className="bg-card border border-border rounded-2xl shadow-2xl overflow-hidden">
                <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
                  <Search className="w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Type a command or search..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                    autoFocus
                    aria-label="Command palette search"
                    role="combobox"
                    aria-expanded={isOpen}
                    aria-controls="command-list"
                  />
                  <button
                    onClick={close}
                    className="p-1 rounded-lg hover:bg-muted transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div 
                  id="command-list"
                  className="max-h-96 overflow-y-auto p-2"
                  role="listbox"
                >
                  {filteredCommands.length > 0 ? (
                    filteredCommands.map((cmd) => {
                      const Icon = cmd.icon
                      return (
                        <button
                          key={cmd.id}
                          onClick={() => handleSelect(cmd.path)}
                          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted transition-colors text-left"
                          role="option"
                          aria-label={cmd.label}
                        >
                          <Icon className="w-5 h-5 text-muted-foreground" aria-hidden="true" />
                          <span className="text-foreground">{cmd.label}</span>
                        </button>
                      )
                    })
                  ) : (
                    <div className="px-4 py-8 text-center text-muted-foreground" role="status">
                      No commands found
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

