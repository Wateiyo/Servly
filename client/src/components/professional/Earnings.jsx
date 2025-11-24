import { useState, useEffect } from 'react'
import api from '../../services/api'
import toast from 'react-hot-toast'

const Earnings = () => {
  const [earnings, setEarnings] = useState({
    total: 0,
    thisWeek: 0,
    thisMonth: 0,
    pending: 0
  })
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEarnings()
  }, [])

  const fetchEarnings = async () => {
    try {
      const [earningsRes, paymentsRes] = await Promise.all([
        api.get('/payments/earnings'),
        api.get('/payments/history')
      ])

      setEarnings(earningsRes.data?.data || {
        total: 0,
        thisWeek: 0,
        thisMonth: 0,
        pending: 0
      })
      setPayments(paymentsRes.data?.data?.payments || [])
    } catch (error) {
      // Use fallback data if endpoints not available
      setEarnings({
        total: 0,
        thisWeek: 0,
        thisMonth: 0,
        pending: 0
      })
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="text-center py-8">Loading...</div>
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Earnings</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-green-50 p-4 rounded-lg">
          <p className="text-sm text-green-600">Total Earned</p>
          <p className="text-2xl font-bold text-green-700">KES {earnings.total.toLocaleString()}</p>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="text-sm text-blue-600">This Week</p>
          <p className="text-2xl font-bold text-blue-700">KES {earnings.thisWeek.toLocaleString()}</p>
        </div>
        <div className="bg-teal-50 p-4 rounded-lg">
          <p className="text-sm text-teal-600">This Month</p>
          <p className="text-2xl font-bold text-teal-700">KES {earnings.thisMonth.toLocaleString()}</p>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg">
          <p className="text-sm text-yellow-600">Pending</p>
          <p className="text-2xl font-bold text-yellow-700">KES {earnings.pending.toLocaleString()}</p>
        </div>
      </div>

      {/* Payment History */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Payment History</h2>
        {payments.length > 0 ? (
          <div className="space-y-3">
            {payments.map((payment) => (
              <div key={payment._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">{payment.description || 'Payment'}</p>
                  <p className="text-sm text-gray-500">{new Date(payment.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-green-600">KES {payment.amount?.toLocaleString()}</p>
                  <span className={`text-xs ${
                    payment.status === 'completed' ? 'text-green-600' : 'text-yellow-600'
                  }`}>
                    {payment.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 py-8">No payment history yet. Complete gigs to start earning!</p>
        )}
      </div>
    </div>
  )
}

export default Earnings
