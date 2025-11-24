import crypto from 'crypto'

// Generate random token
export const generateToken = (length = 32) => {
  return crypto.randomBytes(length).toString('hex')
}

// Generate numeric code
export const generateNumericCode = (length = 6) => {
  return Math.floor(Math.random() * Math.pow(10, length))
    .toString()
    .padStart(length, '0')
}

// Calculate distance between two coordinates (Haversine formula)
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371 // Radius of the Earth in km
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const distance = R * c
  
  return distance
}

const toRad = (value) => {
  return (value * Math.PI) / 180
}

// Format currency
export const formatCurrency = (amount, currency = 'KES') => {
  const formatter = new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0
  })
  
  return formatter.format(amount)
}

// Format phone number to Kenyan format
export const formatPhoneNumber = (phone) => {
  // Remove all non-numeric characters
  let cleaned = phone.replace(/\D/g, '')
  
  // If starts with 0, replace with 254
  if (cleaned.startsWith('0')) {
    cleaned = '254' + cleaned.substring(1)
  }
  
  // If doesn't start with 254, add it
  if (!cleaned.startsWith('254')) {
    cleaned = '254' + cleaned
  }
  
  return '+' + cleaned
}

// Calculate hours between two dates
export const calculateHours = (startDate, endDate) => {
  const diff = endDate - startDate
  const hours = diff / (1000 * 60 * 60)
  return Math.round(hours * 100) / 100
}

// Calculate total amount
export const calculateTotalAmount = (hourlyRate, hoursWorked) => {
  return hourlyRate * hoursWorked
}

// Generate slug from string
export const generateSlug = (text) => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

// Paginate array
export const paginate = (array, page = 1, limit = 10) => {
  const startIndex = (page - 1) * limit
  const endIndex = page * limit
  
  return {
    data: array.slice(startIndex, endIndex),
    currentPage: page,
    totalPages: Math.ceil(array.length / limit),
    total: array.length
  }
}

// Get date range
export const getDateRange = (range) => {
  const now = new Date()
  let startDate, endDate
  
  switch (range) {
    case 'today':
      startDate = new Date(now.setHours(0, 0, 0, 0))
      endDate = new Date(now.setHours(23, 59, 59, 999))
      break
    case 'week':
      startDate = new Date(now.setDate(now.getDate() - 7))
      endDate = new Date()
      break
    case 'month':
      startDate = new Date(now.setMonth(now.getMonth() - 1))
      endDate = new Date()
      break
    case 'year':
      startDate = new Date(now.setFullYear(now.getFullYear() - 1))
      endDate = new Date()
      break
    default:
      startDate = new Date(0)
      endDate = new Date()
  }
  
  return { startDate, endDate }
}

// Sanitize user input
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input
  
  return input
    .trim()
    .replace(/[<>]/g, '')
}

// Check if date is in the past
export const isPastDate = (date) => {
  return new Date(date) < new Date()
}

// Check if date is in the future
export const isFutureDate = (date) => {
  return new Date(date) > new Date()
}

// Get time ago string
export const getTimeAgo = (date) => {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000)
  
  let interval = seconds / 31536000
  if (interval > 1) return Math.floor(interval) + ' years ago'
  
  interval = seconds / 2592000
  if (interval > 1) return Math.floor(interval) + ' months ago'
  
  interval = seconds / 86400
  if (interval > 1) return Math.floor(interval) + ' days ago'
  
  interval = seconds / 3600
  if (interval > 1) return Math.floor(interval) + ' hours ago'
  
  interval = seconds / 60
  if (interval > 1) return Math.floor(interval) + ' minutes ago'
  
  return Math.floor(seconds) + ' seconds ago'
}

// Validate Kenyan phone number
export const isValidKenyanPhone = (phone) => {
  const regex = /^(\+254|0)[17]\d{8}$/
  return regex.test(phone)
}

// Validate M-Pesa number
export const isValidMpesaNumber = (phone) => {
  const regex = /^(\+254|0)7\d{8}$/
  return regex.test(phone)
}

// Calculate service fee (e.g., 10% platform fee)
export const calculateServiceFee = (amount, feePercentage = 10) => {
  return (amount * feePercentage) / 100
}

// Calculate net amount after fee
export const calculateNetAmount = (amount, feePercentage = 10) => {
  const fee = calculateServiceFee(amount, feePercentage)
  return amount - fee
}

export default {
  generateToken,
  generateNumericCode,
  calculateDistance,
  formatCurrency,
  formatPhoneNumber,
  calculateHours,
  calculateTotalAmount,
  generateSlug,
  paginate,
  getDateRange,
  sanitizeInput,
  isPastDate,
  isFutureDate,
  getTimeAgo,
  isValidKenyanPhone,
  isValidMpesaNumber,
  calculateServiceFee,
  calculateNetAmount
}