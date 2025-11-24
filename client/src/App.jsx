import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

// Layouts
import MainLayout from './layouts/MainLayout'
import DashboardLayout from './layouts/DashboardLayout'
import AuthLayout from './layouts/AuthLayout'

// Pages
import Home from './pages/Home'
import ForProfessionals from './pages/ForProfessionals'
import ForBusinesses from './pages/ForBusinesses'
import About from './pages/About'
import NotFound from './pages/NotFound'

// Auth Pages
import Login from './components/auth/Login'
import Register from './components/auth/Register'

// Professional Dashboard
import ProfessionalDashboard from './components/professional/Dashboard'
import GigBrowser from './components/professional/GigBrowser'
import MyGigs from './components/professional/MyGigs'
import ProfessionalProfile from './components/professional/Profile'
import Earnings from './components/professional/Earnings'

// Business Dashboard
import BusinessDashboard from './components/business/Dashboard'
import PostGig from './components/business/PostGig'
import MyPostings from './components/business/MyPostings'
import FindTalent from './components/business/FindTalent'

// Context Providers
import { AuthProvider } from './context/AuthContext'
import { UserProvider } from './context/UserContext'

function App() {
  return (
    <AuthProvider>
      <UserProvider>
        <Router>
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#fff',
                color: '#262626',
              },
              success: {
                iconTheme: {
                  primary: '#0D9488',
                  secondary: '#fff',
                },
              },
              error: {
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
          />
          
          <Routes>
            {/* Public Routes */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/for-professionals" element={<ForProfessionals />} />
              <Route path="/for-businesses" element={<ForBusinesses />} />
              <Route path="/about" element={<About />} />
            </Route>

            {/* Auth Routes */}
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Route>

            {/* Professional Dashboard Routes */}
            <Route path="/professional" element={<DashboardLayout userType="professional" />}>
              <Route index element={<ProfessionalDashboard />} />
              <Route path="gigs" element={<GigBrowser />} />
              <Route path="my-gigs" element={<MyGigs />} />
              <Route path="profile" element={<ProfessionalProfile />} />
              <Route path="earnings" element={<Earnings />} />
            </Route>

            {/* Business Dashboard Routes */}
            <Route path="/business" element={<DashboardLayout userType="business" />}>
              <Route index element={<BusinessDashboard />} />
              <Route path="post-gig" element={<PostGig />} />
              <Route path="postings" element={<MyPostings />} />
              <Route path="find-talent" element={<FindTalent />} />
            </Route>

            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </UserProvider>
    </AuthProvider>
  )
}

export default App