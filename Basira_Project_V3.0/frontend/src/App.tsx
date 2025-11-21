// Location: C:\Basira_Project_V3.0\frontend\src\App.tsx

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { MainLayout } from './layouts/MainLayout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Toaster } from './components/Toaster'

// Pages
import HomePage from './routes/HomePage'
import LoginPage from './routes/LoginPage'
import ProfilePage from './routes/ProfilePage'
import LessonsPage from './routes/LessonsPage'
import RecordingPage from './routes/RecordingPage'
import FeedbackPage from './routes/FeedbackPage'
import ProgressPage from './routes/ProgressPage'
import SettingsPage from './routes/SettingsPage'
import LiveSessionPage from './routes/LiveSessionPage'
import PalestinePage from './routes/PalestinePage'

function App() {
  return (
    <BrowserRouter>
      <Toaster />
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<LoginPage />} />
        
        {/* Protected routes */}
        <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
          <Route path="/" element={<HomePage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/lessons" element={<LessonsPage />} />
          <Route path="/record" element={<RecordingPage />} />
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/live" element={<LiveSessionPage />} />
          <Route path="/palestine" element={<PalestinePage />} />
        </Route>
        
        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
