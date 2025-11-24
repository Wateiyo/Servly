// API Base URL
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// User Roles
export const USER_ROLES = {
  PROFESSIONAL: 'professional',
  BUSINESS: 'business',
  ADMIN: 'admin'
}

// Professional Categories
export const PROFESSIONAL_CATEGORIES = [
  { value: 'barista', label: 'Barista' },
  { value: 'waiter', label: 'Waiter/Waitress' },
  { value: 'bartender', label: 'Bartender' },
  { value: 'chef', label: 'Chef' },
  { value: 'sous_chef', label: 'Sous Chef' },
  { value: 'line_cook', label: 'Line Cook' },
  { value: 'prep_cook', label: 'Prep Cook' },
  { value: 'dishwasher', label: 'Dishwasher' },
  { value: 'host', label: 'Host/Hostess' },
  { value: 'sommelier', label: 'Sommelier' },
  { value: 'manager', label: 'Manager' },
  { value: 'events', label: 'Events Staff' }
]

// Experience Levels
export const EXPERIENCE_LEVELS = [
  { value: 'entry', label: 'Entry Level (0-1 year)' },
  { value: 'intermediate', label: 'Intermediate (1-3 years)' },
  { value: 'experienced', label: 'Experienced (3-5 years)' },
  { value: 'expert', label: 'Expert (5+ years)' }
]

// Gig Status
export const GIG_STATUS = {
  OPEN: 'open',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
}

// Booking Status
export const BOOKING_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  DECLINED: 'declined',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
}

// Payment Status
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed',
  REFUNDED: 'refunded'
}

// Time Slots
export const TIME_SLOTS = [
  '06:00', '06:30', '07:00', '07:30', '08:00', '08:30',
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
  '18:00', '18:30', '19:00', '19:30', '20:00', '20:30',
  '21:00', '21:30', '22:00', '22:30', '23:00', '23:30'
]

// Days of Week
export const DAYS_OF_WEEK = [
  'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
]

// Shift Types
export const SHIFT_TYPES = [
  { value: 'morning', label: 'Morning Shift', hours: '6AM - 2PM' },
  { value: 'afternoon', label: 'Afternoon Shift', hours: '2PM - 10PM' },
  { value: 'evening', label: 'Evening Shift', hours: '6PM - 2AM' },
  { value: 'split', label: 'Split Shift', hours: 'Variable' },
  { value: 'full_day', label: 'Full Day', hours: '8+ hours' }
]

// Pagination
export const ITEMS_PER_PAGE = 12
export const REVIEWS_PER_PAGE = 5

// File Upload
export const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp']
export const ALLOWED_DOCUMENT_TYPES = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']

// Validation Rules
export const VALIDATION_RULES = {
  PASSWORD_MIN_LENGTH: 8,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 50,
  BIO_MAX_LENGTH: 500,
  DESCRIPTION_MAX_LENGTH: 1000,
  MIN_HOURLY_RATE: 300, // KES (approximately $2-3)
  MAX_HOURLY_RATE: 5000 // KES (approximately $40)
}

// Currency
export const CURRENCY = {
  SYMBOL: 'KSh',
  CODE: 'KES'
}

// Date Format
export const DATE_FORMAT = 'MMM dd, yyyy'
export const TIME_FORMAT = 'HH:mm'
export const DATETIME_FORMAT = 'MMM dd, yyyy HH:mm'

// Notification Types
export const NOTIFICATION_TYPES = {
  GIG_POSTED: 'gig_posted',
  GIG_ACCEPTED: 'gig_accepted',
  GIG_DECLINED: 'gig_declined',
  GIG_COMPLETED: 'gig_completed',
  GIG_CANCELLED: 'gig_cancelled',
  PAYMENT_RECEIVED: 'payment_received',
  NEW_MESSAGE: 'new_message',
  NEW_REVIEW: 'new_review'
}