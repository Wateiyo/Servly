import axios from './api'

const PAYSTACK_PUBLIC_KEY = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY

class PaystackService {
  // Initialize payment
  async initializePayment(data) {
    try {
      const response = await axios.post('/payments/initialize', data)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  }

  // Verify payment
  async verifyPayment(reference) {
    try {
      const response = await axios.get(`/payments/verify/${reference}`)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  }

  // Open Paystack popup
  openPaymentPopup({ email, amount, metadata, onSuccess, onClose }) {
    const handler = window.PaystackPop.setup({
      key: PAYSTACK_PUBLIC_KEY,
      email,
      amount: amount * 100, // Convert to kobo (Paystack uses smallest currency unit)
      currency: 'KES',
      metadata,
      callback: function(response) {
        // Payment was successful
        if (onSuccess) {
          onSuccess(response)
        }
      },
      onClose: function() {
        // User closed the payment modal
        if (onClose) {
          onClose()
        }
      }
    })

    handler.openIframe()
  }

  // Add payment method (M-Pesa, card details, etc.)
  async addPaymentMethod(data) {
    try {
      const response = await axios.post('/payments/add-method', data)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  }

  // Get user's payment methods
  async getPaymentMethods() {
    try {
      const response = await axios.get('/payments/methods')
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  }

  // Create payout (for professionals receiving payment)
  async createPayout(data) {
    try {
      const response = await axios.post('/payments/payout', data)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  }

  // Get payment history
  async getPaymentHistory(params) {
    try {
      const response = await axios.get('/payments/history', { params })
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  }

  // Get earnings summary (for professionals)
  async getEarningsSummary() {
    try {
      const response = await axios.get('/payments/earnings')
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  }
}

export default new PaystackService()