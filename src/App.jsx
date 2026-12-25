import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { RequireRole } from './context/Auth'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import VerifyEmail from './pages/VerifyEmail'
import AcceptInvite from './pages/AcceptInvite'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Customer from './pages/Customer'
import BookingHistory from './pages/BookingHistory'
import Incharge from './pages/Incharge'
import Admin from './pages/Admin'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/verify" element={<VerifyEmail />} />
        <Route path="/accept-invite" element={<AcceptInvite />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/app" element={<RequireRole role="CUSTOMER"><Customer /></RequireRole>} />
        <Route path="/app/history" element={<RequireRole role="CUSTOMER"><BookingHistory /></RequireRole>} />
        <Route path="/incharge" element={<RequireRole role="INCHARGE"><Incharge /></RequireRole>} />
        <Route path="/admin" element={<RequireRole role="ADMIN"><Admin /></RequireRole>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  )
}
