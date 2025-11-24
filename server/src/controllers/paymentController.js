import paystack, { 
  initializePayment, 
  verifyPayment, 
  createTransferRecipient,
  initiateTransfer 
} from '../config/paystack.js'
import Payment from '../models/Payment.js'
import Booking from '../models/Booking.js'
import User from '../models/User.js'

// @desc    Initialize payment
// @route   POST /api/payments/initialize
// @access  Private
export const initializePaymentController = async (req, res, next) => {
  try {
    const { bookingId, email, amount } = req.body

    // Verify booking exists and belongs to user
    const booking = await Booking.findById(bookingId)
    
    if (!booking) {
      return res.status(404).json({
        status: 'error',
        message: 'Booking not found'
      })
    }

    // Initialize Paystack payment
    const paystackResponse = await initializePayment({
      email: email || req.user.email,
      amount,
      metadata: {
        bookingId,
        userId: req.user._id.toString(),
        type: 'gig_payment'
      }
    })

    // Create payment record
    const payment = await Payment.create({
      booking: bookingId,
      user: req.user._id,
      amount,
      currency: 'KES',
      paymentMethod: 'paystack',
      reference: paystackResponse.data.reference,
      status: 'pending'
    })

    res.status(200).json({
      status: 'success',
      data: {
        authorizationUrl: paystackResponse.data.authorization_url,
        accessCode: paystackResponse.data.access_code,
        reference: paystackResponse.data.reference,
        payment
      }
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Verify payment
// @route   GET /api/payments/verify/:reference
// @access  Private
export const verifyPaymentController = async (req, res, next) => {
  try {
    const { reference } = req.params

    // Verify with Paystack
    const paystackResponse = await verifyPayment(reference)

    if (paystackResponse.data.status !== 'success') {
      return res.status(400).json({
        status: 'error',
        message: 'Payment verification failed'
      })
    }

    // Update payment record
    const payment = await Payment.findOneAndUpdate(
      { reference },
      {
        status: 'completed',
        paidAt: new Date(),
        paystackResponse: paystackResponse.data
      },
      { new: true }
    )

    // Update booking status
    await Booking.findByIdAndUpdate(payment.booking, {
      paymentStatus: 'paid'
    })

    res.status(200).json({
      status: 'success',
      data: {
        payment,
        verified: true
      }
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Create payout for professional
// @route   POST /api/payments/payout
// @access  Private
export const createPayoutController = async (req, res, next) => {
  try {
    const { bookingId, amount, accountNumber, accountName, bankCode } = req.body

    // Verify user is the professional for this booking
    const booking = await Booking.findById(bookingId).populate('professional')
    
    if (!booking || booking.professional._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized'
      })
    }

    // Create transfer recipient (M-Pesa or bank account)
    const recipient = await createTransferRecipient({
      type: bankCode === 'MPS' ? 'mobile_money' : 'nuban',
      name: accountName,
      account_number: accountNumber,
      bank_code: bankCode
    })

    // Initiate transfer
    const transfer = await initiateTransfer({
      amount,
      recipient: recipient.data.recipient_code,
      reason: `Payment for booking #${bookingId}`
    })

    // Create payout record
    const payout = await Payment.create({
      booking: bookingId,
      user: req.user._id,
      amount,
      currency: 'KES',
      paymentMethod: 'paystack',
      reference: transfer.data.transfer_code,
      status: 'processing',
      type: 'payout'
    })

    res.status(200).json({
      status: 'success',
      data: {
        payout,
        transfer: transfer.data
      }
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get payment history
// @route   GET /api/payments/history
// @access  Private
export const getPaymentHistory = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, type } = req.query

    const query = { user: req.user._id }
    if (type) query.type = type

    const payments = await Payment.find(query)
      .populate('booking')
      .sort('-createdAt')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec()

    const count = await Payment.countDocuments(query)

    res.status(200).json({
      status: 'success',
      data: {
        payments,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
        total: count
      }
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get earnings summary
// @route   GET /api/payments/earnings
// @access  Private (Professional)
export const getEarningsSummary = async (req, res, next) => {
  try {
    const userId = req.user._id

    // Get all completed payments
    const payments = await Payment.find({
      user: userId,
      type: 'payout',
      status: 'completed'
    })

    const totalEarnings = payments.reduce((sum, payment) => sum + payment.amount, 0)
    
    // Get pending payments
    const pendingPayments = await Payment.find({
      user: userId,
      type: 'payout',
      status: 'pending'
    })

    const pendingEarnings = pendingPayments.reduce((sum, payment) => sum + payment.amount, 0)

    // Get this week's earnings
    const weekStart = new Date()
    weekStart.setDate(weekStart.getDate() - 7)

    const weeklyPayments = await Payment.find({
      user: userId,
      type: 'payout',
      status: 'completed',
      createdAt: { $gte: weekStart }
    })

    const weeklyEarnings = weeklyPayments.reduce((sum, payment) => sum + payment.amount, 0)

    res.status(200).json({
      status: 'success',
      data: {
        totalEarnings,
        pendingEarnings,
        weeklyEarnings,
        totalPayouts: payments.length,
        currency: 'KES'
      }
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Webhook handler for Paystack
// @route   POST /api/payments/webhook
// @access  Public (but verified)
export const paystackWebhook = async (req, res) => {
  try {
    const hash = crypto
      .createHmac('sha512', process.env.PAYSTACK_SECRET_KEY)
      .update(JSON.stringify(req.body))
      .digest('hex')

    if (hash !== req.headers['x-paystack-signature']) {
      return res.status(400).send('Invalid signature')
    }

    const event = req.body

    // Handle different event types
    switch (event.event) {
      case 'charge.success':
        // Update payment status
        await Payment.findOneAndUpdate(
          { reference: event.data.reference },
          { status: 'completed', paidAt: new Date() }
        )
        break

      case 'transfer.success':
        // Update payout status
        await Payment.findOneAndUpdate(
          { reference: event.data.transfer_code },
          { status: 'completed' }
        )
        break

      case 'transfer.failed':
        // Update payout status to failed
        await Payment.findOneAndUpdate(
          { reference: event.data.transfer_code },
          { status: 'failed' }
        )
        break
    }

    res.status(200).send('Webhook received')
  } catch (error) {
    console.error('Webhook error:', error)
    res.status(500).send('Webhook error')
  }
}