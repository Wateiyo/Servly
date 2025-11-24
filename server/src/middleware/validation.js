import { body, param, query, validationResult } from 'express-validator'

// Middleware to handle validation errors
export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req)
  
  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: 'error',
      message: 'Validation failed',
      errors: errors.array()
    })
  }
  
  next()
}

// Auth Validations
export const validateRegister = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain at least one uppercase letter, one lowercase letter, and one number'),
  
  body('role')
    .notEmpty()
    .withMessage('Role is required')
    .isIn(['professional', 'business'])
    .withMessage('Role must be either professional or business'),
  
  body('phone')
    .optional()
    .trim()
    .matches(/^(\+254|0)[17]\d{8}$/)
    .withMessage('Please provide a valid Kenyan phone number'),
  
  handleValidationErrors
]

export const validateLogin = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
  
  handleValidationErrors
]

export const validateUpdatePassword = [
  body('currentPassword')
    .notEmpty()
    .withMessage('Current password is required'),
  
  body('newPassword')
    .notEmpty()
    .withMessage('New password is required')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain at least one uppercase letter, one lowercase letter, and one number'),
  
  handleValidationErrors
]

// Gig Validations
export const validateCreateGig = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ min: 5, max: 100 })
    .withMessage('Title must be between 5 and 100 characters'),
  
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required')
    .isLength({ min: 20, max: 1000 })
    .withMessage('Description must be between 20 and 1000 characters'),
  
  body('category')
    .notEmpty()
    .withMessage('Category is required')
    .isIn([
      'barista', 'waiter', 'bartender', 'chef', 'sous_chef',
      'line_cook', 'prep_cook', 'dishwasher', 'host', 'sommelier',
      'manager', 'events'
    ])
    .withMessage('Invalid category'),
  
  body('location')
    .trim()
    .notEmpty()
    .withMessage('Location is required')
    .isLength({ min: 3, max: 100 })
    .withMessage('Location must be between 3 and 100 characters'),
  
  body('hourlyRate')
    .notEmpty()
    .withMessage('Hourly rate is required')
    .isFloat({ min: 300, max: 5000 })
    .withMessage('Hourly rate must be between KSh 300 and KSh 5000'),
  
  body('startDate')
    .notEmpty()
    .withMessage('Start date is required')
    .isISO8601()
    .withMessage('Invalid start date format')
    .custom((value) => {
      if (new Date(value) < new Date()) {
        throw new Error('Start date cannot be in the past')
      }
      return true
    }),
  
  body('endDate')
    .optional()
    .isISO8601()
    .withMessage('Invalid end date format')
    .custom((value, { req }) => {
      if (new Date(value) <= new Date(req.body.startDate)) {
        throw new Error('End date must be after start date')
      }
      return true
    }),
  
  body('shiftType')
    .optional()
    .isIn(['morning', 'afternoon', 'evening', 'split', 'full_day'])
    .withMessage('Invalid shift type'),
  
  body('experienceRequired')
    .optional()
    .isIn(['entry', 'intermediate', 'experienced', 'expert'])
    .withMessage('Invalid experience level'),
  
  body('numberOfPositions')
    .optional()
    .isInt({ min: 1, max: 50 })
    .withMessage('Number of positions must be between 1 and 50'),
  
  handleValidationErrors
]

export const validateUpdateGig = [
  body('title')
    .optional()
    .trim()
    .isLength({ min: 5, max: 100 })
    .withMessage('Title must be between 5 and 100 characters'),
  
  body('description')
    .optional()
    .trim()
    .isLength({ min: 20, max: 1000 })
    .withMessage('Description must be between 20 and 1000 characters'),
  
  body('hourlyRate')
    .optional()
    .isFloat({ min: 300, max: 5000 })
    .withMessage('Hourly rate must be between KSh 300 and KSh 5000'),
  
  body('status')
    .optional()
    .isIn(['open', 'in_progress', 'completed', 'cancelled'])
    .withMessage('Invalid status'),
  
  handleValidationErrors
]

// Booking Validations
export const validateCreateBooking = [
  body('gigId')
    .notEmpty()
    .withMessage('Gig ID is required')
    .isMongoId()
    .withMessage('Invalid gig ID'),
  
  body('message')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Message must not exceed 500 characters'),
  
  handleValidationErrors
]

export const validateUpdateBooking = [
  body('status')
    .notEmpty()
    .withMessage('Status is required')
    .isIn(['pending', 'accepted', 'declined', 'completed', 'cancelled'])
    .withMessage('Invalid status'),
  
  handleValidationErrors
]

