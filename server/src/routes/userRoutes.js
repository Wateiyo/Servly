import express from 'express'
import {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  getUserProfile,
  getProfessionals,
  addToFavorites,
  removeFromFavorites,
  getFavorites,
  updateAvailability,
  getUserStats,
  searchUsers
} from '../controllers/userController.js'
import { protect, authorize } from '../middleware/auth.js'
import {
  validateUpdateUser,
  validateMongoId,
  validatePagination,
  validateSearch
} from '../middleware/validation.js'

const router = express.Router()

// Public routes
router.get('/:id/profile', validateMongoId, getUserProfile)

// Protected routes
router.use(protect)

router.get('/search', validateSearch, validatePagination, searchUsers)
router.get('/stats', getUserStats)
router.get('/:id', validateMongoId, getUser)
router.put('/:id', validateMongoId, validateUpdateUser, updateUser)
router.delete('/:id', validateMongoId, deleteUser)

// Professional routes
router.get('/professionals/browse', authorize('business'), validatePagination, getProfessionals)

// Favorites routes (Business only)
router.post('/:id/favorite', authorize('business'), validateMongoId, addToFavorites)
router.delete('/:id/favorite', authorize('business'), validateMongoId, removeFromFavorites)
router.get('/favorites/list', authorize('business'), getFavorites)

// Availability routes (Professional only)
router.put('/availability/update', authorize('professional'), updateAvailability)

// Admin routes
router.get('/', protect, authorize('admin'), validatePagination, getUsers)

export default router