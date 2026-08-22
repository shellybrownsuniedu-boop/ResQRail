import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AIAssistant from './components/AIAssistant'
import { BookingProvider } from './context/BookingContext'
import { AppProvider } from './context/AppContext'

// Public pages
import Home from './pages/Home'
import Features from './pages/Features'
import Reviews from './pages/Reviews'
import FAQ from './pages/FAQ'
import PNR from './pages/PNR'
import Booking from './pages/Booking'
import Login from './pages/Login'
import Signup from './pages/Signup'
import NotFound from './pages/NotFound'

// User pages
import MyBookings from './pages/user/MyBookings'

// Admin pages
import AdminLayout from './pages/admin/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminBookings from './pages/admin/AdminBookings'
import AdminUsers from './pages/admin/AdminUsers'
import AdminDiscounts from './pages/admin/AdminDiscounts'

export default function App() {
  return (
    <AppProvider>
      <BookingProvider>
        <div className="relative flex min-h-screen flex-col bg-ink text-slate-200">
          <div className="pointer-events-none fixed inset-0 -z-10 bg-grid-glow" />
          <Navbar />
          <main className="flex-1">
            <Routes>
              {/* Public */}
              <Route path="/" element={<Home />} />
              <Route path="/features" element={<Features />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/pnr" element={<PNR />} />
              <Route path="/booking" element={<Booking />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />

              {/* User */}
              <Route path="/my-bookings" element={<MyBookings />} />

              {/* Admin — nested, guarded in AdminLayout */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="bookings" element={<AdminBookings />} />
                <Route path="users" element={<AdminUsers />} />
                <Route path="discounts" element={<AdminDiscounts />} />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <AIAssistant />
        </div>
      </BookingProvider>
    </AppProvider>
  )
}
