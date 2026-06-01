import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import { LocationProvider } from './context/LocationContext'
import { AppShell } from './components/layout/AppShell'
import { AuthLayout } from './components/layout/AuthLayout'
import { RequireAuth } from './components/auth/RequireAuth'
import { Splash } from './pages/Splash'
import { Onboarding } from './pages/onboarding/Onboarding'
import { SignIn } from './pages/auth/SignIn'
import { SignUp } from './pages/auth/SignUp'
import { ForgotPassword } from './pages/auth/ForgotPassword'
import { OtpVerification } from './pages/auth/OtpVerification'
import { ResetPassword } from './pages/auth/ResetPassword'
import { BiometricLogin } from './pages/auth/BiometricLogin'
import { Home } from './pages/app/Home'
import { Stations } from './pages/app/Stations'
import { StationDetail } from './pages/app/StationDetail'
import { BookingFlow } from './pages/app/BookingFlow'
import { Bookings } from './pages/app/Bookings'
import { Wallet } from './pages/app/Wallet'
import { Membership } from './pages/app/Membership'
import { Rewards } from './pages/app/Rewards'
import { Vehicles } from './pages/app/Vehicles'
import { Analytics } from './pages/app/Analytics'
import { Notifications } from './pages/app/Notifications'
import { Profile } from './pages/app/Profile'
import { Settings } from './pages/app/Settings'
import { Help } from './pages/app/Help'
import { Menu } from './pages/app/Menu'

export default function App() {
  return (
    <AppProvider>
      <LocationProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/onboarding/:step" element={<Onboarding />} />
          <Route element={<AuthLayout />}>
            <Route path="/auth/sign-in" element={<SignIn />} />
            <Route path="/auth/sign-up" element={<SignUp />} />
            <Route path="/auth/forgot-password" element={<ForgotPassword />} />
            <Route path="/auth/otp" element={<OtpVerification />} />
            <Route path="/auth/reset-password" element={<ResetPassword />} />
            <Route path="/auth/biometric" element={<BiometricLogin />} />
          </Route>
          <Route element={<RequireAuth />}>
            <Route element={<AppShell />}>
              <Route path="/app/home" element={<Home />} />
              <Route path="/app/stations" element={<Stations />} />
              <Route path="/app/stations/:id" element={<StationDetail />} />
              <Route path="/app/book" element={<BookingFlow />} />
              <Route path="/app/bookings" element={<Bookings />} />
              <Route path="/app/wallet" element={<Wallet />} />
              <Route path="/app/membership" element={<Membership />} />
              <Route path="/app/rewards" element={<Rewards />} />
              <Route path="/app/vehicles" element={<Vehicles />} />
              <Route path="/app/analytics" element={<Analytics />} />
              <Route path="/app/notifications" element={<Notifications />} />
              <Route path="/app/profile" element={<Profile />} />
              <Route path="/app/settings" element={<Settings />} />
              <Route path="/app/help" element={<Help />} />
              <Route path="/app/menu" element={<Menu />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      </LocationProvider>
    </AppProvider>
  )
}
