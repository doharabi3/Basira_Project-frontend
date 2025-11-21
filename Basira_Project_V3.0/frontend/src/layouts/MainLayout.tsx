// Location: C:\Dan_WS\Basira_Project_V3.0\frontend/src/layouts/MainLayout.tsx

import { Outlet, Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  Home,
  BookOpen,
  Mic,
  MessageSquare,
  TrendingUp,
  Settings,
  Video,
  Heart,
  User,
  LogOut
} from 'lucide-react'

export const MainLayout = () => {
  const { user, logout } = useAuth()
  const location = useLocation()

  const navigation = [
    { name: 'الرئيسية', href: '/', icon: Home },
    { name: 'الدروس', href: '/lessons', icon: BookOpen },
    { name: 'التسجيل', href: '/record', icon: Mic },
    { name: 'التقييم', href: '/feedback', icon: MessageSquare },
    { name: 'التقدم', href: '/progress', icon: TrendingUp },
    { name: 'جلسات مباشرة', href: '/live', icon: Video },
    { name: 'فلسطين', href: '/palestine', icon: Heart },
    { name: 'الإعدادات', href: '/settings', icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="fixed inset-y-0 right-0 w-64 bg-white border-l border-gray-200">
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-gray-200">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              BASIRA
            </h1>
            <p className="text-sm text-gray-600 mt-1">تعلم القرآن بالذكاء الاصطناعي</p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.href
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              )
            })}
          </nav>

          {/* User section */}
          <div className="p-4 border-t border-gray-200">
            <Link
              to="/profile"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors mb-2"
            >
              <div className="h-10 w-10 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                <User className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">{user?.displayName}</p>
                <p className="text-sm text-gray-600">{user?.email}</p>
              </div>
            </Link>
            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <LogOut className="h-5 w-5" />
              <span>تسجيل الخروج</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="mr-64">
        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}