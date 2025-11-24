import express from 'express'
import {
  register,
  login,
  getMe,
  updateUser,
  updatePassword,
  logout,
  forgotPassword
} from '../controllers/authController.js'
import { protect } from '../middleware/auth.js'
import {
  validateRegister,
  validateLogin,
  validateUpdatePassword,
  validateEmail
} from '../middleware/validation.js'

const router = express.Router()

router.post('/register', validateRegister, register)
router.post('/login', validateLogin, login)
router.get('/me', protect, getMe)
router.put('/update', protect, updateUser)
router.put('/updatepassword', protect, validateUpdatePassword, updatePassword)
router.get('/logout', protect, logout)
router.post('/forgotpassword', validateEmail, forgotPassword)

export default router