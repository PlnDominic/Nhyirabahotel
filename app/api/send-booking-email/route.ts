import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

const htmlToText = (html: string) =>
  html
    .replace(/<\s*br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|h[1-6])>/gi, '\n\n')
    .replace(/<[^>]+>/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()

    // Extract booking data
    const bookingDetails = {
      confirmationNumber: formData.get('confirmationNumber') as string,
      firstName: formData.get('firstName') as string,
      lastName: formData.get('lastName') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      checkIn: formData.get('checkIn') as string,
      checkOut: formData.get('checkOut') as string,
      roomName: formData.get('roomName') as string,
      guests: formData.get('guests') as string,
      rooms: formData.get('rooms') as string,
      totalAmount: formData.get('totalAmount') as string,
      paymentMethod: formData.get('paymentMethod') as string,
      specialRequests: formData.get('specialRequests') as string,
    }

    // Enhanced debug logging for production
    console.log('=== EMAIL ROUTE DEBUG START ===')
    console.log('Environment:', process.env.NODE_ENV)
    console.log('Request URL:', request.url)
    console.log('Email config check:', {
      hasEmailUser: !!process.env.EMAIL_USER,
      hasEmailPass: !!process.env.EMAIL_PASS,
      emailUserLength: process.env.EMAIL_USER?.length || 0,
      emailPassLength: process.env.EMAIL_PASS?.length || 0,
      emailUser: process.env.EMAIL_USER?.substring(0, 10) + '...' // More chars for debug
    })

    // Validate environment variables
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error('❌ MISSING EMAIL CONFIGURATION:', {
        EMAIL_USER: !!process.env.EMAIL_USER,
        EMAIL_PASS: !!process.env.EMAIL_PASS,
        allEnvKeys: Object.keys(process.env).filter(key => key.includes('EMAIL'))
      })
      return NextResponse.json(
        {
          success: false,
          message: 'Email configuration missing',
          debug: {
            hasEmailUser: !!process.env.EMAIL_USER,
            hasEmailPass: !!process.env.EMAIL_PASS,
            env: process.env.NODE_ENV
          }
        },
        { status: 500 }
      )
    }

    const guestEmail = bookingDetails.email?.trim()
    if (!guestEmail) {
      console.warn('⚠️ Guest email missing from booking payload', bookingDetails)
      return NextResponse.json({
        success: false,
        message: 'Guest email address is required to send confirmation',
        debug: {
          emailProvided: bookingDetails.email,
          payloadKeys: Object.keys(bookingDetails),
        }
      }, { status: 400 })
    }

    const hotelRecipient = (process.env.BOOKING_NOTIFICATIONS_EMAIL || process.env.EMAIL_USER)?.trim()
    if (!hotelRecipient) {
      console.error('❌ No hotel notification recipient configured')
      return NextResponse.json({
        success: false,
        message: 'Hotel notification recipient not configured',
      }, { status: 500 })
    }

    // Handle payment reference if present
    const paymentReference = formData.get('paymentReference') as string | null

    // Create nodemailer transporter with enhanced options for production
    console.log('🔧 Creating SMTP transporter...')
    // Strip spaces from password (Gmail app passwords don't have spaces)
    const emailPassword = process.env.EMAIL_PASS?.replace(/\s/g, '') || ''
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: emailPassword,
      },
      connectionTimeout: 60000,
      greetingTimeout: 30000,
      socketTimeout: 60000,
      tls: {
        minVersion: 'TLSv1.2',
        rejectUnauthorized: false
      },
      debug: true,
      logger: true
    })

    const fromAddress = `"Nhyiraba Hotel" <${process.env.EMAIL_USER}>`

    // Email content for the hotel
    const hotelEmailContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #8B4513;">New Booking Confirmation - Nhyiraba Hotel</h2>
        
        <h3>Booking Details:</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr style="background-color: #f5f5f5;">
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Confirmation Number:</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${bookingDetails.confirmationNumber}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Guest Name:</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${bookingDetails.firstName} ${bookingDetails.lastName}</td>
          </tr>
          <tr style="background-color: #f5f5f5;">
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Email:</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${bookingDetails.email}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Phone:</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${bookingDetails.phone}</td>
          </tr>
          <tr style="background-color: #f5f5f5;">
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Check-in Date:</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${bookingDetails.checkIn}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Check-out Date:</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${bookingDetails.checkOut}</td>
          </tr>
          <tr style="background-color: #f5f5f5;">
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Room Type:</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${bookingDetails.roomName}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Number of Guests:</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${bookingDetails.guests}</td>
          </tr>
          <tr style="background-color: #f5f5f5;">
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Number of Rooms:</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${bookingDetails.rooms}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Total Amount:</td>
            <td style="padding: 10px; border: 1px solid #ddd;">₵${bookingDetails.totalAmount}</td>
          </tr>
          <tr style="background-color: #f5f5f5;">
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Payment Method:</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${bookingDetails.paymentMethod}</td>
          </tr>
          ${bookingDetails.specialRequests ? `
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Special Requests:</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${bookingDetails.specialRequests}</td>
          </tr>
          ` : ''}
        </table>

        ${bookingDetails.paymentMethod === 'Mobile Money' ? `
        <div style="background-color: #e8f5e8; padding: 15px; border-radius: 5px; margin-bottom: 20px;">
          <h4 style="color: #2e7d32; margin-top: 0;">Mobile Money Payment</h4>
          <p>The customer has paid ₵${bookingDetails.totalAmount} via Mobile Money.</p>
          <p>Funds will be sent to: 0557921112</p>
          ${paymentReference ? `<p><strong>Payment Reference:</strong> ${paymentReference}</p>` : '<p>No payment reference available.</p>'}
        </div>
        ` : ''}

        <p style="margin-top: 30px; color: #666; font-size: 12px;">
          This email was automatically generated by the Nhyiraba Hotel booking system.
        </p>
      </div>
    `

    // Email content for the customer
    const customerEmailContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #8B4513;">Booking Confirmation - Nhyiraba Hotel</h2>
        
        <p>Dear ${bookingDetails.firstName} ${bookingDetails.lastName},</p>
        
        <p>Thank you for choosing Nhyiraba Hotel! Your booking has been confirmed. Here are your reservation details:</p>
        
        <h3>Your Booking Details:</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr style="background-color: #f5f5f5;">
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Confirmation Number:</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${bookingDetails.confirmationNumber}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Check-in Date:</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${bookingDetails.checkIn}</td>
          </tr>
          <tr style="background-color: #f5f5f5;">
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Check-out Date:</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${bookingDetails.checkOut}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Room Type:</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${bookingDetails.roomName}</td>
          </tr>
          <tr style="background-color: #f5f5f5;">
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Number of Guests:</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${bookingDetails.guests}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Number of Rooms:</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${bookingDetails.rooms}</td>
          </tr>
          <tr style="background-color: #f5f5f5;">
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Total Amount:</td>
            <td style="padding: 10px; border: 1px solid #ddd;">₵${bookingDetails.totalAmount}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Payment Method:</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${bookingDetails.paymentMethod}</td>
          </tr>
        </table>

        <h3>Important Information:</h3>
        <ul style="margin-bottom: 20px;">
          <li><strong>Check-in Time:</strong> 3:00 PM</li>
          <li><strong>Check-out Time:</strong> 11:00 AM</li>
          <li><strong>Please bring:</strong> Valid photo ID for check-in</li>
          <li><strong>Cancellation:</strong> Free cancellation up to 24 hours before check-in</li>
        </ul>

        ${bookingDetails.paymentMethod === 'Mobile Money' ? `
        <div style="background-color: #e8f5e8; padding: 15px; border-radius: 5px; margin-bottom: 20px;">
          <h4 style="color: #2e7d32; margin-top: 0;">Payment Confirmation</h4>
          <p>We have received your mobile money payment of ₵${bookingDetails.totalAmount}. Thank you!</p>
        </div>
        ` : bookingDetails.paymentMethod === 'Pay on Arrival' ? `
        <div style="background-color: #fff3cd; padding: 15px; border-radius: 5px; margin-bottom: 20px;">
          <h4 style="color: #856404; margin-top: 0;">Payment on Arrival</h4>
          <p>Please bring ₵${bookingDetails.totalAmount} to pay during check-in. We accept cash, mobile money, and credit/debit cards.</p>
        </div>
        ` : ''}

        <p>We look forward to welcoming you to Nhyiraba Hotel!</p>
        
        <p>If you have any questions or need to make changes to your reservation, please contact us at:</p>
        <p><strong>Email:</strong> nhyirabahotel@gmail.com<br>
        <strong>Phone:</strong> 0598569016</p>
        
        <p>Best regards,<br>
        The Nhyiraba Hotel Team</p>
        
        <p style="margin-top: 30px; color: #666; font-size: 12px;">
          This email was automatically generated by the Nhyiraba Hotel booking system.
        </p>
      </div>
    `

    // Send email to hotel with detailed error handling
    console.log('📧 Sending email to hotel (nhyirabahotel@gmail.com)...')
    try {
      const hotelResult = await transporter.sendMail({
        from: fromAddress,
        to: hotelRecipient,
        subject: `New Booking: ${bookingDetails.confirmationNumber} - ${bookingDetails.firstName} ${bookingDetails.lastName}`,
        html: hotelEmailContent,
        text: htmlToText(hotelEmailContent),
        replyTo: guestEmail,
      })
      console.log('✅ Hotel email sent successfully:', hotelResult.messageId)
    } catch (hotelEmailError: any) {
      console.error('❌ Failed to send hotel email:', {
        message: hotelEmailError.message,
        code: hotelEmailError.code,
        command: hotelEmailError.command,
        response: hotelEmailError.response
      })

      return NextResponse.json({
        success: false,
        message: 'Hotel email failed to send',
        debug: {
          error: hotelEmailError.message,
          code: hotelEmailError.code,
          recipient: 'nhyirabahotel@gmail.com'
        }
      }, { status: 500 })
    }

    // Send email to customer with detailed error handling
    console.log(`📧 Sending email to customer (${bookingDetails.email})...`)
    try {
      const customerResult = await transporter.sendMail({
        from: fromAddress,
        to: guestEmail,
        subject: `Booking Confirmation - Nhyiraba Hotel (${bookingDetails.confirmationNumber})`,
        html: customerEmailContent,
        text: htmlToText(customerEmailContent),
        replyTo: hotelRecipient,
        cc: hotelRecipient !== guestEmail ? hotelRecipient : undefined,
      })
      console.log('✅ Customer email sent successfully:', customerResult.messageId)
    } catch (customerEmailError: any) {
      console.error('❌ Failed to send customer email:', {
        message: customerEmailError.message,
        code: customerEmailError.code,
        command: customerEmailError.command,
        response: customerEmailError.response
      })

      return NextResponse.json({
        success: false,
        message: 'Customer email failed to send',
        debug: {
          error: customerEmailError.message,
          code: customerEmailError.code,
          recipient: bookingDetails.email
        }
      }, { status: 500 })
    }

    console.log('✅ All emails sent successfully!')
    console.log('=== EMAIL ROUTE DEBUG END ===')

    return NextResponse.json({
      success: true,
      message: 'Booking confirmation emails sent successfully',
      debug: {
        hotelEmail: hotelRecipient,
        customerEmail: guestEmail,
        timestamp: new Date().toISOString()
      }
    })

  } catch (error: any) {
    console.error('💥 CRITICAL ERROR in email route:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    })

    return NextResponse.json({
      success: false,
      message: 'Failed to send confirmation emails',
      debug: {
        error: error.message,
        timestamp: new Date().toISOString(),
        suggestion: 'Check server logs for detailed error information'
      }
    }, { status: 500 })
  }
}