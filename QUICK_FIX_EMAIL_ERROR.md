# 🚨 QUICK FIX: Email Sending Error (500)

## Problem
```
POST https://www.nhyirabahotel.com/api/send-booking-email 500 (Internal Server Error)
Message: 'Hotel email failed to send'
```

## ✅ What I Fixed (Local Development)

1. **Fixed Gmail App Password Format**
   - Removed spaces from password in `.env.local`
   - Updated code to automatically strip spaces

2. **Updated Email Routes**
   - `app/api/send-booking-email/route.ts` - Added space removal
   - `app/api/test-email/route.ts` - Added space removal

## ⚠️ CRITICAL: What YOU Need to Do (Production)

### The error is happening in PRODUCTION, not locally!

Your `.env.local` file is **NOT** used in production. You MUST configure environment variables in Vercel.

### 🎯 3-Step Fix for Production:

#### Step 1: Get a Fresh Gmail App Password
1. Go to: https://myaccount.google.com/apppasswords
2. Sign in to: **nhyirabahotel@gmail.com**
3. If you don't see "App passwords":
   - Enable 2-Step Verification first
   - Then return to app passwords
4. Generate new password:
   - App: "Mail"
   - Device: "Other" → Type "Nhyiraba Hotel Website"
5. **Copy the 16-character password** (remove spaces!)
   - Example: If shown as `abcd efgh ijkl mnop`
   - Use: `abcdefghijklmnop`

#### Step 2: Add to Vercel (REQUIRED!)
1. Go to: https://vercel.com
2. Select your project: **Nhyiraba Hotel**
3. Go to: **Settings** → **Environment Variables**
4. Add these 3 variables:

```
EMAIL_USER = nhyirabahotel@gmail.com
EMAIL_PASS = <your-16-char-password-no-spaces>
BOOKING_NOTIFICATIONS_EMAIL = nhyirabahotel@gmail.com
```

5. For each variable:
   - ✅ Check: Production
   - ✅ Check: Preview  
   - ✅ Check: Development
6. Click **Save**

#### Step 3: Redeploy
After adding environment variables, you MUST redeploy:

**Option A:** From Vercel Dashboard
- Go to: **Deployments** tab
- Click **...** (three dots) on latest deployment
- Click **Redeploy**

**Option B:** Push a new commit
- Make any small change
- Commit and push to GitHub
- Vercel will auto-deploy

### 🧪 Test After Deployment

1. **Test Email Endpoint:**
   ```
   https://www.nhyirabahotel.com/api/test-email
   ```
   - Should return: `success: true`
   - Check your email for test message

2. **Test Booking:**
   - Go to: https://www.nhyirabahotel.com/booking
   - Complete a test booking
   - Check if emails arrive

## 📋 Checklist

- [ ] Generated new Gmail App Password
- [ ] Removed spaces from password (16 chars only)
- [ ] Added EMAIL_USER to Vercel
- [ ] Added EMAIL_PASS to Vercel
- [ ] Added BOOKING_NOTIFICATIONS_EMAIL to Vercel
- [ ] Selected all environments (Production, Preview, Development)
- [ ] Redeployed the application
- [ ] Tested /api/test-email endpoint
- [ ] Tested booking flow
- [ ] Received confirmation emails

## 🆘 Still Not Working?

### Check Vercel Logs:
1. Go to Vercel Dashboard
2. Click on your project
3. Go to: **Logs** tab
4. Look for email-related errors

### Common Issues:

| Issue | Solution |
|-------|----------|
| "Invalid login" | Regenerate app password |
| "Username and Password not accepted" | Enable 2FA on Gmail |
| "Email configuration missing" | Env vars not in Vercel |
| Still failing | Try SendGrid instead (see full guide) |

## 📚 Full Documentation

For detailed troubleshooting, see: `EMAIL_TROUBLESHOOTING_GUIDE.md`

## 🎯 Summary

**Local:** ✅ Fixed (password format corrected)
**Production:** ⚠️ **YOU MUST** add env vars to Vercel and redeploy

---

**Priority:** 🔴 HIGH - Production emails are currently failing
**Time to Fix:** ~5 minutes
**Last Updated:** December 1, 2025
