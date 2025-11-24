import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [50, 'Name cannot exceed 50 characters']
    },
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email'
      ]
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: [8, 'Password must be at least 8 characters'],
      select: false
    },
    role: {
      type: String,
      enum: ['professional', 'business', 'admin'],
      required: [true, 'Please specify a role']
    },
    phone: {
      type: String,
      trim: true,
      match: [/^(\+254|0)[17]\d{8}$/, 'Please provide a valid Kenyan phone number']
    },
    avatar: {
      type: String,
      default: 'https://via.placeholder.com/150'
    },
    bio: {
      type: String,
      maxlength: [500, 'Bio cannot exceed 500 characters']
    },
    location: {
      type: String,
      trim: true
    },
    
    // Professional specific fields
    categories: [{
      type: String,
      enum: [
        'barista', 'waiter', 'bartender', 'chef', 'sous_chef',
        'line_cook', 'prep_cook', 'dishwasher', 'host', 'sommelier',
        'manager', 'events'
      ]
    }],
    experienceLevel: {
      type: String,
      enum: ['entry', 'intermediate', 'experienced', 'expert']
    },
    skills: [String],
    certifications: [{
      name: String,
      issuer: String,
      dateObtained: Date,
      expiryDate: Date
    }],
    availability: [{
      day: {
        type: String,
        enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
      },
      startTime: String,
      endTime: String,
      available: {
        type: Boolean,
        default: true
      }
    }],
    
    // Business specific fields
    businessName: {
      type: String,
      trim: true
    },
    businessType: {
      type: String,
      trim: true
    },
    website: {
      type: String,
      trim: true
    },
    favorites: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }],
    
    // Common fields
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    totalReviews: {
      type: Number,
      default: 0
    },
    isVerified: {
      type: Boolean,
      default: false
    },
    isActive: {
      type: Boolean,
      default: true
    },
    lastLogin: Date,
    resetPasswordToken: String,
    resetPasswordExpire: Date
  },
  {
    timestamps: true
  }
)

// Indexes
userSchema.index({ email: 1 })
userSchema.index({ role: 1 })
userSchema.index({ location: 1 })
userSchema.index({ categories: 1 })
userSchema.index({ rating: -1 })

export default mongoose.model('User', userSchema)