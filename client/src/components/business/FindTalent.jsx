import { useState, useEffect } from 'react'
import api from '../../services/api'
import toast from 'react-hot-toast'

const FindTalent = () => {
  const [professionals, setProfessionals] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState({
    role: '',
    search: ''
  })

  useEffect(() => {
    fetchProfessionals()
  }, [])

  const fetchProfessionals = async () => {
    try {
      const response = await api.get('/users/professionals')
      setProfessionals(response.data?.data?.professionals || [])
    } catch (error) {
      // Fallback if endpoint not available
      setProfessionals([])
    } finally {
      setLoading(false)
    }
  }

  const filteredProfessionals = professionals.filter(pro => {
    if (filter.role && pro.primaryRole !== filter.role) return false
    if (filter.search && !pro.name?.toLowerCase().includes(filter.search.toLowerCase())) return false
    return true
  })

  if (loading) {
    return <div className="text-center py-8">Loading...</div>
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Find Talent</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by name..."
          value={filter.search}
          onChange={(e) => setFilter({ ...filter, search: e.target.value })}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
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
      </div>

      {/* Professionals Grid */}
      {filteredProfessionals.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProfessionals.map((pro) => (
            <div key={pro._id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-teal-600 font-semibold">
                    {pro.name?.charAt(0)?.toUpperCase() || 'P'}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold">{pro.name}</h3>
                  <p className="text-sm text-gray-500 capitalize">{pro.primaryRole || 'Professional'}</p>
                </div>
              </div>
              <div className="space-y-1 text-sm text-gray-600 mb-3">
                <p>⭐ {pro.rating || 4.5} rating</p>
                <p>✅ {pro.completedGigs || 0} gigs completed</p>
              </div>
              <button
                onClick={() => toast.success('Contact feature coming soon!')}
                className="w-full bg-gray-100 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-200 transition-colors text-sm"
              >
                View Profile
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 py-8">
          {professionals.length === 0
            ? "No professionals found. Check back later!"
            : "No professionals match your filters."}
        </p>
      )}
    </div>
  )
}

export default FindTalent
