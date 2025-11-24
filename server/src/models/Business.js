import mongoose from 'mongoose'

const businessSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },
    registrationNumber: {
      type: String,
      trim: true
    },
    taxId: {
      type: String,
      trim: true
    },
    isVerified: {
      type: Boolean,
      default: false
    },
    address: {
      street: String,
      city: String,
      county: String,
      country: {
        type: String,
        default: 'Kenya'
      },
      postalCode: String
    },
    operatingHours: [{
      day: String,
      openTime: String,
      closeTime: String,
      isClosed: Boolean
    }],
    numberOfEmployees: {
      type: String,
      enum: ['1-10', '11-50', '51-200', '201-500', '500+']
    },
    establishedYear: Number,
    description: {
      type: String,
      maxlength: [1000, 'Description cannot exceed 1000 characters']
    },
    socialMedia: {
      facebook: String,
      instagram: String,
      twitter: String,
      linkedin: String
    },
    paymentMethods: [{
      type: String,
      enum: ['mpesa', 'card', 'bank_transfer', 'cash']
    }],
    totalGigsPosted: {
      type: Number,
      default: 0
    },
    totalHired: {
      type: Number,
      default: 0
    },
    responseRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    averageResponseTime: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
)

// Indexes
businessSchema.index({ user: 1 })

export default mongoose.model('Business', businessSchema)