import express from 'express'
import {
  getBookings,
  getBooking,
  createBooking,
  updateBookingStatus,
  deleteBooking,
  getUpcomingBookings,
  getBookingStats
} from '../controllers/bookingController.js'
import { protect, authorize } from '../middleware/auth.js'
import {
  validateCreateBooking,
  validateUpdateBooking,
  validateMongoId,
  validatePagination
} from '../middleware/validation.js'

const router = express.Router()

// All routes require authentication
router.use(protect)

router.get('/', validatePagination, getBookings)
router.get('/upcoming', getUpcomingBookings)
router.get('/stats', getBookingStats)
router.get('/:id', validateMongoId, getBooking)
router.post('/', authorize('professional'), validateCreateBooking, createBooking)
router.put('/:id', validateMongoId, validateUpdateBooking, updateBookingStatus)
router.delete('/:id', authorize('professional'), validateMongoId, deleteBooking)

export default router