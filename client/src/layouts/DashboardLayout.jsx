import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const DashboardLayout = ({ userType }) => {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const professionalLinks = [
    { path: '/professional', label: 'Dashboard', icon: '📊' },
    { path: '/professional/gigs', label: 'Browse Gigs', icon: '🔍' },
    { path: '/professional/my-gigs', label: 'My Gigs', icon: '📋' },
    { path: '/professional/earnings', label: 'Earnings', icon: '💰' },
    { path: '/professional/profile', label: 'Profile', icon: '👤' },
  ]

  const businessLinks = [
    { path: '/business', label: 'Dashboard', icon: '📊' },
    { path: '/business/post-gig', label: 'Post Gig', icon: '➕' },
    { path: '/business/postings', label: 'My Postings', icon: '📋' },
    { path: '/business/find-talent', label: 'Find Talent', icon: '🔍' },
  ]

  const links = userType === 'professional' ? professionalLinks : businessLinks

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Navigation */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="text-xl font-bold text-teal-600">
                Servly
              </Link>
              <span className="ml-4 text-sm text-gray-500 capitalize">
                {userType} Dashboard
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                {user?.name || 'User'}
              </span>
              <button
                onClick={handleLogout}
                className="text-sm text-gray-600 hover:text-teal-600"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <nav className="bg-white rounded-lg shadow-sm p-4">
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className={`flex items-center px-4 py-3 rounded-lg transition-colors ${
                        location.pathname === link.path
                          ? 'bg-teal-50 text-teal-700'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <span className="mr-3">{link.icon}</span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-grow">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

export default DashboardLayout
