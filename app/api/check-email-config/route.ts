import { NextResponse } from 'next/server'

export async function GET() {
  // This endpoint helps diagnose email configuration issues
  // DO NOT expose actual credentials in production!
  
  const config = {
    environment: process.env.NODE_ENV,
    hasEmailUser: !!process.env.EMAIL_USER,
    hasEmailPass: !!process.env.EMAIL_PASS,
    hasBookingEmail: !!process.env.BOOKING_NOTIFICATIONS_EMAIL,
    
    // Safe to show lengths and partial values
    emailUserLength: process.env.EMAIL_USER?.length || 0,
    emailPassLength: process.env.EMAIL_PASS?.length || 0,
    
    // Show first few characters only (safe for debugging)
    emailUserPreview: process.env.EMAIL_USER?.substring(0, 10) + '...' || 'NOT_SET',
    emailPassPreview: process.env.EMAIL_PASS ? '***' + process.env.EMAIL_PASS.substring(process.env.EMAIL_PASS.length - 4) : 'NOT_SET',
    
    // Check for common issues
    emailPassHasSpaces: process.env.EMAIL_PASS?.includes(' ') || false,
    emailPassActualLength: process.env.EMAIL_PASS?.replace(/\s/g, '').length || 0,
    
    // List all EMAIL-related env vars (names only, not values)
    emailEnvVars: Object.keys(process.env).filter(key => key.includes('EMAIL')),
    
    timestamp: new Date().toISOString(),
  }
  
  // Determine status
  const isConfigured = config.hasEmailUser && config.hasEmailPass
  const hasSpaceIssue = config.emailPassHasSpaces
  const correctLength = config.emailPassActualLength === 16
  
  return NextResponse.json({
    status: isConfigured ? 'configured' : 'missing',
    config,
    issues: {
      missingEmailUser: !config.hasEmailUser,
      missingEmailPass: !config.hasEmailPass,
      passwordHasSpaces: hasSpaceIssue,
      passwordWrongLength: !correctLength && config.hasEmailPass,
    },
    recommendations: [
      !config.hasEmailUser && 'Add EMAIL_USER environment variable in Vercel',
      !config.hasEmailPass && 'Add EMAIL_PASS environment variable in Vercel',
      hasSpaceIssue && 'Remove spaces from EMAIL_PASS (should be 16 chars)',
      !correctLength && config.hasEmailPass && `EMAIL_PASS should be 16 characters (currently ${config.emailPassActualLength} without spaces)`,
      isConfigured && !hasSpaceIssue && correctLength && '✅ Configuration looks good! If emails still fail, check Gmail security settings',
    ].filter(Boolean),
    nextSteps: !isConfigured 
      ? [
          '1. Go to https://vercel.com → Your Project → Settings → Environment Variables',
          '2. Add EMAIL_USER = nhyirabahotel@gmail.com',
          '3. Add EMAIL_PASS = <your-16-char-app-password>',
          '4. Redeploy the application',
        ]
      : [
          '1. Test with /api/test-email endpoint',
          '2. Check Vercel logs for detailed errors',
          '3. Verify Gmail app password is valid',
        ]
  })
}
