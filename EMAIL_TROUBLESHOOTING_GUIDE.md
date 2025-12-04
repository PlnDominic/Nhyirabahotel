# Email Sending Error - Troubleshooting Guide

## Error Description
```
POST https://www.nhyirabahotel.com/api/send-booking-email 500 (Internal Server Error)
Email API response: {success: false, message: 'Hotel email failed to send', debug: {...}}
```

## Root Cause Analysis

The error "Hotel email failed to send" indicates that the email to the hotel (nhyirabahotel@gmail.com) failed to send. This is happening in **production** (nhyirabahotel.com), not in local development.

### Common Causes:

1. **Missing Environment Variables in Production**
   - `.env.local` file is NOT deployed to production
   - Environment variables must be configured in Vercel dashboard

2. **Invalid Gmail App Password**
   - App password has spaces (should be 16 characters without spaces)
   - App password expired or revoked
   - 2FA not enabled on Gmail account

3. **Gmail Security Blocking**
   - Gmail blocking login attempts from Vercel servers
   - "Less secure app access" disabled (not needed with app passwords)

4. **Network/Firewall Issues**
   - Vercel servers blocked by Gmail
   - SMTP port 465 blocked

## Solutions Implemented

### 1. Fixed Gmail App Password Format ✅
**Problem:** The password in `.env.local` had spaces: `xwop srft xwye ruca`
**Solution:** Removed spaces: `xwopsrftxwyeruca`

**Code Update:** Added automatic space removal in `route.ts`:
```typescript
// Strip spaces from password (Gmail app passwords don't have spaces)
const emailPassword = process.env.EMAIL_PASS?.replace(/\s/g, '') || ''
```

### 2. Environment Variables Configuration

#### For Local Development:
Your `.env.local` file is already configured:
```env
EMAIL_USER=nhyirabahotel@gmail.com
EMAIL_PASS=xwopsrftxwyeruca
BOOKING_NOTIFICATIONS_EMAIL=nhyirabahotel@gmail.com
```

#### For Production (Vercel):
You **MUST** add these environment variables in Vercel:

1. Go to: https://vercel.com/your-project/settings/environment-variables
2. Add the following variables:

| Variable Name | Value | Environment |
|--------------|-------|-------------|
| `EMAIL_USER` | `nhyirabahotel@gmail.com` | Production, Preview, Development |
| `EMAIL_PASS` | `xwopsrftxwyeruca` | Production, Preview, Development |
| `BOOKING_NOTIFICATIONS_EMAIL` | `nhyirabahotel@gmail.com` | Production, Preview, Development |

3. **Redeploy** your application after adding variables

## Step-by-Step Fix for Production

### Step 1: Verify Gmail App Password

1. Go to: https://myaccount.google.com/apppasswords
2. Sign in to nhyirabahotel@gmail.com
3. **Ensure 2-Step Verification is enabled** (required for app passwords)
4. Generate a NEW app password:
   - Select app: "Mail"
   - Select device: "Other (Custom name)" → Enter "Nhyiraba Hotel Website"
   - Click "Generate"
5. Copy the 16-character password (it will be shown with spaces, but you should remove them)
6. Update both `.env.local` AND Vercel environment variables with the new password

### Step 2: Update Vercel Environment Variables

1. Log in to Vercel: https://vercel.com
2. Select your project: "Nhyiraba Hotel"
3. Go to: Settings → Environment Variables
4. Add or update these variables:
   ```
   EMAIL_USER=nhyirabahotel@gmail.com
   EMAIL_PASS=<your-new-16-char-password-without-spaces>
   BOOKING_NOTIFICATIONS_EMAIL=nhyirabahotel@gmail.com
   ```
5. Select all environments: Production, Preview, Development
6. Click "Save"

### Step 3: Redeploy

After updating environment variables, you MUST redeploy:

**Option A: Redeploy from Vercel Dashboard**
1. Go to: Deployments tab
2. Click the three dots (...) on the latest deployment
3. Click "Redeploy"

