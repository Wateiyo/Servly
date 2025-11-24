import express from 'express'
import {
  initializePaymentController,
  verifyPaymentController,
  createPayoutController,
  getPaymentHistory,
  getEarningsSummary,
  paystackWebhook
} from '../controllers/paymentController.js'
import { protect, authorize } from '../middleware/auth.js'
import {
  validateInitializePayment,
  validateCreatePayout,
  validatePagination
} from '../middleware/validation.js'

const router = express.Router()

// Webhook route (public but verified)
router.post('/webhook', paystackWebhook)

// All other routes require authentication
router.use(protect)

router.post('/initialize', validateInitializePayment, initializePaymentController)
router.get('/verify/:reference', verifyPaymentController)
router.post('/payout', authorize('professional'), validateCreatePayout, createPayoutController)
router.get('/history', validatePagination, getPaymentHistory)
router.get('/earnings', authorize('professional'), getEarningsSummary)

export default router