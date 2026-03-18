'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
  LabelList,
} from 'recharts'

const monthlyData = [
  { month: 'JAN', value: 1800 },
  { month: 'FEB', value: 4100 },
  { month: 'MAR', value: 2700 },
  { month: 'APR', value: 4900, highlight: true, badge: '+17.8%' },
  { month: 'MAY', value: 3800 },
  { month: 'JUN', value: 4200 },
]

const annuallyData = [
  { month: 'JAN', value: 22000 },
  { month: 'FEB', value: 49000 },
  { month: 'MAR', value: 32000 },
  { month: 'APR', value: 58000, highlight: true, badge: '+22.1%' },
  { month: 'MAY', value: 45000 },
  { month: 'JUN', value: 51000 },
]

const CustomBar = (props: any) => {
  const { x, y, width, height, fill } = props
  const radius = 14
  return (
    <g>
      <path
        d={`M${x},${y + radius} 
           Q${x},${y} ${x + radius},${y}
           H${x + width - radius}
           Q${x + width},${y} ${x + width},${y + radius}
           V${y + height}
           H${x}
           Z`}
        fill={fill}
      />
    </g>
  )
}

export function MiddleColumn() {
  const [view, setView] = useState<'monthly' | 'annually'>('annually')
  const data = view === 'monthly' ? monthlyData : annuallyData

  return (
    <div className="flex flex-col gap-4">
      {/* Engagement Rate Chart */}
      <div className="bg-card rounded-2xl p-5 border border-border shadow-sm">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="1" y="8" width="3" height="7" rx="1" fill="currentColor" className="text-muted-foreground" />
                <rect x="6" y="5" width="3" height="10" rx="1" fill="currentColor" className="text-muted-foreground" />
                <rect x="11" y="2" width="3" height="13" rx="1" fill="currentColor" className="text-muted-foreground" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Engagement Rate</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex bg-muted rounded-full p-1 gap-1">
              <button
                onClick={() => setView('monthly')}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  view === 'monthly'
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setView('annually')}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  view === 'annually'
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Annually
              </button>
            </div>
            <button
              aria-label="Expand"
              className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-accent transition-colors"
            >
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data} barCategoryGap="28%" margin={{ top: 24, right: 4, left: -20, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="0" />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--muted-foreground)', fontSize: 11, fontWeight: 500 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }}
              tickFormatter={(v) => `${v / 1000}k`}
            />
            <Bar dataKey="value" shape={<CustomBar />} radius={[14, 14, 0, 0]}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={
                    entry.highlight
                      ? 'var(--primary)'
                      : 'var(--green-pale)'
                  }
                  stroke={entry.highlight ? undefined : 'var(--green-light)'}
                  strokeWidth={entry.highlight ? 0 : 1}
                />
              ))}
              <LabelList
                content={(props: any) => {
                  const item = data[props.index]
                  if (!item?.highlight || !item?.badge) return null
                  const { x, y, width } = props
                  return (
                    <g>
                      <rect
                        x={x + width / 2 - 22}
                        y={y - 26}
                        width={44}
                        height={20}
                        rx={10}
                        fill="var(--primary)"
                      />
                      <text
                        x={x + width / 2}
                        y={y - 12}
                        textAnchor="middle"
                        fill="white"
                        fontSize={10}
                        fontWeight={600}
                      >
                        {item.badge}
                      </text>
                    </g>
                  )
                }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Payment History */}
      <div className="bg-card rounded-2xl p-5 border border-border shadow-sm">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-sm font-semibold text-foreground">Payment History</p>
            <p className="text-xs text-muted-foreground mt-0.5">Recent payments history</p>
          </div>
          <button
            aria-label="Expand"
            className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-accent transition-colors"
          >
            <ArrowUpRight size={14} />
          </button>
        </div>

        {/* Table header */}
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1.5fr] gap-2 text-xs text-muted-foreground font-medium mb-3 px-1">
          <span>Name</span>
          <span>Date</span>
          <span>Time</span>
          <span>Status</span>
          <span className="text-right">Amount</span>
        </div>

        {/* Rows */}
        {[
          {
            name: 'Dribbble Design',
            sub: '+18.67%',
            date: '16 Jun 2025',
            time: '10: 30 PM',
            amount: '89, 345. 23 USD',
            logo: 'D',
            color: 'bg-pink-100 text-pink-600',
          },
          {
            name: 'Google Pay',
            sub: '+9.34%',
            date: '15 Jun 2025',
            time: '11: 45 PM',
            amount: '12, 345. 89 USD',
            logo: 'G',
            color: 'bg-blue-100 text-blue-600',
          },
          {
            name: 'Amazon Shopping',
            sub: '+12.23%',
            date: '14 Jun 2025',
            time: '10: 15 PM',
            amount: '32, 123. 67 USD',
            logo: 'a',
            color: 'bg-amber-100 text-amber-700',
          },
        ].map((row) => (
          <div
            key={row.name}
            className="grid grid-cols-[2fr_1fr_1fr_1fr_1.5fr] gap-2 items-center py-3 border-t border-border px-1"
          >
            <div className="flex items-center gap-2.5">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${row.color}`}>
                {row.logo}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-foreground truncate">{row.name}</p>
                <p className="text-xs text-primary">{row.sub}</p>
              </div>
            </div>
            <span className="text-xs text-muted-foreground">{row.date}</span>
            <span className="text-xs text-muted-foreground">{row.time}</span>
            <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
              Successful
            </span>
            <span className="text-xs font-semibold text-foreground text-right">{row.amount}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
