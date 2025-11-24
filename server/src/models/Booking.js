import mongoose from 'mongoose'

const bookingSchema = new mongoose.Schema(
  {
    gig: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Gig',
      required: true
    },
    professional: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    business: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'declined', 'completed', 'cancelled'],
      default: 'pending'
    },
    message: {
      type: String,
      trim: true,
      maxlength: [500, 'Message cannot exceed 500 characters']
    },
    startDate: Date,
    endDate: Date,
    actualStartTime: Date,
    actualEndTime: Date,
    hoursWorked: Number,
    totalAmount: Number,
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'refunded', 'failed'],
      default: 'pending'
    },
    notes: String,
    cancellationReason: String,
    cancelledBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    cancelledAt: Date,
    completedAt: Date,
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    review: {
      type: String,
      maxlength: [500, 'Review cannot exceed 500 characters']
    },
    reviewedAt: Date
  },
  {
    timestamps: true
  }
)

// Indexes
bookingSchema.index({ gig: 1 })
bookingSchema.index({ professional: 1 })
bookingSchema.index({ business: 1 })
bookingSchema.index({ status: 1 })
bookingSchema.index({ startDate: 1 })
bookingSchema.index({ createdAt: -1 })

// Compound indexes
bookingSchema.index({ professional: 1, status: 1 })
bookingSchema.index({ business: 1, status: 1 })

export default mongoose.model('Booking', bookingSchema)