import mongoose from 'mongoose'

const paymentSchema = new mongoose.Schema(
  {
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Booking',
      required: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    amount: {
      type: Number,
      required: [true, 'Please provide an amount'],
      min: [0, 'Amount cannot be negative']
    },
    currency: {
      type: String,
      default: 'KES'
    },
    paymentMethod: {
      type: String,
      enum: ['paystack', 'mpesa', 'card', 'bank_transfer'],
      default: 'paystack'
    },
    reference: {
      type: String,
      required: true,
      unique: true
    },
    status: {
      type: String,
      enum: ['pending', 'processing', 'completed', 'failed', 'refunded'],
      default: 'pending'
    },
    type: {
      type: String,
      enum: ['payment', 'payout', 'refund'],
      default: 'payment'
    },
    paystackResponse: {
      type: mongoose.Schema.Types.Mixed
    },
    paidAt: Date,
    refundedAt: Date,
    failureReason: String,
    metadata: {
      type: mongoose.Schema.Types.Mixed
    }
  },
  {
    timestamps: true
  }
)

// Indexes
paymentSchema.index({ booking: 1 })
paymentSchema.index({ user: 1 })
paymentSchema.index({ reference: 1 })
paymentSchema.index({ status: 1 })
paymentSchema.index({ createdAt: -1 })

export default mongoose.model('Payment', paymentSchema)