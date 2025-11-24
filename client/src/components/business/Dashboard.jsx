import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import api from '../../services/api'

const Dashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    activeGigs: 0,
    totalBookings: 0,
    pendingApplications: 0,
    totalSpent: 0
  })
  const [recentActivity, setRecentActivity] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const [gigsRes, bookingsRes] = await Promise.all([
        api.get('/gigs'),
        api.get('/bookings')
      ])

      const gigs = gigsRes.data?.data?.gigs || []
      const bookings = bookingsRes.data?.data?.bookings || []

      setStats({
        activeGigs: gigs.filter(g => g.status === 'open').length,
        totalBookings: bookings.filter(b => b.status === 'confirmed').length,
        pendingApplications: bookings.filter(b => b.status === 'pending').length,
        totalSpent: bookings.filter(b => b.status === 'completed').reduce((sum, b) => sum + (b.totalAmount || 0), 0)
      })

      setRecentActivity(bookings.slice(0, 5))
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="text-center py-8">Loading...</div>
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Welcome, {user?.name}!</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-teal-50 p-4 rounded-lg">
          <p className="text-sm text-teal-600">Active Gigs</p>
          <p className="text-2xl font-bold text-teal-700">{stats.activeGigs}</p>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="text-sm text-blue-600">Confirmed Bookings</p>
          <p className="text-2xl font-bold text-blue-700">{stats.totalBookings}</p>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg">
          <p className="text-sm text-yellow-600">Pending Applications</p>
          <p className="text-2xl font-bold text-yellow-700">{stats.pendingApplications}</p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <p className="text-sm text-green-600">Total Spent</p>
          <p className="text-2xl font-bold text-green-700">KES {stats.totalSpent.toLocaleString()}</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/business/post-gig"
            className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors"
          >
            Post New Gig
          </Link>
          <Link
            to="/business/find-talent"
            className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Find Talent
          </Link>
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Recent Applications</h2>
        {recentActivity.length > 0 ? (
          <div className="space-y-3">
            {recentActivity.map((booking) => (
              <div key={booking._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">{booking.professional?.name || 'Professional'}</p>
                  <p className="text-sm text-gray-500">{booking.gig?.title || 'Gig'}</p>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                  booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {booking.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-4">No recent applications. <Link to="/business/post-gig" className="text-teal-600">Post a gig</Link> to get started!</p>
        )}
      </div>
    </div>
  )
}

export default Dashboard
