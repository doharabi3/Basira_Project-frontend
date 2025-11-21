// Location: C:\Dan_WS\Basira_Project_V3.0\frontend/src/routes/RecordingPage.tsx

import { useState } from 'react'
import { Mic, Square, Upload } from 'lucide-react'
import { toast } from '../components/Toaster'

export default function RecordingPage() {
  const [isRecording, setIsRecording] = useState(false)
  const [duration, setDuration] = useState(0)

  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false)
      toast.success('تم إيقاف التسجيل')
    } else {
      setIsRecording(true)
      toast.info('بدأ التسجيل...')
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">تسجيل التلاوة</h1>
        <p className="mt-2 text-gray-600">سجل تلاوتك واحصل على تقييم ذكي</p>
      </div>

      {/* Recording Card */}
      <div className="card text-center py-12">
        <div className="mb-8">
          <div className={`w-32 h-32 mx-auto rounded-full flex items-center justify-center transition-all ${
            isRecording ? 'bg-danger-500 animate-pulse' : 'bg-primary'
          }`}>
            {isRecording ? (
              <Square className="h-16 w-16 text-white" />
            ) : (
              <Mic className="h-16 w-16 text-white" />
            )}
          </div>
        </div>

        <p className="text-4xl font-bold text-gray-900 mb-4">
          {Math.floor(duration / 60)}:{(duration % 60).toString().padStart(2, '0')}
        </p>

        <button
          onClick={toggleRecording}
          className={`px-8 py-4 rounded-xl font-bold text-lg ${
            isRecording
              ? 'bg-danger-500 hover:bg-danger-600 text-white'
              : 'bg-primary hover:bg-primary-600 text-white'
          }`}
        >
          {isRecording ? 'إيقاف التسجيل' : 'بدء التسجيل'}
        </button>

        <p className="mt-4 text-sm text-gray-600">
          اضغط على الزر للبدء في التسجيل
        </p>
      </div>

      {/* Upload Section */}
      <div className="card">
        <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
          <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-2">أو قم برفع ملف صوتي</p>
          <button className="btn btn-ghost">اختر ملف</button>
        </div>
      </div>
    </div>
  )
}