import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function GET(request: NextRequest) {
  try {
    console.log('=== EMAIL TEST ENDPOINT START ===')
    console.log('Environment:', process.env.NODE_ENV)
    console.log('URL:', request.url)
    
    // Check environment variables
    const emailConfig = {
      hasEmailUser: !!process.env.EMAIL_USER,
      hasEmailPass: !!process.env.EMAIL_PASS,
      emailUserValue: process.env.EMAIL_USER || 'NOT_SET',
      emailUserLength: process.env.EMAIL_USER?.length || 0,
      emailPassLength: process.env.EMAIL_PASS?.length || 0,
      nodeEnv: process.env.NODE_ENV,
      allEmailKeys: Object.keys(process.env).filter(key => key.includes('EMAIL'))
    }
    
    console.log('Email Configuration Check:', emailConfig)
    
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      return NextResponse.json({
        success: false,
        message: 'Email configuration missing',
        debug: emailConfig,
        fix: 'Set EMAIL_USER and EMAIL_PASS environment variables in production'
      })
    }
    
    // Create transporter
    // Strip spaces from password (Gmail app passwords don't have spaces)
    const emailPassword = process.env.EMAIL_PASS?.replace(/\s/g, '') || ''
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: emailPassword,
      },
      connectionTimeout: 30000,
      greetingTimeout: 15000,
      socketTimeout: 30000,
      debug: true,
      logger: true
    })
    
    // Test SMTP connection
    console.log('Testing SMTP connection...')
    try {
      await transporter.verify()
      console.log('✅ SMTP connection successful')
    } catch (verifyError: any) {
      console.error('❌ SMTP connection failed:', verifyError)
      return NextResponse.json({
        success: false,
        message: 'SMTP connection failed',
        debug: {
          error: verifyError.message,
          code: verifyError.code,
          command: verifyError.command,
          response: verifyError.response
        },
        solutions: [
          'Generate Gmail App Password: https://support.google.com/accounts/answer/185833',
          'Enable 2-factor authentication on Gmail account',
          'Use App Password instead of regular password',
          'Check if Less Secure Apps is disabled (should be)',
          'Verify EMAIL_USER is full Gmail address'
        ]
      })
    }
    
    // Test sending a simple email
    console.log('Sending test email...')
    try {
      const testResult = await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER, // Send to self for testing
        subject: `🧪 Nhyiraba Hotel Email Test - ${new Date().toISOString()}`,
        html: `
          <h2>✅ Email Test Successful!</h2>
          <p>This is a test email from Nhyiraba Hotel booking system.</p>
          <p><strong>Timestamp:</strong> ${new Date().toISOString()}</p>
          <p><strong>Environment:</strong> ${process.env.NODE_ENV}</p>
          <p><strong>Server:</strong> Production deployment</p>
          <hr>
          <p style="color: #666; font-size: 12px;">
            If you received this email, your production email configuration is working correctly!
          </p>
        `
      })
      
      console.log('✅ Test email sent successfully:', testResult.messageId)
      
      return NextResponse.json({
        success: true,
        message: '🎉 Email configuration is working correctly!',
        debug: {
          messageId: testResult.messageId,
          from: process.env.EMAIL_USER,
          to: process.env.EMAIL_USER,
          timestamp: new Date().toISOString(),
          environment: process.env.NODE_ENV
        },
        next_steps: [
          'Email system is configured correctly',
          'Check spam folder if you don\'t see the test email',
          'Production booking emails should now work',
          'Delete this test endpoint after verification'
        ]
      })
      
    } catch (sendError: any) {
      console.error('❌ Failed to send test email:', sendError)
      return NextResponse.json({
        success: false,
        message: 'Failed to send test email',
        debug: {
          error: sendError.message,
          code: sendError.code,
          command: sendError.command,
          response: sendError.response
        },
        solutions: [
          'Check Gmail account security settings',
          'Verify App Password is correct',
          'Try regenerating Gmail App Password',
          'Check production server IP restrictions'
        ]
      })
    }
    
  } catch (error: any) {
    console.error('💥 Test endpoint error:', error)
    return NextResponse.json({
      success: false,
      message: 'Test endpoint error',
      debug: {
        error: error.message,
        stack: error.stack
      }
    })
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { testEmail } = body
  
  if (!testEmail) {
    return NextResponse.json({
      success: false,
      message: 'Please provide testEmail in request body'
    })
  }
  
  try {
    // Strip spaces from password (Gmail app passwords don't have spaces)
    const emailPassword = process.env.EMAIL_PASS?.replace(/\s/g, '') || ''
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: emailPassword,
      }
    })
    
    await transporter.verify()
    
    const result = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: testEmail,
      subject: '🧪 Nhyiraba Hotel Test Email',
      html: `
        <h2>Test Email from Nhyiraba Hotel</h2>
        <p>This is a test email to verify the production email system.</p>
        <p><strong>Timestamp:</strong> ${new Date().toISOString()}</p>
      `
    })
    
    return NextResponse.json({
      success: true,
      message: `Test email sent to ${testEmail}`,
      messageId: result.messageId
    })
    
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      message: 'Failed to send test email',
      error: error.message
    })
  }
} 