// Location: C:\Dan_WS\Basira_Project_V3.0\frontend/src/routes/LiveSessionPage.tsx

import { Video, Users, Clock } from 'lucide-react'

export default function LiveSessionPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">الجلسات المباشرة</h1>
        <p className="mt-2 text-gray-600">تدرب مع معلمين متخصصين</p>
      </div>

      {/* Coming Soon */}
      <div className="card text-center py-16">
        <Video className="h-16 w-16 text-gray-300 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">قريباً</h2>
        <p className="text-gray-600 mb-6">
          نعمل على إضافة خاصية الجلسات المباشرة قريباً
        </p>
        <div className="flex items-center justify-center gap-8 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            <span>جلسات جماعية</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            <span>مواعيد مرنة</span>
          </div>
          <div className="flex items-center gap-2">
            <Video className="h-5 w-5" />
            <span>جودة عالية</span>
          </div>
        </div>
      </div>
    </div>
  )
}