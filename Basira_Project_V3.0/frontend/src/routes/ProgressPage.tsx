// Location: C:\Dan_WS\Basira_Project_V3.0\frontend/src/routes/ProgressPage.tsx

import { TrendingUp, Calendar, Award, Target } from 'lucide-react'

export default function ProgressPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">تقدمك</h1>
        <p className="mt-2 text-gray-600">تتبع رحلتك في تعلم القرآن</p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <TrendingUp className="h-6 w-6 text-primary mb-2" />
          <p className="text-2xl font-bold text-gray-900">0</p>
          <p className="text-gray-600">إجمالي التسجيلات</p>
        </div>
        <div className="card">
          <Award className="h-6 w-6 text-success mb-2" />
          <p className="text-2xl font-bold text-gray-900">0%</p>
          <p className="text-gray-600">المتوسط</p>
        </div>
        <div className="card">
          <Calendar className="h-6 w-6 text-warning mb-2" />
          <p className="text-2xl font-bold text-gray-900">0</p>
          <p className="text-gray-600">أيام متتالية</p>
        </div>
        <div className="card">
          <Target className="h-6 w-6 text-secondary mb-2" />
          <p className="text-2xl font-bold text-gray-900">0</p>
          <p className="text-gray-600">دروس مكتملة</p>
        </div>
      </div>

      {/* Chart Placeholder */}
      <div className="card">
        <h2 className="text-lg font-bold text-gray-900 mb-4">تقدمك الأسبوعي</h2>
        <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-lg">
          <p className="text-gray-500">سيتم عرض الرسم البياني هنا</p>
        </div>
      </div>

      {/* Recent Recordings */}
      <div className="card">
        <h2 className="text-lg font-bold text-gray-900 mb-4">التسجيلات الأخيرة</h2>
        <div className="text-center py-8">
          <p className="text-gray-600">لم تقم بأي تسجيلات بعد</p>
          <button className="mt-4 btn btn-primary">ابدأ أول تسجيل</button>
        </div>
      </div>
    </div>
  )
}