import { useState, useEffect } from 'react'
import api from '../../services/api'
import toast from 'react-hot-toast'

const MyGigs = () => {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('upcoming')

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    try {
      const response = await api.get('/bookings')
      setBookings(response.data?.data?.bookings || [])
    } catch (error) {
      toast.error('Failed to load bookings')
    } finally {
      setLoading(false)
    }
  }

  const cancelBooking = async (bookingId) => {
    try {
      await api.put(`/bookings/${bookingId}`, { status: 'cancelled' })
      toast.success('Booking cancelled')
      fetchBookings()
    } catch (error) {
      toast.error('Failed to cancel booking')
    }
  }

  const filteredBookings = bookings.filter(booking => {
    if (activeTab === 'upcoming') {
      return ['pending', 'confirmed'].includes(booking.status)
    } else if (activeTab === 'completed') {
      return booking.status === 'completed'
    } else {
      return booking.status === 'cancelled'
    }
  })

  if (loading) {
    return <div className="text-center py-8">Loading...</div>
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Gigs</h1>

      {/* Tabs */}
      <div className="flex space-x-4 mb-6 border-b border-gray-200">
        {['upcoming', 'completed', 'cancelled'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-2 px-1 text-sm font-medium capitalize ${
              activeTab === tab
                ? 'border-b-2 border-teal-600 text-teal-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      {filteredBookings.length > 0 ? (
        <div className="space-y-4">
          {filteredBookings.map((booking) => (
            <div key={booking._id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold">{booking.gig?.title || 'Gig'}</h3>
                  <p className="text-sm text-gray-500">{booking.gig?.business?.name || 'Business'}</p>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  booking.status === 'completed' ? 'bg-green-100 text-green-700' :
                  booking.status === 'confirmed' ? 'bg-blue-100 text-blue-700' :
                  booking.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>
                  {booking.status}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 text-sm text-gray-600 mb-3">
                <span>📍 {booking.gig?.location}</span>
                <span>📅 {new Date(booking.gig?.date).toLocaleDateString()}</span>
                <span>💰 KES {booking.totalAmount?.toLocaleString()}</span>
              </div>
              {booking.status === 'pending' && (
                <button
                  onClick={() => cancelBooking(booking._id)}
                  className="text-red-600 text-sm hover:text-red-700"
                >
                  Cancel Application
                </button>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 py-8">No {activeTab} gigs.</p>
      )}
    </div>
  )
}

export default MyGigs
