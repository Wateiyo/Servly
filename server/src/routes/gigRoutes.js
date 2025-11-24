import express from 'express'
import {
  getGigs,
  getGig,
  createGig,
  updateGig,
  deleteGig,
  getMyGigs,
  searchGigs,
  getRecommendedGigs
} from '../controllers/gigController.js'
import { protect, authorize } from '../middleware/auth.js'
import {
  validateCreateGig,
  validateUpdateGig,
  validateMongoId,
  validatePagination,
  validateSearch
} from '../middleware/validation.js'

const router = express.Router()

// Public routes
router.get('/', validatePagination, getGigs)
router.get('/search', validateSearch, validatePagination, searchGigs)
router.get('/:id', validateMongoId, getGig)

// Protected routes
router.use(protect)

// Business routes
router.post('/', authorize('business'), validateCreateGig, createGig)
router.get('/business/mygigs', authorize('business'), validatePagination, getMyGigs)
router.put('/:id', authorize('business'), validateMongoId, validateUpdateGig, updateGig)
router.delete('/:id', authorize('business'), validateMongoId, deleteGig)

// Professional routes
router.get('/recommended/list', authorize('professional'), validatePagination, getRecommendedGigs)

export default router