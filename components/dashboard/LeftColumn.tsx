'use client'

import { ArrowUpRight, Wifi } from 'lucide-react'
import { TrendingUp } from 'lucide-react'

export function LeftColumn() {
  return (
    <div className="flex flex-col gap-4">
      {/* Payment Goal section */}
      <div className="bg-card rounded-2xl p-5 border border-border shadow-sm">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-sm font-semibold text-foreground">Payment Goal</p>
            <p className="text-xs text-muted-foreground mt-0.5">Total amount goal</p>
          </div>
          <button
            aria-label="Expand"
            className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-accent transition-colors"
          >
            <ArrowUpRight size={14} />
          </button>
        </div>

        {/* Credit Card */}
        <div className="relative rounded-2xl bg-primary p-5 text-primary-foreground overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-white/5" />
          <div className="absolute top-4 -right-2 w-16 h-16 rounded-full bg-white/5" />

          {/* Card header */}
          <div className="flex items-center justify-between mb-4 relative z-10">
            <span className="font-bold text-lg tracking-wider">VISA</span>
            <Wifi size={20} className="rotate-90 opacity-70" />
          </div>

          {/* Card label */}
          <p className="text-xs opacity-70 mb-1 relative z-10">Credit Card</p>

          {/* Card balance */}
          <p className="text-2xl font-bold mb-4 relative z-10">$ 78,989.09</p>

          {/* Card footer */}
          <div className="flex items-center justify-between relative z-10">
            <span className="text-xs opacity-80 tracking-widest">•••• 909090</span>
            <span className="text-xs opacity-80">EXP 09/26</span>
          </div>
        </div>
      </div>

      {/* Weekly Revenue section */}
      <div className="bg-card rounded-2xl p-5 border border-border shadow-sm">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-sm font-semibold text-foreground">Weekly Revenue</p>
            <p className="text-xs text-muted-foreground mt-0.5">Total weekly earnings</p>
          </div>
          <button
            aria-label="Expand"
            className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-accent transition-colors"
          >
            <ArrowUpRight size={14} />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-foreground">+3,945 USD</p>
          </div>
          <span className="flex items-center gap-1 bg-primary/10 text-primary text-xs font-semibold px-2.5 py-1 rounded-full">
            <TrendingUp size={12} />
            +12.8%
          </span>
        </div>
      </div>
    </div>
  )
}
