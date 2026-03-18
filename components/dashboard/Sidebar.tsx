'use client'

import { cn } from '@/lib/utils'
import {
  LayoutGrid,
  BarChart2,
  Wallet,
  CreditCard,
  ArrowLeftRight,
  Send,
  Slash,
  Settings,
  LogOut,
} from 'lucide-react'

const firstGroupItems = [
  { icon: LayoutGrid, label: 'Dashboard', active: true },
  { icon: BarChart2, label: 'Analytics' },
  { icon: Wallet, label: 'Wallet' },
  { icon: CreditCard, label: 'Cards' },
]

const secondGroupItems = [
  { icon: ArrowLeftRight, label: 'Transactions' },
  { icon: Send, label: 'Send' },
  { icon: Slash, label: 'Documents' },
]

const thirdGroupItems = [
  { icon: Settings, label: 'Settings' },
  { icon: LogOut, label: 'Logout' },
]

export function Sidebar() {
  return (
    <aside className="flex flex-col items-center w-14 gap-4 shrink-0 self-start sticky top-0 h-screen py-4">
      {/* First group container */}
      <div className="w-14 h-44 rounded-full bg-card border border-border/40 shadow-sm flex flex-col items-center justify-center py-4">
        <nav className="flex flex-col items-center gap-1">
          {firstGroupItems.map(({ icon: Icon, label, active }) => (
            <button
              key={label}
              aria-label={label}
              title={label}
              className={cn(
                'w-9 h-9 rounded-xl flex items-center justify-center transition-colors',
                active
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              )}
            >
              <Icon size={16} strokeWidth={1.7} />
            </button>
          ))}
        </nav>
      </div>

      {/* Second group container */}
      <div className="w-14 h-36 rounded-full bg-card border border-border/40 shadow-sm flex flex-col items-center justify-center py-4">
        <nav className="flex flex-col items-center gap-1">
          {secondGroupItems.map(({ icon: Icon, label }) => (
            <button
              key={label}
              aria-label={label}
              title={label}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <Icon size={16} strokeWidth={1.7} />
            </button>
          ))}
        </nav>
      </div>

      {/* Flexible spacer to push third group to bottom */}
      <div className="flex-1" />

      {/* Third group container */}
      <div className="w-14 h-32 rounded-full bg-card border border-border/40 shadow-sm flex flex-col items-center justify-center py-4">
        <nav className="flex flex-col items-center gap-1">
          {thirdGroupItems.map(({ icon: Icon, label }) => (
            <button
              key={label}
              aria-label={label}
              title={label}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <Icon size={16} strokeWidth={1.7} />
            </button>
          ))}
        </nav>
      </div>
    </aside>
  )
}
