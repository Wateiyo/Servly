import User from '../models/User.js'
import Gig from '../models/Gig.js'
import Booking from '../models/Booking.js'
import bcrypt from 'bcryptjs'

// @desc    Get all users (Admin only)
// @route   GET /api/users
// @access  Private/Admin
export const getUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, role, search } = req.query

    let query = {}
    if (role) query.role = role
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ]
    }

    const users = await User.find(query)
      .select('-password')
      .sort('-createdAt')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec()

    const count = await User.countDocuments(query)

    res.status(200).json({
      status: 'success',
      data: {
        users,
        totalPages: Math.ceil(count / limit),
        currentPage: Number(page),
        total: count
      }
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get single user
// @route   GET /api/users/:id
// @access  Private
export const getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password')

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      })
    }

    res.status(200).json({
      status: 'success',
      data: {
        user
      }
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Update user profile
// @route   PUT /api/users/:id
// @access  Private
export const updateUser = async (req, res, next) => {
  try {
    // Make sure user can only update their own profile (unless admin)
    if (req.params.id !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to update this profile'
      })
    }

    const fieldsToUpdate = {
      name: req.body.name,
      phone: req.body.phone,
      bio: req.body.bio,
      location: req.body.location,
      avatar: req.body.avatar
    }

    // Professional specific fields
    if (req.user.role === 'professional') {
      fieldsToUpdate.categories = req.body.categories
      fieldsToUpdate.experienceLevel = req.body.experienceLevel
      fieldsToUpdate.skills = req.body.skills
      fieldsToUpdate.certifications = req.body.certifications
    }

    // Business specific fields
    if (req.user.role === 'business') {
      fieldsToUpdate.businessName = req.body.businessName
      fieldsToUpdate.businessType = req.body.businessType
      fieldsToUpdate.website = req.body.website
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      fieldsToUpdate,
      {
        new: true,
        runValidators: true
      }
    ).select('-password')

    res.status(200).json({
      status: 'success',
      data: {
        user
      }
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private
export const deleteUser = async (req, res, next) => {
  try {
    // Make sure user can only delete their own account (unless admin)
    if (req.params.id !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to delete this account'
      })
    }

    const user = await User.findById(req.params.id)

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      })
    }

    await user.deleteOne()

    res.status(200).json({
      status: 'success',
      message: 'User deleted successfully'
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get user profile with stats
// @route   GET /api/users/:id/profile
// @access  Public
export const getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password')

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      })
    }

    let stats = {}

    // Professional stats
    if (user.role === 'professional') {
      const totalGigs = await Booking.countDocuments({
        professional: user._id,
        status: 'completed'
      })

      const activeGigs = await Booking.countDocuments({
        professional: user._id,
        status: 'accepted'
      })

      stats = {
        totalGigs,
        activeGigs,
        rating: user.rating || 0,
        totalReviews: user.totalReviews || 0
      }
    }

    // Business stats
    if (user.role === 'business') {
      const totalGigsPosted = await Gig.countDocuments({
        business: user._id
      })

      const activeGigs = await Gig.countDocuments({
        business: user._id,
        status: 'open'
      })

      const completedGigs = await Gig.countDocuments({
        business: user._id,
        status: 'completed'
      })

      stats = {
        totalGigsPosted,
        activeGigs,
        completedGigs,
        rating: user.rating || 0
      }
    }

    res.status(200).json({
      status: 'success',
      data: {
        user,
        stats
      }
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get professionals (for businesses to browse)
// @route   GET /api/users/professionals
// @access  Private (Business only)
export const getProfessionals = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 12,
      category,
      location,
      experienceLevel,
      minRating,
      sortBy = '-rating'
    } = req.query

    let query = { role: 'professional' }

    if (category) query.categories = category
    if (location) query.location = { $regex: location, $options: 'i' }
    if (experienceLevel) query.experienceLevel = experienceLevel
    if (minRating) query.rating = { $gte: Number(minRating) }

    const professionals = await User.find(query)
      .select('-password')
      .sort(sortBy)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec()

    const count = await User.countDocuments(query)

    res.status(200).json({
      status: 'success',
      data: {
        professionals,
        totalPages: Math.ceil(count / limit),
        currentPage: Number(page),
        total: count
      }
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Add user to favorites
// @route   POST /api/users/:id/favorite
// @access  Private (Business only)
export const addToFavorites = async (req, res, next) => {
  try {
    const professionalId = req.params.id
    const business = await User.findById(req.user._id)

    // Check if professional exists
    const professional = await User.findById(professionalId)
    if (!professional || professional.role !== 'professional') {
      return res.status(404).json({
        status: 'error',
        message: 'Professional not found'
      })
    }

    // Check if already in favorites
    if (business.favorites && business.favorites.includes(professionalId)) {
      return res.status(400).json({
        status: 'error',
        message: 'Professional already in favorites'
      })
    }

    // Add to favorites
    business.favorites = business.favorites || []
    business.favorites.push(professionalId)
    await business.save()

    res.status(200).json({
      status: 'success',
      message: 'Professional added to favorites'
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Remove user from favorites
// @route   DELETE /api/users/:id/favorite
// @access  Private (Business only)
export const removeFromFavorites = async (req, res, next) => {
  try {
    const professionalId = req.params.id
    const business = await User.findById(req.user._id)

    // Remove from favorites
    business.favorites = business.favorites.filter(
      id => id.toString() !== professionalId
    )
    await business.save()

    res.status(200).json({
      status: 'success',
      message: 'Professional removed from favorites'
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get user's favorites
// @route   GET /api/users/favorites
// @access  Private (Business only)
export const getFavorites = async (req, res, next) => {
  try {
    const business = await User.findById(req.user._id).populate({
      path: 'favorites',
      select: '-password'
    })

    res.status(200).json({
      status: 'success',
      data: {
        favorites: business.favorites || []
      }
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Update user availability
// @route   PUT /api/users/availability
// @access  Private (Professional only)
export const updateAvailability = async (req, res, next) => {
  try {
    const { availability } = req.body

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { availability },
      {
        new: true,
        runValidators: true
      }
    ).select('-password')

    res.status(200).json({
      status: 'success',
      data: {
        user
      }
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get user statistics
// @route   GET /api/users/stats
// @access  Private
export const getUserStats = async (req, res, next) => {
  try {
    const userId = req.user._id

    if (req.user.role === 'professional') {
      const totalApplications = await Booking.countDocuments({
        professional: userId
      })

      const acceptedGigs = await Booking.countDocuments({
        professional: userId,
        status: 'accepted'
      })

      const completedGigs = await Booking.countDocuments({
        professional: userId,
        status: 'completed'
      })

      const pendingApplications = await Booking.countDocuments({
        professional: userId,
        status: 'pending'
      })

      res.status(200).json({
        status: 'success',
        data: {
          totalApplications,
          acceptedGigs,
          completedGigs,
          pendingApplications,
          rating: req.user.rating || 0,
          totalReviews: req.user.totalReviews || 0
        }
      })
    } else if (req.user.role === 'business') {
      const totalGigsPosted = await Gig.countDocuments({
        business: userId
      })

      const openGigs = await Gig.countDocuments({
        business: userId,
        status: 'open'
      })

      const inProgressGigs = await Gig.countDocuments({
        business: userId,
        status: 'in_progress'
      })

      const completedGigs = await Gig.countDocuments({
        business: userId,
        status: 'completed'
      })

      const totalApplications = await Booking.countDocuments({
        business: userId
      })

      res.status(200).json({
        status: 'success',
        data: {
          totalGigsPosted,
          openGigs,
          inProgressGigs,
          completedGigs,
          totalApplications,
          rating: req.user.rating || 0
        }
      })
    }
  } catch (error) {
    next(error)
  }
}

// @desc    Search users
// @route   GET /api/users/search
// @access  Private
export const searchUsers = async (req, res, next) => {
  try {
    const { q, role, page = 1, limit = 20 } = req.query

    let query = {}

    if (role) query.role = role

    if (q) {
      query.$or = [
        { name: { $regex: q, $options: 'i' } },
        { email: { $regex: q, $options: 'i' } },
        { businessName: { $regex: q, $options: 'i' } }
      ]
    }

    const users = await User.find(query)
      .select('-password')
      .sort('-createdAt')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec()

    const count = await User.countDocuments(query)

    res.status(200).json({
      status: 'success',
      data: {
        users,
        totalPages: Math.ceil(count / limit),
        currentPage: Number(page),
        total: count
      }
    })
  } catch (error) {
    next(error)
  }
}