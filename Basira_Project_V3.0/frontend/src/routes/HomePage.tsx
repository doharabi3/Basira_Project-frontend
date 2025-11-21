// Location: C:\Dan_WS\Basira_Project_V3.0\frontend/src/routes/HomePage.tsx

import { useAuth } from '../context/AuthContext'
import { BookOpen, Mic, TrendingUp, Award } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function HomePage() {
  const { user } = useAuth()

  const stats = [
    { name: 'إجمالي التسجيلات', value: user?.stats?.totalRecordings || 0, icon: Mic },
    { name: 'المتوسط', value: `${user?.stats?.averageScore || 0}%`, icon: Award },
    { name: 'أيام متتالية', value: user?.stats?.streakDays || 0, icon: TrendingUp },
    { name: 'دروس مكتملة', value: 0, icon: BookOpen },
  ]

  const quickActions = [
    { name: 'ابدأ التسجيل', href: '/record', color: 'bg-primary', icon: Mic },
    { name: 'تصفح الدروس', href: '/lessons', color: 'bg-secondary', icon: BookOpen },
    { name: 'عرض التقدم', href: '/progress', color: 'bg-success', icon: TrendingUp },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          مرحباً، {user?.displayName} 👋
        </h1>
        <p className="mt-2 text-gray-600">
          استمر في رحلتك لإتقان تلاوة القرآن الكريم
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.name}</p>
                  <p className="mt-2 text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className="p-3 bg-primary-50 rounded-lg">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">إجراءات سريعة</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <Link
                key={action.name}
                to={action.href}
                className={`${action.color} text-white p-6 rounded-xl hover:opacity-90 transition-opacity`}
              >
                <Icon className="h-8 w-8 mb-3" />
                <h3 className="text-lg font-bold">{action.name}</h3>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">النشاط الأخير</h2>
        <div className="card">
          <p className="text-gray-600 text-center py-8">
            لم تقم بأي نشاط بعد. ابدأ رحلتك الآن!
          </p>
        </div>
      </div>
    </div>
  )
}