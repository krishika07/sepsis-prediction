'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LogOut, LayoutDashboard, FileText, Users, Settings, Activity, Stethoscope, User } from 'lucide-react'

interface SidebarProps {
  role: 'doctor' | 'patient'
}

const doctorMenu = [
  { href: '/doctor/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/doctor/reports', label: 'Reports', icon: FileText },
  { href: '/doctor/patients', label: 'Patients', icon: Users },
  { href: '/doctor/settings', label: 'Settings', icon: Settings }
]

const patientMenu = [
  { href: '/patient/dashboard', label: 'Dashboard', icon: Activity },
  { href: '/patient/reports', label: 'Reports', icon: FileText },
  { href: '/patient/doctors', label: 'Doctors', icon: Stethoscope },
  { href: '/patient/settings', label: 'Settings', icon: Settings }
]

export function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname()
  const menu = role === 'doctor' ? doctorMenu : patientMenu

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    window.location.href = '/'
  }

  return (
    <div className="w-64 bg-white/80 backdrop-blur-xl shadow-2xl border-r border-gray-200 h-screen sticky top-0">
      <div className="p-8 border-b border-gray-100">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Sepsis AI
        </h1>
      </div>
      
      <nav className="p-4 space-y-2">
        {menu.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="absolute bottom-6 left-6 right-6">
        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200 font-medium"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  )
}