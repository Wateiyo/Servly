import nodemailer from 'nodemailer'

// Create reusable transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
})

// Send email function
export const sendEmail = async (options) => {
  try {
    const mailOptions = {
      from: `Servly <${process.env.EMAIL_FROM}>`,
      to: options.email,
      subject: options.subject,
      text: options.message,
      html: options.html
    }

    const info = await transporter.sendMail(mailOptions)
    console.log('Email sent:', info.messageId)
    return info
  } catch (error) {
    console.error('Email error:', error)
    throw new Error('Email could not be sent')
  }
}

// Welcome email
export const sendWelcomeEmail = async (user) => {
  const message = `
    <h1>Welcome to Servly, ${user.name}!</h1>
    <p>Thank you for joining Servly, Kenya's premier hospitality workforce platform.</p>
    <p>You can now ${user.role === 'professional' ? 'browse and apply for gigs' : 'post gigs and hire talent'}.</p>
    <p>Get started: <a href="${process.env.CLIENT_URL}">Visit Servly</a></p>
  `

  await sendEmail({
    email: user.email,
    subject: 'Welcome to Servly!',
    html: message
  })
}

// Gig application notification
export const sendGigApplicationEmail = async (business, professional, gig) => {
  const message = `
    <h2>New Application for Your Gig</h2>
    <p>Hi ${business.name},</p>
    <p>${professional.name} has applied for your gig: <strong>${gig.title}</strong></p>
    <p>View application: <a href="${process.env.CLIENT_URL}/business/postings/${gig._id}">View Details</a></p>
  `

  await sendEmail({
    email: business.email,
    subject: `New Application: ${gig.title}`,
    html: message
  })
}

// Booking accepted notification
export const sendBookingAcceptedEmail = async (professional, business, gig) => {
  const message = `
    <h2>Your Application Was Accepted!</h2>
    <p>Hi ${professional.name},</p>
    <p>Congratulations! ${business.name} has accepted your application for: <strong>${gig.title}</strong></p>
    <p>View details: <a href="${process.env.CLIENT_URL}/professional/my-gigs">My Gigs</a></p>
  `

  await sendEmail({
    email: professional.email,
    subject: `Application Accepted: ${gig.title}`,
    html: message
  })
}

// Payment confirmation
export const sendPaymentConfirmationEmail = async (user, amount, booking) => {
  const message = `
    <h2>Payment Confirmation</h2>
    <p>Hi ${user.name},</p>
    <p>Your payment of <strong>KSh ${amount}</strong> has been processed successfully.</p>
    <p>Transaction Reference: ${booking._id}</p>
    <p>View details: <a href="${process.env.CLIENT_URL}/payments/history">Payment History</a></p>
  `

  await sendEmail({
    email: user.email,
    subject: 'Payment Confirmation - Servly',
    html: message
  })
}

// Password reset email
export const sendPasswordResetEmail = async (user, resetToken) => {
  const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`

  const message = `
    <h2>Password Reset Request</h2>
    <p>Hi ${user.name},</p>
    <p>You requested to reset your password. Click the link below to reset it:</p>
    <a href="${resetUrl}">Reset Password</a>
    <p>This link expires in 10 minutes.</p>
    <p>If you didn't request this, please ignore this email.</p>
  `

  await sendEmail({
    email: user.email,
    subject: 'Password Reset - Servly',
    html: message
  })
}

// Gig reminder
export const sendGigReminderEmail = async (professional, gig, booking) => {
  const message = `
    <h2>Gig Reminder</h2>
    <p>Hi ${professional.name},</p>
    <p>This is a reminder that you have an upcoming gig tomorrow:</p>
    <p><strong>${gig.title}</strong></p>
    <p>Location: ${gig.location}</p>
    <p>Time: ${booking.startDate}</p>
    <p>View details: <a href="${process.env.CLIENT_URL}/professional/my-gigs/${booking._id}">View Gig</a></p>
  `

  await sendEmail({
    email: professional.email,
    subject: `Reminder: ${gig.title} - Tomorrow`,
    html: message
  })
}

export default {
  sendEmail,
  sendWelcomeEmail,
  sendGigApplicationEmail,
  sendBookingAcceptedEmail,
  sendPaymentConfirmationEmail,
  sendPasswordResetEmail,
  sendGigReminderEmail
}