import mongoose from 'mongoose'

const reviewSchema = new mongoose.Schema(
  {
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Booking',
      required: true
    },
    reviewer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    reviewee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    rating: {
      type: Number,
      required: [true, 'Please provide a rating'],
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5']
    },
    comment: {
      type: String,
      trim: true,
      maxlength: [500, 'Comment cannot exceed 500 characters']
    },
    categories: {
      professionalism: {
        type: Number,
        min: 1,
        max: 5
      },
      communication: {
        type: Number,
        min: 1,
        max: 5
      },
      quality: {
        type: Number,
        min: 1,
        max: 5
      },
      punctuality: {
        type: Number,
        min: 1,
        max: 5
      }
    },
    isVerified: {
      type: Boolean,
      default: false
    },
    response: {
      text: String,
      createdAt: Date
    }
  },
  {
    timestamps: true
  }
)

// Indexes
reviewSchema.index({ booking: 1 })
reviewSchema.index({ reviewer: 1 })
reviewSchema.index({ reviewee: 1 })
reviewSchema.index({ rating: -1 })
reviewSchema.index({ createdAt: -1 })

// Ensure one review per booking
reviewSchema.index({ booking: 1 }, { unique: true })

export default mongoose.model('Review', reviewSchema)