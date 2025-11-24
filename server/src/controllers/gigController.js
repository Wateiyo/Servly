import Gig from '../models/Gig.js'
import Booking from '../models/Booking.js'

// @desc    Get all gigs
// @route   GET /api/gigs
// @access  Public
export const getGigs = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 12,
      category,
      location,
      minRate,
      maxRate,
      status = 'open',
      sortBy = '-createdAt'
    } = req.query

    // Build query
    const query = { status }

    if (category) query.category = category
    if (location) query.location = { $regex: location, $options: 'i' }
    if (minRate || maxRate) {
      query.hourlyRate = {}
      if (minRate) query.hourlyRate.$gte = Number(minRate)
      if (maxRate) query.hourlyRate.$lte = Number(maxRate)
    }

    // Execute query
    const gigs = await Gig.find(query)
      .populate('business', 'name email phone')
      .sort(sortBy)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec()

    const count = await Gig.countDocuments(query)

    res.status(200).json({
      status: 'success',
      data: {
        gigs,
        totalPages: Math.ceil(count / limit),
        currentPage: Number(page),
        total: count
      }
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get single gig
// @route   GET /api/gigs/:id
// @access  Public
export const getGig = async (req, res, next) => {
  try {
    const gig = await Gig.findById(req.params.id)
      .populate('business', 'name email phone')
      .populate({
        path: 'applications',
        populate: {
          path: 'professional',
          select: 'name email phone rating'
        }
      })

    if (!gig) {
      return res.status(404).json({
        status: 'error',
        message: 'Gig not found'
      })
    }

    res.status(200).json({
      status: 'success',
      data: {
        gig
      }
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Create new gig
// @route   POST /api/gigs
// @access  Private (Business only)
export const createGig = async (req, res, next) => {
  try {
    // Add business to req.body
    req.body.business = req.user._id

    const gig = await Gig.create(req.body)

    res.status(201).json({
      status: 'success',
      data: {
        gig
      }
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Update gig
// @route   PUT /api/gigs/:id
// @access  Private (Business owner only)
export const updateGig = async (req, res, next) => {
  try {
    let gig = await Gig.findById(req.params.id)

    if (!gig) {
      return res.status(404).json({
        status: 'error',
        message: 'Gig not found'
      })
    }

    // Make sure user is gig owner
    if (gig.business.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to update this gig'
      })
    }

    gig = await Gig.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    })

    res.status(200).json({
      status: 'success',
      data: {
        gig
      }
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Delete gig
// @route   DELETE /api/gigs/:id
// @access  Private (Business owner only)
export const deleteGig = async (req, res, next) => {
  try {
    const gig = await Gig.findById(req.params.id)

    if (!gig) {
      return res.status(404).json({
        status: 'error',
        message: 'Gig not found'
      })
    }

    // Make sure user is gig owner
    if (gig.business.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to delete this gig'
      })
    }

    await gig.deleteOne()

    res.status(200).json({
      status: 'success',
      message: 'Gig deleted successfully'
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get business gigs
// @route   GET /api/gigs/business/mygigs
// @access  Private (Business only)
export const getMyGigs = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status } = req.query

    const query = { business: req.user._id }
    if (status) query.status = status

    const gigs = await Gig.find(query)
      .sort('-createdAt')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec()

    const count = await Gig.countDocuments(query)

    res.status(200).json({
      status: 'success',
      data: {
        gigs,
        totalPages: Math.ceil(count / limit),
        currentPage: Number(page),
        total: count
      }
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Search gigs
// @route   GET /api/gigs/search
// @access  Public
export const searchGigs = async (req, res, next) => {
  try {
    const { q, page = 1, limit = 12 } = req.query

    const query = {
      status: 'open',
      $or: [
        { title: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { category: { $regex: q, $options: 'i' } },
        { location: { $regex: q, $options: 'i' } }
      ]
    }

    const gigs = await Gig.find(query)
      .populate('business', 'name email')
      .sort('-createdAt')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec()

    const count = await Gig.countDocuments(query)

    res.status(200).json({
      status: 'success',
      data: {
        gigs,
        totalPages: Math.ceil(count / limit),
        currentPage: Number(page),
        total: count
      }
    })
  } catch (error) {
    next(error)
  }
}

// @desc    Get recommended gigs for professional
// @route   GET /api/gigs/recommended
// @access  Private (Professional only)
export const getRecommendedGigs = async (req, res, next) => {
  try {
    const professional = req.user
    const { page = 1, limit = 12 } = req.query

    // Get gigs matching professional's categories and location
    const query = {
      status: 'open',
      category: { $in: professional.categories || [] }
    }

    if (professional.location) {
      query.location = { $regex: professional.location, $options: 'i' }
    }

    const gigs = await Gig.find(query)
      .populate('business', 'name email')
      .sort('-createdAt')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec()

    const count = await Gig.countDocuments(query)

    res.status(200).json({
      status: 'success',
      data: {
        gigs,
        totalPages: Math.ceil(count / limit),
        currentPage: Number(page),
        total: count
      }
    })
  } catch (error) {
    next(error)
  }
}