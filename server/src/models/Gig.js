import mongoose from 'mongoose'

const gigSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a title'],
      trim: true,
      minlength: [5, 'Title must be at least 5 characters'],
      maxlength: [100, 'Title cannot exceed 100 characters']
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
      trim: true,
      minlength: [20, 'Description must be at least 20 characters'],
      maxlength: [1000, 'Description cannot exceed 1000 characters']
    },
    category: {
      type: String,
      required: [true, 'Please specify a category'],
      enum: [
        'barista', 'waiter', 'bartender', 'chef', 'sous_chef',
        'line_cook', 'prep_cook', 'dishwasher', 'host', 'sommelier',
        'manager', 'events'
      ]
    },
    business: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    location: {
      type: String,
      required: [true, 'Please provide a location'],
      trim: true
    },
    hourlyRate: {
      type: Number,
      required: [true, 'Please provide an hourly rate'],
      min: [300, 'Hourly rate must be at least KSh 300'],
      max: [5000, 'Hourly rate cannot exceed KSh 5000']
    },
    startDate: {
      type: Date,
      required: [true, 'Please provide a start date']
    },
    endDate: {
      type: Date
    },
    shiftType: {
      type: String,
      enum: ['morning', 'afternoon', 'evening', 'split', 'full_day'],
      default: 'full_day'
    },
    startTime: String,
    endTime: String,
    experienceRequired: {
      type: String,
      enum: ['entry', 'intermediate', 'experienced', 'expert'],
      default: 'entry'
    },
    numberOfPositions: {
      type: Number,
      default: 1,
      min: [1, 'Must have at least 1 position'],
      max: [50, 'Cannot exceed 50 positions']
    },
    requirements: [String],
    status: {
      type: String,
      enum: ['open', 'in_progress', 'completed', 'cancelled'],
      default: 'open'
    },
    assignedProfessional: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    applications: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Booking'
    }],
    views: {
      type: Number,
      default: 0
    },
    isUrgent: {
      type: Boolean,
      default: false
    },
    additionalInfo: {
      type: String,
      maxlength: [500, 'Additional info cannot exceed 500 characters']
    }
  },
  {
    timestamps: true
  }
)

// Indexes
gigSchema.index({ business: 1 })
gigSchema.index({ category: 1 })
gigSchema.index({ location: 1 })
gigSchema.index({ status: 1 })
gigSchema.index({ startDate: 1 })
gigSchema.index({ hourlyRate: 1 })
gigSchema.index({ createdAt: -1 })

// Compound indexes for common queries
gigSchema.index({ status: 1, startDate: 1 })
gigSchema.index({ category: 1, location: 1 })

export default mongoose.model('Gig', gigSchema)