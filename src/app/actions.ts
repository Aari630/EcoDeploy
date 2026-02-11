'use server'

import { supabase } from '@/lib/supabase'

export async function addToWaitlist(email: string) {
  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  
  if (!email || !emailRegex.test(email)) {
    return { 
      success: false, 
      error: 'Please enter a valid email address' 
    }
  }

  try {
    const { data, error } = await supabase
      .from('waitlist')
      .insert([{ email }])
      .select()

    if (error) {
      // Check if email already exists
      if (error.code === '23505') {
        return { 
          success: false, 
          error: 'This email is already on the waitlist' 
        }
      }
      
      console.error('Supabase error:', error)
      return { 
        success: false, 
        error: 'Failed to join waitlist. Please try again.' 
      }
    }

    return { 
      success: true, 
      message: 'Successfully joined the waitlist!' 
    }
  } catch (error) {
    console.error('Unexpected error:', error)
    return { 
      success: false, 
      error: 'An unexpected error occurred. Please try again.' 
    }
  }
}
