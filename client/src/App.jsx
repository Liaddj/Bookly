import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import LoginRegister from './pages/LoginRegister.jsx'
import AppHeader from './cmps/AppHeader.jsx'
import { useEffect } from 'react'
import { loadUser } from './store/auth/authActions.js'
import MyAppointments from './pages/MyAppointments.jsx'
import ProtectedRoute from './cmps/ProtectedRoute.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import BookAppointment from './pages/BookAppointment.jsx'


const App = () => {

  useEffect(() => {
    loadUser()
  }, [])


  return (
    <div className="App main-layout">
      <AppHeader className="full" />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/register" element={<LoginRegister />} />
        <Route path="/login" element={<LoginRegister />} />
        <Route
          path="/appointments"
          element={
            <ProtectedRoute>
              <MyAppointments />
            </ProtectedRoute>} />
        <Route path="/admin"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          } />
        <Route path="/book/:serviceId"
          element={
            <ProtectedRoute>
              <BookAppointment />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  )
}
export default App
