import { Topbar } from '@/components/dashboard/Topbar'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { LeftColumn } from '@/components/dashboard/LeftColumn'
import { MiddleColumn } from '@/components/dashboard/MiddleColumn'
import { RightColumn } from '@/components/dashboard/RightColumn'
import { CalendarDays, Plus } from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background p-4 lg:p-5">
      {/* Floating topbar */}
      <Topbar />

      <div className="flex gap-4 mt-4">
        {/* Floating sidebar */}
        <Sidebar />

        {/* Main content */}
        <main className="flex-1 min-w-0">
          {/* Page header */}
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
            <h1 className="text-3xl font-bold text-foreground text-balance">
              Welcome Back,{' '}
              <span className="text-muted-foreground font-normal">Sujon</span>
            </h1>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 bg-card border border-border/50 rounded-full px-3.5 py-1.5 text-sm text-foreground font-medium hover:bg-accent transition-colors shadow-sm">
                <CalendarDays size={13} className="text-muted-foreground" />
                29 Jun, 2025 – 29 August, 2025
                <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="text-muted-foreground ml-0.5">
                  <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button className="flex items-center gap-2 bg-card border border-border/50 rounded-full px-3.5 py-1.5 text-sm text-foreground font-medium hover:bg-accent transition-colors shadow-sm">
                <Plus size={13} className="text-muted-foreground" />
                Add New Wallet
              </button>
            </div>
          </div>

          {/* Three-column grid */}
          <div className="grid grid-cols-1 lg:grid-cols-[0.7fr_2.5fr_1fr] gap-4">
            <LeftColumn />
            <MiddleColumn />
            <RightColumn />
          </div>
        </main>
      </div>
    </div>
  )
}
