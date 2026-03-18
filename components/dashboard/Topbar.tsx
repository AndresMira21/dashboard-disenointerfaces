'use client'

import { Search, Bell, ChevronDown } from 'lucide-react'
import Image from 'next/image'

const navLinks = ['Dashboard', 'Reports', 'Documents', 'History', 'Contacts']

export function Topbar() {
  return (
    <header className="flex items-center justify-between px-6 py-3 bg-card rounded-2xl shadow-sm border border-border/40 sticky top-0 z-30">
      {/* Logo */}
      <div className="flex items-center gap-2 min-w-[160px]">
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="5" cy="8" r="3" fill="white" opacity="0.9" />
            <circle cx="11" cy="5" r="2.2" fill="white" opacity="0.7" />
            <circle cx="11" cy="11" r="2.2" fill="white" opacity="0.7" />
          </svg>
        </div>
        <span className="font-bold text-lg text-foreground tracking-tight">Quixotic</span>
      </div>

      {/* Nav links */}
      <nav className="flex items-center gap-1">
        {navLinks.map((link) => (
          <button
            key={link}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              link === 'Dashboard'
                ? 'bg-card text-foreground shadow-sm border border-border'
                : 'text-muted-foreground hover:text-foreground hover:bg-card'
            }`}
          >
            {link}
          </button>
        ))}
      </nav>

      {/* Right icons */}
      <div className="flex items-center gap-3 min-w-[160px] justify-end">
        <button
          aria-label="Search"
          className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-accent transition-colors text-muted-foreground"
        >
          <Search size={18} strokeWidth={1.8} />
        </button>
        <button
          aria-label="Notifications"
          className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-accent transition-colors text-muted-foreground relative"
        >
          <Bell size={18} strokeWidth={1.8} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
        </button>
        <button className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 rounded-full overflow-hidden bg-amber-200 ring-2 ring-primary/20">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dashboarddisenointerfaces-Fm03DDXAhlzDm8gpyuKuVdS41Od3GN.png"
              alt="User avatar"
              width={32}
              height={32}
              style={{ width: 32, height: 'auto', transform: 'scale(3)', objectPosition: '68% 12%' }}
              className="object-cover"
            />
          </div>
          <ChevronDown size={14} className="text-muted-foreground" />
        </button>
      </div>
    </header>
  )
}
