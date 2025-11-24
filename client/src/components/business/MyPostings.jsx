import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'
import toast from 'react-hot-toast'

const MyPostings = () => {
  const [gigs, setGigs] = useState([])
  const [loading, setLoading] = useState(true)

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

  const deleteGig = async (gigId) => {
    if (!confirm('Are you sure you want to delete this gig?')) return

    try {
      await api.delete(`/gigs/${gigId}`)
      toast.success('Gig deleted')
      fetchGigs()
    } catch (error) {
      toast.error('Failed to delete gig')
    }
  }

  if (loading) {
    return <div className="text-center py-8">Loading...</div>
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Postings</h1>
        <Link
          to="/business/post-gig"
          className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors text-sm"
        >
          Post New Gig
        </Link>
      </div>

      {gigs.length > 0 ? (
        <div className="space-y-4">
          {gigs.map((gig) => (
            <div key={gig._id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-lg">{gig.title}</h3>
                  <p className="text-sm text-gray-500 capitalize">{gig.role}</p>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  gig.status === 'open' ? 'bg-green-100 text-green-700' :
                  gig.status === 'filled' ? 'bg-blue-100 text-blue-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {gig.status}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-3">{gig.description}</p>
              <div className="flex flex-wrap gap-2 mb-3 text-sm text-gray-600">
                <span>📍 {gig.location}</span>
                <span>📅 {new Date(gig.date).toLocaleDateString()}</span>
                <span>⏱️ {gig.duration}h</span>
                <span>💰 KES {gig.hourlyRate}/hr</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => deleteGig(gig._id)}
                  className="text-red-600 text-sm hover:text-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-500 mb-4">You haven't posted any gigs yet.</p>
          <Link
            to="/business/post-gig"
            className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors inline-block"
          >
            Post Your First Gig
          </Link>
        </div>
      )}
    </div>
  )
}

export default MyPostings