**Option B: Trigger New Deployment**
1. Make a small change to your code (e.g., add a comment)
2. Commit and push to GitHub
3. Vercel will automatically deploy

### Step 4: Test the Email Functionality

1. **Test Endpoint:** Visit https://www.nhyirabahotel.com/api/test-email
   - This will send a test email
   - Check the response for success/error messages

2. **Test Booking Flow:**
   - Go to: https://www.nhyirabahotel.com/booking
   - Complete a test booking
   - Check if confirmation emails are sent

3. **Check Logs:**
   - Go to Vercel Dashboard → Your Project → Logs
   - Look for email-related logs
   - Check for any error messages

## Verification Checklist

- [ ] Gmail 2-Step Verification is enabled
- [ ] New Gmail App Password generated (16 characters, no spaces)
- [ ] `.env.local` updated with correct password
- [ ] Vercel environment variables configured
- [ ] Application redeployed after env var changes
- [ ] Test email endpoint returns success
- [ ] Booking confirmation emails are being sent
- [ ] Both hotel and customer receive emails

## Alternative Solutions

### If Gmail Continues to Fail:

#### Option 1: Use SendGrid (Recommended for Production)
SendGrid offers 100 free emails/day and is more reliable for production:

1. Sign up: https://sendgrid.com
2. Get API key
3. Install: `pnpm add @sendgrid/mail`
4. Update environment variables:
   ```
   SENDGRID_API_KEY=your_api_key
   SENDGRID_FROM_EMAIL=nhyirabahotel@gmail.com
   ```
5. Update `route.ts` to use SendGrid instead of nodemailer

#### Option 2: Use Resend
Modern email API with great developer experience:

1. Sign up: https://resend.com
2. Get API key
3. Install: `pnpm add resend`
4. Update code to use Resend

#### Option 3: Use SMTP2GO or Mailgun
Both offer free tiers and reliable SMTP services.

## Debugging Commands

### Check Environment Variables in Production:
Add this temporary endpoint to verify env vars are loaded:

```typescript
// app/api/check-env/route.ts
export async function GET() {
  return Response.json({
    hasEmailUser: !!process.env.EMAIL_USER,
    hasEmailPass: !!process.env.EMAIL_PASS,
    emailUserLength: process.env.EMAIL_USER?.length || 0,
    emailPassLength: process.env.EMAIL_PASS?.length || 0,
    // Don't expose actual values in production!
  })
}
```

Visit: https://www.nhyirabahotel.com/api/check-env

### Check Vercel Logs:
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# View logs
vercel logs
```

## Common Error Messages and Solutions

| Error Message | Cause | Solution |
|--------------|-------|----------|
| "Invalid login" | Wrong password or username | Regenerate app password |
| "Username and Password not accepted" | 2FA not enabled or app password wrong | Enable 2FA, generate new app password |
| "Connection timeout" | Network/firewall issue | Check SMTP settings, try port 587 |
| "Email configuration missing" | Env vars not set in Vercel | Add env vars in Vercel dashboard |
| "EAUTH" | Authentication failed | Regenerate Gmail app password |

## Contact Information

If issues persist after following this guide:

1. Check Vercel deployment logs for detailed error messages
2. Verify Gmail account security settings
3. Consider switching to SendGrid or Resend for production
4. Test with the `/api/test-email` endpoint first

## Files Modified

1. `.env.local` - Fixed password format (removed spaces)
2. `app/api/send-booking-email/route.ts` - Added automatic space removal
3. `EMAIL_TROUBLESHOOTING_GUIDE.md` - This guide

## Next Steps

1. ✅ Update `.env.local` with correct password format
2. ⚠️ **CRITICAL:** Add environment variables to Vercel dashboard
3. ⚠️ **CRITICAL:** Redeploy the application
4. ✅ Test with `/api/test-email` endpoint
5. ✅ Test full booking flow
6. 📝 Monitor Vercel logs for any errors

---

**Last Updated:** December 1, 2025
**Status:** Fixes implemented, awaiting Vercel configuration
