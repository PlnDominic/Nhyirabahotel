import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const {
      phone,
      firstName,
      confirmationNumber,
      checkIn,
      roomName,
    } = body

    // Validate required fields
    if (!phone || !firstName || !confirmationNumber) {
      return NextResponse.json(
        {
          success: false,
          message: 'Missing required fields (phone, firstName, confirmationNumber)'
        },
        { status: 400 }
      )
    }

    // Format phone number for international format (Twilio requires +233 format)
    let formattedPhone = phone.replace(/\s+/g, '')

    // Convert Ghana local format (0XXXXXXXXX) to international (+233XXXXXXXXX)
    if (formattedPhone.startsWith('0')) {
      formattedPhone = '+233' + formattedPhone.substring(1)
    } else if (formattedPhone.startsWith('233')) {
      formattedPhone = '+' + formattedPhone
    } else if (!formattedPhone.startsWith('+')) {
      formattedPhone = '+233' + formattedPhone
    }

    // Create welcome SMS message
    const message = `Dear ${firstName}, Welcome to Nhyiraba Hotel! Your booking is confirmed. Confirmation #: ${confirmationNumber}. Check-in: ${checkIn}. Room: ${roomName}. We look forward to hosting you! Contact: 0598569016`

    console.log('=== SMS SENDING DEBUG START ===')
    console.log('Phone:', formattedPhone)
    console.log('Message:', message)
    console.log('Message Length:', message.length)

    const {
      TWILIO_ACCOUNT_SID,
      TWILIO_AUTH_TOKEN,
      TWILIO_PHONE_NUMBER,
      TWILIO_MESSAGING_SERVICE_SID,
      TWILIO_ALPHANUMERIC_SENDER_ID,
    } = process.env

    const hasSenderConfig = Boolean(
      TWILIO_MESSAGING_SERVICE_SID || TWILIO_PHONE_NUMBER || TWILIO_ALPHANUMERIC_SENDER_ID
    )

    // Check if SMS credentials are configured
    if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !hasSenderConfig) {
      console.warn('⚠️ SMS credentials not fully configured. SMS not sent.')
      console.log('To enable SMS, add TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, and either TWILIO_MESSAGING_SERVICE_SID, TWILIO_PHONE_NUMBER, or TWILIO_ALPHANUMERIC_SENDER_ID to .env.local')

      // Return success but indicate SMS was skipped
      return NextResponse.json({
        success: true,
        message: 'Booking processed (SMS disabled)',
        smsSkipped: true,
        debug: {
          reason: 'SMS credentials not configured',
          phone: formattedPhone,
          messagePreview: message.substring(0, 50) + '...'
        }
      })
    }

    // Send SMS via Twilio API
    const twilioAuth = Buffer.from(
      `${TWILIO_ACCOUNT_SID}:${TWILIO_AUTH_TOKEN}`
    ).toString('base64')

    const payload = new URLSearchParams({
      To: formattedPhone,
      Body: message,
    })

    const normalizedToNumber = formattedPhone.replace(/\s+/g, '')
    const normalizedFromNumber = TWILIO_PHONE_NUMBER?.replace(/\s+/g, '')

    let senderDescription = 'Twilio phone number'

    if (TWILIO_MESSAGING_SERVICE_SID) {
      payload.append('MessagingServiceSid', TWILIO_MESSAGING_SERVICE_SID)
      senderDescription = 'Twilio Messaging Service'
    } else if (TWILIO_PHONE_NUMBER) {
      // Check if we are trying to send to the same number as the sender
      if (normalizedToNumber === normalizedFromNumber) {
        console.warn('⚠️ Cannot send SMS to the same number as the sender. SMS skipped.')
        return NextResponse.json({
          success: true,
          message: 'Booking processed (SMS skipped - self-sending)',
          smsSkipped: true,
          debug: {
            reason: 'To and From numbers are the same',
            phone: formattedPhone
          }
        })
      }
      payload.append('From', TWILIO_PHONE_NUMBER)
    } else if (TWILIO_ALPHANUMERIC_SENDER_ID) {
      payload.append('From', TWILIO_ALPHANUMERIC_SENDER_ID)
      senderDescription = 'alphanumeric sender ID'
    }

    console.log(`📱 Sending SMS via Twilio using ${senderDescription}...`)

    const smsResponse = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${TWILIO_ACCOUNT_SID}/Messages.json`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${twilioAuth}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: payload,
      }
    )

    const smsResult = await smsResponse.json()

    if (!smsResponse.ok) {
      console.error('❌ SMS sending failed:', smsResult)
      const twilioMessage = smsResult?.message || 'Twilio rejected the request'
      const twilioCode = smsResult?.code
      const statusCode = twilioCode === 21212 ? 400 : 500
      return NextResponse.json({
        success: false,
        message: twilioMessage,
        debug: {
          status: smsResponse.status,
          error: smsResult,
          code: twilioCode,
        }
      }, { status: statusCode })
    }

    console.log('✅ SMS sent successfully:', smsResult)
    console.log('=== SMS SENDING DEBUG END ===')

    return NextResponse.json({
      success: true,
      message: 'Welcome SMS sent successfully',
      data: {
        messageId: smsResult.sid,
        phone: formattedPhone,
        status: smsResult.status,
      }
    })

  } catch (error: any) {
    console.error('💥 CRITICAL ERROR in SMS route:', {
      message: error.message,
      stack: error.stack,
    })

    return NextResponse.json({
      success: false,
      message: 'Failed to send SMS',
      debug: {
        error: error.message,
      }
    }, { status: 500 })
  }
}
