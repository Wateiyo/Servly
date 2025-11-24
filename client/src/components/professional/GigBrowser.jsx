import { useState, useEffect } from 'react'
import api from '../../services/api'
import toast from 'react-hot-toast'

const GigBrowser = () => {
  const [gigs, setGigs] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState({
    role: '',
    location: ''
  })

  useEffect(() => {
    fetchGigs()
  }, [])

  const fetchGigs = async () => {
    try {
      const response = await api.get('/gigs')
      setGigs(response.data?.data?.gigs || [])
    } catch (error) {
      toast.error('Failed to load gigs')
    } finally {
      setLoading(false)
    }
  }

  const applyForGig = async (gigId) => {
    try {
      await api.post('/bookings', { gigId })
      toast.success('Application submitted!')
      fetchGigs()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to apply')
    }
  }

  const filteredGigs = gigs.filter(gig => {
    if (filter.role && gig.role !== filter.role) return false
    if (filter.location && !gig.location?.toLowerCase().includes(filter.location.toLowerCase())) return false
    return true
  })

  if (loading) {
    return <div className="text-center py-8">Loading gigs...</div>
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Browse Available Gigs</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <select
          value={filter.role}
          onChange={(e) => setFilter({ ...filter, role: e.target.value })}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
        >
          <option value="">All Roles</option>
          <option value="barista">Barista</option>
          <option value="waiter">Waiter/Waitress</option>
          <option value="chef">Chef</option>
          <option value="bartender">Bartender</option>
          <option value="host">Host/Hostess</option>
          <option value="kitchen">Kitchen Staff</option>
        </select>
        <input
          type="text"
          placeholder="Filter by location..."
          value={filter.location}
          onChange={(e) => setFilter({ ...filter, location: e.target.value })}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
      </div>

      {/* Gigs List */}
      {filteredGigs.length > 0 ? (
        <div className="space-y-4">
          {filteredGigs.map((gig) => (
            <div key={gig._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-lg">{gig.title}</h3>
                  <p className="text-sm text-gray-500">{gig.business?.name || 'Business'}</p>
                </div>
                <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-sm font-medium">
                  KES {gig.hourlyRate}/hr
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-3">{gig.description}</p>
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                  📍 {gig.location}
                </span>
                <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                  📅 {new Date(gig.date).toLocaleDateString()}
                </span>
                <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                  ⏱️ {gig.duration} hours
                </span>
              </div>
              <button
                onClick={() => applyForGig(gig._id)}
                className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors text-sm"
              >
                Apply Now
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 py-8">No gigs found. Check back later!</p>
      )}
    </div>
  )
}

export default GigBrowser
