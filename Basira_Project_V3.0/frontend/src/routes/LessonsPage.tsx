// Location: C:\Dan_WS\Basira_Project_V3.0\frontend/src/routes/LessonsPage.tsx

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, BookOpen } from 'lucide-react'

export default function LessonsPage() {
  const [searchTerm, setSearchTerm] = useState('')

  // Mock data for Stage 1
  const mockLessons = [
    { id: '1', number: 1, name: 'الفاتحة', nameEn: 'Al-Fatihah', ayahs: 7, type: 'Meccan' },
    { id: '2', number: 2, name: 'البقرة', nameEn: 'Al-Baqarah', ayahs: 286, type: 'Medinan' },
    { id: '3', number: 3, name: 'آل عمران', nameEn: 'Ali \'Imran', ayahs: 200, type: 'Medinan' },
    { id: '4', number: 4, name: 'النساء', nameEn: 'An-Nisa', ayahs: 176, type: 'Medinan' },
    { id: '5', number: 5, name: 'المائدة', nameEn: 'Al-Ma\'idah', ayahs: 120, type: 'Medinan' },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">دروس القرآن</h1>
        <p className="mt-2 text-gray-600">اختر سورة للبدء في التعلم</p>
      </div>

      {/* Search */}
      <div className="card">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="ابحث عن سورة..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pr-10 pl-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
      </div>

      {/* Lessons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockLessons.map((lesson) => (
          <Link
            key={lesson.id}
            to={`/record?surah=${lesson.number}`}
            className="card hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center">
                    <span className="text-primary font-bold">{lesson.number}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{lesson.name}</h3>
                    <p className="text-sm text-gray-600">{lesson.nameEn}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>{lesson.ayahs} آية</span>
                  <span>•</span>
                  <span>{lesson.type === 'Meccan' ? 'مكية' : 'مدنية'}</span>
                </div>
              </div>
              <BookOpen className="h-5 w-5 text-gray-400" />
            </div>
          </Link>
        ))}
      </div>

      {/* Empty State */}
      {mockLessons.length === 0 && (
        <div className="card text-center py-12">
          <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600">لم يتم العثور على دروس</p>
        </div>
      )}
    </div>
  )
}