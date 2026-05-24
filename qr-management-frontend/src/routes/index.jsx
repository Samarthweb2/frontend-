import { Routes, Route, Navigate } from 'react-router-dom'
import Login from '../pages/Login'
import Dashboard from '../pages/Dashboard'
import Generator from '../pages/Generator'
import Scanner from '../pages/Scanner'
import NotFound from '../pages/NotFound'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/generator" element={<Generator />} />
      <Route path="/scanner" element={<Scanner />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
