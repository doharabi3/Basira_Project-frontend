// Location: C:\Dan_WS\Basira_Project_V3.0\frontend/src/routes/PalestinePage.tsx

import { Heart, MapPin, Users } from 'lucide-react'

export default function PalestinePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">فلسطين في قلوبنا 🇵🇸</h1>
        <p className="mt-2 text-gray-600">ندعم إخواننا في فلسطين</p>
      </div>

      {/* Support Card */}
      <div className="card bg-gradient-to-r from-success to-secondary text-white">
        <Heart className="h-12 w-12 mb-4" />
        <h2 className="text-2xl font-bold mb-2">الدعاء لفلسطين</h2>
        <p className="text-lg opacity-90">
          اللهم انصر إخواننا في فلسطين، اللهم كن لهم معيناً ونصيراً
        </p>
      </div>

      {/* Information Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <MapPin className="h-6 w-6 text-primary mb-3" />
          <h3 className="font-bold text-gray-900 mb-2">الأرض المقدسة</h3>
          <p className="text-gray-600">
            فلسطين أرض الرسالات والتاريخ العريق
          </p>
        </div>
        <div className="card">
          <Users className="h-6 w-6 text-primary mb-3" />
          <h3 className="font-bold text-gray-900 mb-2">الشعب الصامد</h3>
          <p className="text-gray-600">
            شعب فلسطين الصابر المرابط على أرضه
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="card">
        <h3 className="text-lg font-bold text-gray-900 mb-4">رسالتنا</h3>
        <p className="text-gray-700 leading-relaxed">
          هذا المشروع مهدى إلى الشعب الفلسطيني الصامد. نسأل الله أن يحفظهم وينصرهم
          ويفك أسرهم ويرحم شهداءهم. فلسطين حرة من النهر إلى البحر 🇵🇸
        </p>
      </div>
    </div>
  )
}
