// Location: C:\Dan_WS\Basira_Project_V3.0\frontend/src/routes/FeedbackPage.tsx

import { Award, TrendingUp, AlertCircle } from 'lucide-react'

export default function FeedbackPage() {
  // Mock feedback data
  const mockFeedback = {
    score: 85,
    accuracy: 90,
    strengths: ['النطق واضح', 'التجويد جيد', 'الأداء متناسق'],
    improvements: ['حاول تحسين المخارج', 'راجع أحكام النون الساكنة'],
    mistakes: [
      { word: 'الرحمن', type: 'pronunciation', position: 3 },
      { word: 'نستعين', type: 'tajweed', position: 7 },
    ]
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">التقييم والملاحظات</h1>
        <p className="mt-2 text-gray-600">نتائج تسجيلك الأخير</p>
      </div>

      {/* Score Card */}
      <div className="card text-center">
        <div className="mb-4">
          <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-r from-primary to-secondary">
            <span className="text-5xl font-bold text-white">{mockFeedback.score}</span>
          </div>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">أداء ممتاز!</h2>
        <p className="text-gray-600">دقة التلاوة: {mockFeedback.accuracy}%</p>
      </div>

      {/* Strengths */}
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="h-6 w-6 text-success" />
          <h3 className="text-lg font-bold text-gray-900">نقاط القوة</h3>
        </div>
        <ul className="space-y-2">
          {mockFeedback.strengths.map((strength, index) => (
            <li key={index} className="flex items-center gap-2 text-gray-700">
              <span className="w-2 h-2 rounded-full bg-success"></span>
              {strength}
            </li>
          ))}
        </ul>
      </div>

      {/* Improvements */}
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <AlertCircle className="h-6 w-6 text-warning" />
          <h3 className="text-lg font-bold text-gray-900">للتحسين</h3>
        </div>
        <ul className="space-y-2">
          {mockFeedback.improvements.map((improvement, index) => (
            <li key={index} className="flex items-center gap-2 text-gray-700">
              <span className="w-2 h-2 rounded-full bg-warning"></span>
              {improvement}
            </li>
          ))}
        </ul>
      </div>

      {/* Mistakes */}
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <Award className="h-6 w-6 text-danger" />
          <h3 className="text-lg font-bold text-gray-900">الأخطاء المكتشفة</h3>
        </div>
        <div className="space-y-3">
          {mockFeedback.mistakes.map((mistake, index) => (
            <div key={index} className="p-3 bg-danger-50 rounded-lg">
              <p className="font-medium text-gray-900">{mistake.word}</p>
              <p className="text-sm text-gray-600">
                النوع: {mistake.type === 'pronunciation' ? 'نطق' : 'تجويد'} - 
                الموضع: {mistake.position}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
