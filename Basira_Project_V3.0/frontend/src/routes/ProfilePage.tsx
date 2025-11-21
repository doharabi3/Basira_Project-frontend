// Location: C:\Dan_WS\Basira_Project_V3.0\frontend/src/routes/ProfilePage.tsx

import { useAuth } from '../context/AuthContext'
import { User, Mail, Calendar, Award } from 'lucide-react'

export default function ProfilePage() {
  const { user } = useAuth()

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-gray-900">الملف الشخصي</h1>

      {/* Profile Card */}
      <div className="card">
        <div className="flex items-center gap-6">
          <div className="h-24 w-24 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
            <User className="h-12 w-12 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900">{user?.displayName}</h2>
            <p className="text-gray-600 mt-1">{user?.email}</p>
            <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
              <Calendar className="h-4 w-4" />
              <span>انضم في {user?.createdAt.toLocaleDateString('ar')}</span>
            </div>
          </div>
          <button className="btn btn-primary">تعديل الملف</button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card text-center">
          <Award className="h-8 w-8 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{user?.stats?.totalRecordings || 0}</p>
          <p className="text-gray-600">تسجيلات</p>
        </div>
        <div className="card text-center">
          <Award className="h-8 w-8 text-success mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{user?.stats?.averageScore || 0}%</p>
          <p className="text-gray-600">المتوسط</p>
        </div>
        <div className="card text-center">
          <Award className="h-8 w-8 text-warning mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{user?.stats?.streakDays || 0}</p>
          <p className="text-gray-600">أيام متتالية</p>
        </div>
      </div>

      {/* Information */}
      <div className="card">
        <h3 className="text-lg font-bold text-gray-900 mb-4">المعلومات</h3>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-600">البريد الإلكتروني</p>
              <p className="font-medium text-gray-900">{user?.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <User className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-600">الاسم</p>
              <p className="font-medium text-gray-900">{user?.displayName}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}