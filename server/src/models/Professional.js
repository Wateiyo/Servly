import mongoose from 'mongoose'

const professionalSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },
    idNumber: {
      type: String,
      trim: true
    },
    idVerified: {
      type: Boolean,
      default: false
    },
    backgroundCheckStatus: {
      type: String,
      enum: ['pending', 'verified', 'failed', 'not_requested'],
      default: 'not_requested'
    },
    emergencyContact: {
      name: String,
      phone: String,
      relationship: String
    },
    portfolio: [{
      title: String,
      description: String,
      imageUrl: String,
      date: Date
    }],
    workHistory: [{
      businessName: String,
      position: String,
      startDate: Date,
      endDate: Date,
      description: String,
      reference: {
        name: String,
        phone: String,
        email: String
      }
    }],
    languages: [{
      type: String,
      enum: ['English', 'Swahili', 'French', 'German', 'Spanish', 'Other']
    }],
    uniformSize: {
      shirt: String,
      pants: String,
      shoes: String
    },
    preferredLocations: [String],
    preferredShifts: [{
      type: String,
      enum: ['morning', 'afternoon', 'evening', 'split', 'full_day']
    }],
    bankDetails: {
      accountName: String,
      accountNumber: String,
      bankName: String,
      bankCode: String
    },
    mpesaNumber: String,
    totalEarnings: {
      type: Number,
      default: 0
    },
    totalGigsCompleted: {
      type: Number,
      default: 0
    },
    successRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    }
  },
  {
    timestamps: true
  }
)

// Indexes
professionalSchema.index({ user: 1 })

export default mongoose.model('Professional', professionalSchema)