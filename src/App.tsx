import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { HomePage } from '@/pages/HomePage'
import { RegisterPage } from '@/pages/RegisterPage'
import { AppointmentPage } from '@/pages/AppointmentPage'
import { VideoCallPage } from '@/pages/VideoCallPage'
import { HistoryPage } from '@/pages/HistoryPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="registro" element={<RegisterPage />} />
          <Route path="agendar" element={<AppointmentPage />} />
          <Route path="videollamada" element={<VideoCallPage />} />
          <Route path="historial" element={<HistoryPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
