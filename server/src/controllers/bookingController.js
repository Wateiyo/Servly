import Booking from '../models/Booking.js'
import Gig from '../models/Gig.js'
import User from '../models/User.js'

// @desc    Get all bookings for user
// @route   GET /api/bookings
// @access  Private
export const getBookings = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status } = req.query

    // Build query based on user role
    let query = {}
    if (req.user.role === 'professional') {
      query.professional = req.user._id
    } else if (req.user.role === 'business') {
      query.business = req.user._id
    }

    if (status) query.status = status

    const bookings = await Booking.find(query)
      .populate('gig', 'title category location hourlyRate')
      .populate('professional', 'name email phone')
      .populate('business', 'name email phone')
      .sort('-createdAt')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec()

    const count = await Booking.countDocuments(query)

    res.status(200).json({
      status: 'success',
      data: {
        bookings,
        totalPages: Math.ceil(count / limit),
        currentPage: Number(page),
        total: count
      }
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
export const getBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('gig')
      .populate('professional', 'name email phone')
      .populate('business', 'name email phone')

    if (!booking) {
      return res.status(404).json({
        status: 'error',
        message: 'Booking not found'
      })
    }

    // Make sure user is authorized to view this booking
    if (
      booking.professional.toString() !== req.user._id.toString() &&
      booking.business.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to view this booking'
      })
    }

    res.status(200).json({
      status: 'success',
      data: {
        booking
      }
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Create booking (Apply for gig)
// @route   POST /api/bookings
// @access  Private (Professional only)
export const createBooking = async (req, res, next) => {
  try {
    const { gigId, message } = req.body

    // Check if gig exists
    const gig = await Gig.findById(gigId)
    if (!gig) {
      return res.status(404).json({
        status: 'error',
        message: 'Gig not found'
      })
    }

    // Check if gig is still open
    if (gig.status !== 'open') {
      return res.status(400).json({
        status: 'error',
        message: 'This gig is no longer accepting applications'
      })
    }

    // Check if professional already applied
    const existingBooking = await Booking.findOne({
      gig: gigId,
      professional: req.user._id
    })

    if (existingBooking) {
      return res.status(400).json({
        status: 'error',
        message: 'You have already applied for this gig'
      })
    }

    // Create booking
    const booking = await Booking.create({
      gig: gigId,
      professional: req.user._id,
      business: gig.business,
      message,
      status: 'pending'
    })

    // Populate fields for response
    await booking.populate('gig professional business')

    res.status(201).json({
      status: 'success',
      data: {
        booking
      }
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Update booking status
// @route   PUT /api/bookings/:id
// @access  Private
export const updateBookingStatus = async (req, res, next) => {
  try {
    const { status } = req.body
    const booking = await Booking.findById(req.params.id)

    if (!booking) {
      return res.status(404).json({
        status: 'error',
        message: 'Booking not found'
      })
    }

    // Business can accept/decline
    if (req.user.role === 'business') {
      if (booking.business.toString() !== req.user._id.toString()) {
        return res.status(403).json({
          status: 'error',
          message: 'Not authorized'
        })
      }

      if (!['accepted', 'declined'].includes(status)) {
        return res.status(400).json({
          status: 'error',
          message: 'Invalid status'
        })
      }

      booking.status = status

      // If accepted, update gig status
      if (status === 'accepted') {
        await Gig.findByIdAndUpdate(booking.gig, {
          status: 'in_progress',
          assignedProfessional: booking.professional
        })
      }
    }

    // Professional can cancel or mark as completed
    if (req.user.role === 'professional') {
      if (booking.professional.toString() !== req.user._id.toString()) {
        return res.status(403).json({
          status: 'error',
          message: 'Not authorized'
        })
      }

      if (!['cancelled', 'completed'].includes(status)) {
        return res.status(400).json({
          status: 'error',
          message: 'Invalid status'
        })
      }

      booking.status = status

      // If completed, update gig status
      if (status === 'completed') {
        await Gig.findByIdAndUpdate(booking.gig, {
          status: 'completed'
        })
      }
    }

    await booking.save()
    await booking.populate('gig professional business')

    res.status(200).json({
      status: 'success',
      data: {
        booking
      }
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Delete/Cancel booking
// @route   DELETE /api/bookings/:id
// @access  Private
export const deleteBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id)

    if (!booking) {
      return res.status(404).json({
        status: 'error',
        message: 'Booking not found'
      })
    }

    // Only professional who created booking can delete
    if (booking.professional.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to delete this booking'
      })
    }

    await booking.deleteOne()

    res.status(200).json({
      status: 'success',
      message: 'Booking deleted successfully'
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get upcoming bookings
// @route   GET /api/bookings/upcoming
// @access  Private
export const getUpcomingBookings = async (req, res, next) => {
  try {
    let query = {
      status: 'accepted',
      startDate: { $gte: new Date() }
    }

    if (req.user.role === 'professional') {
      query.professional = req.user._id
    } else if (req.user.role === 'business') {
      query.business = req.user._id
    }

    const bookings = await Booking.find(query)
      .populate('gig', 'title category location')
      .populate('professional', 'name phone')
      .populate('business', 'name phone')
      .sort('startDate')
      .limit(10)

    res.status(200).json({
      status: 'success',
      data: {
        bookings
      }
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get booking statistics
// @route   GET /api/bookings/stats
// @access  Private
export const getBookingStats = async (req, res, next) => {
  try {
    let query = {}

    if (req.user.role === 'professional') {
      query.professional = req.user._id
    } else if (req.user.role === 'business') {
      query.business = req.user._id
    }

    const total = await Booking.countDocuments(query)
    const pending = await Booking.countDocuments({ ...query, status: 'pending' })
    const accepted = await Booking.countDocuments({ ...query, status: 'accepted' })
    const completed = await Booking.countDocuments({ ...query, status: 'completed' })
    const cancelled = await Booking.countDocuments({ ...query, status: 'cancelled' })

    res.status(200).json({
      status: 'success',
      data: {
        total,
        pending,
        accepted,
        completed,
        cancelled
      }
    })
  } catch (error) {
    next(error)
  }
}