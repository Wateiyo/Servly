import Paystack from 'paystack'

// Initialize Paystack with secret key
const paystack = Paystack(process.env.PAYSTACK_SECRET_KEY)

export default paystack

// Helper function to initialize transaction
export const initializePayment = async ({ email, amount, metadata = {} }) => {
  try {
    const response = await paystack.transaction.initialize({
      email,
      amount: amount * 100, // Paystack uses kobo/cents (multiply by 100)
      currency: 'KES', // Kenyan Shilling
      metadata,
      callback_url: `${process.env.CLIENT_URL}/payment/verify`,
    })
    
    return response
  } catch (error) {
    throw new Error(`Paystack initialization error: ${error.message}`)
  }
}

// Helper function to verify transaction
export const verifyPayment = async (reference) => {
  try {
    const response = await paystack.transaction.verify(reference)
    return response
  } catch (error) {
    throw new Error(`Paystack verification error: ${error.message}`)
  }
}

// Helper function to create transfer recipient
export const createTransferRecipient = async ({ 
  type = 'mobile_money', 
  name, 
  account_number, 
  bank_code = 'MPS' // M-Pesa
}) => {
  try {
    const response = await paystack.transferrecipient.create({
      type,
      name,
      account_number,
      bank_code,
      currency: 'KES'
    })
    
    return response
  } catch (error) {
    throw new Error(`Paystack recipient creation error: ${error.message}`)
  }
}

// Helper function to initiate transfer (for paying professionals)
export const initiateTransfer = async ({ 
  source = 'balance',
  amount,
  recipient,
  reason = 'Payment for gig completion'
}) => {
  try {
    const response = await paystack.transfer.create({
      source,
      amount: amount * 100, // Convert to kobo
      recipient,
      reason,
      currency: 'KES'
    })
    
    return response
  } catch (error) {
    throw new Error(`Paystack transfer error: ${error.message}`)
  }
}

// Helper function to list banks (including mobile money)
export const listBanks = async () => {
  try {
    const response = await paystack.misc.list_banks({
      country: 'kenya',
      use_cursor: false
    })
    
    return response
  } catch (error) {
    throw new Error(`Paystack banks list error: ${error.message}`)
  }
}