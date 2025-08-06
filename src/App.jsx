import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import BusList from './pages/BusList'
import TestPage from './pages/TestPage'
import Offers from './pages/Offers'
import PaymentPage from './pages/booking/PaymentPage'
import Profile from './pages/auth/Profile'
import Dashboard from './pages/auth/Dashboard'
import BookingConfirm from './pages/booking/BookingConfirm'
import TicketPage from './pages/booking/TicketPage'
import BookingCheck from './pages/booking/BookingCheck'
import ProtectedRoute from './components/ProtectedRoute'
import BookingList from './pages/booking/BookingList'
import NotFound from './pages/NotFound'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/buses" element={<BusList />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/payment/pay" element={<PaymentPage />} />
        <Route path="/booking/confirm" element={<BookingConfirm />} />
        <Route path="/ticket/:ticket" element={<TicketPage />} />
        <Route path="/get/ticket" element={<BookingCheck />} />
        <Route path="/testpage" element={<TestPage />} />
        {/* authenticated routes */}
        <Route
          path="user/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="user/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="user/tickets"
          element={
            <ProtectedRoute>
              <BookingList/>
            </ProtectedRoute>
          }
        />



        <Route path="/*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
