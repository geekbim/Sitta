"use client"

import { Menu, X, Bell, User } from "lucide-react"

export default function Header({ setSidebarOpen, sidebarOpen }) {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="flex items-center justify-between px-4 md:px-8 py-4">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="md:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className="flex-1 md:flex-none">
          <h1 className="text-xl md:text-2xl font-bold text-slate-900">SITTA</h1>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors relative">
            <Bell size={20} className="text-slate-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
            <User size={20} className="text-slate-600" />
          </button>
        </div>
      </div>
    </header>
  )
}
