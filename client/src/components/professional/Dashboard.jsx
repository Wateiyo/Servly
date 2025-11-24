import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import api from '../../services/api'

const Dashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    upcomingGigs: 0,
    completedGigs: 0,
    totalEarnings: 0,
    rating: 0
  })
  const [recentGigs, setRecentGigs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const [bookingsRes] = await Promise.all([
        api.get('/bookings')
      ])

      const bookings = bookingsRes.data?.data?.bookings || []
      const upcoming = bookings.filter(b => b.status === 'confirmed' || b.status === 'pending')
      const completed = bookings.filter(b => b.status === 'completed')

      setStats({
        upcomingGigs: upcoming.length,
        completedGigs: completed.length,
        totalEarnings: completed.reduce((sum, b) => sum + (b.totalAmount || 0), 0),
        rating: user?.rating || 4.5
      })

      setRecentGigs(bookings.slice(0, 5))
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
      <h1 className="text-2xl font-bold mb-6">Welcome back, {user?.name}!</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-teal-50 p-4 rounded-lg">
          <p className="text-sm text-teal-600">Upcoming Gigs</p>
          <p className="text-2xl font-bold text-teal-700">{stats.upcomingGigs}</p>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="text-sm text-blue-600">Completed</p>
          <p className="text-2xl font-bold text-blue-700">{stats.completedGigs}</p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <p className="text-sm text-green-600">Total Earnings</p>
          <p className="text-2xl font-bold text-green-700">KES {stats.totalEarnings.toLocaleString()}</p>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg">
          <p className="text-sm text-yellow-600">Rating</p>
          <p className="text-2xl font-bold text-yellow-700">{stats.rating} ⭐</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/professional/gigs"
            className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors"
          >
            Browse Gigs
          </Link>
          <Link
            to="/professional/profile"
            className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Update Profile
          </Link>
        </div>
      </div>

      {/* Recent Gigs */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
        {recentGigs.length > 0 ? (
          <div className="space-y-3">
            {recentGigs.map((gig) => (
              <div key={gig._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">{gig.gig?.title || 'Gig'}</p>
                  <p className="text-sm text-gray-500">{gig.gig?.business?.name || 'Business'}</p>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  gig.status === 'completed' ? 'bg-green-100 text-green-700' :
                  gig.status === 'confirmed' ? 'bg-blue-100 text-blue-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>
                  {gig.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-4">No recent activity. <Link to="/professional/gigs" className="text-teal-600">Browse gigs</Link> to get started!</p>
        )}
      </div>
    </div>
  )
}

export default Dashboard
