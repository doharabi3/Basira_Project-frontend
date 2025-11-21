// Location: C:\Dan_WS\Basira_Project_V3.0\frontend/src/routes/SettingsPage.tsx

import { Bell, Globe, Headphones, Palette } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function SettingsPage() {
  const { user } = useAuth()

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">الإعدادات</h1>
        <p className="mt-2 text-gray-600">تخصيص تجربتك</p>
      </div>

      {/* Language */}
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <Globe className="h-6 w-6 text-primary" />
          <h3 className="text-lg font-bold text-gray-900">اللغة</h3>
        </div>
        <select className="input">
          <option value="ar">العربية</option>
          <option value="en">English</option>
        </select>
      </div>

      {/* Reciter */}
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <Headphones className="h-6 w-6 text-primary" />
          <h3 className="text-lg font-bold text-gray-900">القارئ المفضل</h3>
        </div>
        <select className="input">
          <option value="alafasy">مشاري العفاسي</option>
          <option value="husary">محمود خليل الحصري</option>
          <option value="sudais">عبد الرحمن السديس</option>
        </select>
      </div>

      {/* Theme */}
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <Palette className="h-6 w-6 text-primary" />
          <h3 className="text-lg font-bold text-gray-900">المظهر</h3>
        </div>
        <div className="flex gap-4">
          <button className="flex-1 p-4 border-2 border-primary rounded-lg">
            فاتح
          </button>
          <button className="flex-1 p-4 border-2 border-gray-200 rounded-lg">
            داكن
          </button>
        </div>
      </div>

      {/* Notifications */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell className="h-6 w-6 text-primary" />
            <div>
              <h3 className="font-bold text-gray-900">الإشعارات</h3>
              <p className="text-sm text-gray-600">تلقي تذكيرات يومية</p>
            </div>
          </div>
          <input type="checkbox" className="h-6 w-6" defaultChecked />
        </div>
      </div>

      {/* Save Button */}
      <button className="w-full btn btn-primary">حفظ التغييرات</button>
    </div>
  )
}
