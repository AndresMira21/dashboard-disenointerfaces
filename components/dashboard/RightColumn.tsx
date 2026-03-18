'use client'

import { ArrowUpRight, TrendingUp, TrendingDown } from 'lucide-react'
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts'

const balanceData = [
  { x: 'Jan', v: 28000 },
  { x: 'Feb', v: 31000 },
  { x: 'Mar', v: 26000 },
  { x: 'Apr', v: 34000 },
  { x: 'May', v: 30000 },
  { x: 'Jun', v: 32678 },
  { x: 'Jul', v: 29000 },
  { x: 'Aug', v: 35000 },
  { x: 'Sep', v: 31500 },
  { x: 'Oct', v: 33000 },
  { x: 'Nov', v: 30000 },
  { x: 'Dec', v: 32678 },
]

const avatarColors = [
  'bg-amber-400',
  'bg-rose-400',
  'bg-sky-400',
  'bg-violet-400',
]

export function RightColumn() {
  return (
    <div className="flex flex-col gap-4">
      {/* Payment Goal + Balance Chart */}
      <div className="bg-card rounded-2xl p-5 border border-border shadow-sm">
        <div className="flex items-start justify-between mb-2">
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

        <p className="text-xs text-muted-foreground mb-1">Total Balance</p>
        <p className="text-3xl font-bold text-foreground mb-3">$32,678.90</p>

        <ResponsiveContainer width="100%" height={100}>
          <AreaChart data={balanceData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.25} />
                <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="x" hide />
            <Tooltip
              contentStyle={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                fontSize: '11px',
                padding: '4px 8px',
              }}
              formatter={(v: number) => [`$${v.toLocaleString()}`, 'Balance']}
              labelStyle={{ display: 'none' }}
            />
            <Area
              type="monotone"
              dataKey="v"
              stroke="var(--primary)"
              strokeWidth={2.5}
              fill="url(#balanceGradient)"
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>

        {/* Send / Receive */}
        <div className="flex items-center gap-3 mt-4">
          <button className="flex-1 flex items-center justify-center gap-1.5 bg-primary text-primary-foreground text-sm font-semibold py-2.5 rounded-full hover:opacity-90 transition-opacity">
            <TrendingUp size={14} />
            Send
          </button>
          <button className="flex-1 flex items-center justify-center gap-1.5 bg-muted text-muted-foreground text-sm font-semibold py-2.5 rounded-full hover:bg-accent transition-colors">
            <TrendingDown size={14} />
            Receive
          </button>
        </div>
      </div>

      {/* Amount of Credit */}
      <div className="bg-card rounded-2xl p-5 border border-border shadow-sm">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="1" y="4" width="14" height="9" rx="2" stroke="currentColor" className="text-muted-foreground" strokeWidth="1.5" fill="none" />
                <path d="M1 7h14" stroke="currentColor" className="text-muted-foreground" strokeWidth="1.5" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Amount of credit</p>
              <p className="text-xs text-muted-foreground">Total refund amount with fee</p>
            </div>
          </div>
        </div>
        <div className="flex items-end gap-3">
          <p className="text-3xl font-bold text-foreground">$8,945.89</p>
          <span className="flex items-center gap-1 bg-primary/10 text-primary text-xs font-semibold px-2.5 py-1 rounded-full mb-1">
            +12.8%
          </span>
        </div>
      </div>

      {/* Mandatory Payments */}
      <div className="bg-card rounded-2xl p-5 border border-border shadow-sm">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-sm font-semibold text-foreground">Mandatory Payments</p>
            <p className="text-xs text-muted-foreground mt-0.5">Recent payments</p>
          </div>
          <button
            aria-label="Expand"
            className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-accent transition-colors"
          >
            <ArrowUpRight size={14} />
          </button>
        </div>

        <div className="flex items-center">
          <div className="flex -space-x-2">
            {avatarColors.map((color, i) => (
              <div
                key={i}
                className={`w-9 h-9 rounded-full ${color} ring-2 ring-card flex items-center justify-center`}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <circle cx="10" cy="7" r="3.5" fill="white" opacity="0.9" />
                  <path d="M3 17c0-3.866 3.134-7 7-7s7 3.134 7 7" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.9" />
                </svg>
              </div>
            ))}
            <div className="w-9 h-9 rounded-full bg-primary ring-2 ring-card flex items-center justify-center text-xs font-bold text-primary-foreground">
              +2
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