// User Validations
export const validateUpdateUser = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  
  body('phone')
    .optional()
    .trim()
    .matches(/^(\+254|0)[17]\d{8}$/)
    .withMessage('Please provide a valid Kenyan phone number'),
  
  body('bio')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Bio must not exceed 500 characters'),
  
  body('location')
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Location must be between 3 and 100 characters'),
  
  body('categories')
    .optional()
    .isArray()
    .withMessage('Categories must be an array'),
  
  body('experienceLevel')
    .optional()
    .isIn(['entry', 'intermediate', 'experienced', 'expert'])
    .withMessage('Invalid experience level'),
  
  body('skills')
    .optional()
    .isArray()
    .withMessage('Skills must be an array'),
  
  body('businessName')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Business name must be between 2 and 100 characters'),
  
  body('businessType')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Business type must not exceed 100 characters'),
  
  body('website')
    .optional()
    .trim()
    .isURL()
    .withMessage('Please provide a valid URL'),
  
  handleValidationErrors
]

// Payment Validations
export const validateInitializePayment = [
  body('bookingId')
    .notEmpty()
    .withMessage('Booking ID is required')
    .isMongoId()
    .withMessage('Invalid booking ID'),
  
  body('amount')
    .notEmpty()
    .withMessage('Amount is required')
    .isFloat({ min: 100 })
    .withMessage('Amount must be at least KSh 100'),
  
  body('email')
    .optional()
    .isEmail()
    .withMessage('Please provide a valid email'),
  
  handleValidationErrors
]

export const validateCreatePayout = [
  body('bookingId')
    .notEmpty()
    .withMessage('Booking ID is required')
    .isMongoId()
    .withMessage('Invalid booking ID'),
  
  body('amount')
    .notEmpty()
    .withMessage('Amount is required')
    .isFloat({ min: 100 })
    .withMessage('Amount must be at least KSh 100'),
  
  body('accountNumber')
    .notEmpty()
    .withMessage('Account number is required')
    .trim()
    .matches(/^(\+254|0)[17]\d{8}$/)
    .withMessage('Please provide a valid M-Pesa number'),
  
  body('accountName')
    .notEmpty()
    .withMessage('Account name is required')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Account name must be between 2 and 100 characters'),
  
  body('bankCode')
    .notEmpty()
    .withMessage('Bank code is required')
    .isIn(['MPS', 'nuban'])
    .withMessage('Invalid bank code'),
  
  handleValidationErrors
]

// Query Parameter Validations
export const validatePagination = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
  
  handleValidationErrors
]

export const validateMongoId = [
  param('id')
    .isMongoId()
    .withMessage('Invalid ID format'),
  
  handleValidationErrors
]

// Search Validations
export const validateSearch = [
  query('q')
    .optional()
    .trim()
    .isLength({ min: 2 })
    .withMessage('Search query must be at least 2 characters'),
  
  handleValidationErrors
]

// Rating Validations
export const validateRating = [
  body('rating')
    .notEmpty()
    .withMessage('Rating is required')
    .isFloat({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5'),
  
  body('comment')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Comment must not exceed 500 characters'),
  
  handleValidationErrors
]

// Email Validation
export const validateEmail = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  
  handleValidationErrors
]

// File Upload Validation
export const validateFileUpload = (req, res, next) => {
  if (!req.file) {
    return res.status(400).json({
      status: 'error',
      message: 'Please upload a file'
    })
  }

  const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp']
  const maxSize = 5 * 1024 * 1024 // 5MB

  if (!allowedTypes.includes(req.file.mimetype)) {
    return res.status(400).json({
      status: 'error',
      message: 'Invalid file type. Only JPEG, PNG, JPG and WEBP are allowed'
    })
  }

  if (req.file.size > maxSize) {
    return res.status(400).json({
      status: 'error',
      message: 'File size must not exceed 5MB'
    })
  }

  next()
}

// Date Range Validation
export const validateDateRange = [
  query('startDate')
    .optional()
    .isISO8601()
    .withMessage('Invalid start date format'),
  
  query('endDate')
    .optional()
    .isISO8601()
    .withMessage('Invalid end date format')
    .custom((value, { req }) => {
      if (req.query.startDate && new Date(value) <= new Date(req.query.startDate)) {
        throw new Error('End date must be after start date')
      }
      return true
    }),
  
  handleValidationErrors
]

// Custom Validators
export const isValidKenyanPhone = (value) => {
  const phoneRegex = /^(\+254|0)[17]\d{8}$/
  return phoneRegex.test(value)
}

export const isValidMpesaNumber = (value) => {
  const mpesaRegex = /^(\+254|0)7\d{8}$/
  return mpesaRegex.test(value)
}

export const isValidURL = (value) => {
  try {
    new URL(value)
    return true
  } catch {
    return false
  }
}